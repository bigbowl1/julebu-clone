#!/usr/bin/env python3
"""
真实 ASR 服务：B站视频 URL -> 带时间戳的结构化句子。

链路：B站官方 playurl API 取音频流 -> ffmpeg 转 16k 单声道 -> faster-whisper 转写
     -> 逐词音标/词性/释义解析 -> 返回与前端 data.js 一致的句子结构。

启动：
    HF_ENDPOINT=https://hf-mirror.com python asr_service.py
默认监听 0.0.0.0:8000，前端通过 VITE_ASR_API=http://<host>:8000 对接。
"""
import json
import os
import re
import subprocess
import tempfile
import urllib3
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

urllib3.disable_warnings()

app = FastAPI(title="SentenceQuest ASR Service")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

CACHE_DIR = Path(os.environ.get("ASR_CACHE", "/tmp/sq_asr_cache"))
CACHE_DIR.mkdir(parents=True, exist_ok=True)
MODEL_SIZE = os.environ.get("WHISPER_MODEL", "base")

_model = None
_tokenizer = None
_trans_model = None

# 逐词解析词典（覆盖常见词 + 航空主题词，其余按后缀规则推断）
LEX = {
    'the': ('/ðə/', '定冠词', '冠词'), 'a': ('/ə/', '一个', '冠词'),
    'and': ('/ənd/', '和', '连词'), 'or': ('/ɔː/', '或者', '连词'),
    'but': ('/bʌt/', '但是', '连词'), 'so': ('/səʊ/', '所以', '连词'),
    'of': ('/ɒv/', '…的', '介词'), 'in': ('/ɪn/', '在…里', '介词'),
    'on': ('/ɒn/', '在…上', '介词'), 'to': ('/tuː/', '到', '介词'),
    'for': ('/fɔː/', '为了', '介词'), 'with': ('/wɪð/', '和/带有', '介词'),
    'from': ('/frɒm/', '从', '介词'), 'at': ('/æt/', '在', '介词'),
    'by': ('/baɪ/', '通过', '介词'), 'between': ('/bɪˈtwiːn/', '在…之间', '介词'),
    'is': ('/ɪz/', '是', '动词'), 'are': ('/ɑː/', '是', '动词'),
    'was': ('/wɒz/', '是', '动词'), 'were': ('/wɜː/', '是', '动词'),
    'be': ('/biː/', '是', '动词'), 'been': ('/biːn/', '是', '动词'),
    'have': ('/hæv/', '有', '动词'), 'has': ('/hæz/', '有', '动词'),
    'do': ('/duː/', '做', '动词'), 'does': ('/dʌz/', '做', '动词'),
    'can': ('/kæn/', '能', '情态动词'), 'will': ('/wɪl/', '将', '情态动词'),
    'it': ('/ɪt/', '它', '代词'), 'you': ('/juː/', '你', '代词'),
    'i': ('/aɪ/', '我', '代词'), 'we': ('/wiː/', '我们', '代词'),
    'this': ('/ðɪs/', '这个', '代词'), 'that': ('/ðæt/', '那个', '代词'),
    'engine': ('/ˈendʒɪn/', '发动机', '名词'), 'system': ('/ˈsɪstəm/', '系统', '名词'),
    'systems': ('/ˈsɪstəmz/', '系统', '名词'), 'hydraulic': ('/haɪˈdrɔːlɪk/', '液压的', '形容词'),
    'aircraft': ('/ˈeəkrɑːft/', '飞机', '名词'), 'flight': ('/flaɪt/', '飞行', '名词'),
    'pressure': ('/ˈpreʃə/', '压力', '名词'), 'pump': ('/pʌmp/', '泵', '名词'),
    'sound': ('/saʊnd/', '声音', '名词'), 'noise': ('/nɔɪz/', '噪音', '名词'),
    'question': ('/ˈkwestʃən/', '问题', '名词'), 'video': ('/ˈvɪdiəʊ/', '视频', '名词'),
    'passengers': ('/ˈpæsɪndʒəz/', '乘客', '名词'), 'cabin': ('/ˈkæbɪn/', '客舱', '名词'),
    'floor': ('/flɔː/', '地板', '名词'), 'ground': ('/ɡraʊnd/', '地面', '名词'),
    'green': ('/ɡriːn/', '绿系统', '名词'), 'blue': ('/bluː/', '蓝系统', '名词'),
    'yellow': ('/ˈjeləʊ/', '黄系统', '名词'), 'electric': ('/ɪˈlektrɪk/', '电动的', '形容词'),
    'backup': ('/ˈbækʌp/', '备份', '名词'), 'controls': ('/kənˈtrəʊlz/', '操纵面', '名词'),
    'power': ('/ˈpaʊə/', '动力', '名词'), 'unit': ('/ˈjuːnɪt/', '单元', '名词'),
    'transfer': ('/trænsˈfɜː/', '传输', '名词'), 'ptu': ('/piːtiːjuː/', '动力传输单元', '名词'),
    'apu': ('/eɪpiːjuː/', '辅助动力装置', '名词'), 'number': ('/ˈnʌmbə/', '号', '名词'),
    'start': ('/stɑːt/', '启动', '动词'), 'started': ('/ˈstɑːtɪd/', '启动', '动词'),
    'running': ('/ˈrʌnɪŋ/', '运转', '动词'), 'heard': ('/hɜːd/', '听到', '动词'),
    'notice': ('/ˈnəʊtɪs/', '注意到', '动词'), 'admit': ('/ədˈmɪt/', '承认', '动词'),
    'powered': ('/ˈpaʊəd/', '供压', '动词'), 'drive': ('/draɪv/', '驱动', '动词'),
    'pressurize': ('/ˈpreʃəraɪz/', '加压', '动词'), 'move': ('/muːv/', '移动', '动词'),
    'reduce': ('/rɪˈdjuːs/', '减少', '动词'), 'maintain': ('/meɪnˈteɪn/', '维持', '动词'),
    'shut': ('/ʃʌt/', '关闭', '动词'), 'switch': ('/swɪtʃ/', '切换', '动词'),
    'ask': ('/ɑːsk/', '问', '动词'), 'said': ('/sed/', '说', '动词'),
    'steer': ('/stɪə/', '操纵方向', '动词'), 'subscribe': ('/səbˈskraɪb/', '订阅', '动词'),
    'large': ('/lɑːdʒ/', '大的', '形容词'), 'angry': ('/ˈæŋɡri/', '愤怒的', '形容词'),
    'mysterious': ('/mɪˈstɪəriəs/', '神秘的', '形容词'), 'great': ('/ɡreɪt/', '很棒的', '形容词'),
    'strange': ('/streɪndʒ/', '奇怪的', '形容词'), 'independent': ('/ˌɪndɪˈpendənt/', '独立的', '形容词'),
    'reversible': ('/rɪˈvɜːsəbl/', '可逆的', '形容词'), 'unique': ('/juˈniːk/', '独特的', '形容词'),
    'briefly': ('/ˈbriːfli/', '短暂地', '副词'), 'usually': ('/ˈjuːʒuəli/', '通常', '副词'),
    'especially': ('/ɪˈspeʃəli/', '尤其', '副词'), 'commonly': ('/ˈkɒmənli/', '通常', '副词'),
    'really': ('/ˈrɪəli/', '真的', '副词'), 'simultaneously': ('/ˌsɪmlˈteɪniəsli/', '同时', '副词'),
    'therefore': ('/ˈðeəfɔː/', '因此', '副词'), 'during': ('/ˈdjʊərɪŋ/', '在…期间', '介词'),
    'below': ('/bɪˈləʊ/', '在…下面', '介词'), 'after': ('/ˈɑːftə/', '在…之后', '介词'),
    'behind': ('/bɪˈhaɪnd/', '在…后面', '介词'), 'until': ('/ənˈtɪl/', '直到', '连词'),
    'friends': ('/frendz/', '朋友们', '名词'), 'followers': ('/ˈfɒləʊəz/', '关注者', '名词'),
    'dog': ('/dɒɡ/', '狗', '名词'), 'cage': ('/keɪdʒ/', '笼子', '名词'),
    'gate': ('/ɡeɪt/', '登机口', '名词'), 'shut': ('/ʃʌt/', '关车', '名词'),
    'turbine': ('/ˈtɜːbaɪn/', '涡轮', '名词'), 'motor': ('/ˈməʊtə/', '电动', '名词'),
    'fluid': ('/ˈfluːɪd/', '液体', '名词'), 'psi': ('/piːesˈaɪ/', '磅/平方英寸', '名词'),
    'procedure': ('/prəˈsiːdʒə/', '程序', '名词'), 'checklist': ('/ˈtʃeklɪst/', '检查单', '名词'),
    'fuel': ('/ˈfjuːəl/', '燃油', '名词'), 'landing': ('/ˈlændɪŋ/', '落地', '名词'),
    'arrival': ('/əˈraɪvl/', '到达', '名词'), 'position': ('/pəˈzɪʃn/', '位置', '名词'),
    'braking': ('/ˈbreɪkɪŋ/', '刹车', '名词'), 'steering': ('/ˈstɪərɪŋ/', '转向', '名词'),
    'chainsaw': ('/ˈtʃeɪnsɔː/', '电锯', '名词'), 'cargo': ('/ˈkɑːɡəʊ/', '货物', '名词'),
    'compartment': ('/kəmˈpɑːtmənt/', '舱', '名词'), 'myth': ('/mɪθ/', '传说', '名词'),
    'channel': ('/ˈtʃænl/', '频道', '名词'), 'instagram': ('/ˈɪnstəɡræm/', 'Instagram', '名词'),
    'account': ('/əˈkaʊnt/', '账号', '名词'), 'captain': ('/ˈkæptɪn/', '机长', '名词'),
}


