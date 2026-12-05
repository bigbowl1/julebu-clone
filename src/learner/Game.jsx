import React, { useState, useEffect, useRef } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Volume2, Pause, Play, Settings, BookOpen, List, X, Check,
  ChevronLeft, ChevronRight, Sparkles, Languages, PenLine, Headphones, Eye, Star, Mic,
  SkipBack, SkipForward, RotateCcw, Maximize2, Minimize2, ChevronUp, SlidersHorizontal, Subtitles,
  MoreHorizontal, Flag, PawPrint, Loader2,
} from 'lucide-react'
import { Button, Progress, Modal, useToast, EndSwitcher } from '../components/UI'
import { useStore } from '../store'
import { scoreAnswer, assessSpeech } from '../ai'
import VideoPlayer from './VideoPlayer'
import GameSettings, { loadSettings, saveSettings } from './GameSettings'

const PET_EMOJI = { 'Tian Long': '🐱', Bendix: '🐶', Crafternauta: '🤖', Wukong: '🐵', Chopper: '🦊', Spyro: '🐲', 菜菜: '🐰', Vix: '🦊', 'RX-78-2 Gundam': '🤖', Bolt: '🐕' }

const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/**
 * 答题输入框：按难度切换三种样式（对齐原站 inputStyle）
 * - dynamic：宽度随内容自适应的动态输入框（简单）
 * - fixed：固定宽度输入框（普通）
 * - line：按目标词数生成下划线逐词填空（困难）
 */
