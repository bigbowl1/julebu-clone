#!/usr/bin/env python3
"""
统一服务入口：同时托管前端静态页（dist/）与真实 ASR API。

发布后线上行为：
  - GET  /                 -> 前端应用（React 构建产物）
  - GET  /api/health       -> 健康检查
  - POST /api/import       -> 真实语音识别（B站 URL -> 结构化句子）
  - 静态资源由 StaticFiles 挂载

识别链路（faster-whisper + opus-mt-en-zh）延迟加载，首次调用约 40-60 秒，
结果按 BV 号缓存到磁盘，后续秒开。模型从 hf-mirror 下载并缓存在镜像内。
"""
import os
import json
import re
import threading
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from asr_service import import_video as _import_video, ImportRequest, extract_bvid, video_path_for
from asr_service import AssessRequest, assess_from_base64
from asr_service import CACHE_DIR, VIDEO_CACHE

app = FastAPI(title="SentenceQuest")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

BASE = Path(__file__).resolve().parent.parent
DIST = BASE / "dist"


@app.get("/api/health")
def health():
    from asr_service import MODEL_SIZE
    return {"ok": True, "app": "SentenceQuest", "asr_model": MODEL_SIZE}


BV_RE = re.compile(r'^BV[0-9A-Za-z]{10}$')


@app.get("/api/cache/videos")
def list_cached_videos():
    """列出服务端已缓存的视频（编辑端导入产生），供长按删除管理。"""
    items = []
    try:
        for p in sorted(VIDEO_CACHE.glob('*.mp4'), key=lambda x: x.stat().st_mtime, reverse=True):
            m = BV_RE.match(p.stem)
            if not m:
                continue
            bvid = p.stem
            title = bvid
            duration = ''
            jf = VIDEO_CACHE / f'{bvid}.json'
            if jf.exists():
                try:
                    data = json.loads(jf.read_text(encoding='utf-8'))
                    title = data.get('title') or bvid
                    duration = data.get('duration') or ''
                except Exception:
                    pass
            st = p.stat()
            items.append({
                'bvid': bvid,
                'title': title,
                'duration': duration,
                'size': st.st_size,
                'sizeMB': round(st.st_size / 1024 / 1024, 1),
                'mtime': st.st_mtime,
                'hasSubtitle': jf.exists(),
                'url': f'https://www.bilibili.com/video/{bvid}',
            })
    except Exception:
        pass
    return {'ok': True, 'items': items, 'count': len(items),
            'totalMB': round(sum(i['size'] for i in items) / 1024 / 1024, 1)}


class CacheDeleteReq(BaseModel):
    bvid: str
    subtitle: bool = True


@app.post("/api/cache/delete")
def delete_cached_video(req: CacheDeleteReq):
    """删除指定 BV 号的缓存视频（及可选字幕 json）。仅允许合法 BV 号，防目录穿越。"""
    if not BV_RE.match(req.bvid):
        raise HTTPException(400, '无效的 BV 号')
    removed = []
    mp4 = VIDEO_CACHE / f'{req.bvid}.mp4'
    for p in (mp4, VIDEO_CACHE / f'{req.bvid}.mp4.tmp'):
        if p.exists():
            try:
                p.unlink()
                removed.append(p.name)
            except Exception as e:
                raise HTTPException(500, f'删除失败：{e}')
    if req.subtitle:
        for suffix in ('.json', '.json.bak'):
            jf = VIDEO_CACHE / f'{req.bvid}{suffix}'
            if jf.exists():
                try:
                    jf.unlink()
                    removed.append(jf.name)
                except Exception:
                    pass
    return {'ok': True, 'bvid': req.bvid, 'removed': removed}


@app.post("/api/collection")
def collection_api(req: ImportRequest):
    """解析 B站合集/短链，返回合集内所有视频（供前端批量导入）。"""
    from asr_service import get_collection
    try:
        return get_collection(req.url)
    except Exception as e:
        raise HTTPException(500, f'解析合集失败：{e}')


@app.post("/api/import")
def import_api(req: ImportRequest):
    """复用 asr_service 的识别逻辑，返回与前端一致的结构。"""
    data = _import_video(req)
    # 统一字段：前端 importFromUrl 期望 title/sentences/duration/engine
    return {
        "title": data.get("title"),
        "bvid": data.get("bvid"),
        "duration": data.get("duration"),
        "sentences": data.get("sentences", []),
        "count": data.get("count", 0),
        "engine": data.get("engine", "faster-whisper"),
        "cached": data.get("cached", False),
    }