def guess(word):
    key = word.lower().strip('.,!?;:"“”()')
    if key in LEX:
        return LEX[key]
    if key.endswith('ing'):
        return (f'/{key[:6]}ɪŋ/', word, '动词')
    if key.endswith('ly'):
        return (f'/{key[:6]}li/', word, '副词')
    if key.endswith(('tion', 'ment', 'ness', 'er', 'or')):
        return (f'/{key[:6]}/', word, '名词')
    return (f'/{key[:6]}/', word, '名词')


def parse_words(text):
    words = []
    for w in text.split():
        cw = w.strip('.,!?;:"“”()')
        if not cw:
            continue
        ph, zh, pos = guess(cw)
        words.append({'w': cw, 'ph': ph, 'zh': zh, 'pos': pos})
        if len(words) >= 24:
            break
    return words


class ImportRequest(BaseModel):
    url: str


def extract_bvid(url):
    m = re.search(r'(BV[0-9A-Za-z]{10})', str(url or ''))
    return m.group(1) if m else None


BROWSER_UA = ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) '
              'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36')

_BILI_COOKIE = {'value': '', 'ts': 0}
_BILI_COOKIE_JAR = os.path.join(tempfile.gettempdir(), 'sq_bili_cookie.txt')


def _bili_cookie():
    """返回 cookie jar 文件路径（供 curl -b 使用）。

    B站 playurl 接口对 cookie 文件（-b file）与字符串（-b 'k=v'）处理能力不同，
    实测带真实 buvid3/b_nut 的 Netscape cookie 文件可稳定通过风控。
    """
    import time
    now = time.time()
    if os.path.exists(_BILI_COOKIE_JAR) and now - _BILI_COOKIE['ts'] < 1800:
        return _BILI_COOKIE_JAR
    try:
        subprocess.run(
            ['curl', '-s', '-m', '20', '-c', _BILI_COOKIE_JAR, 'https://www.bilibili.com/',
             '-H', f'User-Agent: {BROWSER_UA}', '-o', '/dev/null'],
            capture_output=True, text=True, check=True,
        )
        _BILI_COOKIE['ts'] = now
    except Exception:
        pass
    return _BILI_COOKIE_JAR


