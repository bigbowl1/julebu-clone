import React, { createContext, useContext, useState } from 'react'
import { X, CheckCircle2, Info, AlertCircle, Sparkles, GraduationCap, PenTool } from 'lucide-react'

// 顶栏「学习端 / 编辑端」一键切换（分段控件），保留当前 sharecode
export function EndSwitcher({ side = 'learn' }) {
  let q = ''
  try {
    const sc = new URLSearchParams(window.location.search).get('sharecode')
    if (sc) q = '?sharecode=' + encodeURIComponent(sc)
  } catch (e) {}
  const learn = '/app/courses' + q
  const editor = '/editor/packs' + q
  const base = 'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap'
  return (
    <div className="flex items-center gap-0.5 rounded-xl bg-slate-100/80 p-0.5 ring-1 ring-slate-200/70">
      <a href={learn} title="学习端" className={`${base} ${side === 'learn' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
        <GraduationCap size={15} /><span className="hidden sm:inline">学习端</span>
      </a>
      <a href={editor} title="编辑端" className={`${base} ${side === 'editor' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
        <PenTool size={15} /><span className="hidden sm:inline">编辑端</span>
      </a>
    </div>
  )
}

// 品牌标识：原创设计（对话气泡 + 句子高亮），非原站商标
export function BrandLogo({ size = 32, dark = false, withText = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C084FC" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <path d="M8 6h24a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H19l-8 6v-6H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z" fill="url(#bg)" />
        <path d="M11 15h13M11 21h18M11 27h9" stroke="white" strokeWidth="2.6" strokeLinecap="round" opacity=".95" />
        <circle cx="30" cy="26" r="4.5" fill="#FDE047" />
        <path d="m28 26 1.4 1.4L32.5 24.4" stroke="#7C3AED" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {withText && <span className={`text-lg font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>句乐派</span>}
    </div>
  )
}

// Toast 通知
const ToastCtx = createContext(null)
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const show = (message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 items-center pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className="animate-fade-up flex items-center gap-2.5 bg-white text-slate-800 px-4 py-3 rounded-xl shadow-xl border border-slate-200 text-sm font-medium">
            {t.type === 'success' ? <CheckCircle2 size={17} className="text-emerald-500" /> : t.type === 'info' ? <Info size={17} className="text-blue-500" /> : <AlertCircle size={17} className="text-rose-500" />}
            {t.message}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}
export const useToast = () => useContext(ToastCtx)

// 模态框
export function Modal({ open, onClose, title, children, width = 'max-w-lg', dark = false }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onMouseDown={onClose}>
      <div
        className={`w-full ${width} rounded-2xl shadow-2xl overflow-hidden animate-fade-up ${dark ? 'bg-ink-800 text-white border border-white/10' : 'bg-white text-slate-900'}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {title && (
          <div className={`flex items-center justify-between px-6 pt-5 pb-3 ${dark ? 'border-white/10' : 'border-slate-100'} border-b`}>
            <h3 className="text-lg font-bold">{title}</h3>
            <button onClick={onClose} className={`p-1.5 rounded-lg transition ${dark ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}><X size={18} /></button>
          </div>
        )}
        <div className="px-6 py-5 max-h-[75vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}

// 进度条
export function Progress({ value, color = 'bg-brand-500', height = 'h-2', striped = false }) {
  return (
    <div className={`w-full ${height} bg-slate-200/70 rounded-full overflow-hidden`}>
      <div className={`${height} ${color} rounded-full transition-all duration-500 ${striped ? 'progress-stripes' : ''}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}

// 钻石图标
export function Diamond({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M6 3h12l4 6-10 12L2 9l4-6Z" fill="#38BDF8" />
      <path d="M6 3h12l4 6H2l4-6Z" fill="#7DD3FC" />
      <path d="m12 21-4-12h8l-4 12Z" fill="#0EA5E9" opacity=".5" />
    </svg>
  )
}

// AI 徽标
export function AiBadge({ children = 'AI', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-gradient-to-r from-brand-500 to-fuchsia-500 text-white text-[10px] font-bold ${className}`}>
      <Sparkles size={10} /> {children}
    </span>
  )
}

// 通用按钮
export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition active:scale-[.98] disabled:opacity-50 disabled:pointer-events-none'
  const variants = {
    primary: 'bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/25',
    secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-700',
    outline: 'border border-slate-300 hover:border-brand-400 hover:text-brand-600 bg-white text-slate-700',
    ghost: 'hover:bg-slate-100 text-slate-600',
    dark: 'bg-white/10 hover:bg-white/15 text-white border border-white/10',
  }
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3 text-base' }
  return <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>{children}</button>
}