_video_lock = threading.Lock()


@app.get("/api/video/{bvid}")
def serve_video(bvid: str, request: Request):
    """提供合并后的真实 MP4（含音轨），支持 Range 以便拖动进度。"""
    if not re.fullmatch(r'BV[0-9A-Za-z]{10}', bvid):
        raise HTTPException(400, '无效的 BV 号')
    try:
        with _video_lock:
            path = video_path_for(bvid)
    except Exception as e:
        raise HTTPException(500, f'视频准备失败：{e}')

    size = path.stat().st_size
    range_header = request.headers.get('range')
    media_type = 'video/mp4'

    def iter_file(file_path, start, length):
        with open(file_path, 'rb') as f:
            f.seek(start)
            remaining = length
            while remaining > 0:
                chunk = f.read(min(1024 * 256, remaining))
                if not chunk:
                    break
                remaining -= len(chunk)
                yield chunk

    if range_header:
        m = re.match(r'bytes=(\d+)-(\d*)', range_header.strip())
        if m:
            start = int(m.group(1))
            end = int(m.group(2)) if m.group(2) else size - 1
            end = min(end, size - 1)
            if start > end or start >= size:
                return JSONResponse(
                    status_code=416,
                    content={'detail': 'Range Not Satisfiable'},
                    headers={'Content-Range': f'bytes */{size}'},
                )
            length = end - start + 1
            headers = {
                'Content-Range': f'bytes {start}-{end}/{size}',
                'Accept-Ranges': 'bytes',
                'Content-Length': str(length),
                'Cache-Control': 'public, max-age=86400',
            }
            return StreamingResponse(
                iter_file(path, start, length),
                status_code=206,
                media_type=media_type,
                headers=headers,
            )
    # 无 Range：返回整段（首帧也会带 Range，这里兜底）
    return StreamingResponse(
        iter_file(path, 0, size),
        media_type=media_type,
        headers={'Accept-Ranges': 'bytes', 'Content-Length': str(size),
                 'Cache-Control': 'public, max-age=86400'},
    )


@app.post("/api/assess")
def assess_api(req: AssessRequest):
    """零成本词级口语评测：faster-whisper 转写用户录音并与目标句比对。"""
    try:
        return assess_from_base64(req)
    except Exception as e:
        raise HTTPException(500, str(e))


@app.get("/api/video/{bvid}/status")
def video_status(bvid: str):
    from asr_service import VIDEO_CACHE
    p = VIDEO_CACHE / f'{bvid}.mp4'
    exists = p.exists() and p.stat().st_size > 100_000
    return {'ready': exists, 'size': p.stat().st_size if exists else 0}


@app.get("/api/health/asr")
def health_asr():
    from asr_service import get_model
    try:
        get_model()
        return {"ok": True, "asr": "ready"}
    except Exception as e:
        return {"ok": False, "asr": "loading", "error": str(e)}


@app.post("/api/enrich")
async def enrich_api(request: Request):
    """本地零成本文本增强：真实音标 + opus-mt 翻译 + 词性 + 简单讲解。"""
    from pydantic import BaseModel
    from enrich_service import enrich_batch

    class EnrichReq(BaseModel):
        texts: list[str] = []

    try:
        body = await request.json()
        texts = body.get('texts') or []
        if not isinstance(texts, list):
            texts = []
        texts = [str(t)[:500] for t in texts[:60]]
        items = enrich_batch(texts)
        return {'ok': True, 'items': items, 'engine': 'cmudict + opus-mt-en-zh (local)'}
    except Exception as e:
        raise HTTPException(500, str(e))


# 托管前端静态资源：静态文件放前面，SPA 路由回退放最后
if (DIST / "assets").exists():
    app.mount("/assets", StaticFiles(directory=str(DIST / "assets")), name="assets")


@app.get("/{full_path:path}")
def spa(full_path: str):
    index = DIST / "index.html"
    if index.exists():
        return FileResponse(str(index))
    raise HTTPException(404, "前端未构建，请先执行 pnpm build")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))