def curl_json(url, referer='https://www.bilibili.com/'):
    r = subprocess.run(
        ['curl', '-s', '-m', '30', '-H', f'Referer: {referer}',
         '-H', f'User-Agent: {BROWSER_UA}',
         '-H', 'Accept: application/json, text/plain, */*',
         '-H', 'Origin: https://www.bilibili.com',
         '-b', _bili_cookie(), '--compressed', url],
        capture_output=True, text=True, check=True,
    )
    return json.loads(r.stdout)


MOBILE_UA = ('Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) '
             'AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 '
             'Mobile/15E148 Safari/604.1')


def curl_playurl_mobile(bvid, cid, qn=16):
    """手机端 wbi/playurl + fnval=1 返回 durl（音视频合一的 MP4 直链）。
    比 DASH 接口更不易触发风控，且无需 ffmpeg 合成。"""
    import time
    url = (f'https://api.bilibili.com/x/player/wbi/playurl?bvid={bvid}&cid={cid}'
           f'&qn={qn}&fnval=1&fourk=0')
    last = None
    for attempt in range(2):
        if attempt > 0:
            # 只延时退避，不刷新 cookie（刷新本身也是一次请求，会加剧风控）
            time.sleep(5)
        try:
            r = subprocess.run(
                ['curl', '-s', '-m', '30', '-H', f'Referer: https://m.bilibili.com/video/{bvid}',
                 '-H', f'User-Agent: {MOBILE_UA}',
                 '-H', 'Accept: application/json, text/plain, */*',
                 '-b', _bili_cookie(), '--compressed', url],
                capture_output=True, text=True, check=True,
            )
            data = json.loads(r.stdout)
            if (data.get('code') or 0) == 0 and (data.get('data') or {}).get('durl'):
                return data
            last = data.get('message') or str(data.get('code'))
        except Exception as e:
            last = str(e)
    raise ValueError(f'playurl(mobile) 请求失败（{last}）')


def curl_playurl(bvid, cid, qn=16):
    """请求 playurl 获取 DASH 流，带退避重试（B站对频率敏感，偶发 412 风控）。"""
    import time
    url = (f'https://api.bilibili.com/x/player/playurl?bvid={bvid}&cid={cid}'
           f'&qn={qn}&fnval=16&fourk=0')
    last = None
    for attempt in range(2):
        if attempt > 0:
            # 只延时退避，不刷新 cookie（避免加剧风控）
            time.sleep(5)
        try:
            data = curl_json(url, referer=f'https://www.bilibili.com/video/{bvid}')
            if (data.get('code') or 0) == 0 and ((data.get('data') or {}).get('dash') or {}).get('audio'):
                return data
            last = data.get('message') or str(data.get('code'))
        except Exception as e:
            last = str(e)
    raise ValueError(f'playurl 请求失败（{last}）')


