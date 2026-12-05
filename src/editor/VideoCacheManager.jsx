import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Film, Trash2, X, HardDrive, RefreshCw, CheckCircle2, AlertCircle, GripVertical } from 'lucide-react'
import { apiUrl } from '../ai'
import { Button, useToast } from '../components/UI'

// 编辑端「视频缓存管理」：列出服务端缓存的视频，长按（手机）/右键（桌面）弹出删除菜单。
export default function VideoCacheManager() {
  const toast = useToast()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [totalMB, setTotalMB] = useState(0)
  const [menu, setMenu] = useState(null)     // { bvid, x, y }
  const longPressTimer = useRef(null)
  const movedRef = useRef(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const resp = await fetch(apiUrl('/api/cache/videos'))
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      const data = await resp.json()
      setItems(data.items || [])
      setTotalMB(data.totalMB || 0)
    } catch (e) {
      toast('读取缓存列表失败：' + e.message, 'error')
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => { load() }, [load])

  // 长按/右键菜单
  const openMenu = (e, item) => {
    e.preventDefault?.()
    const isTouch = e.type?.startsWith('touch') || e.pointerType === 'touch'
    let x = e.clientX, y = e.clientY
    if (isTouch && e.touches?.[0]) { x = e.touches[0].clientX; y = e.touches[0].clientY }
    setMenu({ bvid: item.bvid, title: item.title, x: x || 100, y: y || 100 })
  }

  const startPress = (e, item) => {
    movedRef.current = false
    const isTouch = e.pointerType === 'touch' || e.type === 'touchstart'
    if (!isTouch) return // 桌面用右键，不触发长按计时
    longPressTimer.current = setTimeout(() => openMenu(e, item), 550)
  }
  const cancelPress = () => {
    if (longPressTimer.current) { clearTimeout(longPressTimer.current); longPressTimer.current = null }
  }
  const onMove = () => { movedRef.current = true; cancelPress() }

  useEffect(() => () => cancelPress(), [])

  const doDelete = async (bvid, subtitle) => {
    cancelPress()
    const target = items.find((i) => i.bvid === bvid)
    setMenu(null)
    try {
      const resp = await fetch(apiUrl('/api/cache/delete'), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bvid, subtitle }),
      })
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      const data = await resp.json()
      toast(`已删除 ${data.removed?.length || 0} 个缓存文件`, 'success')
      setItems((list) => list.filter((i) => i.bvid !== bvid))
      setTotalMB((m) => Math.max(0, +(m - (target?.sizeMB || 0)).toFixed(1)))
    } catch (e) {
      toast('删除失败：' + e.message, 'error')
    }
  }

  return (
    <div className="bg-ink-800 border border-white/5 rounded-2xl p-5 mb-6">
      <div className="flex items-center justify-between gap-3 mb-1">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-brand-500/20 text-brand-300 flex items-center justify-center"><HardDrive size={18} /></div>
          <div>
            <h2 className="font-bold text-base">视频缓存管理</h2>
            <p className="text-[11px] text-slate-500">导入的视频会自动缓存 · 长按或右键可删除</p>
          </div>
        </div>
        <button onClick={load} title="刷新" className="p-2 rounded-lg text-slate-400 hover:bg-white/5 hover:text-brand-300 transition"><RefreshCw size={16} className={loading ? 'animate-spin' : ''} /></button>
      </div>

      <div className="flex items-center gap-4 mt-3 mb-4 text-xs text-slate-500">
        <span>已缓存 <strong className="text-slate-300">{items.length}</strong> 个视频</span>
        <span>占用 <strong className="text-brand-300">{totalMB} MB</strong></span>
      </div>

      {loading ? (
        <div className="py-8 text-center text-slate-500 text-sm"><RefreshCw size={20} className="animate-spin mx-auto mb-2" />加载中…</div>
      ) : items.length === 0 ? (
        <div className="py-8 text-center text-slate-500 text-sm"><Film size={28} className="mx-auto mb-2 opacity-40" />暂无缓存视频，导入课程后会自动缓存</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item) => (
            <div
              key={item.bvid}
              className="group relative bg-ink-900/60 border border-white/5 hover:border-brand-500/30 rounded-xl p-3.5 transition select-none cursor-default"
              onContextMenu={(e) => openMenu(e, item)}
              onPointerDown={(e) => startPress(e, item)}
              onPointerUp={cancelPress}
              onPointerLeave={cancelPress}
              onPointerMove={onMove}
              onTouchStart={(e) => startPress(e, item)}
              onTouchEnd={cancelPress}
              onTouchMove={onMove}
            >
              <div className="flex items-start gap-2.5">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-500/30 to-fuchsia-500/20 flex items-center justify-center text-brand-300 flex-shrink-0"><Film size={18} /></div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate" title={item.title}>{item.title}</div>
                  <div className="text-[11px] text-slate-500 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>{item.sizeMB} MB</span>
                    {item.duration && <span>· {item.duration}</span>}
                    {item.hasSubtitle && <span className="text-emerald-400/80">· 含字幕</span>}
                  </div>
                  <a href={item.url} target="_blank" rel="noreferrer" className="text-[10px] text-slate-600 hover:text-brand-300 truncate block mt-1">{item.bvid}</a>
                </div>
                <button onClick={(e) => { e.stopPropagation(); openMenu(e, item) }} title="删除" className="p-1.5 rounded-lg text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 transition flex-shrink-0"><Trash2 size={15} /></button>
              </div>
              <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center gap-1 text-[10px] text-slate-600"><GripVertical size={12} /> 长按 / 右键管理</div>
            </div>
          ))}
        </div>
      )}

      {/* 长按/右键操作菜单 */}
      {menu && (
        <div className="fixed inset-0 z-[96]" onMouseDown={() => setMenu(null)}>
          <div
            className="absolute bg-ink-700 border border-white/10 rounded-xl shadow-2xl py-1.5 w-48 overflow-hidden animate-fade-up"
            style={{ left: Math.min(menu.x, (typeof window !== 'undefined' ? window.innerWidth : 400) - 200), top: Math.min(menu.y, (typeof window !== 'undefined' ? window.innerHeight : 800) - 160) }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="px-3 py-1.5 text-[11px] text-slate-400 truncate border-b border-white/5" title={menu.title}>{menu.title}</div>
            <button onClick={() => doDelete(menu.bvid, true)} className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 transition"><Trash2 size={15} /> 删除视频和字幕</button>
            <button onClick={() => doDelete(menu.bvid, false)} className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-amber-300 hover:bg-amber-500/10 transition"><Film size={15} /> 仅删除视频</button>
            <button onClick={() => setMenu(null)} className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5 transition"><X size={15} /> 取消</button>
          </div>
        </div>
      )}
    </div>
  )
}
