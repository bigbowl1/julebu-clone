import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Play, Languages, PenLine, Mic, Route, List, Star, Settings,
  Share2, Users, Plus, Check, ChevronRight, Eye, GripVertical, X,
} from 'lucide-react'
import { Button, Modal, useToast } from '../components/UI'
import { useStore } from '../store'

// 模式定义：观看无难度档，其余有难度档
const MODE_DEFS = {
  watching: { key: 'watching', label: '观看', icon: Play, desc: '看视频，磨语感', hasDiff: false },
  speaking: { key: 'speaking', label: '口语', icon: Mic, desc: '开口说出来', hasDiff: true },
  translation: { key: 'translation', label: '中译英', icon: Languages, desc: '看中文写英文', hasDiff: true },
  spelling: { key: 'spelling', label: '听写', icon: PenLine, desc: '听音拼写', hasDiff: true },
}
const DIFFS = ['简单', '普通', '困难']
const DEFAULT_CONFIG = {
  modeOrder: ['watching', 'speaking'],
  diffs: ['简单', '普通', '困难'],
  orderBy: 'mode', // mode=逐模式深入 | diff=逐难度横扫
  onlyWhole: true,
}

// 根据配置生成关卡路线
function buildNodes(cfg) {
  const nodes = []
  const add = (modeKey, diff) => {
    const m = MODE_DEFS[modeKey]
    if (!m) return
    nodes.push({
      mode: modeKey,
      diff: m.hasDiff ? diff : '',
      label: m.label,
      icon: m.icon,
      name: m.hasDiff ? `${m.label} · ${diff}` : m.label,
    })
  }
  const noDiffModes = cfg.modeOrder.filter((k) => !MODE_DEFS[k]?.hasDiff)
  const diffModes = cfg.modeOrder.filter((k) => MODE_DEFS[k]?.hasDiff)

  if (cfg.orderBy === 'mode') {
    // 逐模式深入：先练完一个模式的所有难度，再换下一个
    cfg.modeOrder.forEach((k) => {
      const m = MODE_DEFS[k]
      if (!m) return
      if (!m.hasDiff) add(k, '')
      else cfg.diffs.forEach((d) => add(k, d))
    })
  } else {
    // 逐难度横扫：同一难度走完所有模式，再换难度（无难度档模式置顶）
    noDiffModes.forEach((k) => add(k, ''))
    cfg.diffs.forEach((d) => diffModes.forEach((k) => add(k, d)))
  }
  return nodes
}

const ROUTE_KEY = (courseId) => `route-config-${courseId}`