def resolve_bvid(url):
    """从 BV号 / b站链接 / bili2233.cn 短链中解析出 BV 号。

    短链（如 bili2233.cn/PJKcG97）会跟随 302 跳到 /video/BVxxxx。
    """
    url = str(url or '').strip()
    m = re.search(r'(BV[0-9A-Za-z]{10})', url)
    if m:
        return m.group(1)
    # 短链：跟随跳转后从最终 URL 里取 BV 号
    if re.search(r'bili2233\.cn|b23\.tv', url):
        try:
            r = subprocess.run(
                ['curl', '-s', '-L', '-o', '/dev/null', '-w', '%{url_effective}',
                 '-m', '30', '-H', f'User-Agent: {BROWSER_UA}',
                 '-H', 'Referer: https://www.bilibili.com/', url],
                capture_output=True, text=True, check=True,
            )
            m = re.search(r'(BV[0-9A-Za-z]{10})', r.stdout)
            if m:
                return m.group(1)
        except Exception:
            pass
    return None


def get_collection(url):
    """解析视频所属合集（ugc_season），返回合集标题与视频列表。

    返回 {'collection': 合集名或None, 'videos': [{bvid, title, duration, cid}], 'single': bool}
    """
    bvid = resolve_bvid(url)
    if not bvid:
        raise ValueError('无法从链接中解析出 B站 BV 号')
    view = curl_json(f'https://api.bilibili.com/x/web-interface/view?bvid={bvid}')
    if (view.get('code') or 0) != 0:
        raise ValueError(f'获取视频信息失败：{view.get("message", "未知错误")}')
    data = view.get('data') or {}
    ugc = data.get('ugc_season')
    videos = []
    if ugc:
        for sec in ugc.get('sections', []):
            for ep in sec.get('episodes', []):
                ebvid = ep.get('bvid')
                if not ebvid:
                    continue
                videos.append({
                    'bvid': ebvid,
                    'title': ep.get('title') or ebvid,
                    'cid': ep.get('cid'),
                    'duration': ep.get('duration') or 0,
                })
    # 无合集或只有一集 -> 单视频
    if len(videos) <= 1:
        return {
            'collection': (ugc or {}).get('title'),
            'videos': [{
                'bvid': bvid,
                'title': data.get('title') or bvid,
                'cid': data.get('cid'),
                'duration': data.get('duration') or 0,
            }],
            'single': True,
        }
    return {'collection': (ugc or {}).get('title') or bvid, 'videos': videos, 'single': False}


def get_model():
    global _model
    if _model is None:
        from faster_whisper import WhisperModel
        _model = WhisperModel(MODEL_SIZE, device='cpu', compute_type='int8')
    return _model


def get_translation_model():
    global _tokenizer, _trans_model
    if _tokenizer is None:
        from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
        name = 'Helsinki-NLP/opus-mt-en-zh'
        _tokenizer = AutoTokenizer.from_pretrained(name)
        _trans_model = AutoModelForSeq2SeqLM.from_pretrained(name)
        _trans_model.eval()
    return _tokenizer, _trans_model


def translate(text):
    try:
        tok, model = get_translation_model()
        import torch
        inp = tok(text, return_tensors='pt', truncation=True, max_length=256)
        with torch.no_grad():
            out = model.generate(**inp, max_new_tokens=256, num_beams=4)
        return tok.batch_decode(out, skip_special_tokens=True)[0]
    except Exception:
        return ''


def download_audio(bvid):
    info = curl_json(f'https://api.bilibili.com/x/web-interface/view?bvid={bvid}')
    data = info.get('data') or {}
    cid = data.get('cid')
    if not cid:
        raise ValueError('无法获取视频 cid（视频可能已下架或需要登录）')
    title = data.get('title', bvid)
    duration = data.get('duration', 0)
    td = tempfile.mkdtemp(prefix='sq_asr_')
    wav = os.path.join(td, 'audio.wav')

    # 优先手机端 durl（MP4 音视频合一，不易触发风控）
    media_file = os.path.join(td, 'media.mp4')
    media_url = None
    is_mp4 = False
    try:
        phone = curl_playurl_mobile(bvid, cid, qn=16)
        durl = (phone.get('data') or {}).get('durl') or []
        if durl:
            media_url = durl[0].get('url')
            is_mp4 = True
    except Exception:
        pass
    # 回退 DASH 音频流
    if not media_url:
        try:
            play = curl_playurl(bvid, cid, qn=16)
            audios = (play.get('data') or {}).get('dash', {}).get('audio', [])
            if audios:
                media_url = audios[0]['baseUrl']
                media_file = os.path.join(td, 'audio.m4s')
        except Exception:
            pass
    if not media_url:
        raise ValueError('无法获取音视频流（该视频可能需要大会员或地区限制）')

    ua = MOBILE_UA if is_mp4 else BROWSER_UA
    ref = (f'https://m.bilibili.com/video/{bvid}' if is_mp4
           else f'https://www.bilibili.com/video/{bvid}')
    subprocess.run(
        ['curl', '-s', '-L', '-m', '600', '-H', f'Referer: {ref}',
         '-H', f'User-Agent: {ua}', '-b', _bili_cookie(), '-o', media_file, media_url],
        check=True,
    )
    if os.path.getsize(media_file) < 1000:
        raise ValueError('音频下载失败')
    subprocess.run(
        ['ffmpeg', '-y', '-loglevel', 'error', '-i', media_file, '-ac', '1', '-ar', '16000', wav],
        check=True,
    )
    return wav, title, duration, td


