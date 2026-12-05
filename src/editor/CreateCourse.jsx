import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FileText, Mic, Music, Video, Image, Link2, Layers, Sparkles, Check, Loader2, ArrowRight, Upload } from 'lucide-react'
import { Button, Progress, AiBadge, useToast } from '../components/UI'
import { useStore } from '../store'
import { importFromUrl, splitText, recognizeImage, fetchCollection } from '../ai'

const TYPES = [
  { key: 'text', icon: FileText, label: '文本课程', desc: '输入文本，智能生成课程', color: 'from-violet-500 to-purple-600' },
  { key: 'audio', icon: Mic, label: '音频课程', desc: '上传任意音频文件，定制专属练习', color: 'from-blue-500 to-indigo-600' },
  { key: 'music', icon: Music, label: '音乐课程', desc: '上传歌曲，边听音乐边学习', color: 'from-pink-500 to-rose-600' },
  { key: 'video', icon: Video, label: '视频课程', desc: '上传视频，边看视频边学习', color: 'from-emerald-500 to-teal-600' },
  { key: 'picture', icon: Image, label: '看图学词', desc: '上传一张图，自动识别物体做成词汇课', color: 'from-amber-500 to-orange-600' },
]

export default function CreateCourse({ packId: packIdProp, onDone }) {
  const { packId: routePackId } = useParams()
  const packId = packIdProp || routePackId
  const [tab, setTab] = useState('local')
  const [type, setType] = useState('text')
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [text, setText] = useState('')
  const [url, setUrl] = useState('')
  const [stage, setStage] = useState(null)
  const [importing, setImporting] = useState(false)
  const [stages, setStages] = useState([])
  // 合集批量导入
  const [collUrl, setCollUrl] = useState('')
  const [collData, setCollData] = useState(null)
  const [collSelected, setCollSelected] = useState([])
  const [parsing, setParsing] = useState(false)
  const [batch, setBatch] = useState({ active: false, done: 0, total: 0, current: '' })
  const { addPack, packs, updatePack } = useStore()
  const toast = useToast()
  const navigate = useNavigate()

  const startLocal = async () => {
    if (!title.trim()) return toast('请输入标题', 'error')
    let sentences = []
    if (type === 'text') {
      const content = text.trim() || 'It looks so simple from the outside. You sit in the aircraft and the lights are on.'
      sentences = await splitText(content)
    } else if (type === 'picture') {
      const objs = await recognizeImage()
      sentences = objs.map((o, i) => ({ id: 'pic_' + i, start: i * 3, end: i * 3 + 3, en: `This is a ${o.word}.`, zh: `这是一个${o.zh}。`, words: [{ w: o.word, ph: o.ph, zh: o.zh, pos: '名词' }], grammar: {}, explanation: '' }))
    } else {
      sentences = []
    }
    const pack = packs.find((p) => p.id === packId)
    const course = { id: 'course_' + Date.now(), title, type, desc, published: false, sentences, source: '' }
    if (pack) updatePack(packId, { courses: [...pack.courses, course] })
    else addPack({ id: 'pack_' + Date.now(), title: title + ' 课程包', desc: '', createdAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10), published: false, courses: [course] })
    toast('课程已创建', 'success')
    if (onDone) onDone()
    else navigate(`/editor/packs/${packId}`)
  }

  const startImport = async () => {
    if (!url.trim()) return toast('请输入视频链接', 'error')
    if (!/bilibili|douyin/i.test(url)) return toast('目前支持 B站/抖音链接', 'error')
    setImporting(true)
    setStages([
      { key: 'download', label: '下载视频', status: 'pending' },
      { key: 'asr', label: '识别字幕', status: 'pending' },
      { key: 'split', label: 'AI 智能拆分', status: 'pending' },
      { key: 'create', label: '创建课程', status: 'pending' },
    ])
    const result = await importFromUrl(url, ({ stage, status, percent }) => {
      setStages((prev) => prev.map((s) => s.key === stage ? { ...s, status, percent } : s))
    })
    if (!result.recognized || !result.sentences?.length) {
      setImporting(false)
      toast(result.notice || '未能识别该视频的字幕，请尝试内置示例视频或配置识别服务', 'error')
      return
    }
    const pack = packs.find((p) => p.id === packId)
    const course = { id: 'course_' + Date.now(), title: result.title, type: 'video', desc: '', published: false, sentences: result.sentences, source: url, duration: result.duration, engine: result.engine }
    if (pack) updatePack(packId, { courses: [...pack.courses, course] })
    else addPack({ id: 'pack_' + Date.now(), title: '导入课程包', desc: '', createdAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10), published: false, courses: [course] })
    setImporting(false)
    toast('导入完成！课程已创建', 'success')
    setTimeout(() => {
      if (onDone) onDone()
      else navigate(`/editor/packs/${packId}`)
    }, 800)
  }

  // 解析合集链接，列出可勾选的视频
  const parseCollection = async () => {
    if (!collUrl.trim()) return toast('请输入合集链接', 'error')
    setParsing(true)
    setCollData(null)
    const data = await fetchCollection(collUrl.trim())
    setParsing(false)
    if (!data || !data.videos?.length) return toast('解析失败，请输入 B站合集或视频链接', 'error')
    setCollData(data)
    setCollSelected(data.videos.map((v) => v.bvid)) // 默认全选
    if (data.single) toast('这是一个单独视频，不是合集', 'info')
  }

  // 批量导入合集：逐集识别，最后统一创建一个课程包（每集一门课）
  const startBatchImport = async () => {
    const picked = (collData?.videos || []).filter((v) => collSelected.includes(v.bvid))
    if (!picked.length) return toast('请至少选择一集', 'error')
    setBatch({ active: true, done: 0, total: picked.length, current: '' })
    const courses = []
    let ok = 0
    for (const v of picked) {
      setBatch((b) => ({ ...b, current: v.title }))
      const src = `https://www.bilibili.com/video/${v.bvid}`
      const result = await importFromUrl(src)
      if (result.recognized && result.sentences?.length) {
        courses.push({
          id: 'course_' + Date.now() + '_' + v.bvid,
          title: result.title || v.title,
          type: 'video', desc: '', published: false,
          sentences: result.sentences, source: src,
          duration: result.duration || '', engine: result.engine,
        })
        ok++
      }
      setBatch((b) => ({ ...b, done: b.done + 1 }))
    }
    setBatch({ active: false, done: 0, total: 0, current: '' })
    if (!courses.length) return toast('未能识别任何视频，请稍后重试', 'error')
    const packName = collData.collection || '批量导入课程包'
    const pack = packs.find((p) => p.id === packId)
    if (pack) {
      updatePack(packId, { courses: [...pack.courses, ...courses] })
    } else {
      addPack({
        id: 'pack_' + Date.now(), title: packName,
        desc: `批量导入 ${courses.length} 集`,
        createdAt: new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
        published: false, courses,
      })
    }
    toast(`已导入 ${ok}/${picked.length} 集`, 'success')
    setTimeout(() => {
      if (onDone) onDone()
      else navigate(packId ? `/editor/packs/${packId}` : '/editor/packs')
    }, 800)
  }

  const overall = stages.length ? Math.round(stages.reduce((s, x) => s + (x.percent || 0), 0) / stages.length) : 0

  return (
    <div>
      {batch.active ? (
        <div className="py-6">
          <div className="text-center mb-6"><div className="w-14 h-14 rounded-2xl bg-brand-500/20 text-brand-300 flex items-center justify-center mx-auto mb-3"><Loader2 size={28} className="animate-spin" /></div><h3 className="font-bold text-lg">批量导入中…</h3><p className="text-sm text-slate-400 mt-1">正在逐集识别字幕，首集较慢，请耐心等待</p></div>
          <div className="mb-4 flex items-center justify-between text-sm"><span className="text-slate-400">已完成 {batch.done} / {batch.total} 集</span><span className="text-brand-300 font-semibold">{Math.round(batch.done / batch.total * 100)}%</span></div>
          <div className="mb-6"><Progress value={Math.round(batch.done / batch.total * 100)} color="bg-brand-500" striped /></div>
          <div className="p-3 rounded-xl bg-white/5 flex items-center gap-3"><Loader2 size={16} className="animate-spin text-brand-300" /><span className="text-sm truncate">{batch.current}</span></div>
          <p className="text-xs text-slate-500 mt-4">期间可以关掉这里去做别的事，完成后会自动创建课程包。</p>
        </div>
      ) : importing ? (
        <div className="py-6">
          <div className="text-center mb-6"><div className="w-14 h-14 rounded-2xl bg-brand-500/20 text-brand-300 flex items-center justify-center mx-auto mb-3"><Loader2 size={28} className="animate-spin" /></div><h3 className="font-bold text-lg">AI 正在处理视频…</h3><p className="text-sm text-slate-400 mt-1">长视频会按主题智能拆分为多节课，约 2-3 分钟</p></div>
          <div className="mb-6"><Progress value={overall} color="bg-brand-500" striped /></div>
          <div className="space-y-2">
            {stages.map((s) => <div key={s.key} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center ${s.status === 'done' ? 'bg-emerald-500 text-white' : s.status === 'processing' ? 'bg-brand-500 text-white' : 'bg-white/10 text-slate-500'}`}>{s.status === 'done' ? <Check size={15} /> : s.status === 'processing' ? <Loader2 size={15} className="animate-spin" /> : <span className="text-xs">{stages.indexOf(s) + 1}</span>}</div>
              <span className="text-sm flex-1">{s.label}</span>
              <span className={`text-xs ${s.status === 'done' ? 'text-emerald-400' : s.status === 'processing' ? 'text-brand-300' : 'text-slate-500'}`}>{s.status === 'done' ? '已完成' : s.status === 'processing' ? `${s.percent || 0}%` : '未开始'}</span>
            </div>)}
          </div>
          <p className="text-xs text-slate-500 mt-4">期间你可以关掉这里去做别的事，列表会显示进度。</p>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex gap-6 border-b border-white/10 mb-6">
            <button onClick={() => setTab('local')} className={`pb-3 text-sm font-semibold border-b-2 -mb-px ${tab === 'local' ? 'border-brand-500 text-white' : 'border-transparent text-slate-400'}`}>本地创建</button>
            <button onClick={() => setTab('url')} className={`pb-3 text-sm font-semibold border-b-2 -mb-px flex items-center gap-1.5 ${tab === 'url' ? 'border-brand-500 text-white' : 'border-transparent text-slate-400'}`}><Link2 size={14} /> 从 URL 导入</button>
            <button onClick={() => setTab('collection')} className={`pb-3 text-sm font-semibold border-b-2 -mb-px flex items-center gap-1.5 ${tab === 'collection' ? 'border-brand-500 text-white' : 'border-transparent text-slate-400'}`}><Layers size={14} /> 从合集导入</button>
          </div>

          {tab === 'local' ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-400">填写标题、描述并选择课程类型</p>
              <div><label className="text-xs text-slate-400">标题</label><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="输入标题" maxLength={50} className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 outline-none focus:border-brand-500 text-sm" /><div className="text-right text-[10px] text-slate-600 mt-1">{title.length} / 50</div></div>
              <div><label className="text-xs text-slate-400">描述</label><textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="输入详情..." className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 outline-none focus:border-brand-500 text-sm h-20 resize-none" /></div>
              <div>
                <label className="text-xs text-slate-400 mb-2 block">课程类型</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TYPES.map((t) => <button key={t.key} onClick={() => setType(t.key)} className={`p-3 rounded-xl border text-left transition ${type === t.key ? 'border-brand-500 bg-brand-500/10' : 'border-white/10 hover:border-white/20 bg-white/[.02]'}`}>
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${t.color} text-white flex items-center justify-center mb-2`}><t.icon size={16} /></div>
                    <div className="text-sm font-semibold">{t.label}</div><div className="text-[10px] text-slate-500 mt-0.5">{t.desc}</div>
                  </button>)}
                </div>
              </div>
              {type === 'text' && <div><label className="text-xs text-slate-400">文本内容（AI 将智能拆分为句子）</label><textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="粘贴文章、词表或输入文本..." className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 outline-none focus:border-brand-500 text-sm h-28 resize-none" /></div>}
              {['audio', 'music', 'video', 'picture'].includes(type) && <button className="w-full py-8 rounded-xl border-2 border-dashed border-white/10 hover:border-brand-500/50 text-slate-500 hover:text-brand-300 transition flex flex-col items-center gap-2"><Upload size={24} /><span className="text-sm">点击上传{type === 'picture' ? '图片' : type === 'video' ? '视频' : '音频'}文件</span></button>}
              <p className="text-xs text-slate-500">音频/音乐/视频会进入导入流程，视频可能按内容生成多节课程。</p>
              <Button className="w-full" onClick={startLocal}><Sparkles size={16} /> 创建{type === 'text' ? '并智能拆分' : '课程'}</Button>
            </div>
          ) : tab === 'url' ? (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">视频链接</label>
                <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="粘贴 B站/抖音视频链接…" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 outline-none focus:border-brand-500 text-sm" />
                <p className="text-[11px] text-slate-500 mt-2">目前支持 bilibili.com/video · douyin.com/video</p>
              </div>
              <div className="p-4 rounded-xl bg-brand-500/5 border border-brand-500/20">
                <div className="flex items-center gap-2 text-sm font-semibold text-brand-300 mb-2"><AiBadge /> AI 自动处理流程</div>
                <div className="flex flex-wrap gap-2 text-xs text-slate-400">{['下载视频', '识别字幕', 'AI 智能拆分', '创建课程'].map((s, i) => <span key={s} className="px-2 py-1 rounded-lg bg-white/5">{i + 1}. {s}</span>)}</div>
              </div>
              <div className="text-xs text-slate-500 space-y-1.5">
                <p>• 长视频会按主题智能拆分为多节课，整个过程约 2-3 分钟</p>
                <p>• 单个视频下载后最大 200MB（B站默认最高 720P）</p>
                <p>• B站/抖音公开视频可直接导入；需要更高清晰度可安装浏览器插件</p>
              </div>
              <Button className="w-full" onClick={startImport} disabled={!url.trim()}><Sparkles size={16} /> 开始导入</Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">合集链接</label>
                <div className="flex gap-2">
                  <input value={collUrl} onChange={(e) => setCollUrl(e.target.value)} placeholder="粘贴 B站合集链接或短链（如 bili2233.cn/xxx）…" className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 outline-none focus:border-brand-500 text-sm" />
                  <Button variant="dark" onClick={parseCollection} disabled={parsing || !collUrl.trim()} className="shrink-0">{parsing ? <Loader2 size={16} className="animate-spin" /> : '解析'}</Button>
                </div>
                <p className="text-[11px] text-slate-500 mt-2">支持官方合集（ugc_season）与单集链接；会自动列出合集内所有视频</p>
              </div>

              {collData && (
                <div className="p-4 rounded-xl bg-brand-500/5 border border-brand-500/20">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-sm font-semibold text-brand-300">{collData.collection || '视频列表'} · 共 {collData.videos.length} 集</div>
                    <div className="flex gap-2">
                      <button onClick={() => setCollSelected(collData.videos.map((v) => v.bvid))} className="text-xs text-slate-400 hover:text-brand-300">全选</button>
                      <button onClick={() => setCollSelected([])} className="text-xs text-slate-400 hover:text-brand-300">清空</button>
                    </div>
                  </div>
                  <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                    {collData.videos.map((v) => {
                      const on = collSelected.includes(v.bvid)
                      return (
                        <button key={v.bvid} onClick={() => setCollSelected((prev) => on ? prev.filter((b) => b !== v.bvid) : [...prev, v.bvid])} className={`w-full flex items-start gap-3 p-2.5 rounded-lg border text-left transition ${on ? 'border-brand-500/60 bg-brand-500/10' : 'border-white/10 bg-white/[.02]'}`}>
                          <span className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${on ? 'bg-brand-500 border-brand-500 text-white' : 'border-white/30'}`}>{on && <Check size={12} />}</span>
                          <span className="flex-1 min-w-0"><span className="block text-sm truncate">{v.title}</span><span className="block text-[10px] text-slate-500 mt-0.5">{v.bvid}</span></span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {collData && !collData.single && (
                <div className="text-xs text-slate-500 space-y-1.5">
                  <p>• 选中的每一集会成为课程包里的一门课，字幕/音标/讲解自动生成</p>
                  <p>• 逐集识别，首集约 1 分钟，后续走缓存更快；请保持页面打开</p>
                </div>
              )}
              <Button className="w-full" onClick={startBatchImport} disabled={!collData || collSelected.length === 0}>
                <Sparkles size={16} /> 批量导入{collSelected.length ? ` ${collSelected.length} 集` : ''}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
