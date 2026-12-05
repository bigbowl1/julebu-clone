import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ChevronLeft, Sparkles, Wand2, Scissors, Trash2, CheckSquare, Search,
  Play, Pause, Volume2, Expand, ZoomIn, ZoomOut, Maximize2, RotateCcw,
  Loader2, X, MoreHorizontal, Save, Eye, GripVertical, Plus, Languages,
} from 'lucide-react'
import { Button, Progress, AiBadge, Modal, useToast } from '../components/UI'
import { useStore } from '../store'
import { generateExplanation, analyzeGrammar } from '../ai'

export default function CourseEditor() {
  const { packId, courseId } = useParams()
  const { packs, updatePack, spendDiamonds } = useStore()
  const [sentences, setSentences] = useState([])
  const [selected, setSelected] = useState([])
  const [multiMode, setMultiMode] = useState(false)
  const [search, setSearch] = useState('')
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [zoom, setZoom] = useState(25)
  const [saved, setSaved] = useState(true)
  const [modal, setModal] = useState(null) // {type, idx, title, content}
  const [processing, setProcessing] = useState(false)
  const toast = useToast()
  const navigate = useNavigate()

  const pack = packs.find((p) => p.id === packId)
  const course = pack?.courses?.find((c) => c.id === courseId)

  useEffect(() => { if (course) setSentences(course.sentences || []) }, [courseId])

  if (!course) return <div className="text-center py-20 text-slate-400">课程不存在</div>

  const save = () => {
    updatePack(packId, { courses: pack.courses.map((c) => c.id === courseId ? { ...c, sentences } : c) })
    setSaved(true); toast('已保存', 'success')
  }

  const editSentence = (idx, field, value) => {
    setSentences((s) => s.map((x, i) => i === idx ? { ...x, [field]: value } : x))
    setSaved(false)
  }

  const doExplain = async (onlySelected) => {
    const targets = onlySelected && selected.length ? selected : sentences.map((_, i) => i)
    if (!spendDiamonds(targets.length * 2)) return toast('钻石不足', 'error')
    setProcessing(true); setModal({ title: 'AI 正在生成讲解…', content: '' })
    for (let i = 0; i < targets.length; i++) {
      const idx = targets[i]
      const exp = await generateExplanation(sentences[idx], (p) => setModal({ title: `正在生成第 ${i + 1}/${targets.length} 句讲解…`, content: `${p}%` }))
      setSentences((s) => s.map((x, j) => j === idx ? { ...x, explanation: exp } : x))
    }
    setProcessing(false); setSaved(false); setModal(null); toast('讲解生成完成', 'success')
  }

  const doGrammar = async (onlySelected) => {
    const targets = onlySelected && selected.length ? selected : sentences.map((_, i) => i)
    if (!spendDiamonds(targets.length)) return toast('钻石不足', 'error')
    setProcessing(true); setModal({ title: 'AI 正在分析成分…', content: '' })
    for (let i = 0; i < targets.length; i++) {
      const idx = targets[i]
      const g = await analyzeGrammar(sentences[idx], (p) => setModal({ title: `正在分析第 ${i + 1}/${targets.length} 句…`, content: `${p}%` }))
      setSentences((s) => s.map((x, j) => j === idx ? { ...x, grammar: g } : x))
    }
    setProcessing(false); setSaved(false); setModal(null); toast('成分分析完成', 'success')
  }

  const doProcess = () => {
    if (sentences.every((s) => s.words?.length)) return toast('所有句子都已加工完毕，无需重复操作', 'info')
    setProcessing(true); setModal({ title: 'AI 正在加工句子…', content: '正在拆分语块、解析单词…' })
    setTimeout(() => {
      setSentences((s) => s.map((x) => ({ ...x, words: x.words?.length ? x.words : x.en.split(/\s+/).slice(0, 12).map((w) => ({ w: w.replace(/[^a-zA-Z]/g, ''), ph: '/' + w.toLowerCase().replace(/[^a-z]/g, '').slice(0, 5) + '/', zh: w, pos: '单词' })) })))
      setProcessing(false); setModal(null); setSaved(false); toast('加工完成', 'success')
    }, 1500)
  }

  const toggleSelect = (idx) => setSelected((s) => s.includes(idx) ? s.filter((x) => x !== idx) : [...s, idx])
  const deleteSelected = () => { setSentences((s) => s.filter((_, i) => !selected.includes(i))); setSelected([]); setSaved(false); toast('已删除', 'success') }

  const filtered = sentences.map((s, i) => ({ ...s, _idx: i })).filter((s) => !search || s.en.toLowerCase().includes(search.toLowerCase()) || s.zh.includes(search))

  return (
    <div className="-mx-4 md:-mx-8 -my-4 md:-my-8 min-h-[calc(100vh-8rem)] flex flex-col">
      {/* 顶部工具栏 */}
      <div className="bg-ink-850 border-b border-white/5 px-4 md:px-6 py-3 flex flex-wrap items-center gap-2">
        <button onClick={() => navigate(`/editor/packs/${packId}`)} className="p-2 rounded-lg hover:bg-white/5 text-slate-400"><ChevronLeft size={20} /></button>
        <div className="mr-2 min-w-0"><div className="text-sm font-semibold truncate max-w-[200px]">{course.title}</div><div className="text-[11px] text-slate-500">练习数 {sentences.length * 11}</div></div>
        <div className="h-6 w-px bg-white/10 mx-1" />
        <button onClick={doProcess} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm bg-brand-500/15 text-brand-300 hover:bg-brand-500/25"><Wand2 size={15} /> 加工</button>
        <button onClick={() => setModal({ type: 'explain-confirm', title: '确认生成全部讲解', content: '' })} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm hover:bg-white/5 text-slate-300"><Sparkles size={15} /> 生成讲解</button>
        <button onClick={() => setModal({ type: 'grammar-confirm', title: '确认批量成分分析', content: '' })} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm hover:bg-white/5 text-slate-300"><Scissors size={15} /> 成分分析</button>
        <button onClick={deleteSelected} disabled={!selected.length} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm hover:bg-white/5 text-slate-400 disabled:opacity-40"><Trash2 size={15} /> 删除</button>
        <button onClick={() => setMultiMode(!multiMode)} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm ${multiMode ? 'bg-brand-500/20 text-brand-300' : 'hover:bg-white/5 text-slate-400'}`}><CheckSquare size={15} /> 多选</button>
        <div className="flex-1" />
        <span className={`text-xs ${saved ? 'text-emerald-400' : 'text-amber-400'}`}>{saved ? '已保存' : '未保存'}</span>
        <Button size="sm" onClick={save} disabled={saved}><Save size={14} /> 保存</Button>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* 左侧：句子列表 */}
        <div className="w-full lg:w-1/2 flex flex-col border-b lg:border-b-0 lg:border-r border-white/5">
          <div className="p-3 border-b border-white/5 flex items-center gap-2">
            <div className="relative flex-1"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索英文或中文内容..." className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm placeholder-slate-600 outline-none focus:border-brand-500" /></div>
            <button className="p-2 rounded-lg bg-white/5 text-slate-400"><MoreHorizontal size={17} /></button>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[50vh] lg:max-h-none">
            {filtered.map((s) => (
              <div key={s._idx} className={`p-4 border-b border-white/5 hover:bg-white/[.02] group ${selected.includes(s._idx) ? 'bg-brand-500/10' : ''}`}>
                <div className="flex items-start gap-3">
                  {multiMode && <input type="checkbox" checked={selected.includes(s._idx)} onChange={() => toggleSelect(s._idx)} className="accent-brand-500 mt-1" />}
                  <span className="text-xs text-slate-500 mt-1 w-5 flex-shrink-0">{s._idx + 1}</span>
                  <div className="flex-1 min-w-0">
                    <input value={s.en} onChange={(e) => editSentence(s._idx, 'en', e.target.value)} className="w-full bg-transparent text-sm text-slate-100 outline-none focus:bg-white/5 rounded px-1 -mx-1" />
                    <input value={s.zh} onChange={(e) => editSentence(s._idx, 'zh', e.target.value)} className="w-full bg-transparent text-xs text-slate-500 outline-none focus:bg-white/5 rounded px-1 -mx-1 mt-1" />
                    {s.explanation && <div className="mt-2 p-2 rounded-lg bg-brand-500/5 border border-brand-500/10 text-[11px] text-slate-400 line-clamp-2 flex items-start gap-1"><AiBadge /> {s.explanation.slice(0, 80)}…</div>}
                    {s.grammar && <div className="mt-2 flex flex-wrap gap-1">{Object.entries(s.grammar).filter(([k]) => k !== 'parts').slice(0, 4).map(([k, v]) => <span key={k} className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400">{k}: {String(v).slice(0, 20)}</span>)}</div>}
                    <div className="flex gap-1 mt-2 opacity-0 group-hover:opacity-100 transition">
                      <button onClick={() => doExplain(true) || setSelected([s._idx])} title="生成讲解" className="p-1.5 rounded hover:bg-white/10 text-brand-300"><Sparkles size={13} /></button>
                      <button onClick={() => { setSelected([s._idx]); setTimeout(() => doGrammar(true), 50) }} title="成分分析" className="p-1.5 rounded hover:bg-white/10 text-emerald-300"><Scissors size={13} /></button>
                      <button title="裁剪语块" className="p-1.5 rounded hover:bg-white/10 text-slate-400"><GripVertical size={13} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧：视频播放器 + 时间轴 */}
        <div className="w-full lg:w-1/2 flex flex-col bg-ink-900">
          <div className="aspect-video bg-black m-4 rounded-xl flex items-center justify-center relative overflow-hidden flex-shrink-0">
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 40% 40%, #7c3aed, transparent 55%)' }} />
            <button onClick={() => setPlaying(!playing)} className="relative z-10 w-16 h-16 rounded-full bg-white/15 backdrop-blur flex items-center justify-center text-white hover:bg-white/25">{playing ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" className="ml-1" />}</button>
            <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3 text-white text-xs">
              <span>00:00:00,000 / 00:06:34,577</span>
            </div>
          </div>
          <div className="px-4 pb-4 flex items-center gap-2 flex-wrap">
            <button onClick={() => setSpeed(speed === 1 ? 1.5 : speed === 1.5 ? 0.75 : 1)} className="px-3 py-1.5 rounded-lg bg-white/5 text-sm">{speed}x</button>
            <button title="按播放头裁剪当前语块" className="p-2 rounded-lg bg-white/5 text-slate-400"><Scissors size={16} /></button>
            <button title="展开播放器" className="p-2 rounded-lg bg-white/5 text-slate-400"><Expand size={16} /></button>
            <div className="flex-1" />
            <button title="缩小时间轴" onClick={() => setZoom(Math.max(10, zoom - 5))} className="p-2 rounded-lg bg-white/5 text-slate-400"><ZoomOut size={16} /></button>
            <span className="text-xs text-slate-500">{zoom}%</span>
            <button title="放大时间轴" onClick={() => setZoom(Math.min(100, zoom + 5))} className="p-2 rounded-lg bg-white/5 text-slate-400"><ZoomIn size={16} /></button>
            <button title="适配时间轴" onClick={() => setZoom(25)} className="p-2 rounded-lg bg-white/5 text-slate-400"><Maximize2 size={16} /></button>
          </div>
          {/* 时间轴 */}
          <div className="mx-4 mb-4 p-3 rounded-xl bg-ink-850 border border-white/5 overflow-x-auto">
            <div className="flex items-center gap-1 h-12" style={{ width: `${zoom * 4}%`, minWidth: '100%' }}>
              {sentences.slice(0, 20).map((s, i) => <div key={i} className="h-8 rounded bg-brand-500/30 border border-brand-500/40 flex items-center px-1.5 text-[10px] text-brand-200 truncate flex-shrink-0" style={{ flex: 1 }} title={s.en}>{s.en.slice(0, 12)}</div>)}
            </div>
            <div className="flex justify-between text-[10px] text-slate-600 mt-1"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span></div>
          </div>
        </div>
      </div>

      {/* 处理中弹窗 */}
      <Modal open={!!modal} onClose={() => !processing && setModal(null)} title={modal?.title} dark>
        {modal?.type === 'explain-confirm' || modal?.type === 'grammar-confirm' ? (
          <div className="space-y-4 text-sm text-white/70">
            <p>{modal.type === 'explain-confirm' ? '此操作将为所有未生成讲解的句子生成详细内容，需要消耗钻石。' : '此操作将为所有未分析的完整句子生成语法成分解析（主语、谓语、宾语等），需要消耗钻石。'}</p>
            <p>处理会在每句话上独立进行，期间可以继续编辑其他内容。确认后不可撤销。</p>
            <div className="flex gap-2"><Button variant="dark" className="flex-1" onClick={() => setModal(null)}>取消</Button><Button className="flex-1" onClick={() => { const t = modal.type; setModal(null); t === 'explain-confirm' ? doExplain(false) : doGrammar(false) }}>确认</Button></div>
          </div>
        ) : <div className="py-6 text-center"><Loader2 size={36} className="animate-spin text-brand-400 mx-auto mb-4" /><p className="text-sm text-white/70">{modal?.content || '处理中…'}</p></div>}
      </Modal>
    </div>
  )
}