def _should_merge_back(prev_text, cur_text):
    """判断当前句是否是被 VAD 切断、应并回上一句的孤立尾句。

    Whisper 的 vad_filter 会在停顿处切段，导致 '...clarify in this' + 'video.'
    这类把句尾单词单独切成一句。判定依据（对真实视频断句验证过）：
      - 当前句很短（<=3 个词）
      - 当前句首字母小写（是上一句的延续，而非新句开头）
      - 上一句末尾没有句末标点 . ! ? （说明上一句本就没说完）
    以此保留 'Okay, good.' / 'Alright.' 这类独立语气词（首字母大写、上一句已收尾）。
    """
    cur = cur_text.strip()
    prev = (prev_text or '').rstrip()
    if not cur:
        return False
    words = cur.split()
    if len(words) > 3:
        return False
    first = cur[0]
    if not (first.islower() or first.isdigit()):
        return False
    # 上一句以句末标点收尾 -> 当前句更可能是新的独立短句，保留
    if prev.endswith(('.', '!', '?', '。', '！', '？')):
        return False
    return True


def merge_broken_segments(raw):
    """原始 ASR 分段 -> 合并被误切的孤立尾句，输出 (text, start, end) 列表。"""
    merged = []
    for text, start, end in raw:
        text = (text or '').strip()
        if not text:
            continue
        if merged and _should_merge_back(merged[-1][0], text):
            pt, ps, _ = merged[-1]
            merged[-1] = (pt + ' ' + text, ps, end)
        else:
            merged.append((text, start, end))
    return merged


def build_sentence_item(text, start, end, idx, do_translate=True):
    """由一句英文生成完整的句子对象（翻译/词解析/语法/讲解）。"""
    text = text.strip()
    words = parse_words(text)
    zh = translate(text) if do_translate else ''
    grammar = {}
    if words:
        grammar['subject'] = words[0]['w']
    if len(words) > 1:
        grammar['predicate'] = words[1]['w']
    verb = next((w['w'] for w in words if w['pos'] == '动词'), None)
    noun = next((w['w'] for w in words if w['pos'] == '名词'), None)
    if verb:
        grammar['verb'] = verb
    if noun:
        grammar['object'] = noun
    key_points = '、'.join(f"「{w['w']}」{w['zh']}" for w in words[:6])
    explanation = (
        f"【句意】{zh}\n\n【重点词汇】{key_points}。\n\n"
        f"【结构提示】本句围绕「{verb or (words[0]['w'] if words else text)}」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
    )
    return {
        'id': f's{idx}',
        'start': round(start, 2),
        'end': round(end, 2),
        'en': text,
        'zh': zh,
        'words': words,
        'grammar': grammar,
        'explanation': explanation,
    }


def build_sentences(wav, do_translate=True):
    model = get_model()
    segments, _ = model.transcribe(
        wav, beam_size=5, language='en', vad_filter=True,
        vad_parameters=dict(min_silence_duration_ms=500),
    )
    raw = [(seg.text, seg.start, seg.end) for seg in segments]
    # 合并被 VAD 误切的孤立尾句（如把 'video.' 并回上一句）
    merged = merge_broken_segments(raw)
    return [build_sentence_item(text, start, end, i + 1, do_translate)
            for i, (text, start, end) in enumerate(merged)]


@app.get('/api/health')
def health():
    return {'ok': True, 'model': MODEL_SIZE, 'cache': str(CACHE_DIR)}


@app.post('/api/import')
def import_video(req: ImportRequest):
    bvid = extract_bvid(req.url)
    if not bvid:
        raise HTTPException(400, '无法从链接中解析出 B站 BV 号')
    cache_file = CACHE_DIR / f'{bvid}.json'
    if cache_file.exists():
        try:
            data = json.loads(cache_file.read_text(encoding='utf-8'))
            return {**data, 'cached': True}
        except Exception:
            pass
    td = None
    try:
        wav, title, duration, td = download_audio(bvid)
        sentences = build_sentences(wav, do_translate=True)
    except Exception as e:
        raise HTTPException(500, f'识别失败：{e}')
    finally:
        if td:
            import shutil
            shutil.rmtree(td, ignore_errors=True)
    if not sentences:
        raise HTTPException(500, '未识别到任何字幕')
    result = {
        'title': title,
        'bvid': bvid,
        'duration': f'{duration // 60}:{duration % 60:02d}',
        'sentences': sentences,
        'count': len(sentences),
        'engine': 'faster-whisper + opus-mt-en-zh',
        'cached': False,
    }
    cache_file.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    return result


