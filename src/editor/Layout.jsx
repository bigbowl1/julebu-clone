import React, { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Package, ExternalLink, Menu } from 'lucide-react'
import { BrandLogo, EndSwitcher, useToast } from '../components/UI'
import { ApiConfigButton } from '../components/ApiConfig'

// 编辑端只保留一项核心功能：课程包；另一项用于切换到学习端
const NAV = [
  { to: '/editor/packs', icon: Package, label: '课程包' },
]

export default function EditorLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const toast = useToast()

  const navItem = (item, mobile = false) => {
    const Icon = item.icon
    const cls = mobile
      ? ({ isActive }) => `flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-[11px] font-medium transition ${isActive ? 'text-brand-300 bg-brand-500/20' : 'text-slate-400'}`
      : ({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${isActive ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`
    return <NavLink key={item.to} to={item.to} className={cls}><Icon size={mobile ? 21 : 19} /><span>{item.label}</span></NavLink>
  }

  const sidebar = (
    <aside className={`${collapsed ? 'w-[76px]' : 'w-60'} flex-shrink-0 bg-ink-900 border-r border-white/5 flex flex-col transition-all h-screen sticky top-0`}>
      <div className="h-16 flex items-center px-4 border-b border-white/5">
        <BrandLogo size={30} dark withText={false} />
      </div>
      <div className="flex-1 py-5 px-3">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest px-3 mb-3">功能</div>
        {NAV.map((n) => navItem(n))}
      </div>
      <div className="p-3 border-t border-white/5">
        <a href="/app/courses" className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white transition"><ExternalLink size={19} /><span>返回学习端</span></a>
      </div>
    </aside>
  )

  return (
    <div className="flex min-h-screen bg-ink-900 text-white">
      <div className="hidden md:block">{sidebar}</div>
      {mobileOpen && <div className="fixed inset-0 z-50 md:hidden"><div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} /><div className="absolute left-0 top-0 h-full">{sidebar}</div></div>}

      <div className="flex-1 min-w-0 flex flex-col">
        {/* 顶栏：无钻石、无问号、无品牌标题 */}
        <header className="h-16 bg-ink-850 border-b border-white/5 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button className="md:hidden text-slate-400" onClick={() => setMobileOpen(true)}><Menu size={22} /></button>
            <button onClick={() => setCollapsed(!collapsed)} className="hidden md:block text-slate-500 hover:text-white"><Menu size={20} /></button>
            <span className="font-semibold text-lg">课程包</span>
          </div>
          <div className="flex items-center gap-2">
            <ApiConfigButton dark toast={toast} />
            <div className="[&_.bg-slate-100\\/80]:bg-white/10 [&_.ring-slate-200\\/70]:ring-white/10 [&_.text-slate-500]:text-slate-400 [&_.hover\\:text-slate-700:hover]:text-white [&_.bg-white]:!bg-brand-500 [&_.text-brand-600]:!text-white">
              <EndSwitcher side="editor" />
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8"><Outlet /></main>

        {/* 移动端底部导航 */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-ink-850/95 backdrop-blur-md border-t border-white/5 flex items-center justify-around px-2 py-1.5">
          {NAV.map((t) => navItem(t, true))}
          <a href="/app/courses" className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-[11px] font-medium text-slate-400"><ExternalLink size={21} /><span>返回学习端</span></a>
        </nav>
      </div>
    </div>
  )
}