export default function CourseDetail() {
  const { id } = useParams()
  const { packs, saveProgress, progress } = useStore()
  const [tab, setTab] = useState('route')
  const [selected, setSelected] = useState(null)
  const [settings, setSettings] = useState(false)
  const [nodeAction, setNodeAction] = useState(null)
  const toast = useToast()
  const navigate = useNavigate()

  const pack = packs.find((p) => p.id === id) || packs[0]
  // 支持一个课程包下的多门课程：默认第一门，可切换（编辑端新建的课程也能在这里出现）
  const [courseId, setCourseId] = useState(() => pack?.courses?.[0]?.id || null)
  const course = pack?.courses?.find((c) => c.id === courseId) || pack?.courses?.[0]

  // 路线配置（持久化）
  const [config, setConfig] = useState(() => {
    try {
      const raw = localStorage.getItem(ROUTE_KEY(course?.id || 'default'))
      if (!raw) return DEFAULT_CONFIG
      const saved = JSON.parse(raw)
      // 迁移：移除听力关卡（路线设置已不再提供听力模式）
      const order = (Array.isArray(saved.modeOrder) ? [...saved.modeOrder] : [...DEFAULT_CONFIG.modeOrder])
        .filter((k) => k !== 'listening')
      return { ...DEFAULT_CONFIG, ...saved, modeOrder: order.length ? order : [...DEFAULT_CONFIG.modeOrder] }
    } catch { return DEFAULT_CONFIG }
  })
  const [draft, setDraft] = useState(config)

  useEffect(() => {
    if (course) localStorage.setItem(ROUTE_KEY(course.id), JSON.stringify(config))
  }, [config, course])

  if (!pack || !course) return <div className="text-center py-20 text-slate-400">课程不存在</div>

  const nodes = buildNodes(config)
  const prog = progress[course.id] || {}
  const completed = prog.completedNodes || []
  const pct = nodes.length ? Math.round((completed.length / nodes.length) * 100) : 0

  const startGame = (node, sentence) => {
    navigate(`/game/${course.id}/${(sentence || course.sentences[0]).id}?mode=${node.mode}&diff=${encodeURIComponent(node.diff || '')}`)
  }

  const saveSettings = () => {
    if (!draft.modeOrder.length) { toast('至少选择一个学习模式', 'info'); return }
    if (!draft.diffs.length && draft.modeOrder.some((k) => MODE_DEFS[k]?.hasDiff)) {
      toast('请至少选择一个难度', 'info'); return
    }
    setConfig({ ...draft })
    setSettings(false)
    toast('学习路线已更新', 'success')
  }

  // 拖拽排序
  const [dragIdx, setDragIdx] = useState(null)
  const onDrop = (to) => {
    if (dragIdx === null || dragIdx === to) return
    const next = [...draft.modeOrder]
    const [m] = next.splice(dragIdx, 1)
    next.splice(to, 0, m)
    setDraft({ ...draft, modeOrder: next })
    setDragIdx(null)
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* 头部 */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6 mb-5">
        <div className="flex flex-wrap gap-2 mb-3">
          <button onClick={() => toast('已添加到主页', 'success')} className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:border-brand-300">＋ 添加到主页</button>
          <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast('分享链接已复制', 'success') }} className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:border-brand-300 flex items-center gap-1"><Share2 size={12} /> 分享</button>
          <button onClick={() => toast('已推荐给好友', 'success')} className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:border-brand-300 flex items-center gap-1"><Users size={12} /> 推荐好友</button>
        </div>
        <div className="flex flex-wrap items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-white flex items-center justify-center text-3xl flex-shrink-0">✈️</div>
          <div className="flex-1">
            <h1 className="text-xl font-extrabold text-slate-900">{course.title}</h1>
            <p className="text-sm text-slate-500 mt-1">{pack.title} · 我创建的</p>
            {/* 多课程切换：编辑端新建的课程会出现在这里 */}
            {pack.courses.length > 1 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {pack.courses.map((c) => (
                  <button key={c.id} onClick={() => setCourseId(c.id)}
                    className={`max-w-[200px] truncate px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                      c.id === course.id ? 'bg-brand-50 text-brand-600 border-brand-200' : 'bg-white text-slate-500 border-slate-200 hover:border-brand-200'
                    }`}>{c.title}</button>
                ))}
              </div>
            )}
            <div className="mt-3 flex items-center gap-3">
              <span className="text-xs text-brand-600 font-semibold">已过 {completed.length}/{nodes.length} 关 · {pct}%</span>
              <div className="flex-1 max-w-[200px] h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-brand-500 rounded-full" style={{ width: `${pct}%` }} /></div>
            </div>
          </div>
          <Button className="ml-auto shrink-0" onClick={() => setNodeAction(nodes[Math.min(completed.length, nodes.length - 1)])}><Play size={16} fill="white" /> 继续练习</Button>
        </div>
        <div className="mt-4 flex gap-2 text-xs text-slate-400"><span>学习时长：10分钟</span><span>·</span><span>最近学习：刚刚</span></div>
      </div>

      {/* 标签 */}
      <div className="flex items-center gap-1 border-b border-slate-200 mb-5">
        {[{ k: 'route', label: '学习路线', icon: Route }, { k: 'outline', label: '大纲', icon: List }, { k: 'review', label: '评价', icon: Star }].map((t) => (
          <button key={t.k} onClick={() => setTab(t.k)} className={`flex items-center gap-1.5 px-4 py-3 text-sm font-semibold border-b-2 -mb-px transition ${tab === t.k ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}><t.icon size={15} /> {t.label}</button>
        ))}
        <button onClick={() => { setDraft({ ...config }); setSettings(true) }} className="ml-auto flex items-center gap-1.5 px-3 py-3 text-sm text-slate-500 hover:text-brand-600"><Settings size={15} /> 路线设置</button>
      </div>

      {tab === 'route' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 md:p-6">
          {/* 只练整句 胶囊标签 */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setConfig({ ...config, onlyWhole: !config.onlyWhole })} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${config.onlyWhole ? 'bg-brand-50 text-brand-600 border-brand-200' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
              <Eye size={13} /> 只练整句 {config.onlyWhole ? '✓' : ''}
            </button>
            <span className="text-xs text-slate-400">共 {nodes.length} 关</span>
          </div>

          {/* 斜向折线路线 */}
          <div className="relative" style={{ height: nodes.length * 78 + 60 }}>
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
              {nodes.slice(0, -1).map((_, i) => {
                const a = nodePos(i, nodes.length)
                const b = nodePos(i + 1, nodes.length)
                const done = i < completed.length
                // 所有关卡都开放：连线统一为实线紫色，已过的更亮，未过的浅一点（不再有"未解锁"的虚线灰）
                return <line key={i} x1={`${a.x}%`} y1={a.y} x2={`${b.x}%`} y2={b.y} stroke={done ? '#a855f7' : '#c4b5fd'} strokeWidth="3" strokeLinecap="round" />
              })}
            </svg>
            {nodes.map((node, i) => {
              const pos = nodePos(i, nodes.length)
              const done = completed.includes(i)
              const current = i === completed.length
              const Icon = node.icon || Play
              return (
                <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${pos.x}%`, top: pos.y }}>
                  <button
                    onClick={() => setNodeAction(node)}
                    title={`练习：${node.name}`}
                    className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 flex items-center justify-center transition shadow-sm hover:scale-105 ${done ? 'bg-amber-400 border-amber-400 text-white' : current ? 'bg-gradient-to-br from-brand-500 to-fuchsia-500 border-brand-400 text-white' : 'bg-white border-brand-200 text-brand-500 hover:bg-brand-50'}`}
                  >
                    {done ? <Check size={26} /> : <Icon size={24} />}
                  </button>
                  <span className={`mt-1.5 text-[11px] whitespace-nowrap ${current ? 'text-brand-600 font-bold' : 'text-slate-600'}`}>{node.name}</span>
                </div>
              )
            })}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-between">
            <div><div className="font-semibold text-sm">{nodes[Math.min(completed.length, nodes.length - 1)]?.name || '观看'}</div><div className="text-xs text-slate-500 mt-1">{MODE_DEFS[nodes[Math.min(completed.length, nodes.length - 1)]?.mode]?.desc || '看视频，磨语感'}</div></div>
            <Button size="sm" onClick={() => setNodeAction(nodes[Math.min(completed.length, nodes.length - 1)])}>开始练习</Button>
          </div>
          <button onClick={() => { setDraft({ ...config }); setSettings(true) }} className="mt-4 text-xs text-brand-600 hover:underline">不想这么练？自定义学习路线</button>
        </div>
      )}

      {tab === 'outline' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="space-y-2">
            {course.sentences.map((s, i) => (
              <div key={s.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center text-sm font-semibold">{i + 1}</span>
                <div className="flex-1 min-w-0"><div className="text-sm font-medium truncate">{s.en}</div><div className="text-xs text-slate-400 truncate">{s.zh}</div></div>
                <button onClick={() => setNodeAction({ ...nodes[0], sentence: s })} className="text-brand-600 text-sm hover:underline flex items-center gap-1">练习 <ChevronRight size={14} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'review' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center text-slate-400"><Star size={40} className="mx-auto mb-3 opacity-40" />暂无评价</div>
      )}

      {/* 节点操作弹窗 */}
      <Modal open={!!nodeAction} onClose={() => setNodeAction(null)} title={nodeAction?.name || '练习'}>
        {nodeAction && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50">
              <div className="font-semibold text-sm">{course.title}</div>
              <div className="text-xs text-slate-500 mt-1">{nodeAction.name} · {MODE_DEFS[nodeAction.mode]?.desc}</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['watching', 'speaking', 'translation', 'spelling'].map((k) => {
                const m = MODE_DEFS[k]
                return <button key={k} onClick={() => setNodeAction({ ...nodeAction, mode: k })} className={`p-3 rounded-xl border text-left text-sm transition ${nodeAction.mode === k ? 'border-brand-400 bg-brand-50 text-brand-700' : 'border-slate-200 hover:border-brand-200'}`}><div className="font-semibold">{m.label}</div><div className="text-xs text-slate-400 mt-0.5">{m.desc}</div></button>
              })}
            </div>
            {MODE_DEFS[nodeAction.mode]?.hasDiff && <div className="flex gap-2">{DIFFS.map((d) => <button key={d} onClick={() => setNodeAction({ ...nodeAction, diff: d })} className={`flex-1 py-2 rounded-lg border text-sm ${nodeAction.diff === d ? 'border-brand-400 bg-brand-50 text-brand-700' : 'border-slate-200'}`}>{d}</button>)}</div>}
            <Button className="w-full" onClick={() => startGame(nodeAction, nodeAction.sentence)}><Play size={16} fill="white" /> 开始练习</Button>
          </div>
        )}
      </Modal>

      {/* 路线设置弹窗（对齐原站） */}
      <Modal open={settings} onClose={() => setSettings(false)} title="学习路线设置">
        <div className="space-y-5 text-sm">
          <p className="text-xs text-slate-400 -mt-2">自定义学习路线中的学习模式、拆分方式与难度</p>

          {/* 模式顺序 */}
          <div>
            <div className="flex items-center justify-between mb-2"><span className="font-semibold">模式顺序</span><span className="text-[11px] text-slate-400">按住手柄拖动调整</span></div>
            <div className="rounded-xl border border-slate-200 divide-y divide-slate-100">
              {draft.modeOrder.map((k, i) => {
                const m = MODE_DEFS[k]
                return (
                  <div key={k} draggable onDragStart={() => setDragIdx(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => onDrop(i)} className="flex items-center gap-3 px-3 py-2.5 bg-white">
                    <GripVertical size={16} className="text-slate-300 cursor-grab flex-shrink-0" />
                    <span className="flex-1 font-medium">{m?.label || k}</span>
                    <button onClick={() => setDraft({ ...draft, modeOrder: draft.modeOrder.filter((_, j) => j !== i) })} className="text-slate-300 hover:text-rose-500"><X size={15} /></button>
                  </div>
                )
              })}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {Object.keys(MODE_DEFS).filter((k) => !draft.modeOrder.includes(k)).map((k) => (
                <button key={k} onClick={() => setDraft({ ...draft, modeOrder: [...draft.modeOrder, k] })} className="px-2.5 py-1 rounded-full border border-dashed border-slate-300 text-xs text-slate-500 hover:border-brand-400 hover:text-brand-600">＋ {MODE_DEFS[k].label}</button>
              ))}
            </div>
          </div>

          {/* 练习规则 */}
          <div>
            <div className="flex items-center justify-between mb-2"><span className="font-semibold">练习规则</span><span className="text-[11px] text-slate-400">多选配置</span></div>
            <div className="rounded-xl border border-slate-200 p-3">
              <div className="font-medium mb-1">难度</div>
              <div className="text-[11px] text-slate-400 mb-2.5">难度越高帮助越少；观看没有难度档</div>
              <div className="flex gap-2">
                {DIFFS.map((d) => {
                  const on = draft.diffs.includes(d)
                  return <button key={d} onClick={() => setDraft({ ...draft, diffs: on ? draft.diffs.filter((x) => x !== d) : [...draft.diffs, d] })} className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${on ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{d}</button>
                })}
              </div>
            </div>
          </div>

          {/* 关卡顺序 */}
          <div>
            <div className="flex items-center justify-between mb-2"><span className="font-semibold">关卡顺序</span><span className="text-[11px] text-slate-400">单选</span></div>
            <div className="space-y-2">
              {[
                { k: 'mode', title: '逐模式深入', desc: '先练完一个模式，再换下一个' },
                { k: 'diff', title: '逐难度横扫', desc: '同一难度走完所有模式，再换难度' },
              ].map((o) => (
                <button key={o.k} onClick={() => setDraft({ ...draft, orderBy: o.k })} className={`w-full text-left p-3 rounded-xl border transition ${draft.orderBy === o.k ? 'border-brand-400 bg-brand-50/50' : 'border-slate-200'}`}>
                  <div className="flex items-center gap-2 font-medium"><span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${draft.orderBy === o.k ? 'border-brand-500' : 'border-slate-300'}`}>{draft.orderBy === o.k && <span className="w-2 h-2 rounded-full bg-brand-500" />}</span>{o.title}</div>
                  <div className="text-[11px] text-slate-400 mt-1 ml-6">{o.desc}</div>
                  <div className="text-[11px] text-brand-600 mt-1.5 ml-6">{buildNodes({ ...draft, orderBy: o.k }).slice(0, 4).map((n) => n.name).join(' → ')}{buildNodes({ ...draft, orderBy: o.k }).length > 4 ? ' → …' : ''}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1" onClick={() => setSettings(false)}>取消</Button>
            <Button className="flex-1" onClick={saveSettings}>保存</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

// 斜向折线节点坐标：奇数偏左、偶数偏右，形成之字形路线
function nodePos(i, total) {
  const y = 40 + i * 78
  const x = i % 2 === 0 ? 28 : 68
  return { x, y }
}
