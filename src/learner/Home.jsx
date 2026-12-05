import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Flame, CalendarDays, Target, Gift, Sparkles, BookOpen, ChevronRight,
  Check, Trophy, Users, BarChart3, Play, Clock, Zap, Share2, RotateCcw,
} from 'lucide-react'
import { Button, Progress, Modal, useToast } from '../components/UI'
import { useStore } from '../store'

const WEEK = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const TASKS = [
  { title: '完成第一课', reward: 100, desc: '选择一个课程，然后练习一个知识点', done: false },
  { title: '开口说一句', reward: 80, desc: '选择口语模式，练习一个口语', done: false },
  { title: '绑定微信服务号', reward: 20, desc: '绑定后不错过每一次打卡提醒', done: false },
  { title: '测测你的英语水平', reward: 50, desc: '3 分钟测出你的词汇量', done: false },
]

export default function LearnerHome() {
  const { checkins, checkin, joinedPacks, packs, user } = useStore()
  const [showRule, setShowRule] = useState(false)
  const toast = useToast()
  const navigate = useNavigate()
  const todayDone = checkins.includes(new Date().toISOString().slice(0, 10))
  const myPacks = packs.filter((p) => joinedPacks.includes(p.id))

  const months = Array.from({ length: 35 }, (_, i) => {
    const d = new Date(2026, 10, 24 + i)
    return { date: d, active: checkins.includes(d.toISOString().slice(0, 10)) }
  })

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* 欢迎 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">你好，{user?.name || '学习者'} 👋</h1>
          <p className="text-sm text-slate-500 mt-1">今天也要加油，让坚持变得上瘾</p>
        </div>
        <Button onClick={() => navigate('/app/courses')} className="hidden sm:flex"><Play size={16} fill="white" /> 开始练习</Button>
      </div>

      {/* 打卡卡片 */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2"><Flame className="text-orange-500" size={20} /><h2 className="font-bold text-lg">每日打卡</h2></div>
          <div className="flex gap-2">
            <button onClick={() => setShowRule(true)} className="text-xs text-slate-400 hover:text-brand-600">打卡规则说明</button>
            <button onClick={() => toast('打卡设置已打开', 'info')} className="text-xs text-slate-400 hover:text-brand-600">打卡设置</button>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="text-xs text-slate-500">连胜</div>
              <div className="text-3xl font-extrabold text-brand-600 mt-1">{checkins.length}<span className="text-base ml-1">天</span></div>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="text-xs text-slate-500">累计打卡</div>
              <div className="text-2xl font-extrabold text-slate-800 mt-1">{checkins.length}<span className="text-sm ml-1">天</span></div>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-2"><span className="text-sm font-semibold">今日目标</span><span className="text-sm text-brand-600 font-bold">0/5</span></div>
            <Progress value={0} />
            <div className="mt-5">
              <div className="text-sm font-semibold mb-3">本周打卡记录</div>
              <div className="grid grid-cols-7 gap-2">
                {WEEK.map((d, i) => (
                  <div key={d} className="text-center">
                    <div className={`w-10 h-10 mx-auto rounded-full border-2 flex items-center justify-center ${i < 5 ? 'border-slate-200' : i === 5 ? 'border-brand-400 bg-brand-50' : 'border-slate-200'}`}>
                      {i < 5 ? <Check size={16} className="text-slate-300" /> : null}
                    </div>
                    <div className={`text-[11px] mt-1.5 ${i === 5 ? 'text-brand-600 font-semibold' : 'text-slate-400'}`}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => toast('打卡日历已打开', 'info')}><CalendarDays size={14} /> 打卡日历</Button>
              <Button size="sm" onClick={() => { if (todayDone) toast('今天已打卡', 'info'); else { checkin(); toast('打卡成功 +5 钻石 🎉', 'success') } }}>
                {todayDone ? <Check size={14} /> : <Zap size={14} />} {todayDone ? '今日已打卡' : '立即打卡'}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => toast('炫耀战绩海报已生成', 'success')}><Share2 size={14} /> 炫耀战绩</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* 新手任务 */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
          <div className="flex items-center gap-2 mb-4"><Sparkles className="text-brand-500" size={19} /><h2 className="font-bold text-lg">新手任务</h2></div>
          <div className="space-y-3">
            {TASKS.map((t, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition">
                <div className="w-9 h-9 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0"><Target size={17} /></div>
                <div className="flex-1 min-w-0"><div className="font-semibold text-sm">{t.title}</div><div className="text-xs text-slate-400 mt-0.5 truncate">{t.desc}</div></div>
                <span className="text-xs text-amber-600 font-semibold flex items-center gap-1">+{t.reward}</span>
                <Button size="sm" variant="outline" onClick={() => toast('任务已开始', 'success')}>去完成</Button>
              </div>
            ))}
          </div>
        </div>

        {/* 学习提示 */}
        <div className="bg-gradient-to-br from-brand-600 to-fuchsia-600 rounded-2xl p-6 text-white shadow-lg shadow-brand-200 flex flex-col">
          <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-4"><Zap size={22} /></div>
          <h3 className="font-bold text-lg">每天练一点</h3>
          <p className="text-sm text-white/80 mt-2 flex-1">坚持每日打卡，用句子积累地道表达，让进步看得见。</p>
          <Button className="bg-white text-brand-700 hover:bg-slate-100 mt-4" onClick={() => navigate('/app/courses')}>去练习</Button>
        </div>
      </div>

      {/* 我的课程 & 复习本 */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
          <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><BookOpen className="text-blue-500" size={19} /><h2 className="font-bold text-lg">我的课程</h2></div><Link to="/app/courses" className="text-xs text-brand-600 hover:underline">查看全部</Link></div>
          {myPacks.length ? myPacks.slice(0, 2).map((p) => (
            <Link key={p.id} to={`/app/courses/${p.id}`} className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/30 transition mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-white flex items-center justify-center text-xl">📚</div>
              <div className="flex-1 min-w-0"><div className="font-semibold text-sm truncate">{p.title}</div><div className="text-xs text-slate-400 mt-1">{p.courses.length} 节课</div><Progress value={0} height="h-1.5" /></div>
              <ChevronRight size={16} className="text-slate-300" />
            </Link>
          )) : <p className="text-sm text-slate-400 py-6 text-center">还没有课程，去商城看看吧</p>}
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
          <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><RotateCcwIcon /><h2 className="font-bold text-lg">复习本</h2></div><Link to="/app/review" className="text-xs text-brand-600 hover:underline">去复习</Link></div>
          <div className="text-center py-6">
            <div className="text-4xl mb-3">🧠</div>
            <p className="text-sm text-slate-500">智能复习，巩固学习内容</p>
            <p className="text-xs text-slate-400 mt-1">今日进度 0 / 0</p>
            <Button size="sm" variant="outline" className="mt-4" onClick={() => navigate('/app/review')}>开始复习</Button>
          </div>
        </div>
      </div>

      {/* 商城推荐 & 热力图 */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
          <div className="flex items-center justify-between mb-4"><h2 className="font-bold text-lg">课程包商城</h2><Link to="/app/mall" className="text-xs text-brand-600 hover:underline">逛逛 →</Link></div>
          <p className="text-sm text-slate-500">将常用课程包添加到主页，让学习更便捷高效</p>
          <div className="flex gap-3 mt-4">
            {['🎤 TED演讲', '📺 老友记', '📰 BBC新闻'].map((x, i) => <div key={i} className="flex-1 bg-slate-50 rounded-xl p-3 text-xs text-center hover:bg-brand-50 cursor-pointer transition">{x}</div>)}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
          <div className="flex items-center gap-2 mb-4"><BarChart3 className="text-emerald-500" size={19} /><h2 className="font-bold text-lg">学习热力图</h2><span className="text-xs text-slate-400">2026年12月</span></div>
          <div className="grid grid-cols-7 gap-1.5">
            {months.map((m, i) => <div key={i} title={m.date.toDateString()} className={`aspect-square rounded-[3px] ${m.active ? 'bg-brand-500' : i % 7 === 0 ? 'bg-emerald-100' : 'bg-slate-100'}`} />)}
          </div>
          <div className="flex items-center justify-end gap-1.5 mt-3 text-[10px] text-slate-400">少 <span className="w-3 h-3 bg-slate-100 rounded-sm" /><span className="w-3 h-3 bg-emerald-100 rounded-sm" /><span className="w-3 h-3 bg-brand-500 rounded-sm" /> 多</div>
        </div>
      </div>

      {/* 规则弹窗 */}
      <Modal open={showRule} onClose={() => setShowRule(false)} title="打卡规则说明">
        <div className="space-y-3 text-sm text-slate-600">
          <p>🎯 每日完成 5 个练习点即可达成今日目标。</p>
          <p>🔥 连续打卡可以积累连胜天数，中断后重新计算。</p>
          <p>💎 每次打卡奖励 5 钻石，可用于 AI 讲解、成分分析等功能。</p>
          <p>📖 中译英、听写、口语模式计入打卡；阅读、观看、听力不计入。</p>
        </div>
      </Modal>
    </div>
  )
}

function RotateCcwIcon() { return <RotateCcw size={19} className="text-purple-500" /> }