VIDEO_CACHE = CACHE_DIR  # 视频与字幕共用缓存目录（{bvid}.mp4 / {bvid}.json）


def _curl_download(url, dest, bvid, mobile=False, timeout=600):
    ua = MOBILE_UA if mobile else BROWSER_UA
    ref = (f'https://m.bilibili.com/video/{bvid}' if mobile
           else f'https://www.bilibili.com/video/{bvid}')
    subprocess.run(
        ['curl', '-s', '-L', '-m', str(timeout), '-H', f'Referer: {ref}',
         '-H', f'User-Agent: {ua}', '-b', _bili_cookie(), '-o', dest, url],
        check=True,
    )


def video_path_for(bvid):
    """返回 {bvid}.mp4 缓存路径；优先手机端 durl（MP4 直链），失败回退 DASH 合并。"""
    path = VIDEO_CACHE / f'{bvid}.mp4'
    if path.exists() and path.stat().st_size > 100_000:
        return path
    view = curl_json(f'https://api.bilibili.com/x/web-interface/view?bvid={bvid}')
    cid = (view.get('data') or {}).get('cid')
    if not cid:
        raise ValueError('无法获取视频 cid')

    # 优先手机端 durl（音视频合一的 MP4，直接下载缓存）
    try:
        phone = curl_playurl_mobile(bvid, cid, qn=32)
        durl = (phone.get('data') or {}).get('durl') or []
        if durl and durl[0].get('url'):
            td = tempfile.mkdtemp(prefix='sq_vid_')
            try:
                tmp = os.path.join(td, 'direct.mp4')
                _curl_download(durl[0]['url'], tmp, bvid, mobile=True)
                if os.path.getsize(tmp) > 100_000:
                    final = VIDEO_CACHE / f'{bvid}.mp4.tmp'
                    import shutil
                    shutil.copyfile(tmp, str(final))
                    os.replace(str(final), str(path))
                    return path
            finally:
                import shutil
                shutil.rmtree(td, ignore_errors=True)
    except Exception:
        pass

    # 回退 DASH 视频+音频流合并
    play = curl_playurl(bvid, cid, qn=32)
    dash = (play.get('data') or {}).get('dash', {})
    videos = [v for v in dash.get('video', []) if 'avc' in v.get('codecs', '')] or dash.get('video', [])
    audios = dash.get('audio', [])
    if not videos or not audios:
        raise ValueError('无法获取视频/音频流（可能需要大会员或地区限制）')
    video, audio = videos[0], audios[0]
    td = tempfile.mkdtemp(prefix='sq_vid_')
    try:
        vfile = os.path.join(td, 'v.m4s')
        afile = os.path.join(td, 'a.m4s')
        _curl_download(video['baseUrl'], vfile, bvid)
        _curl_download(audio['baseUrl'], afile, bvid)
        if os.path.getsize(vfile) < 1000 or os.path.getsize(afile) < 1000:
            raise ValueError('视频/音频下载失败')
        tmp_out = os.path.join(td, 'merged.mp4')
        subprocess.run(
            ['ffmpeg', '-y', '-loglevel', 'error', '-i', vfile, '-i', afile,
             '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', tmp_out],
            check=True,
        )
        final = VIDEO_CACHE / f'{bvid}.mp4.tmp'
        import shutil
        shutil.copyfile(tmp_out, str(final))
        os.replace(str(final), str(path))
    finally:
        import shutil
        shutil.rmtree(td, ignore_errors=True)
    return path


def _normalize_word(w):
    """规范化单词用于比对：小写、去标点。"""
    import string
    return w.lower().strip().strip(string.punctuation + '“”‘’').strip()


