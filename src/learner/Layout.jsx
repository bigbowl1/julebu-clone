import React, { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { BookOpen, PenTool, Menu } from 'lucide-react'
import { BrandLogo, EndSwitcher, useToast } from '../components/UI'
import { ApiConfigButton } from '../components/ApiConfig'

// 学习端只保留两项：我的课程包、编辑端
const NAV = [
  { to: '/app/courses', icon: BookOpen, label: '我的课程包' },
  { to: '/editor/packs', icon: PenTool, label: '编辑端', external: true },
]

export default function LearnerLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const toast = useToast()

  const navItem = (item, mobile = false) => {
    const Icon = item.icon
    const cls = mobile
      ? ({ isActive }) => `flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-[11px] font-medium transition ${isActive ? 'text-brand-600 bg-brand-50' : 'text-slate-400'}`
      : ({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}`
    if (item.external) {
      return <a key={item.label} href={item.to} className={mobile ? cls({ isActive: false }) : cls({ isActive: false })}><Icon size={mobile ? 21 : 19} /><span>{item.label}</span></a>
    }
    return <NavLink key={item.to} to={item.to} className={cls}><Icon size={mobile ? 21 : 19} /><span>{item.label}</span></NavLink>
  }

  const sidebar = (
    <aside className={`${collapsed ? 'w-[76px]' : 'w-60'} flex-shrink-0 bg-white border-r border-slate-100 flex flex-col transition-all h-screen sticky top-0`}>
      <div className="h-16 flex items-center px-4 border-b border-slate-100">
        <BrandLogo size={30} withText={false} />
      </div>
      <div className="flex-1 py-5 px-3">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest px-3 mb-3">功能</div>
        {NAV.map((n) => navItem(n))}
      </div>
      <div className="p-3 border-t border-slate-100 text-center text-[11px] text-slate-300">我的学习空间</div>
    </aside>
  )

  return (
    <div className="flex min-h-screen bg-slate-50/70">
      <div className="hidden md:block">{sidebar}</div>
      {mobileOpen && <div className="fixed inset-0 z-50 md:hidden"><div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} /><div className="absolute left-0 top-0 h-full">{sidebar}</div></div>}

      <div className="flex-1 min-w-0 flex flex-col">
        {/* 顶栏：无金币、无问号、无品牌标题 */}
        <header className="h-14 bg-white/90 backdrop-blur border-b border-slate-100 flex items-center justify-between px-4 md:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button className="md:hidden text-slate-500" onClick={() => setMobileOpen(true)}><Menu size={22} /></button>
            <button onClick={() => setCollapsed(!collapsed)} className="hidden md:block text-slate-400 hover:text-brand-600"><Menu size={20} /></button>
            <span className="font-semibold text-slate-700">我的课程包</span>
          </div>
          <div className="flex items-center gap-2">
            <ApiConfigButton dark={false} toast={toast} />
            <EndSwitcher side="learn" />
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 pb-24 md:pb-6"><Outlet /></main>

        {/* 移动端底部导航：同样只有两项 */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-100 flex items-center justify-around px-2 py-1.5">
          {NAV.map((t) => navItem(t, true))}
        </nav>
      </div>
    </div>
  )
}
