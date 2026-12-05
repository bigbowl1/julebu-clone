// 模拟 AI 服务层
// 复刻平台的 AI 能力流程：字幕识别 → 智能拆分 → 生成讲解 → 成分分析 → 看图学词
// 真实接入时，将每个函数替换为后端 API 调用即可（接口签名保持一致）

import { SAMPLE_SENTENCES, REAL_COURSE_META } from './data'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

// 基础词库：用于本地"智能"解析（演示用，真实场景调用 AI 大模型）
const LEXICON = {
  engine: { ph: '/ˈendʒɪn/', zh: '发动机', pos: '名词' },
  aircraft: { ph: '/ˈeəkrɑːft/', zh: '飞机', pos: '名词' },
  jet: { ph: '/dʒet/', zh: '喷气式', pos: '名词' },
  start: { ph: '/stɑːt/', zh: '启动', pos: '动词' },
  simple: { ph: '/ˈsɪmpl/', zh: '简单的', pos: '形容词' },
  run: { ph: '/rʌn/', zh: '运行', pos: '动词' },
  lights: { ph: '/laɪts/', zh: '灯', pos: '名词' },
  key: { ph: '/kiː/', zh: '钥匙', pos: '名词' },
}

function guessPhonetic(w) {
  const key = w.toLowerCase().replace(/[^a-z]/g, '')
  if (LEXICON[key]) return LEXICON[key].ph
  const vowels = (key.match(/[aeiou]/g) || []).length
  return `/${key.slice(0, 6) || 'ə'}${vowels > 2 ? 'ː' : ''}/`
}
function guessPos(w) {
  const key = w.toLowerCase().replace(/[^a-z]/g, '')
  if (LEXICON[key]) return LEXICON[key].pos
  if (/ing$/.test(key)) return '动词'
  if (/ly$/.test(key)) return '副词'
  if (/tion|ment|ness|er$|or$/.test(key)) return '名词'
  if (/the|a$|an$/.test(key)) return '限定词'
  if (/is|are|was|were|do|does|have|has/.test(key)) return '助动词'
  return '名词'
}
function guessZh(w) {
  const key = w.toLowerCase().replace(/[^a-z]/g, '')
  return LEXICON[key]?.zh || w
}

// 本地零成本 AI 增强：真实音标 + opus-mt 翻译 + 词性 + 简单讲解
// 后端 /api/enrich 不可用时自动降级到内置词库/规则
async function enrichSentences(texts) {
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 60000) // 首次加载模型可能较慢
    const resp = await fetch(apiUrl('/api/enrich'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texts }),
      signal: ctrl.signal,
    })
    clearTimeout(timer)
    if (!resp.ok) return null
    const data = await resp.json()
    if (!data.ok || !Array.isArray(data.items) || data.items.length !== texts.length) return null
    return data.items
  } catch {
    return null
  }
}

// 1. 文本智能拆分：把一段文本拆成句子并逐词解析
export async function splitText(text, onProgress) {
  const raw = text.split(/(?<=[.!?。！？])\s+/).filter(Boolean).map((s) => s.trim()).filter(Boolean)
  if (!raw.length) return []

  onProgress?.(10)
  // 优先走后端真实增强（翻译/音标/词性）
  const enriched = await enrichSentences(raw)
  onProgress?.(85)

  const sentences = raw.map((en, i) => {
    const e = enriched?.[i]
    const words = e?.words?.length
      ? e.words
      : en.split(/\s+/).slice(0, 20).map((w) => ({
          w: w.replace(/[.,!?]/g, ''), ph: guessPhonetic(w), zh: guessZh(w), pos: guessPos(w),
        }))
    return {
      id: `ai_s${Date.now()}_${i}`, start: i * 4, end: i * 4 + 4, en,
      zh: e?.zh || '（AI 翻译结果：' + en.slice(0, 40) + '…）',
      words,
      grammar: e?.grammar || { subject: words[0]?.w, predicate: words[1]?.w },
      explanation: e?.explanation || '',
      _real: !!e,
    }
  })
  onProgress?.(100)
  return sentences
}

// 2. 生成讲解：为句子生成详细知识点讲解
export async function generateExplanation(sentence, onProgress) {
  onProgress?.(20)
  // 句子已带后端讲解则直接返回
  if (sentence.explanation) {
    onProgress?.(100)
    return sentence.explanation
  }
  const words = sentence.words || []
  const keyPoints = words.slice(0, 4).map((w) => `「${w.w}」${w.pos}，意为"${w.zh}"`).join('；')
  onProgress?.(75)
  await delay(200)
  const result = `${sentence.en}\n\n【句意】${sentence.zh}\n\n【结构分析】本句主干为 "${words[0]?.w || ''} ${words[1]?.w || ''}..."。${keyPoints}。\n\n【学习要点】注意句子中的固定搭配和词的语境含义，结合上下文记忆效果更佳。`
  onProgress?.(100)
  return result
}