def compare_spoken_to_target(spoken, target_text, duration=None, engine_label='faster-whisper (词级，零成本)', transcript=None):
    """把「听到的词序列」与目标句逐词比对，生成绿红着色 + 四维评分。

    spoken: [{'w','start','end','prob'}, ...]，来自 whisper 或腾讯云 ASR。
    本地评测与云端评测共用此函数，保证网页版 / App 版分析结果一致。
    """
    import difflib
    target_words = [_normalize_word(w) for w in target_text.split() if _normalize_word(w)]
    heard_words = [x['w'] for x in spoken]

    # SequenceMatcher 对齐：标记目标句每个词是否读对
    sm = difflib.SequenceMatcher(None, target_words, heard_words, autojunk=False)
    word_results = []
    matched = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1):
                hw = spoken[j1 + k] if j1 + k < len(spoken) else {}
                prob = hw.get('prob', 0.5)
                word_results.append({
                    'w': target_words[i1 + k], 'ok': True, 'heard': heard_words[j1 + k] if j1 + k < len(heard_words) else '',
                    'score': int(round(55 + prob * 45)), 'status': 'ok',
                    'start': hw.get('start'), 'end': hw.get('end'),
                })
                matched += 1
        elif tag == 'replace':
            for k in range(i2 - i1):
                hw = spoken[j1 + k] if j1 + k < len(spoken) else {}
                prob = hw.get('prob', 0.5)
                word_results.append({
                    'w': target_words[i1 + k], 'ok': False, 'heard': heard_words[j1 + k] if j1 + k < len(heard_words) else '',
                    'score': int(round(prob * 40)), 'status': 'wrong',
                    'start': hw.get('start'), 'end': hw.get('end'),
                })
        elif tag == 'delete':
            for k in range(i2 - i1):
                word_results.append({
                    'w': target_words[i1 + k], 'ok': False, 'heard': '',
                    'score': 0, 'status': 'miss', 'start': None, 'end': None,
                })
        # insert: 多读的词忽略

    total_target = max(len(target_words), 1)
    accuracy = int(round(matched / total_target * 100))
    completeness = int(round(min(len(heard_words), len(target_words)) / total_target * 100))
    # 流利度：以识别出的词数与录音时长估算语速，接近正常语速(约 2.5 词/秒)得高分
    d = duration if duration is not None else os.environ.get('_assess_dur', '2')
    try:
        dur = max(float(d), 0.5)
    except Exception:
        dur = 2
    wps = len(heard_words) / dur
    fluency = int(round(max(40, min(100, 100 - abs(wps - 2.5) * 18))))
    overall = int(round(accuracy * 0.5 + completeness * 0.3 + fluency * 0.2))

    return {
        'transcript': transcript if transcript is not None else ' '.join(heard_words),
        'words': word_results,
        'overall': overall,
        'accuracy': accuracy,
        'fluency': fluency,
        'completeness': completeness,
        'engine': engine_label,
    }


def assess_pronunciation(wav_path, target_text):
    """零成本词级发音评测：faster-whisper 转写用户录音 -> 与目标句逐词比对。"""
    model = get_model()
    segments, _ = model.transcribe(
        wav_path, beam_size=5, language='en', vad_filter=False,
        word_timestamps=True,
    )
    # segments 是生成器：必须在同一次遍历里同时收集整句文本和词级时间戳
    transcript_parts = []
    spoken = []
    for seg in segments:
        transcript_parts.append(seg.text)
        for w in (getattr(seg, 'words', None) or []):
            token = _normalize_word(w.word)
            if not token:
                continue
            spoken.append({
                'w': token,
                'start': round(float(getattr(w, 'start', 0) or 0), 3),
                'end': round(float(getattr(w, 'end', 0) or 0), 3),
                'prob': float(getattr(w, 'probability', 0.5) or 0.5),
            })
    transcript = ''.join(transcript_parts).strip()
    return compare_spoken_to_target(spoken, target_text, transcript=transcript)


