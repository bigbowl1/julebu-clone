import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Plus, ArrowUpDown, BookOpen, Clock, ChevronRight, Layers,
  FolderPlus, Sparkles, Play, PenTool, ArrowRight, GraduationCap,
} from 'lucide-react'
import { Button, Modal, Progress, useToast } from '../components/UI'
import { useStore } from '../store'

const COVERS = [
  'from-violet-500 via-purple-500 to-fuchsia-500',
  'from-sky-500 via-blue-500 to-indigo-500',
  'from-emerald-500 via-teal-500 to-cyan-500',
  'from-amber-500 via-orange-500 to-rose-500',
]

export default function CoursePacks() {
  const { packs, joinedPacks, addPack, progress } = useStore()
  const [sortOpen, setSortOpen] = useState(false)
  const [sort, setSort] = useState('最近练习')
  const [newOpen, setNewOpen] = useState(false)
  const [groupName, setGroupName] = useState('')
  const toast = useToast()
  const navigate = useNavigate()
  const myPacks = packs.filter((p) => joinedPacks.includes(p.id))

  const totalCourses = myPacks.reduce((s, p) => s + (p.courses?.length || 0), 0)

  const openPack = (p) => navigate(`/app/courses/${p.id}`)

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* 欢迎横幅 */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-purple-600 to-fuchsia-600 text-white shadow-xl shadow-brand-500/20">
        <div className="absolute -right-16 -top-20 w-72 h-72 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute right-24 -bottom-24 w-56 h-56 bg-white/10 rounded-full blur-2xl" />
        <div className="relative px-6 md:px-10 py-9 md:py-11 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 px-3 py-1 rounded-full mb-4">
              <Sparkles size={13} /> 我的学习空间
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">我的课程包</h1>
            <p className="mt-2 text-white/80 text-sm md:text-base">打开一个课程包，开始今天的句子练习吧</p>
          </div>
          <div className="flex items-center gap-3">
            <Button className="!bg-white !text-brand-700 hover:!bg-white/90 !shadow-none" onClick={() => setNewOpen(true)}>
              <FolderPlus size={16} /> 新建课程组
            </Button>
          </div>
        </div>
      </div>

      {/* 统计条 */}
      <div className="grid grid-cols-3 gap-3 md:gap-5">
        {[
          { icon: Layers, label: '课程包', value: myPacks.length, color: 'text-violet-600 bg-violet-50' },
          { icon: BookOpen, label: '课程', value: totalCourses, color: 'text-sky-600 bg-sky-50' },
          { icon: GraduationCap, label: '已发布', value: myPacks.filter((p) => p.published).length, color: 'text-emerald-600 bg-emerald-50' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-3 md:p-5 flex items-center gap-2 md:gap-4">
            <div className={`w-9 h-9 md:w-12 md:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${s.color}`}><s.icon size={20} /></div>
            <div className="min-w-0">
              <div className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-none">{s.value}</div>
              <div className="text-xs text-slate-400 mt-1.5 whitespace-nowrap">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 工具栏 */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800">全部课程包 <span className="text-sm font-normal text-slate-400 ml-1">{myPacks.length}</span></h2>
        <div className="relative">
          <Button size="sm" variant="outline" onClick={() => setSortOpen(!sortOpen)}><ArrowUpDown size={14} /> {sort}</Button>
          {sortOpen && (
            <div className="absolute right-0 top-full mt-1 bg-white shadow-xl border border-slate-100 rounded-xl p-1.5 z-20 w-36 text-sm">
              {['最近练习', '最近加入', '名称'].map((s) => (
                <button key={s} onClick={() => { setSort(s); setSortOpen(false) }} className={`w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 ${sort === s ? 'text-brand-600 font-semibold' : ''}`}>{s}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {myPacks.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-16 text-center">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-brand-50 flex items-center justify-center mb-5"><BookOpen size={38} className="text-brand-500" /></div>
          <h3 className="text-lg font-bold text-slate-800">还没有课程包</h3>
          <p className="text-sm text-slate-400 mt-2 mb-6">去编辑端创建你的第一个课程包，或从商城挑选</p>
          <div className="flex items-center justify-center gap-3">
            <a href="/editor/packs"><Button><PenTool size={16} /> 去编辑端创建</Button></a>
          </div>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {myPacks.map((p, idx) => {
            const courseCount = p.courses?.length || 0
            const done = p.courses?.filter((c) => progress[c.id]?.completedNodes?.length).length || 0
            const pct = courseCount ? Math.round(done / courseCount * 100) : 0
            return (
              <div
                key={p.id}
                onClick={() => openPack(p)}
                className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div className={`relative h-36 bg-gradient-to-br ${COVERS[idx % COVERS.length]} flex items-center justify-center overflow-hidden`}>
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full" />
                  <div className="absolute -left-6 -bottom-10 w-28 h-28 bg-white/10 rounded-full" />
                  <div className="relative text-white/95 drop-shadow-lg transition-transform duration-300 group-hover:scale-110"><BookOpen size={54} strokeWidth={1.6} /></div>
                  <span className="absolute top-3 right-3 text-[11px] font-semibold bg-white/25 backdrop-blur text-white px-2.5 py-1 rounded-full">
                    {p.published ? '已发布' : '草稿'}
                  </span>
                  <span className="absolute bottom-3 left-3 text-[11px] text-white/90 font-medium">{courseCount} 节课</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-900 text-base truncate group-hover:text-brand-600 transition">{p.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 line-clamp-1">{p.desc || '句子练习课程包'}</p>
                  <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium">{done}/{courseCount} 课 · {pct}%</span>
                    <span className="flex items-center gap-1 text-slate-400"><Clock size={12} /> {p.updatedAt || '最近'}</span>
                  </div>
                  <Progress value={pct} height="h-1.5" className="mt-2" />
                  <div className="mt-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-brand-600 text-sm font-semibold">
                      <Play size={13} fill="currentColor" /> 开始练习
                    </span>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-brand-500 group-hover:translate-x-0.5 transition" />
                  </div>
                </div>
              </div>
            )
          })}

          {/* 新建引导卡 */}
          <a href="/editor/packs" className="group rounded-2xl border-2 border-dashed border-slate-200 hover:border-brand-300 hover:bg-brand-50/30 transition flex flex-col items-center justify-center min-h-[300px] text-center p-6">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-brand-100 flex items-center justify-center mb-4 transition">
              <Plus size={26} className="text-slate-400 group-hover:text-brand-500" />
            </div>
            <div className="font-semibold text-slate-600 group-hover:text-brand-600">新建课程包</div>
            <div className="text-xs text-slate-400 mt-1">前往编辑端创建</div>
            <ArrowRight size={16} className="text-slate-300 group-hover:text-brand-500 mt-3 transition" />
          </a>
        </div>
      )}

      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="新建课程组">
        <div className="space-y-4">
          <input value={groupName} onChange={(e) => setGroupName(e.target.value)} placeholder="输入课程组名称" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-brand-400 text-sm" />
          <p className="text-xs text-slate-400">课程组可以把多个课程包归类管理，方便查找。</p>
          <Button className="w-full" onClick={() => {
            if (!groupName.trim()) return toast('请输入名称', 'error')
            addPack({ id: 'grp_' + Date.now(), title: groupName, desc: '自定义课程组', createdAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10), published: false, courses: [] })
            setNewOpen(false); setGroupName(''); toast('课程组已创建', 'success')
          }}>创建</Button>
        </div>
      </Modal>
    </div>
  )
}