// 3. 成分分析：解析句子语法成分
export async function analyzeGrammar(sentence, onProgress) {
  onProgress?.(25)
  const words = sentence.words || []
  const g = sentence.grammar
  onProgress?.(80)
  const result = {
    subject: g?.subject || words[0]?.w || '—',
    predicate: g?.predicate || words[1]?.w || '—',
    object: g?.object || words.find((w) => ['名词', '代词'].includes(w.pos))?.w || '—',
    modifier: g?.modifier || words.find((w) => w.pos === '形容词')?.w || '—',
    parts: words.map((w) => ({ word: w.w, role: guessRole(w.pos) })),
  }
  onProgress?.(100)
  return result
}

function guessRole(pos) {
  const map = { 名词: '宾语/主语', 代词: '主语/宾语', 动词: '谓语', 形容词: '定语/表语', 副词: '状语', 介词: '介词', 限定词: '限定语', 助动词: '助动词', 短语: '短语' }
  return map[pos] || '成分'
}

// 4. URL 导入管线：下载 → 识别字幕 → AI 拆分 → 创建课程
// 真实识别优先：若配置了 ASR 后端（VITE_ASR_API），调用它完成真实语音转写；
// 否则对内置示例视频返回已离线生成的真实 42 句转写数据，其它视频降级为提示。
const ASR_API = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_ASR_API) || ''

// 线上网关带访问控制：透传 sharecode（网页版读 URL；App 版路由跳转后读固化值）
import { getShareCode, isNativeApp } from './platform'
import { loadAsrConfig, isAsrConfigured } from './asrConfig'

export function apiUrl(path) {
  let code = ''
  try { code = getShareCode() } catch { /* ignore */ }
  const base = ASR_API.replace(/\/$/, '')
  // 避免 base 已含 /api 时 path 再带 /api，拼成 /api/api/xxx 导致 405
  let p = path
  if (base.endsWith('/api') && p.startsWith('/api/')) p = p.slice(4)
  return `${base}${p}${code ? (p.includes('?') ? '&' : '?') + 'sharecode=' + encodeURIComponent(code) : ''}`
}

const STAGE_LABELS = [
  { key: 'download', label: '下载视频' },
  { key: 'asr', label: '识别字幕' },
  { key: 'split', label: 'AI 智能拆分' },
  { key: 'create', label: '创建课程' },
]

function reportStage(onStage, activeKey, percent) {
  STAGE_LABELS.forEach((s, i) => {
    const idx = STAGE_LABELS.findIndex((x) => x.key === activeKey)
    onStage?.({
      stage: s.key,
      label: s.label,
      status: i < idx ? 'done' : i === idx ? 'processing' : 'pending',
      percent: i < idx ? 100 : i === idx ? percent : 0,
    })
  })
}

export function extractBvid(url) {
  const m = String(url || '').match(/(BV[0-9A-Za-z]{10})/)
  return m ? m[1] : null
}

// 修复 Whisper/VAD 在停顿处误切出的孤立尾句（如把 'video.' 单独切成一句）。
// 规则与后端 server/asr_service.py 的 merge_broken_segments 一致：
// 当前句 <=3 词、首字母小写、上一句未以句末标点收尾 -> 并回上一句。
// 保留 'Okay, good.' / 'Alright.' 这类独立语气词。作为前端兜底，
// 即使后端尚未重启加载新代码，新导入的字幕也能在此修正。
function shouldMergeBack(prevText, curText) {
  const cur = String(curText || '').trim()
  const prev = String(prevText || '').trim()
  if (!cur) return false
  const words = cur.split(/\s+/)
  if (words.length > 3) return false
  const first = cur[0]
  if (!(first >= 'a' && first <= 'z') && !/\d/.test(first)) return false
  if (/[.!?。！？]$/.test(prev)) return false
  return true
}

// 解析 B站合集/短链，返回合集内所有视频（供批量导入选择）
export async function fetchCollection(url) {
  try {
    const resp = await fetch(apiUrl('/api/collection'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    })
    if (!resp.ok) throw new Error(`collection ${resp.status}`)
    const data = await resp.json()
    if (!Array.isArray(data.videos)) throw new Error('invalid collection')
    return data
  } catch (e) {
    console.warn('[collection] 解析失败：', e.message)
    return null
  }
}

export function mergeCutSentences(sentences) {
  if (!Array.isArray(sentences)) return sentences
  const merged = []
  for (const s of sentences) {
    const text = String(s?.en || '').trim()
    if (!text) continue
    if (merged.length && shouldMergeBack(merged[merged.length - 1].en, text)) {
      const prev = merged[merged.length - 1]
      merged[merged.length - 1] = {
        ...prev,
        en: (prev.en.trim() + ' ' + text).trim(),
        end: s.end,
        words: [...(prev.words || []), ...(s.words || [])],
      }
    } else {
      merged.push({ ...s, en: text })
    }
  }
  return merged.map((s, i) => ({ ...s, id: `s${i + 1}` }))
}