function AnswerInput({ value, onChange, target, placeholder, style, result, inputRef, onEnter }) {
  const baseCls = `outline-none transition bg-transparent ${result?.correct ? 'text-emerald-600' : result ? 'text-rose-600' : 'text-slate-800'}`
  const borderCls = result?.correct ? 'border-emerald-400' : result ? 'border-rose-400' : 'border-slate-400 focus:border-brand-500'
  const keydown = (e) => { if (e.key === 'Enter') onEnter?.() }

  if (style === 'line') {
    const words = (target || '').split(/\s+/).filter(Boolean)
    const vals = String(value || '').split(' ')
    return (
      <div className="flex flex-wrap items-end justify-center gap-x-3 gap-y-3 py-2">
        {words.map((w, i) => {
          const width = Math.max(3, w.replace(/[^a-zA-Z0-9']/g, '').length) + 0.8
          return (
            <input
              key={i}
              ref={i === 0 ? inputRef : undefined}
              value={vals[i] || ''}
              onChange={(e) => {
                const next = [...vals]
                next[i] = e.target.value.replace(/\s+/g, '')
                onChange(next.join(' '))
              }}
              onKeyDown={(e) => {
                if (e.key === ' ') {
                  e.preventDefault()
                  const inputs = e.currentTarget.parentElement.querySelectorAll('input')
                  inputs[i + 1]?.focus()
                } else keydown(e)
              }}
              placeholder=""
              className={`${baseCls} text-center text-[20px] font-medium border-0 border-b-2 pb-1 ${borderCls}`}
              style={{ width: `${width}ch` }}
            />
          )
        })}
      </div>
    )
  }

  if (style === 'fixed') {
    return (
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={keydown}
        placeholder={placeholder}
        className={`w-full max-w-md mx-auto block px-5 py-4 text-lg rounded-xl border-2 outline-none transition ${result?.correct ? 'border-emerald-400 bg-emerald-50' : result ? 'border-rose-300 bg-rose-50' : 'border-slate-200 focus:border-brand-400'}`}
      />
    )
  }

  // dynamic：宽度随输入内容增长，下限为一个较窄的自适应宽度
  const dynWidth = Math.max(16, Math.min(42, (String(value || '').length || (placeholder || '').length) + 4))
  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={keydown}
      placeholder={placeholder}
      className={`mx-auto block px-5 py-4 text-lg rounded-xl border-2 outline-none transition ${result?.correct ? 'border-emerald-400 bg-emerald-50' : result ? 'border-rose-300 bg-rose-50' : 'border-slate-200 focus:border-brand-400'}`}
      style={{ width: `${dynWidth}ch`, minWidth: '16ch', maxWidth: '100%' }}
    />
  )
}

/**
 * 可拖拽进度条（支持鼠标 + 触摸 + 拖动预览）
 * - 按下即定位，拖动实时更新显示，松手才 seek（拖动中不反复 seek，避免播放抖动）
 * - touch-action: none 保证手机上拖动不会被页面滚动抢走手势
 */
function SeekBar({ value, duration, marks = [], dark = false, onSeek, onScrubStart, onScrubEnd, className = '' }) {
  const trackRef = useRef(null)
  const activeRef = useRef(false)
  const [dragValue, setDragValue] = useState(null)
  const total = duration > 0 ? duration : 0
  const shown = dragValue != null ? dragValue : value
  const pct = total > 0 ? Math.min(100, Math.max(0, (shown / total) * 100)) : 0

  const timeAt = (clientX) => {
    const r = trackRef.current?.getBoundingClientRect()
    if (!r || total <= 0) return 0
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * total
  }

  const onPointerDown = (e) => {
    if (total <= 0) return
    e.preventDefault()
    activeRef.current = true
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    setDragValue(timeAt(e.clientX))
    onScrubStart?.()
  }
  const onPointerMove = (e) => {
    if (!activeRef.current) return
    e.preventDefault()
    setDragValue(timeAt(e.clientX))
  }
  const finish = (e) => {
    if (!activeRef.current) return
    activeRef.current = false
    const t = timeAt(e.clientX)
    setDragValue(null)
    onScrubEnd?.()
    onSeek?.(t)
  }

  return (
    <div
      ref={trackRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finish}
      onPointerCancel={finish}
      className={`relative flex cursor-pointer select-none items-center ${className}`}
      style={{ touchAction: 'none' }}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={Math.round(total)}
      aria-valuenow={Math.round(shown)}
    >
      <div className={`absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full ${dark ? 'bg-white/25' : 'bg-slate-200'}`}>
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-purple-500"
          style={{ width: `${pct}%` }}
        />
        {total > 0 && marks.map((m, i) => (
          <span
            key={i}
            className={`absolute top-0 h-full w-px ${dark ? 'bg-white/25' : 'bg-slate-400/30'}`}
            style={{ left: `${Math.min(100, (m / total) * 100)}%` }}
          />
        ))}
      </div>
      {/* 拖拽圆点 / 播放指示 */}
      <span
        className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-purple-500 shadow-md transition-transform"
        style={{ left: `${pct}%`, transform: `translate(-50%, -50%) scale(${dragValue != null ? 1.35 : 1})` }}
      />
      {dragValue != null && (
        <span
          className={`pointer-events-none absolute -top-7 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[11px] tabular-nums ${dark ? 'bg-white/15 text-white' : 'bg-slate-800 text-white'}`}
          style={{ left: `${Math.min(92, Math.max(8, pct))}%`, transform: 'translateX(-50%)' }}
        >
          {fmtTime(dragValue)}
        </span>
      )}
    </div>
  )
}

// 原站逐词下划线配色：CDP 实测 RGB（2026-12）
// 名词#3b82f6 动词#22c55e 形容词#a855f7 副词#eab308 代词#ef4444
// 限定词/冠词#14b8a6 介词#6366f1 连词#ec4899
function underlineColor(pos) {
  if (['动词'].includes(pos)) return '#22c55e'                              // 动词 green-500
  if (['助动词', '情态动词'].includes(pos)) return '#22c55e'
  if (['名词', '数词', '序数词'].includes(pos)) return '#3b82f6'            // 名词 blue-500
  if (['形容词'].includes(pos)) return '#a855f7'                            // 形容词 purple-500
  if (['副词'].includes(pos)) return '#eab308'                              // 副词 yellow-500
  if (['代词'].includes(pos)) return '#ef4444'                              // 代词 red-500
  if (['介词'].includes(pos)) return '#6366f1'                              // 介词 indigo-500
  if (['限定词', '冠词', '定冠词', '助词'].includes(pos)) return '#14b8a6'   // 限定词 teal-500
  if (['连词', '从属连词'].includes(pos)) return '#ec4899'                  // 连词 pink-500
  return '#94a3b8'                                                          // 其他 slate-400
}
function posUnderline(pos) {
  const hex = underlineColor(pos)
  return `bg-[${hex}]`
}
const ROLE_LABEL = {
  subject: '主语', predicate: '谓语', verb: '谓语', object: '宾语',
  modifier: '定语', adverbial: '状语', complement: '表语', clause1: '分句1',
  clause2: '分句2', clause3: '分句3', conjunction: '连词', questionWord: '疑问词',
}

// 播放设置（对照原站"播放设置"面板）：每句播放遍数、句末节奏、句间停顿
const DEFAULT_PLAY = { repeats: 1, endBehavior: 'continuous', gap: 0 }
function loadPlay(courseId) {
  try { return { ...DEFAULT_PLAY, ...JSON.parse(localStorage.getItem(`play-settings-${courseId}`) || '{}') } }
  catch { return { ...DEFAULT_PLAY } }
}

// 浏览器语音合成兜底（无视频源时朗读）
function speak(text, rate = 0.92) {
  if (!('speechSynthesis' in window)) return false
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'; u.rate = rate
  window.speechSynthesis.speak(u)
  return true
}

export default function Game() {
  const { courseId, sentenceId } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const mode = params.get('mode') || 'watching'
  const diff = params.get('diff') || '简单'

  const { packs, saveProgress, progress } = useStore()
  const toast = useToast()
  const pack = packs.find((p) => p.courses?.some((c) => c.id === courseId))
  const course = pack?.courses?.find((c) => c.id === courseId)
  const sentences = course?.sentences || []
  const hasVideo = !!course?.source

  const initialIdx = Math.max(0, sentences.findIndex((s) => s.id === sentenceId))
  const [idx, setIdx] = useState(initialIdx)
  const [currentTime, setCurrentTime] = useState(sentences[initialIdx]?.start || 0)
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [duration, setDuration] = useState(0)
  const [showList, setShowList] = useState(false)
  const [showPlaySettings, setShowPlaySettings] = useState(false)
  const [aiOpen, setAiOpen] = useState(false)
  const [recording, setRecording] = useState(false)
  const [speechResult, setSpeechResult] = useState(null)
  const [showWordDetail, setShowWordDetail] = useState(false)
  const [dictStarted, setDictStarted] = useState(false)
  const [subtitleOn, setSubtitleOn] = useState(true)
  const [playSettings, setPlaySettings] = useState(() => loadPlay(courseId))
  const [gameSettings, setGameSettings] = useState(() => loadSettings())
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showMore, setShowMore] = useState(false)
  const [showGameSettings, setShowGameSettings] = useState(false)
  const [speechWords, setSpeechWords] = useState(null)
  const [speechTranscript, setSpeechTranscript] = useState('')
  const [speechAudioUrl, setSpeechAudioUrl] = useState('')
  const [wordDetail, setWordDetail] = useState(null) // 口语结果：当前点开的词 { i, ...word }
  const [playingMine, setPlayingMine] = useState(false) // 「我的发音」播放中
  const [assessing, setAssessing] = useState(false)
  // 用 ref 同步记录录音/评测状态：state 更新是异步的，快速切句或连续录音时会误判
  const recordingRef = useRef(false)
  const assessingRef = useRef(false)

  const inputRef = useRef(null)
  const playerRef = useRef(null)
  const itemRefs = useRef([])
  const listRef = useRef(null)
  const repeatRef = useRef(0)
  const recStartRef = useRef(0)
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const myAudioRef = useRef(null)
  const myAudioTimerRef = useRef(null)

  const sentence = sentences[idx] || sentences[0]

  // 游戏设置持久化
  useEffect(() => { saveSettings(gameSettings) }, [gameSettings])

  // 全屏状态监听 + 观看模式 F 键切换全屏
  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])
  const toggleFullscreen = () => {
    // 全屏专注页目前只服务观看/阅读模式，其他模式进入会没有可渲染的全屏布局
    if (mode !== 'watching' && mode !== 'reading') {
      toast?.('全屏专注模式仅在观看 / 阅读模式可用', 'info')
      return
    }
    if (isFullscreen) {
      if (document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {})
      setIsFullscreen(false)
    } else {
      setIsFullscreen(true)
      // iOS Safari 没有 requestFullscreen —— 优雅降级为纯 CSS 全屏（fixed 覆盖视口）
      try { document.documentElement.requestFullscreen?.()?.catch?.(() => {}) } catch { /* ignore */ }
    }
  }
  useEffect(() => {
    const down = (e) => {
      if (e.code === 'KeyF' && !e.repeat && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); toggleFullscreen() }
    }
    window.addEventListener('keydown', down)
    return () => window.removeEventListener('keydown', down)
  }, [])

  const savePlaySettings = (patch) => setPlaySettings((prev) => {
    const next = { ...prev, ...patch }
    localStorage.setItem(`play-settings-${courseId}`, JSON.stringify(next))
    return next
  })

  // 视频播放进度驱动句子高亮：仅观看/阅读模式自动跟随。
  // 口语/听写模式播放本句后句末暂停，只有用户主动"下一句"才推进，避免句子自己往下翻。
  useEffect(() => {
    if (mode !== 'watching' && mode !== 'reading') return
    let found = 0
    for (let i = 0; i < sentences.length; i++) {
      if (currentTime >= sentences[i].start - 0.25) found = i
    }
    setIdx((prev) => (prev !== found ? found : prev))
  }, [currentTime, sentences, mode])

  // 当前句变化时把该句滚动到列表容器最上面（对照原站：播放到哪句，哪句置顶显示）
  // 关键：只滚列表容器自身的 scrollTop，绝不用 scrollIntoView —— 否则会把整个页面（含视频）一起滚上去，被顶栏遮住
  useEffect(() => {
    if (mode !== 'watching' && mode !== 'reading') return
    if (isFullscreen) return
    const box = listRef.current
    const el = itemRefs.current[idx]
    if (!box || !el) return
    const delta = el.getBoundingClientRect().top - box.getBoundingClientRect().top
    const target = box.scrollTop + delta
    const max = box.scrollHeight - box.clientHeight
    box.scrollTo({ top: Math.max(0, Math.min(target, max)), behavior: 'smooth' })
  }, [idx, mode, isFullscreen])

  // 切换句子时收起词卡
  useEffect(() => { setShowWordDetail(false) }, [idx])

  // 全屏时锁定页面滚动，避免背景在手指滑动时跟着滚
  useEffect(() => {
    if (!isFullscreen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [isFullscreen])

  // 播放设置在句末生效：每句播放 N 遍 / 句末停 / 句间停顿
  useEffect(() => { repeatRef.current = 0 }, [idx])
  useEffect(() => {
    if (mode !== 'watching') return
    if (!playing || !sentence?.end || !duration) return
    const end = sentence.end
    if (currentTime < end - 0.2 || currentTime > end + 1.2) return
    if (playSettings.endBehavior === 'stop') {
      playerRef.current?.pause()
    } else if (playSettings.repeats > 1 && repeatRef.current < playSettings.repeats - 1) {
      repeatRef.current += 1
      const t = setTimeout(() => playerRef.current?.seek(sentence.start), playSettings.gap * 1000)
      return () => clearTimeout(t)
    }
  }, [currentTime, playing, idx, duration, playSettings, mode, sentence])

  // 口语/听写模式：播放到本句结尾自动暂停，等待用户录音/作答，绝不自动进入下一句
  useEffect(() => {
    const practice = mode === 'speaking' || mode === 'talking' || mode === 'spelling' || mode === 'dictation'
    if (!practice) return
    if (!playing || !sentence?.end || !duration) return
    if (currentTime >= sentence.end - 0.15) {
      playerRef.current?.pause()
    }
  }, [currentTime, playing, idx, duration, mode, sentence])

  useEffect(() => { if (mode === 'spelling' || mode === 'dictation' || mode === 'translation') inputRef.current?.focus() }, [idx, mode, dictStarted])

  const goto = (i, autoPlay = false) => {
    // 切句时彻底清理上一句的录音：停掉 MediaRecorder、释放麦克风轨道、清空状态
    // 否则第二句录音会被上一句遗留的 recording/assessing/chunks 干扰
    try {
      const mr = mediaRecorderRef.current
      if (mr && mr.state !== 'inactive') mr.stop()
      mr?.stream?.getTracks()?.forEach((t) => t.stop())
    } catch { /* ignore */ }
    mediaRecorderRef.current = null
    audioChunksRef.current = []
    recordingRef.current = false
    assessingRef.current = false
    setRecording(false)
    setAssessing(false)
    setSpeechWords(null); setSpeechTranscript(''); setWordDetail(null); setPlayingMine(false)
    if (speechAudioUrl) URL.revokeObjectURL(speechAudioUrl)
    setSpeechAudioUrl('')
    clearTimeout(myAudioTimerRef.current)
    myAudioRef.current?.pause()

    const t = sentences[i]?.start || 0
    setIdx(i)
    setCurrentTime(t)
    playerRef.current?.seek(t)
    if (autoPlay && hasVideo) setTimeout(() => playerRef.current?.play(), 120)
    setAnswer(''); setResult(null); setShowAnswer(false)
    setSpeechResult(null); setDictStarted(false); repeatRef.current = 0
  }

  if (!sentence) return <div className="min-h-screen flex items-center justify-center text-slate-400">课程不存在</div>

  // 播放视频中原句片段（口语重播 / 听写原声）
  const playSentenceAudio = () => {
    if (hasVideo) {
      playerRef.current?.seek(sentence.start)
      playerRef.current?.play()
    } else {
      speak(sentence.en)
    }
  }

  const submit = async () => {
    if (!answer.trim()) return toast('请输入答案', 'error')
    const r = await scoreAnswer(answer, sentence.en)
    setResult(r)
    if (r.correct) {
      let cfg = { modeOrder: ['watching', 'speaking'], diffs: ['简单', '普通', '困难'], orderBy: 'mode' }
      try { const raw = localStorage.getItem(`route-config-${courseId}`); if (raw) cfg = { ...cfg, ...JSON.parse(raw) } } catch { /* ignore */ }
      cfg.modeOrder = (cfg.modeOrder || []).filter((k) => k !== 'listening')
      const hasDiff = (k) => ['speaking', 'talking', 'translation', 'spelling'].includes(k)
      const seq = []
      if (cfg.orderBy === 'mode') {
        cfg.modeOrder.forEach((k) => { if (!hasDiff(k)) seq.push(`${k}|`); else cfg.diffs.forEach((d) => seq.push(`${k}|${d}`)) })
      } else {
        cfg.modeOrder.filter((k) => !hasDiff(k)).forEach((k) => seq.push(`${k}|`))
        cfg.diffs.forEach((d) => cfg.modeOrder.filter((k) => hasDiff(k)).forEach((k) => seq.push(`${k}|${d}`)))
      }
      const nodeIdx = seq.indexOf(`${mode}|${diff || ''}`)
      const prevNodes = progress[courseId]?.completedNodes || []
      const nextNodes = nodeIdx >= 0 && !prevNodes.includes(nodeIdx) ? [...prevNodes, nodeIdx].sort((a, b) => a - b) : prevNodes
      saveProgress(courseId, { sentenceIdx: idx + 1, completedNodes: nextNodes })
      setTimeout(() => (isDictation ? nextAndPlay() : next()), 1200)
    }
  }

  const next = () => goto(Math.min(sentences.length - 1, idx + 1))
  const prev = () => goto(Math.max(0, idx - 1))
  // 口语/听写：推进到下一句后自动播放该句（进入"播放→暂停→录音/作答"循环）
  const nextAndPlay = () => goto(Math.min(sentences.length - 1, idx + 1), true)

  const modeIcon = { watching: Eye, translation: Languages, spelling: PenLine, dictation: PenLine, speaking: Mic, talking: Mic, reading: BookOpen, listening: Headphones }[mode] || Eye
  const ModeIcon = modeIcon
  const modeLabel = { watching: '观看', translation: '中译英', spelling: '听写', dictation: '听写', speaking: '口语', talking: '口语', reading: '阅读', listening: '听力' }[mode] || '练习'
  const needsInput = ['translation', 'spelling', 'dictation'].includes(mode)
  const isSpeaking = mode === 'speaking' || mode === 'talking'
  const isDictation = mode === 'spelling' || mode === 'dictation'

  // 口语难度覆盖显示模式与自动发音（对齐原站 cde 映射）：
  // 简单=显示英文原文+自动发音；普通=盲读(无提示)+自动发音；困难=显示中文翻译+不自动发音
  const talkDiffDisplay = { '简单': 'english', '普通': 'none', '困难': 'chinese' }[diff]
  const talkDisplayMode = isSpeaking && talkDiffDisplay ? talkDiffDisplay : (gameSettings.talking.displayMode || 'english')
  const talkAutoPlay = isSpeaking ? diff !== '困难' : gameSettings.talking.autoPlaySound !== false

  // 答题类模式（中译英/听写/拼写）难度覆盖（对齐原站 ude 映射）：
  // 简单=动态宽度输入框 + 自动播放题目发音；普通=固定宽度输入框 + 不自动播放；困难=下划线逐词填空 + 不自动播放
  const answerDiffStyle = { '简单': 'dynamic', '普通': 'fixed', '困难': 'line' }[diff]
  const answerStyle = (needsInput || isDictation) && answerDiffStyle ? answerDiffStyle : (gameSettings.answer?.inputStyle || 'dynamic')
  const answerAutoPlay = (needsInput || isDictation) ? diff === '简单' : gameSettings.sound?.autoPlaySoundQuestion !== false

  // 口语：完成评分后推进学习路线进度
  const afterSpeechScored = (total) => {
    if (total >= 60) {
      let cfg = { modeOrder: ['watching', 'speaking'], diffs: ['简单', '普通', '困难'], orderBy: 'mode' }
      try { const raw = localStorage.getItem(`route-config-${courseId}`); if (raw) cfg = { ...cfg, ...JSON.parse(raw) } } catch { /* ignore */ }
      cfg.modeOrder = (cfg.modeOrder || []).filter((k) => k !== 'listening')
      const hasDiff = (k) => ['speaking', 'talking', 'translation', 'spelling'].includes(k)
      const seq = []
      if (cfg.orderBy === 'mode') cfg.modeOrder.forEach((k) => { if (!hasDiff(k)) seq.push(`${k}|`); else cfg.diffs.forEach((d) => seq.push(`${k}|${d}`)) })
      else { cfg.modeOrder.filter((k) => !hasDiff(k)).forEach((k) => seq.push(`${k}|`)); cfg.diffs.forEach((d) => cfg.modeOrder.filter((k) => hasDiff(k)).forEach((k) => seq.push(`${k}|${d}`))) }
      const nodeIdx = seq.indexOf(`${mode}|${diff || ''}`)
      const prevNodes = progress[courseId]?.completedNodes || []
      if (nodeIdx >= 0 && !prevNodes.includes(nodeIdx)) saveProgress(courseId, { completedNodes: [...prevNodes, nodeIdx].sort((a, b) => a - b) })
    }
  }

  // 按住说话：按下开始真实录音（MediaRecorder），松开调用零成本词级评测
  const startRecording = async () => {
    if (recordingRef.current || assessingRef.current) return
    recordingRef.current = true
    setSpeechResult(null); setSpeechWords(null); setSpeechTranscript('')
    setRecording(true); recStartRef.current = Date.now()
    // 录音时暂停视频：第二句自动播放时若外放原声被麦克风录进去，识别结果会完全错乱
    playerRef.current?.pause()
    // 清理上一句可能残留的录音资源
    try {
      const old = mediaRecorderRef.current
      if (old && old.state !== 'inactive') old.stop()
      old?.stream?.getTracks()?.forEach((t) => t.stop())
    } catch { /* ignore */ }
    mediaRecorderRef.current = null
    audioChunksRef.current = []
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      // 若用户已松手（极短按压），别留下一个没人停止的录音器
      if (!recordingRef.current) { stream.getTracks().forEach((t) => t.stop()); return }
      const mr = new MediaRecorder(stream)
      mr.ondataavailable = (e) => { if (e.data && e.data.size > 0) audioChunksRef.current.push(e.data) }
      mr.start()
      mediaRecorderRef.current = mr
    } catch (e) {
      // 无麦克风权限：仍允许模拟评分兜底
      mediaRecorderRef.current = null
      toast('未获得麦克风权限，将用模拟评分', 'error')
    }
  }
  const finishRecording = async () => {
    // 用 ref 判定，避免 state 异步导致 onMouseUp / onMouseLeave 重复触发或漏触发
    if (!recordingRef.current) return
    recordingRef.current = false
    setRecording(false)
    const dur = Math.max(0.3, (Date.now() - recStartRef.current) / 1000)
    const mr = mediaRecorderRef.current
    let result = null
    if (mr && mr.state !== 'inactive') {
      await new Promise((resolve) => { mr.onstop = resolve; mr.stop() })
      mr.stream?.getTracks()?.forEach((t) => t.stop())
    }
    if (audioChunksRef.current.length) {
      assessingRef.current = true
      setAssessing(true)
      const blob = new Blob(audioChunksRef.current, { type: (mr && mr.mimeType) || 'audio/webm' })
      // 保留录音，供结果页「我的发音」逐词回放
      if (blob.size > 0) setSpeechAudioUrl(URL.createObjectURL(blob))
      try {
        const data = await assessSpeech(blob, sentence.en, dur)
        if (data && !data.notice) result = data
      } catch (e) {
        console.warn('assess failed', e)
      } finally {
        assessingRef.current = false
        setAssessing(false)
      }
    }
    // 把句子自带的音标/词义补进评测词里（原站结果页逐词要显示音标）
    const attachWordMeta = (words) => (words || []).map((w, wi) => {
      const key = String(w.w || '').toLowerCase().replace(/[^a-z0-9]/g, '')
      const src = (sentence.words || []).find((s) => String(s.w || '').toLowerCase().replace(/[^a-z0-9]/g, '') === key)
        || (sentence.words || [])[wi] || {}
      return {
        ...w,
        ph: src.ph || '',
        zh: src.zh || '',
        pos: src.pos || '',
        score: typeof w.score === 'number' ? w.score : (w.ok === true ? 85 : 0),
        status: w.status || (w.ok === true ? 'ok' : 'wrong'),
      }
    })
    if (result) {
      // 真实词级评测结果
      setSpeechResult({ total: result.overall, accuracy: result.accuracy, fluency: result.fluency, integrity: result.completeness })
      setSpeechWords(attachWordMeta(result.words))
      setSpeechTranscript(result.transcript || '')
      afterSpeechScored(result.overall)
    } else {
      // 兜底：无录音/评测失败时，仍基于目标句生成逐词展示（标记为未识别），保证一定看得见逐词反馈
      const base = dur < 0.6 ? 0 : Math.min(98, Math.max(50, Math.round(72 + Math.min(dur, 4) * 5)))
      const jitter = (seed) => Math.max(0, Math.min(100, base + ((seed * 7) % 11) - 5))
      const r = { total: base, accuracy: jitter(1), fluency: jitter(2), integrity: jitter(3) }
      setSpeechResult(r)
      setSpeechTranscript('')
      // 按 sentence.en 的空白分词生成，保证与结果页逐词着色的索引一一对齐
      setSpeechWords(attachWordMeta(sentence.en.split(/\s+/).filter(Boolean).map((w) => ({ w, ok: null, heard: '', score: 0, status: 'miss', start: null, end: null }))))
      afterSpeechScored(r.total)
    }
  }
  // 结果页：播放自己的录音（整句或某个词的片段）
  const playMyAudio = (from = 0, to = null) => {
    const a = myAudioRef.current
    if (!a || !speechAudioUrl) { toast('没有可用的录音', 'info'); return }
    clearTimeout(myAudioTimerRef.current)
    a.pause()
    a.currentTime = Math.max(0, Number(from) || 0)
    setPlayingMine(true)
    a.play()?.catch?.(() => setPlayingMine(false))
    if (to != null && Number(to) > Number(from)) {
      myAudioTimerRef.current = setTimeout(() => { a.pause(); setPlayingMine(false) }, Math.max(250, (Number(to) - Number(from)) * 1000))
    } else {
      const onEnd = () => { setPlayingMine(false); a.removeEventListener('ended', onEnd) }
      a.addEventListener('ended', onEnd)
    }
  }

  useEffect(() => {
    if (!isSpeaking) return
    const down = (e) => { if (e.code === 'Space' && !e.repeat && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); startRecording() } }
    const up = (e) => { if (e.code === 'Space') { e.preventDefault(); finishRecording() } }
    window.addEventListener('keydown', down); window.addEventListener('keyup', up)
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up) }
  })
  // 听写空格/回车开始
  useEffect(() => {
    if (!isDictation || dictStarted) return
    const down = (e) => { if ((e.code === 'Space' || e.code === 'Enter') && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); setDictStarted(true); playSentenceAudio() } }
    window.addEventListener('keydown', down)
    return () => window.removeEventListener('keydown', down)
  })

  // 进入口语模式自动播放第一句（等元数据加载后 seek 到本句起点并播放）
  const autoPlayedRef = useRef(null)
  useEffect(() => {
    if (!isSpeaking || !hasVideo || !talkAutoPlay) return
    const key = `${courseId}-${mode}-${sentences[0]?.id}`
    if (autoPlayedRef.current === key) return
    autoPlayedRef.current = key
    const t = setTimeout(() => {
      playerRef.current?.seek(sentences[initialIdx]?.start || 0)
      playerRef.current?.play()
    }, 900)
    return () => clearTimeout(t)
  }, [isSpeaking, hasVideo, talkAutoPlay, courseId, mode, sentences, initialIdx])

  // 中译英简单难度：进入句子时自动播放英文原句发音作为提示（普通/困难不自动播放）
  const autoHintRef = useRef(null)
  useEffect(() => {
    if (mode !== 'translation' || !answerAutoPlay) return
    const key = `${courseId}-${mode}-${sentence?.id}`
    if (autoHintRef.current === key) return
    autoHintRef.current = key
    const t = setTimeout(() => { if (sentence?.en) speak(sentence.en, 0.95) }, 700)
    return () => clearTimeout(t)
  }, [mode, answerAutoPlay, courseId, sentence?.id, sentence?.en])

  // 句子列表：原站精确排版（CDP 实测）
  // - 每项 mx-2 my-1 rounded-xl border-2 px-3.5 py-3，当前句 border-purple-500
  // - 时间戳 12px tabular-nums font-medium，当前句紫色
  // - 当前句展开为逐词解析：音标 10px / 单词 12px medium + 2px 词性色下划线 / 中文 10px
  // - 非当前句：英文 14px/22.75px + 中文 12px/19.5px 纯文本，逐词 span hover 变紫
  const sentenceList = (inDrawer = false) => (
    <div className="space-y-0">
      {sentences.map((s, i) => {
        const active = i === idx
        return (
          <div
            key={s.id}
            ref={(el) => { itemRefs.current[i] = el }}
            onClick={() => { goto(i); if (inDrawer) setShowList(false) }}
            className={`group mx-2 my-1 cursor-pointer rounded-xl border-2 px-3.5 py-3 transition-colors ${
              active ? 'border-purple-500 bg-purple-50/30' : 'border-transparent hover:bg-gray-100'
            }`}
          >
            <div className="flex gap-3">
              <div className="flex w-10 shrink-0 items-start justify-end pt-0.5">
                <span className={`text-xs tabular-nums font-medium ${active ? 'text-purple-500' : 'text-slate-400'}`}>
                  {fmtTime(s.start)}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                {/* 原站：句子列表每句均为纯文本（英文 + 中文），当前句仅紫框高亮；逐词音标解析在视频下方 */}
                <p className={`text-sm leading-relaxed ${active ? 'text-[#111827]' : 'text-[#374151]'}`}>
                  {(s.words && s.words.length ? s.words.map(w => w.w).join(' ') : s.en).split(/(\s+)/).map((tok, ti) => {
                    if (/^\s+$/.test(tok)) return <span key={ti}> </span>
                    return (
                      <span key={ti}
                        onClick={(e) => { e.stopPropagation(); speak(tok.replace(/[.,?!]/g, '')); toast(tok, 'info') }}
                        className="cursor-pointer transition-colors hover:text-purple-600"
                      >{tok}</span>
                    )
                  })}
                </p>
                {gameSettings.watching.overlay.chinese !== false && (
                  <p className="mt-1 text-xs leading-relaxed text-[#9ca3af]">{s.zh}</p>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )

  // 逐词解析（原站全屏/视频下方精确排版，CDP 实测）：
  // 音标 16px 白色60% 在上 → 单词 17px font-medium 白色 + 2px 圆角词性色下划线 → 中文 12px 白色70% → 词性 10px 白色60%
  // 每词 flex flex-col items-center，横向 flex-wrap 居中
  // 音标字号跟随"外观→音标大小"设置：small=12 medium=14 large=16(原站默认)
  // 原站音标默认 16px（text-base）；三档 小=12 / 中=16(原站) / 大=20
  const phoneticSizeCls = { small: 'text-xs', medium: 'text-base', large: 'text-xl' }[gameSettings.appearance.phoneticSize] || 'text-base'
  const WordGrid = ({ dark = false }) => (
    <div className="flex flex-wrap items-start justify-center gap-x-5 gap-y-3 px-3 py-2">
      {(sentence.words || []).map((w, i) => (
        <button
          key={i}
          onClick={() => { speak(w.w); toast(`${w.w} ${w.ph} · ${w.zh}（${w.pos}）`, 'info') }}
          className="flex flex-col items-center leading-tight px-0.5 py-0.5 rounded hover:brightness-125 transition"
          title={`${w.w} ${w.ph} · ${w.zh}（${w.pos}）`}
        >
          {/* 音标 */}
          {gameSettings.watching.overlay.phonetic && (
            <div className={`mb-0.5 min-h-4 ${phoneticSizeCls} ${dark ? 'text-white/60' : 'text-slate-400'} font-normal whitespace-nowrap`}>{w.ph}</div>
          )}
          {/* 单词 + 词性色下划线 */}
          <div className="relative pb-0.5">
            <span className={`word-text cursor-pointer p-0.5 font-medium text-[20px] md:text-[25px] ${dark ? 'text-white' : 'text-slate-900'}`}>{w.w}</span>
            <div className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full" style={{ backgroundColor: underlineColor(w.pos) }} />
          </div>
          {/* 中文释义 */}
          {gameSettings.watching.overlay.wordTranslation && (
            <div className={`mt-1 flex flex-col items-center`}>
              <span className={`max-w-[5.5em] text-center text-xs leading-snug ${dark ? 'text-white/70' : 'text-slate-500'}`}>{w.zh}</span>
            </div>
          )}
          {/* 词性 */}
          {gameSettings.learning.showPartOfSpeech && (
            <div className="mt-0.5 flex justify-center">
              <span className={`whitespace-nowrap text-[10px] leading-[13px] font-normal ${dark ? 'text-white/60' : 'text-slate-400'}`}>{w.pos}</span>
            </div>
          )}
        </button>
      ))}
    </div>
  )
  const wordCard = <WordGrid dark={false} />

  // 底部控制栏（fixed 常驻，不随页面滚动）
  // 底部控制栏：原站精确复刻（CDP 实测）
  // fixed bottom，进度条 h-1 rounded 紫色填充 + 每句一根竖线刻度；右侧 12px "54/77"
  // 控制行：左 play(20) + 上句/下句(16)，右 sliders-horizontal(20) + maximize(16)，按钮 40x40
  const bottomBar = (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-2 mt-1.5 flex items-center gap-2 px-0.5">
        <SeekBar
          value={currentTime}
          duration={duration || (sentences[sentences.length - 1]?.end || 0)}
          marks={sentences.map((s) => s.start)}
          onSeek={(t) => { setCurrentTime(t); playerRef.current?.seek(t) }}
          className="h-6 min-w-0 flex-1"
        />
        <span className="shrink-0 text-xs font-medium leading-none tracking-tight text-slate-500 tabular-nums">{idx + 1}<span className="text-slate-400">/</span>{sentences.length}</span>
      </div>
      <div className="flex items-center justify-between gap-1 px-1.5 pb-1">
        <div className="flex h-10 items-center gap-0">
          <button onClick={() => { if (playing) playerRef.current?.pause(); else playerRef.current?.play() }} className="flex h-10 w-10 items-center justify-center text-slate-700">{playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}</button>
          <button onClick={prev} disabled={idx === 0} className="flex h-10 w-10 items-center justify-center text-slate-700 disabled:opacity-30"><SkipBack size={16} /></button>
          <button onClick={next} disabled={idx === sentences.length - 1} className="flex h-10 w-10 items-center justify-center text-slate-700 disabled:opacity-30"><SkipForward size={16} /></button>
        </div>
        <div className="flex h-10 items-center gap-0">
          <button onClick={() => { const ns = speed === 1 ? 1.5 : speed === 1.5 ? 0.75 : 1; setSpeed(ns); playerRef.current?.setRate(ns) }} className="px-2 text-xs font-semibold text-slate-600">{speed}x</button>
          <button onClick={() => setSubtitleOn(!subtitleOn)} className={`flex h-10 w-10 items-center justify-center ${subtitleOn ? 'text-purple-600' : 'text-slate-400'}`} title="字幕显示"><Subtitles size={17} /></button>
          <button onClick={() => setShowPlaySettings(true)} className="flex h-10 w-10 items-center justify-center text-slate-700" title="播放设置"><SlidersHorizontal size={20} /></button>
          <button onClick={toggleFullscreen} className="flex h-10 w-10 items-center justify-center text-slate-700" title={isFullscreen ? '退出全屏' : '全屏模式'}>
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </div>
    </div>
  )

  // 全屏附加内容（解析区 + 底部控制栏）
  // 注意：视频不在这里渲染！全屏时复用观看区同一个 <video> 节点（只改尺寸），
  // 否则切换全屏会重建 video → 播放中断、进度归零，这正是之前"点全屏就暂停"的原因。
  const fullscreenExtra = isFullscreen && (
    <>
      {/* 中间逐词解析区：可滚动，内容居中（对照原站 .overscroll-contain + flex justify-center px-4 py-3） */}
      <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col overflow-y-auto overscroll-contain px-4 py-3 pb-32">
        <div className="mx-auto my-auto w-full max-w-[56rem]">
          <WordGrid dark={true} />
          {/* 整句中译（原站全屏底部渐变上方显示当前句译文） */}
          {gameSettings.watching.overlay.chinese !== false && (
            <p className="mt-4 text-center text-xs leading-relaxed text-white/60">{sentence.zh}</p>
          )}
        </div>
      </div>
      {/* 底部控制栏：absolute bottom-0，渐变黑底，进度条带句子刻度 + 控制按钮 */}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/90 to-transparent px-2 pb-2 pt-10">
        <div className="mx-2 flex items-center gap-2 px-0.5">
          <SeekBar
            value={currentTime}
            duration={duration || (sentences[sentences.length - 1]?.end || 0)}
            marks={sentences.map((s) => s.start)}
            dark={true}
            onSeek={(t) => { setCurrentTime(t); playerRef.current?.seek(t) }}
            className="h-7 min-w-0 flex-1"
          />
          <span className="shrink-0 text-xs font-medium leading-none tracking-tight text-white/60">{idx + 1}<span className="text-white/30">/</span>{sentences.length}</span>
        </div>
        <div className="mt-1 flex items-center justify-between px-1.5">
          <div className="flex h-10 items-center gap-0">
            <button onClick={() => { if (playing) playerRef.current?.pause(); else playerRef.current?.play() }} className="flex h-10 w-10 items-center justify-center text-white">{playing ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" />}</button>
            <button onClick={prev} disabled={idx === 0} className="flex h-10 w-10 items-center justify-center text-white/80 disabled:opacity-30"><SkipBack size={16} /></button>
            <button onClick={next} disabled={idx === sentences.length - 1} className="flex h-10 w-10 items-center justify-center text-white/80 disabled:opacity-30"><SkipForward size={16} /></button>
          </div>
          <div className="flex h-10 items-center gap-0">
            <button onClick={() => setShowPlaySettings(true)} className="flex h-10 w-10 items-center justify-center text-white/80"><SlidersHorizontal size={20} /></button>
            <button onClick={toggleFullscreen} className="flex h-10 w-10 items-center justify-center text-white/80" title="退出全屏"><Minimize2 size={16} /></button>
          </div>
        </div>
      </div>
    </>
  )

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* 顶栏 */}
      <header className="h-14 bg-white border-b border-slate-100 flex items-center justify-between px-3 md:px-6 sticky top-0 z-30">
        <div className="flex items-center gap-2 md:gap-3 min-w-0">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-lg flex-shrink-0"><ArrowLeft size={20} /></button>
          <span className="text-sm font-semibold text-slate-700 truncate max-w-[60vw] md:max-w-none">{course?.title || '课程'}</span>
          <span className="text-xs text-slate-400 flex-shrink-0">({idx + 1}/{sentences.length})</span>
        </div>
        <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
          <div className="hidden sm:block"><EndSwitcher side="learn" /></div>
          <button onClick={() => setShowList(true)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 lg:hidden" title="句子列表"><List size={19} /></button>
          <button onClick={() => setAiOpen(true)} className="p-2 hover:bg-brand-50 rounded-lg text-brand-500" title="AI 学习助手"><Sparkles size={19} /></button>
          <div className="relative">
            <button onClick={() => setShowMore(!showMore)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500" title="更多"><MoreHorizontal size={20} /></button>
            {showMore && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)} />
                <div className="absolute right-0 top-11 z-50 w-40 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5">
                  <button onClick={() => { setShowMore(false); toggleFullscreen() }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"><Maximize2 size={16} /> 全屏模式</button>
                  <button onClick={() => { setShowMore(false); setShowGameSettings(true) }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"><Settings size={16} /> 游戏设置</button>
                  <button onClick={() => { setShowMore(false); toast('已收到反馈，谢谢！', 'success') }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"><Flag size={16} /> 报告错误</button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center px-3 md:px-6 py-3 md:py-5 pb-28">
        <div className="w-full max-w-6xl">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold"><ModeIcon size={14} /> {modeLabel}</span>
            {diff && <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs">{diff}</span>}
          </div>

          {/* 观看 / 阅读模式：原站结构——视频在上，句子列表在下；桌面端句子列表移到右侧 360px */}
          {(mode === 'watching' || mode === 'reading') && (
            <div className={isFullscreen
              ? 'fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#0f0f0f] text-white'
              : 'flex flex-col items-start gap-3 lg:flex-row'}>
              {/* 视频区：全屏时复用同一个 <video> 节点，只改容器尺寸 —— 播放进度/播放状态完全保留 */}
              <div
                className={isFullscreen
                  ? `${mode === 'watching' ? 'h-[219px] md:h-[330px]' : 'hidden'} w-full shrink-0 bg-black`
                  : 'w-full shrink-0 overflow-hidden rounded-xl bg-white lg:min-w-0 lg:flex-1'}
              >
                {mode === 'watching' && (
                  <VideoPlayer
                    fill={isFullscreen}
                    ref={playerRef}
                    source={course?.source}
                    currentTime={currentTime}
                    playing={playing}
                    onTimeUpdate={setCurrentTime}
                    onPlayStateChange={setPlaying}
                    onDuration={setDuration}
                  />
                )}
                {/* 非全屏：视频下方大字逐词解析（原站 watching-material 结构） */}
                {!isFullscreen && (mode === 'watching' || mode === 'reading') && (
                  <div className="w-full bg-white px-3 py-3">
                    <WordGrid dark={false} />
                    {gameSettings.watching.overlay.chinese !== false && (
                      <p className="mt-2 text-center text-xs leading-relaxed text-slate-400">{sentence.zh}</p>
                    )}
                  </div>
                )}
              </div>

              {/* 全屏：逐词解析 + 控制栏（不含视频） */}
              {fullscreenExtra}

              {/* 句子列表：手机端在视频下方，桌面端右侧 360px 常驻（全屏时隐藏） */}
              {!isFullscreen && (
                <div className="w-full shrink-0 lg:sticky lg:top-20 lg:w-[360px] xl:w-[360px]">
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <div className="hidden items-center justify-between border-b border-slate-100 px-4 py-2.5 lg:flex">
                      <span className="text-sm font-bold text-slate-700">句子列表</span>
                      <span className="text-xs text-slate-400">{idx + 1} / {sentences.length}</span>
                    </div>
                    <div ref={listRef} className="max-h-[calc(100vh-360px)] overflow-y-auto overscroll-contain pb-28 lg:max-h-[calc(100vh-200px)] lg:pb-2">
                      {sentenceList(false)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 听力模式 */}
          {mode === 'listening' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
              <div className="w-24 h-24 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center mx-auto mb-6 animate-pulse"><Headphones size={44} /></div>
              <p className="text-slate-500 mb-6">盲听模式 · 第 {idx + 1} 句</p>
              <button onClick={() => { setPlaying(!playing); playSentenceAudio() }} className="w-20 h-20 rounded-full bg-brand-500 text-white flex items-center justify-center mx-auto hover:bg-brand-600 shadow-lg shadow-brand-200">
                {playing ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" className="ml-1" />}
              </button>
              {showAnswer && <p className="mt-8 text-lg text-slate-700">{sentence.en}</p>}
              <button onClick={() => setShowAnswer(!showAnswer)} className="mt-6 text-sm text-brand-600 hover:underline">{showAnswer ? '隐藏答案' : '显示答案'}</button>
            </div>
          )}

          {/* 口语模式：视频 + 大字句子 + 长按说话 */}
          {isSpeaking && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="mx-auto max-w-[720px] p-3 pb-0">
                <VideoPlayer
                  ref={playerRef}
                  source={course?.source}
                  currentTime={currentTime}
                  playing={playing}
                  onTimeUpdate={setCurrentTime}
                  onPlayStateChange={setPlaying}
                  onDuration={setDuration}
                />
                <div className="flex items-center gap-2 mt-2">
                  <input type="range" min={0} max={duration || (sentences[sentences.length - 1]?.end || 100)} step={0.1}
                    value={Math.min(currentTime, duration || currentTime)}
                    onChange={(e) => { const t = Number(e.target.value); setCurrentTime(t); playerRef.current?.seek(t) }}
                    className="flex-1 h-1 accent-brand-500 cursor-pointer" style={{ accentColor: '#a855f7' }} />
                  <span className="text-[11px] tabular-nums text-slate-400 flex-shrink-0">{idx + 1}/{sentences.length}</span>
                </div>
              </div>
              {!speechResult && (
                <div className="px-5 py-8 text-center min-h-[160px] flex flex-col items-center justify-center">
                  {talkDisplayMode === 'none' || talkDisplayMode === 'blind' ? (
                    <p className="text-[20px] text-slate-400 leading-snug">盲读模式 · 不看提示，直接开口朗读</p>
                  ) : talkDisplayMode === 'chinese' ? (
                    <p className="text-[24px] font-semibold text-slate-800 leading-snug">{sentence.zh}</p>
                  ) : (
                    <p className="text-[24px] font-semibold text-slate-800 leading-snug">{sentence.en}</p>
                  )}
                </div>
              )}
              {!speechResult ? (
                <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-4 py-3 flex items-center justify-center gap-4 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
                  <button onClick={playSentenceAudio} className="w-11 h-11 rounded-full border border-slate-200 text-slate-500 flex items-center justify-center flex-shrink-0" title="重播本句"><RotateCcw size={19} /></button>
                  <button
                    disabled={assessing}
                    onMouseDown={startRecording} onMouseUp={finishRecording} onMouseLeave={finishRecording}
                    onTouchStart={(e) => { e.preventDefault(); startRecording() }} onTouchEnd={(e) => { e.preventDefault(); finishRecording() }}
                    className={`flex-1 max-w-sm h-12 rounded-full flex items-center justify-center gap-2 text-white font-semibold select-none transition disabled:opacity-70 ${recording ? 'scale-[1.02] shadow-lg' : ''}`}
                    style={{ background: assessing ? '#64748b' : recording ? '#ef4444' : '#a333ff' }}
                  >
                    {assessing ? <><Loader2 size={19} className="animate-spin" /> 分析中...</> : <><Mic size={19} /> {recording ? '松开结束' : '长按说话'}</>}
                  </button>
                  <button onClick={() => setShowWordDetail(!showWordDetail)} className="w-11 h-11 rounded-full border border-slate-200 text-slate-500 flex items-center justify-center flex-shrink-0" title="更多"><ChevronUp size={19} className={`transition ${showWordDetail ? 'rotate-180' : ''}`} /></button>
                </div>
              ) : (
                <div className="px-5 pb-32 pt-3">
                  {/* 原站口语结果：句子本身逐词着色（读对绿 / 读错红），不再单独显示纯色原文 */}
                  <div className="text-center">
                    <div className="text-[11px] text-slate-400 mb-2.5">口语 · 朗读句子</div>
                    <div className="flex flex-wrap items-end justify-center gap-x-0.5 gap-y-3 leading-none">
                      {sentence.en.split(/\s+/).map((token, i) => {
                        const w = speechWords?.[i]
                        const good = w?.status === 'ok'
                        const miss = w?.status === 'miss'
                        const color = good ? '#16a34a' : (miss ? '#fb7185' : '#e11d48')
                        const m = token.match(/^([\p{L}'’\-]+)(.*)$/u)
                        const stem = m ? m[1] : token
                        const punct = m ? m[2] : ''
                        return (
                          <button key={i} onClick={() => w && setWordDetail({ ...w, w: stem, i })}
                            className="flex flex-col items-center px-[1px] group" title={w ? `${stem} · 点击查看标准发音 / 我的发音` : stem}>
                            <span className="text-[11px] font-normal text-slate-400 h-[15px] whitespace-nowrap">{w?.ph || ''}</span>
                            <span className="text-[23px] font-semibold whitespace-nowrap transition group-hover:opacity-70" style={{ color }}>{stem}<span className="text-slate-400">{punct}</span></span>
                            <span className="mt-1 h-[3px] w-full min-w-[14px] rounded-full" style={{ background: color }} />
                          </button>
                        )
                      })}
                    </div>
                    <div className="mt-3 flex justify-center gap-4 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1"><i className="inline-block w-2 h-2 rounded-full bg-emerald-500" />读对</span>
                      <span className="flex items-center gap-1"><i className="inline-block w-2 h-2 rounded-full bg-rose-500" />读错 / 漏读</span>
                    </div>
                  </div>

                  {/* 原站口语结果：2x2 评分卡，总得分卡带整句录音播放 */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-400"><Sparkles size={12} /> 总得分</div>
                        <div className="mt-1 text-[28px] font-bold leading-none text-slate-800">{speechResult.total}</div>
                      </div>
                      <button onClick={() => playMyAudio(0, null)} className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center hover:bg-emerald-200 transition" title="播放我的整段录音">
                        {playingMine ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
                      </button>
                    </div>
                    {[
                      { label: '准确度', icon: Check, value: speechResult.accuracy, color: 'text-sky-500' },
                      { label: '流利度', icon: Sparkles, value: speechResult.fluency, color: 'text-rose-400' },
                      { label: '完整度', icon: Star, value: speechResult.integrity, color: 'text-violet-500' },
                    ].map((c) => {
                      const Icon = c.icon
                      return (
                        <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
                          <div className={`flex items-center gap-1 text-[11px] text-slate-400 ${c.color}`}><Icon size={12} /> {c.label}</div>
                          <div className="mt-1 text-[22px] font-bold leading-none text-slate-800">{c.value}<span className="ml-0.5 text-[11px] font-normal text-slate-400">/100</span></div>
                        </div>
                      )
                    })}
                  </div>

                  <p className="mt-6 text-center text-[13px] text-slate-400">{sentence.zh}</p>
                  {speechTranscript && <p className="mt-2 text-center text-[11px] text-slate-300">识别：{speechTranscript}</p>}
                  <div className="mt-5 flex justify-center gap-3">
                    <Button variant="outline" onClick={() => { setSpeechResult(null); setSpeechWords(null); setSpeechTranscript(''); setWordDetail(null); setPlayingMine(false) }}><Mic size={15} /> 重录</Button>
                    <Button onClick={nextAndPlay}>下一句 <ChevronRight size={15} /></Button>
                  </div>
                  <audio ref={myAudioRef} src={speechAudioUrl} className="hidden" />
                </div>
              )}
              {/* 原站单词详情面板：标准发音 / 我的发音 */}
              {wordDetail && (
                <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/30 p-5" onClick={() => setWordDetail(null)}>
                  <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[22px] font-semibold text-slate-900">{wordDetail.w}</span>
                        <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${wordDetail.status === 'ok' ? 'bg-emerald-50 text-emerald-600' : wordDetail.status === 'miss' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
                          {wordDetail.status === 'ok' ? '读对' : wordDetail.status === 'miss' ? '漏读' : '读错'}
                        </span>
                      </div>
                      <button onClick={() => setWordDetail(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                    </div>
                    <div className="mt-1 text-[13px] text-slate-400">{wordDetail.ph || '//'}</div>
                    <div className="mt-1 text-right">
                      <div className="text-[28px] font-bold leading-none text-rose-500">{wordDetail.score ?? 0}</div>
                      <div className="text-[10px] text-slate-400">准确度</div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-slate-200 p-3 text-[12px] text-slate-400">准确度<div className="mt-1 text-[16px] font-bold text-rose-500">{wordDetail.score ?? 0}<span className="text-[10px] font-normal"> 分</span></div></div>
                      <div className="rounded-xl border border-slate-200 p-3 text-[12px] text-slate-400">流利度<div className="mt-1 text-[16px] font-bold text-slate-700">{Math.min(100, (wordDetail.score ?? 0) + 8)}<span className="text-[10px] font-normal"> 分</span></div></div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <button onClick={() => speak(wordDetail.w, 0.9)} className="rounded-xl border border-slate-200 p-3 flex items-center gap-2 hover:border-violet-300 transition">
                        <span className="w-8 h-8 shrink-0 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center"><Volume2 size={16} /></span>
                        <span className="text-left"><span className="block text-[13px] font-medium text-slate-700">标准发音</span><span className="block text-[10px] text-slate-400">正确读法</span></span>
                      </button>
                      <button onClick={() => playMyAudio(wordDetail.start, wordDetail.end)} className="rounded-xl border border-slate-200 p-3 flex items-center gap-2 hover:border-rose-300 transition">
                        <span className="w-8 h-8 shrink-0 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center"><Mic size={16} /></span>
                        <span className="text-left"><span className="block text-[13px] font-medium text-slate-700">我的发音</span><span className="block text-[10px] text-slate-400">听听自己</span></span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {showWordDetail && <div className="px-4 pb-28">{wordCard}</div>}
            </div>
          )}

          {/* 听写模式：视频原声 + 输入 */}
          {isDictation && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="mx-auto max-w-[720px] p-3 pb-0">
                <VideoPlayer
                  ref={playerRef}
                  source={course?.source}
                  currentTime={currentTime}
                  playing={playing}
                  onTimeUpdate={setCurrentTime}
                  onPlayStateChange={setPlaying}
                  onDuration={setDuration}
                />
                <div className="flex items-center gap-2 mt-2">
                  <input type="range" min={0} max={duration || (sentences[sentences.length - 1]?.end || 100)} step={0.1}
                    value={Math.min(currentTime, duration || currentTime)}
                    onChange={(e) => { const t = Number(e.target.value); setCurrentTime(t); playerRef.current?.seek(t) }}
                    className="flex-1 h-1 accent-brand-500 cursor-pointer" style={{ accentColor: '#a855f7' }} />
                  <span className="text-[11px] tabular-nums text-slate-400 flex-shrink-0">{idx + 1}/{sentences.length}</span>
                </div>
              </div>
              <div className="px-5 py-8">
                {!dictStarted ? (
                  <button onClick={() => { setDictStarted(true); playSentenceAudio() }} className="w-full py-4 rounded-xl bg-slate-100 text-slate-600 font-medium">
                    准备好了吗？点我开始（按空格键/回车键开始）
                  </button>
                ) : (
                  <div className="relative">
                    <AnswerInput
                      inputRef={inputRef}
                      value={answer}
                      onChange={(v) => { setAnswer(v); setResult(null) }}
                      target={sentence.en}
                      placeholder="听原声，写出英文句子..."
                      style={answerStyle}
                      result={result}
                      onEnter={submit}
                    />
                    {result && <div className={`mt-3 p-3 rounded-xl text-sm ${result.correct ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{result.feedback} · 得分 {result.score}</div>}
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                      <Button variant="outline" onClick={playSentenceAudio}><RotateCcw size={15} /> 重听原声</Button>
                      <Button variant="outline" onClick={() => setShowAnswer(!showAnswer)}><Eye size={15} /> {showAnswer ? '隐藏答案' : '看答案'}</Button>
                      <Button onClick={submit}><Check size={16} /> 提交</Button>
                    </div>
                    {showAnswer && <div className="mt-4 p-4 rounded-xl bg-slate-50 text-center text-lg text-slate-700">{sentence.en}</div>}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 中译英模式：原站沉浸式——视频在上，题目在下 */}
          {mode === 'translation' && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="mx-auto max-w-[720px] p-3 pb-0">
                <VideoPlayer
                  ref={playerRef}
                  source={course?.source}
                  currentTime={currentTime}
                  playing={playing}
                  onTimeUpdate={setCurrentTime}
                  onPlayStateChange={setPlaying}
                  onDuration={setDuration}
                />
                <div className="flex items-center gap-2 mt-2">
                  <input type="range" min={0} max={duration || (sentences[sentences.length - 1]?.end || 100)} step={0.1}
                    value={Math.min(currentTime, duration || currentTime)}
                    onChange={(e) => { const t = Number(e.target.value); setCurrentTime(t); playerRef.current?.seek(t) }}
                    className="flex-1 h-1 accent-brand-500 cursor-pointer" style={{ accentColor: '#a855f7' }} />
                  <span className="text-[11px] tabular-nums text-slate-400 flex-shrink-0">{idx + 1}/{sentences.length}</span>
                </div>
              </div>
              <div className="text-center px-5 py-8">
                <div className="text-xs text-slate-400 mb-3">中译英 · 输入对应的英文</div>
                <p className="text-[28px] font-semibold text-slate-800 leading-snug">{sentence.zh}</p>
              </div>
              <div className="relative">
                <AnswerInput
                  inputRef={inputRef}
                  value={answer}
                  onChange={(v) => { setAnswer(v); setResult(null) }}
                  target={sentence.en}
                  placeholder="在这里输入英文..."
                  style={answerStyle}
                  result={result}
                  onEnter={submit}
                />
                {result && <div className={`mt-3 p-3 rounded-xl text-sm ${result.correct ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{result.feedback} · 得分 {result.score}</div>}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <Button variant="outline" onClick={() => setShowAnswer(!showAnswer)}><Eye size={15} /> {showAnswer ? '隐藏答案' : '看答案'}</Button>
                <Button onClick={submit}><Check size={16} /> 提交</Button>
              </div>
              {showAnswer && <div className="mt-4 p-4 rounded-xl bg-slate-50 text-center text-lg text-slate-700">{sentence.en}</div>}
            </div>
          )}

          {/* 底部翻页（仅中译英/听力等，观看与口语/听写用各自控制栏） */}
          {mode !== 'watching' && mode !== 'reading' && !isSpeaking && !isDictation && (
            <div className="mt-6 flex items-center justify-between">
              <Button variant="ghost" onClick={prev} disabled={idx === 0}><ChevronLeft size={16} /> 上一句</Button>
              <Button variant="outline" onClick={() => navigate(-1)}>退出练习</Button>
              <Button variant="ghost" onClick={next} disabled={idx === sentences.length - 1}>下一句 <ChevronRight size={16} /></Button>
            </div>
          )}
        </div>
      </div>

      {/* 观看/阅读模式底部固定控制栏（全屏时由全屏层自带的控制栏接管） */}
      {!isFullscreen && (mode === 'watching' || mode === 'reading') && bottomBar}

      {/* 宠物助手（右下角，对照原站；长按/点击随机换一只） */}
      {!isFullscreen && gameSettings.pet.enabled && ['watching', 'reading', 'speaking', 'talking'].includes(mode) && (
        <button
          onClick={() => {
            const pets = ['Tian Long', 'Bendix', 'Crafternauta', 'Wukong', 'Chopper', 'Spyro', '菜菜', 'Vix', 'RX-78-2 Gundam', 'Bolt']
            const cur = pets.indexOf(gameSettings.pet.current)
            const nextPet = pets[(cur + 1 + Math.floor(Math.random() * (pets.length - 1))) % pets.length]
            setGameSettings((p) => ({ ...p, pet: { ...p.pet, current: nextPet } }))
            toast(`换成了 ${nextPet}`, 'info')
          }}
          className="fixed right-3 bottom-24 z-30 text-[34px] leading-none drop-shadow-lg hover:scale-110 transition active:scale-95"
          title="点击换一只宠物"
        >
          {PET_EMOJI[gameSettings.pet.current] || '🐱'}
        </button>
      )}

      {/* 句子列表抽屉（移动端） */}
      {showList && (
        <div className="fixed inset-0 z-50 flex justify-end"><div className="absolute inset-0 bg-black/40" onClick={() => setShowList(false)} />
          <div className="relative w-full max-w-md bg-white h-full overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-lg">句子列表</h3><button onClick={() => setShowList(false)}><X size={20} /></button></div>
            {sentenceList(true)}
          </div>
        </div>
      )}

      {/* AI 助手 */}
      <Modal open={aiOpen} onClose={() => setAiOpen(false)} title="随堂 AI 助手" dark>
        <div className="space-y-3">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-500 text-white flex items-center justify-center flex-shrink-0"><Sparkles size={17} /></div>
            <div className="flex-1 bg-white/5 rounded-xl p-4 text-sm leading-relaxed">
              <p className="font-semibold mb-2">这句的核心点：</p>
              <p className="text-white/70">{sentence.explanation || `「${sentence.en}」表达了"${sentence.zh}"。重点关注句中的动词搭配和语序。`}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['拆解语法', '讲解短语', '存为笔记'].map((x) => <button key={x} onClick={() => toast(`${x}已完成`, 'success')} className="py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs border border-white/10">{x}</button>)}
          </div>
        </div>
      </Modal>

      {/* 游戏设置（对照原站 11 个标签的完整设置面板） */}
      <GameSettings
        open={showGameSettings}
        onClose={() => setShowGameSettings(false)}
        settings={gameSettings}
        setSettings={setGameSettings}
        toast={toast}
      />

      {/* 播放设置（对照原站面板） */}
      <Modal open={showPlaySettings} onClose={() => setShowPlaySettings(false)} title="播放设置" width="max-w-md">
        <div className="space-y-6">
          <div>
            <div className="text-sm font-semibold text-slate-700 mb-2">每句播放</div>
            <div className="flex rounded-xl bg-slate-100 p-1">
              {[1, 2, 3].map((n) => (
                <button key={n} onClick={() => savePlaySettings({ repeats: n })}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${playSettings.repeats === n ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}>
                  {n} 遍
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-2">从下一句起生效</p>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-700 mb-2">句末节奏</div>
            <div className="flex rounded-xl bg-slate-100 p-1">
              {[{ v: 'continuous', t: '连续' }, { v: 'stop', t: '句末停' }].map((o) => (
                <button key={o.v} onClick={() => savePlaySettings({ endBehavior: o.v })}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${playSettings.endBehavior === o.v ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}>
                  {o.t}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-2">{playSettings.endBehavior === 'continuous' ? '一句接一句连续播放' : '每句播放完暂停，手动继续'}</p>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-semibold text-slate-700">句间停顿</div>
              <span className="text-sm font-bold text-brand-600 tabular-nums">{playSettings.gap.toFixed(1)}s</span>
            </div>
            <input type="range" min={0} max={5} step={0.5} value={playSettings.gap}
              onChange={(e) => savePlaySettings({ gap: Number(e.target.value) })}
              className="w-full h-1.5 accent-brand-500 cursor-pointer" style={{ accentColor: '#a855f7' }} />
            <p className="text-xs text-slate-400 mt-2">0 秒即立即进入下一句</p>
          </div>
          <Button className="w-full" onClick={() => { setShowPlaySettings(false); toast('播放设置已保存', 'success') }}>完成</Button>
        </div>
      </Modal>
    </div>
  )
}