def assess_pronunciation_tencent(wav_path, target_text, cfg, duration=2.0):
    """App 版云端词级评测：腾讯云一句话识别 -> 与目标句逐词比对。

    凭证来自用户在 App 内 API 设置界面填入的配置，仅在服务端用于签名，不落前端代码。
    腾讯云 SentenceRecognition 返回整句文本；词级时间戳用等分估算（tencent ASR 词级
    时间戳需单独开通），后再走同一套 difflib 比对，保证与网页版着色一致。
    """
    import base64
    import hashlib
    import hmac
    import time
    from datetime import datetime, timezone

    secret_id = cfg.get('secretId', '')
    secret_key = cfg.get('secretKey', '')
    region = cfg.get('region') or 'ap-guangzhou'
    engine = cfg.get('engineModel') or '16k_en'

    # 读 wav -> base64
    with open(wav_path, 'rb') as f:
        audio_b64 = base64.b64encode(f.read()).decode('ascii')

    # ---- TC3-HMAC-SHA256 签名（腾讯云通用签名 v3）----
    service = 'asr'
    host = 'asr.tencentcloudapi.com'
    endpoint = 'https://' + host
    action = 'SentenceRecognition'
    version = '2019-08-23'
    ts = int(time.time())
    date = datetime.fromtimestamp(ts, timezone.utc).strftime('%Y-%m-%d')

    payload_obj = {
        'EngineModelType': engine,
        'VoiceFormat': 'wav',
        'Length': int(duration * 1000),
        'Audio': audio_b64,
        'SourceType': 1,
    }
    if cfg.get('appId'):
        try:
            payload_obj['AppId'] = int(cfg['appId'])
        except Exception:
            pass
    payload = json.dumps(payload_obj, separators=(',', ':'))

    def sha256_hex(msg):
        return hashlib.sha256(msg).hexdigest()

    def hmac_sha256(key, msg):
        return hmac.new(key, msg.encode('utf-8'), hashlib.sha256).digest()

    http_method = 'POST'
    canonical_uri = '/'
    canonical_query = ''
    canonical_headers = f'content-type:application/json; charset=utf-8\nhost:{host}\n'
    signed_headers = 'content-type;host'
    hashed_request_payload = sha256_hex(payload.encode('utf-8'))
    canonical_request = '\n'.join([
        http_method, canonical_uri, canonical_query, canonical_headers,
        signed_headers, hashed_request_payload,
    ])
    credential_scope = f'{date}/{service}/tc3_request'
    hashed_canonical_request = sha256_hex(canonical_request.encode('utf-8'))
    string_to_sign = '\n'.join([
        'TC3-HMAC-SHA256', str(ts), credential_scope, hashed_canonical_request,
    ])
    secret_date = hmac_sha256(('TC3' + secret_key).encode('utf-8'), date)
    secret_service = hmac_sha256(secret_date, service)
    secret_signing = hmac_sha256(secret_service, 'tc3_request')
    signature = hmac.new(secret_signing, string_to_sign.encode('utf-8'), hashlib.sha256).hexdigest()
    authorization = (
        f'TC3-HMAC-SHA256 Credential={secret_id}/{credential_scope}, '
        f'SignedHeaders={signed_headers}, Signature={signature}'
    )
    headers = {
        'Authorization': authorization,
        'Content-Type': 'application/json; charset=utf-8',
        'Host': host,
        'X-TC-Action': action,
        'X-TC-Version': version,
        'X-TC-Timestamp': str(ts),
        'X-TC-Region': region,
    }
    import urllib.request
    req = urllib.request.Request(endpoint, data=payload.encode('utf-8'), headers=headers, method='POST')
    with urllib.request.urlopen(req, timeout=30) as r:
        resp = json.loads(r.read().decode('utf-8'))
    resp_obj = resp.get('Response', resp) if isinstance(resp, dict) else {}
    if 'Error' in resp_obj:
        err = resp_obj['Error']
        raise ValueError(f"腾讯云 ASR 错误：{err.get('Code')} {err.get('Message')}")
    transcript = (resp_obj.get('Text') or '').strip()

    # 词级时间戳：腾讯云一句话识别不返回逐词时间，按词数在时长内等分估算法
    words_raw = [w for w in transcript.split() if w]
    n = max(len(words_raw), 1)
    spoken = [{
        'w': _normalize_word(w),
        'start': round(duration * i / n, 3),
        'end': round(duration * (i + 1) / n, 3),
        'prob': 0.95,
    } for i, w in enumerate(words_raw) if _normalize_word(w)]
    return compare_spoken_to_target(
        spoken, target_text, duration=duration, transcript=transcript,
        engine_label='腾讯云 ASR (App 云端)',
    )


class AssessRequest(BaseModel):
    target: str
    audio_b64: str = ''
    duration: float = 2.0
    cloud: dict | None = None   # App 版腾讯云凭证配置；为 None 时走本地 whisper


def assess_from_base64(req: 'AssessRequest'):
    """接收 base64 编码的音频（WebM/WAV），转 16k wav 后评测。"""
    import base64
    td = None
    try:
        if not req.audio_b64:
            # 无录音（如权限被拒）：返回基于目标句的占位结果，前端提示
            return {'transcript': '', 'words': [{'w': _normalize_word(w), 'ok': False, 'heard': '', 'score': 0, 'status': 'miss', 'start': None, 'end': None} for w in req.target.split()],
                    'overall': 0, 'accuracy': 0, 'fluency': 0, 'completeness': 0,
                    'engine': 'no-audio', 'notice': '未获取到录音'}
        raw = base64.b64decode(req.audio_b64)
        td = tempfile.mkdtemp(prefix='sq_assess_')
        src = os.path.join(td, 'voice.webm')
        wav = os.path.join(td, 'voice.wav')
        with open(src, 'wb') as f:
            f.write(raw)
        subprocess.run(
            ['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-ac', '1', '-ar', '16000', wav],
            check=True,
        )
        os.environ['_assess_dur'] = str(req.duration or 2)
        # App 版：凭证齐全则走腾讯云 ASR，否则本地 whisper；网页版不传 cloud，恒走本地。
        if req.cloud and req.cloud.get('secretId') and req.cloud.get('secretKey') and req.cloud.get('appId'):
            result = assess_pronunciation_tencent(wav, req.target, req.cloud, req.duration or 2)
        else:
            result = assess_pronunciation(wav, req.target)
        result['duration'] = req.duration
        return result
    except Exception as e:
        raise ValueError(f'评测失败：{e}')
    finally:
        if td:
            import shutil
            shutil.rmtree(td, ignore_errors=True)


if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host='0.0.0.0', port=int(os.environ.get('PORT', 8000)))