export async function importFromUrl(url, onStage) {
  const bvid = extractBvid(url)

  // 路径一：真实 ASR 后端已配置 —— 调用后端做真实识别
  if (ASR_API) {
    try {
      reportStage(onStage, 'download', 10)
      const resp = await fetch(apiUrl('/api/import'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      if (!resp.ok) throw new Error(`ASR 服务返回 ${resp.status}`)
      const data = await resp.json()
      reportStage(onStage, 'asr', 100)
      reportStage(onStage, 'split', 100)
      reportStage(onStage, 'create', 100)
      return {
        title: data.title || guessVideoTitle(url),
        // 前端兜底：修正 VAD 误切的孤立尾句，不依赖后端是否加载新代码
        sentences: mergeCutSentences(data.sentences || []),
        duration: data.duration || '',
        recognized: true,
        engine: data.engine || 'whisper',
      }
    } catch (e) {
      // 后端不可用时继续走兜底
      console.warn('[ASR] 后端调用失败，改用本地数据：', e.message)
    }
  }

  // 路径二：内置示例视频 —— 返回离线生成的真实 42 句转写
  if (bvid === 'BV1ox411e7oY') {
    for (const s of STAGE_LABELS) {
      for (let p = 10; p <= 100; p += 10) {
        reportStage(onStage, s.key, p)
        await delay(45)
      }
    }
    return {
      title: guessVideoTitle(url),
      sentences: SAMPLE_SENTENCES,
      duration: REAL_COURSE_META.duration,
      recognized: true,
      engine: 'whisper(离线预生成)',
    }
  }

  // 路径三：其它视频且无后端 —— 明确提示，不再伪造 7 句
  for (const s of STAGE_LABELS) {
    for (let p = 10; p <= 100; p += 10) {
      reportStage(onStage, s.key, p)
      await delay(45)
    }
  }
  return {
    title: guessVideoTitle(url),
    sentences: [],
    duration: '',
    recognized: false,
    notice: '该视频尚未配置真实识别服务。请部署 ASR 后端（见 README）或导入内置示例视频。',
  }
}

function guessVideoTitle(url) {
  if (/bilibili/i.test(url)) return 'B站视频 · 待识别'
  if (/douyin/i.test(url)) return '抖音视频 · 待识别'
  return '从 URL 导入的课程'
}

// 5. 看图学词：图像识别物体（模拟）
export async function recognizeImage(onProgress) {
  const objects = [
    { word: 'airplane', zh: '飞机', ph: '/ˈeəpleɪn/', emoji: '✈️' },
    { word: 'engine', zh: '发动机', ph: '/ˈendʒɪn/', emoji: '⚙️' },
    { word: 'wing', zh: '机翼', ph: '/wɪŋ/', emoji: '🛩️' },
    { word: 'sky', zh: '天空', ph: '/skaɪ/', emoji: '☁️' },
    { word: 'cloud', zh: '云', ph: '/klaʊd/', emoji: '🌥️' },
    { word: 'pilot', zh: '飞行员', ph: '/ˈpaɪlət/', emoji: '👨‍✈️' },
  ]
  for (let i = 0; i < objects.length; i++) {
    if (onProgress) onProgress(Math.round(((i + 1) / objects.length) * 100))
    await delay(300)
  }
  return objects
}

// 6b. 零成本词级口语评测：录音转写 -> 逐词比对（faster-whisper）
// audioBlob 为 MediaRecorder 录制的音频；target 为目标英文句；duration 秒
export async function assessSpeech(audioBlob, target, duration = 2) {
  if (!ASR_API) return null
  try {
    const buf = await audioBlob.arrayBuffer()
    const bytes = new Uint8Array(buf)
    let binary = ''
    const chunk = 0x8000
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
    }
    const audio_b64 = btoa(binary)
    const body = { target, audio_b64, duration }
    // 仅 App 原生环境 + 用户在 API 设置里启用且填全凭证时，才启用腾讯云云端识别。
    // 网页版恒不携带 cloud 字段，继续使用本地 whisper（保持原识别分析模式不变）。
    try {
      if (isNativeApp()) {
        const c = loadAsrConfig()
        if (c.enabled && isAsrConfigured(c)) body.cloud = c
      }
    } catch { /* 平台模块不可用时按网页版处理 */ }
    const resp = await fetch(apiUrl('/api/assess'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (!resp.ok) throw new Error(`assess ${resp.status}`)
    return await resp.json()
  } catch (e) {
    console.warn('[assess] 评测失败：', e.message)
    return null
  }
}

// 6. 智能打分（口语/拼写）
export async function scoreAnswer(userAnswer, correctAnswer) {
  await delay(500)
  const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g, '').trim()
  const a = normalize(userAnswer)
  const b = normalize(correctAnswer)
  if (a === b) return { score: 100, correct: true, feedback: '完美！完全正确 🎉' }
  if (b.includes(a) || a.includes(b)) return { score: 75, correct: false, feedback: '很接近了，再检查一下细节' }
  const common = [...a].filter((c) => b.includes(c)).length
  const score = Math.min(95, Math.round((common / Math.max(b.length, 1)) * 100))
  return { score, correct: false, feedback: score > 50 ? '差一点点，再试试' : '再想想，或查看提示' }
}
