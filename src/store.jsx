import React, { createContext, useContext, useState, useEffect } from 'react'
import { INITIAL_COURSE_PACKS, REAL_COURSE_META } from './data'
import { REAL_SENTENCES } from './realData'

// 数据版本：升级为真实 42 句 ASR 转写数据。低于此版本的本地缓存会被迁移。
const DATA_VERSION = 2

const StoreContext = createContext(null)

const DEFAULT_STATE = {
  user: { name: '我的学习', avatar: '🎧' },
  diamonds: 564,
  monthlyDiamonds: 564,
  packs: INITIAL_COURSE_PACKS,
  joinedPacks: ['pack_demo'],
  progress: {},          // courseId -> { sentenceIdx, completedNodes: [] }
  inbox: [],
  checkins: [],          // 打卡日期列表
  favorites: [],
}

function load() {
  try {
    const raw = localStorage.getItem('sentence-quest-state')
    if (!raw) return { ...DEFAULT_STATE, _v: DATA_VERSION }
    const saved = JSON.parse(raw)
    if (saved._v >= DATA_VERSION) return { ...DEFAULT_STATE, ...saved }
    // 迁移：把旧的 demo 课程（7 句 mock）升级为真实 42 句转写数据
    const packs = (saved.packs || []).map((p) => ({
      ...p,
      courses: (p.courses || []).map((c) =>
        c.id === 'course_demo' || /BV1ox411e7oY/.test(c.source || '')
          ? {
              ...c,
              title: REAL_COURSE_META.title,
              source: `https://www.bilibili.com/video/${REAL_COURSE_META.bvid}`,
              duration: REAL_COURSE_META.duration,
              sentences: REAL_SENTENCES,
            }
          : c
      ),
    }))
    return { ...DEFAULT_STATE, ...saved, packs, _v: DATA_VERSION }
  } catch {
    return { ...DEFAULT_STATE, _v: DATA_VERSION }
  }
}

// 检测一组句子里是否存在 VAD 误切的孤立尾句（与后端 _should_merge_back 同规则）。
// 用于只修复真正有断句问题的课程，内置示例课程（已校准的 42 句）不会被误伤。
function hasBrokenCuts(sentences) {
  if (!Array.isArray(sentences)) return false
  for (let i = 1; i < sentences.length; i++) {
    const prev = String(sentences[i - 1]?.en || '').trim()
    const cur = String(sentences[i]?.en || '').trim()
    if (!cur) continue
    const words = cur.split(/\s+/)
    if (words.length <= 3 && /^[a-z0-9]/.test(cur) && !/[.!?。！？]$/.test(prev)) return true
  }
  return false
}

import { getShareCode } from './platform'

function apiWithShare(path) {
  let code = ''
  try { code = getShareCode() } catch { /* ignore */ }
  return `${path}${code ? (path.includes('?') ? '&' : '?') + 'sharecode=' + encodeURIComponent(code) : ''}`
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    localStorage.setItem('sentence-quest-state', JSON.stringify(state))
  }, [state])

  // 一次性迁移：修复早期导入课程里的 VAD 断句错误（如 'video.' 被单独切成一句）。
  // 后端已用合并规则重建字幕缓存，这里对有断句问题的 B 站视频课程重新拉取；
  // 只在检测到问题时执行，且失败不改动原数据，下次打开仍会重试。
  useEffect(() => {
    if (localStorage.getItem('sq-cut-fix-v1') === 'done') return
    let cancelled = false
    const fix = async () => {
      const targets = []
      ;(state.packs || []).forEach((p) => (p.courses || []).forEach((c) => {
        if (c.type === 'video' && /BV[0-9A-Za-z]{10}/.test(c.source || '') && hasBrokenCuts(c.sentences)) {
          targets.push({ packId: p.id, courseId: c.id, source: c.source })
        }
      }))
      if (!targets.length) { localStorage.setItem('sq-cut-fix-v1', 'done'); return }
      for (const t of targets) {
        if (cancelled) return
        try {
          const resp = await fetch(apiWithShare('/api/import'), {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: t.source }),
          })
          if (!resp.ok) continue
          const data = await resp.json()
          if (!Array.isArray(data.sentences) || !data.sentences.length) continue
          setState((s) => ({
            ...s,
            packs: (s.packs || []).map((p) => p.id !== t.packId ? p : {
              ...p,
              courses: (p.courses || []).map((c) => c.id !== t.courseId ? c : {
                ...c, sentences: data.sentences,
                duration: data.duration || c.duration,
              }),
            }),
          }))
        } catch { /* 网络失败则保留原数据，下次重试 */ }
      }
      if (!cancelled) localStorage.setItem('sq-cut-fix-v1', 'done')
    }
    fix()
    return () => { cancelled = true }
    // 仅在首次挂载执行；state 取加载时的快照即可
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const update = (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }))

  const login = (account) => update({ user: { name: account || 'learner', avatar: '🎧' } })
  const logout = () => update({ user: null })

  const spendDiamonds = (amount) => {
    let ok = false
    setState((s) => {
      if (s.diamonds < amount) return s
      ok = true
      return { ...s, diamonds: s.diamonds - amount }
    })
    return ok
  }

  const addDiamonds = (amount) => setState((s) => ({ ...s, diamonds: s.diamonds + amount, monthlyDiamonds: s.monthlyDiamonds + amount }))

  const saveProgress = (courseId, info) => setState((s) => ({
    ...s,
    progress: { ...s.progress, [courseId]: { ...(s.progress[courseId] || {}), ...info } },
  }))

  const addPack = (pack) => setState((s) => ({ ...s, packs: [pack, ...s.packs], joinedPacks: [pack.id, ...s.joinedPacks] }))

  const updatePack = (packId, patch) => setState((s) => ({
    ...s,
    packs: s.packs.map((p) => (p.id === packId ? { ...p, ...patch, updatedAt: new Date().toISOString().slice(0, 10) } : p)),
  }))

  const deletePack = (packId) => setState((s) => ({ ...s, packs: s.packs.filter((p) => p.id !== packId) }))

  const checkin = () => setState((s) => {
    const today = new Date().toISOString().slice(0, 10)
    if (s.checkins.includes(today)) return s
    return { ...s, checkins: [...s.checkins, today], diamonds: s.diamonds + 5 }
  })

  const value = {
    ...state, update, login, logout, spendDiamonds, addDiamonds,
    saveProgress, addPack, updatePack, deletePack, checkin,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
