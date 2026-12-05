import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Store, Search, SlidersHorizontal, BarChart3, Flame, Clock, Target, Trophy,
  RotateCcw, BookMarked, NotebookPen, BadgeCheck, Bell, Users, GraduationCap,
  Swords, Crown, Wallet, Diamond, Plus, Filter, Download, Check, Heart,
  MessageCircle, MoreHorizontal, TrendingUp, CalendarDays, ChevronRight, User,
} from 'lucide-react'
import { Button, Progress, Modal, useToast } from '../components/UI'
import { useStore } from '../store'
import { SHOP_COURSES } from '../data'

const SHELVES = ['推荐', '教材同步', '考试备考', '少儿英语', '基础学习', '场景英语', '阅读听力', '影视英语', '音乐英语']
const TAGS = ['免费', '新概念', '雅思', '四级', '专升本', '语法', '六级', 'pte']

function PageHead({ icon: Icon, title, desc, color = 'text-brand-600' }) {
  return <div className="flex items-center gap-3 mb-6"><div className={`w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center ${color}`}><Icon size={22} /></div><div><h1 className="text-2xl font-extrabold text-slate-900">{title}</h1>{desc && <p className="text-sm text-slate-500 mt-0.5">{desc}</p>}</div></div>
}

function EmptyState({ emoji = '📭', text, action }) {
  return <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center"><div className="text-5xl mb-4">{emoji}</div><p className="text-slate-500">{text}</p>{action}</div>
}

export default function MiscPages({ kind }) {
  const { diamonds, checkins, packs, joinedPacks, update } = useStore()
  const toast = useToast()
  const [shelf, setShelf] = useState('推荐')
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('')

  // 商城
  if (kind === 'mall') return (
    <div>
      <PageHead icon={Store} title="课程包商城" desc="将常用课程包添加到主页，让学习更便捷高效" />
      <div className="flex flex-wrap gap-2 mb-5">
        {SHELVES.map((s) => <button key={s} onClick={() => setShelf(s)} className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${shelf === s ? 'bg-brand-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-300'}`}>{s}</button>)}
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {TAGS.map((t, i) => <button key={t} onClick={() => toast(`已筛选：${t}`, 'info')} className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs hover:bg-brand-50 hover:text-brand-600">{i + 1}{t}</button>)}
      </div>
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative"><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索课程包" className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white outline-none focus:border-brand-400 text-sm" /></div>
        <Button variant="outline"><SlidersHorizontal size={16} /> 筛选</Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SHOP_COURSES.filter((c) => !search || c.title.includes(search)).map((c) => (
          <div key={c.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition">
            <div className="h-32 flex items-center justify-center text-5xl" style={{ background: `linear-gradient(135deg, ${c.color}22, ${c.color}55)` }}>{c.emoji}</div>
            <div className="p-4">
              <h3 className="font-bold text-slate-900 truncate">{c.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{c.author} · {c.learners} 人在学</p>
              <div className="mt-4 flex items-center justify-between"><span className={`text-sm font-bold ${c.price === '免费' ? 'text-emerald-600' : 'text-amber-600'}`}>{c.price}</span><Button size="sm" onClick={() => { if (!joinedPacks.includes(c.id)) update({ joinedPacks: [...joinedPacks, c.id], packs: [...packs, { id: c.id, title: c.title, desc: c.author, createdAt: '2026-12-05', updatedAt: '2026-12-05', published: true, courses: [{ id: c.id + '_c', title: c.title, type: 'video', duration: '5:00', published: true, sentences: [] }] }] }); toast('已添加到我的课程包', 'success') }}>获取</Button></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  // 成长分析
  if (kind === 'growth') return (
    <div>
      <PageHead icon={BarChart3} title="成长分析" desc="2026-11-29 至 2026-12-05" />
      <div className="grid sm:grid-cols-4 gap-4 mb-5">
        {[{ icon: CalendarDays, n: checkins.length || 1, l: '学习天数', c: 'text-brand-600' }, { icon: Clock, n: 0, l: '学习总时长(分)', c: 'text-blue-600' }, { icon: TrendingUp, n: 0, l: '平均每日时长', c: 'text-emerald-600' }, { icon: Flame, n: checkins.length, l: '连续学习天数', c: 'text-orange-500' }].map((x, i) => <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5"><x.icon className={x.c} size={22} /><div className={`text-3xl font-extrabold mt-3 ${x.c}`}>{x.n}</div><div className="text-xs text-slate-400 mt-1">{x.l}</div></div>)}
      </div>
      <div className="grid md:grid-cols-2 gap-5 mb-5">
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h3 className="font-bold mb-4">学习内容</h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            <Link to="/app/wallet" className="p-4 rounded-xl bg-slate-50 hover:bg-brand-50"><div className="text-2xl font-bold text-brand-600">0</div><div className="text-xs text-slate-400 mt-1">累计遇到</div></Link>
            <div className="p-4 rounded-xl bg-slate-50"><div className="text-2xl font-bold text-blue-600">0</div><div className="text-xs text-slate-400 mt-1">单词</div></div>
            <div className="p-4 rounded-xl bg-slate-50"><div className="text-2xl font-bold text-emerald-600">0</div><div className="text-xs text-slate-400 mt-1">词组</div></div>
          </div>
          <div className="mt-4 text-sm text-slate-500">课程学习总览 · 累计完成 0 节</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h3 className="font-bold mb-4">高光时刻</h3>
          <div className="space-y-3">
            <div className="flex justify-between p-3 rounded-xl bg-slate-50"><span className="text-sm text-slate-500">最高连击</span><span className="font-bold">0 题</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-50"><span className="text-sm text-slate-500">单次最高得分</span><span className="font-bold">0 分</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-50"><span className="text-sm text-slate-500">单次最佳正确率</span><span className="font-bold">0%</span></div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 p-6">
        <h3 className="font-bold mb-4">学习时长趋势</h3>
        <div className="flex gap-2 mb-4 flex-wrap">{['全部', '中译英', '听写', '听力', '口语测评', '观看'].map((t, i) => <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-lg text-xs ${tab === t || (!tab && i === 0) ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>{t}</button>)}</div>
        <div className="h-48 flex items-center justify-center text-slate-300"><BarChart3 size={48} className="opacity-30" />暂无学习记录</div>
      </div>
    </div>
  )

  // 通用列表页（复习本/生词本/笔记/免练词句）
  if (['review', 'vocabulary', 'notes', 'mastered', 'notifications'].includes(kind)) {
    const conf = {
      review: { icon: RotateCcw, title: '复习本', desc: '智能复习，巩固学习内容', tabs: ['全部复习', '按课程包'], emoji: '🧠', empty: '暂无待复习内容' },
      vocabulary: { icon: BookMarked, title: '生词本', desc: '收集遇到的生词和短语', tabs: ['全部生词', '按课程包'], emoji: '📖', empty: '还没有生词，练习时点词即可添加' },
      notes: { icon: NotebookPen, title: '笔记本', desc: '记录你的学习心得', tabs: ['全部笔记', '按课程包'], emoji: '📝', empty: '还没有笔记' },
      mastered: { icon: BadgeCheck, title: '免练词句', desc: '已掌握的内容不再重复练习', tabs: [], emoji: '✅', empty: '还没有免练词句' },
      notifications: { icon: Bell, title: '消息通知', desc: '互动消息与系统消息', tabs: ['互动消息', '系统消息'], emoji: '🔔', empty: '暂无消息' },
    }[kind]
    return (
      <div>
        <PageHead icon={conf.icon} title={conf.title} desc={conf.desc} />
        <div className="flex flex-wrap gap-2 mb-5">
          {conf.tabs.map((t, i) => <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-xl text-sm font-medium ${tab === t || (!tab && i === 0) ? 'bg-brand-50 text-brand-600' : 'bg-white border border-slate-200 text-slate-600'}`}>{t}</button>)}
          <div className="flex-1" />
          {kind === 'vocabulary' && <Button variant="outline" size="sm" onClick={() => toast('生词已导出', 'success')}><Download size={14} /> 导出</Button>}
          <Button variant="outline" size="sm"><Filter size={14} /> 筛选</Button>
          <Button variant="outline" size="sm">批量选择</Button>
          {['review', 'vocabulary'].includes(kind) && <Button size="sm"><Plus size={14} /> 开始学习</Button>}
        </div>
        <EmptyState emoji={conf.emoji} text={conf.empty} />
      </div>
    )
  }

  // 动态广场
  if (kind === 'dynamics') return (
    <div>
      <PageHead icon={Users} title="动态广场" desc="和 80 万学习者一起分享进步" />
      <div className="flex flex-wrap gap-2 mb-5">
        {['为你推荐', '关注的人'].map((t, i) => <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-xl text-sm ${tab === t || (!tab && i === 0) ? 'bg-brand-50 text-brand-600' : 'bg-white border border-slate-200 text-slate-600'}`}>{t}</button>)}
        <div className="flex-1" /><Button size="sm" onClick={() => toast('发布动态', 'info')}><Plus size={14} /> 发布动态</Button>
      </div>
      <div className="space-y-4 max-w-2xl">
        {[
          { u: 'Lin', av: '👩', t: '今天连续打卡 30 天啦！从零基础到现在能听懂 TED，坚持真的有用 💪', likes: 12, cmt: 3 },
          { u: 'Theking', av: '🧑', t: '用句乐部看完一整季老友记，台词都记住了，语感提升明显～', likes: 8, cmt: 1 },
          { u: '胡小宝', av: '👦', t: 'AI 讲解功能太好用了，长难句一秒看懂结构！', likes: 5, cmt: 2 },
        ].map((p, i) => <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5">
          <div className="flex items-center gap-3 mb-3"><div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-fuchsia-400 text-white flex items-center justify-center">{p.av}</div><div><div className="font-semibold text-sm">{p.u}</div><div className="text-xs text-slate-400">2 小时前</div></div><button className="ml-auto text-slate-400"><MoreHorizontal size={18} /></button></div>
          <p className="text-sm text-slate-700 leading-relaxed">{p.t}</p>
          <div className="flex gap-5 mt-4 text-xs text-slate-400"><button onClick={() => toast('已点赞', 'success')} className="flex items-center gap-1 hover:text-rose-500"><Heart size={15} /> {p.likes}</button><button className="flex items-center gap-1 hover:text-brand-500"><MessageCircle size={15} /> {p.cmt}</button></div>
        </div>)}
      </div>
    </div>
  )

  // 学习小组
  if (kind === 'groups') return (
    <div>
      <PageHead icon={GraduationCap} title="学习小组" desc="找到同伴，一起坚持" />
      <div className="flex flex-wrap gap-2 mb-5">
        {['全部类型', '推荐小组', '用户自建', '我创建的', '我加入的'].map((t, i) => <button key={t} onClick={() => setTab(t)} className={`px-3.5 py-2 rounded-xl text-sm ${tab === t || (!tab && i === 0) ? 'bg-brand-50 text-brand-600' : 'bg-white border border-slate-200 text-slate-600'}`}>{t}</button>)}
        <div className="flex-1" /><Button size="sm" onClick={() => toast('创建小组', 'info')}><Plus size={14} /> 创建小组</Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[['雅思备考互助组', '328 人', '🎯'], ['每日打卡挑战营', '1.2k 人', '🔥'], ['老友记台词精学', '486 人', '📺']].map(([n, m, e], i) => <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md transition"><div className="text-3xl mb-3">{e}</div><h3 className="font-bold">{n}</h3><p className="text-xs text-slate-400 mt-1">{m} · 小组</p><Button size="sm" variant="outline" className="mt-4 w-full" onClick={() => toast('已加入小组', 'success')}>加入</Button></div>)}
      </div>
    </div>
  )

  // PK 对战
  if (kind === 'pk') return (
    <div>
      <PageHead icon={Swords} title="PK 对战" desc="实时匹配，和别人比谁更快更准" />
      <div className="flex gap-2 mb-5"><Button onClick={() => toast('正在匹配对手…', 'info')}><Swords size={16} /> 快速匹配</Button><Button variant="outline" onClick={() => toast('创建房间', 'info')}><Plus size={16} /> 创建房间</Button><Button variant="outline" onClick={() => toast('已刷新', 'success')}>刷新</Button></div>
      <div className="bg-white rounded-2xl border border-slate-100 p-6"><h3 className="font-bold mb-4">房间大厅</h3><EmptyState emoji="⚔️" text="暂无房间，创建一个开始对战吧" /></div>
    </div>
  )

  // 排行榜
  if (kind === 'leaderboard') return (
    <div>
      <PageHead icon={Trophy} title="排行榜" desc="看看谁学得最努力" />
      <div className="flex flex-wrap gap-2 mb-5">
        {['学习时长', '积分排行'].map((t, i) => <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-xl text-sm ${tab === t || (!tab && i === 0) ? 'bg-brand-500 text-white' : 'bg-white border border-slate-200'}`}>{t}</button>)}
        <div className="flex-1" />
        {['周榜', '月榜', '年榜'].map((t) => <button key={t} onClick={() => toast(`已切换到${t}`, 'info')} className="px-3 py-2 rounded-xl text-sm bg-white border border-slate-200">{t}</button>)}
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        {[['🥇', 'Molian', '1,280 分钟'], ['🥈', 'user_cwqanq', '1,105 分钟'], ['🥉', 'pandegangz', '980 分钟'], ['4', '缪成智', '876 分钟'], ['5', '枣儿', '754 分钟']].map(([r, n, v], i) => <div key={i} className="flex items-center gap-4 px-5 py-4 border-b border-slate-50"><span className="w-8 text-center font-bold">{r}</span><div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-fuchsia-400" /><span className="flex-1 font-medium text-sm">{n}</span><span className="text-sm text-brand-600 font-semibold">{v}</span></div>)}
      </div>
    </div>
  )

  // 钱包
  if (kind === 'wallet') return (
    <div>
      <PageHead icon={Wallet} title="我的钱包" desc="钻石可用于 AI 讲解、成分分析等" />
      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-3"><Diamond size={22} /> 钻石余额</div>
          <div className="text-5xl font-extrabold">{diamonds}</div>
          <div className="mt-4 flex gap-3 text-sm"><span>月度钻石 {diamonds}</span><span>永久钻石 0</span></div>
          <Button className="mt-6 bg-white text-blue-700 hover:bg-slate-100" onClick={() => toast('充值页面', 'info')}>立即充值</Button>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h3 className="font-bold mb-4">钻石消费记录</h3>
          <EmptyState emoji="💎" text="暂无消费记录" />
        </div>
      </div>
    </div>
  )

  // 个人主页
  if (kind === 'profile') return (
    <div>
      <div className="bg-white rounded-2xl border border-slate-100 p-6 mb-5">
        <div className="flex items-center gap-4"><div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500 text-white flex items-center justify-center text-3xl">🎧</div><div><h1 className="text-xl font-extrabold">learner</h1><p className="text-sm text-slate-400 mt-1">0 关注 · 0 粉丝 · 0 黑名单</p></div><div className="ml-auto"><Button variant="outline" size="sm" onClick={() => toast('权益页面', 'info')}><Crown size={14} /> 查看权益</Button></div></div>
      </div>
      <div className="grid md:grid-cols-2 gap-5 mb-5">
        <div className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center justify-between"><div><div className="font-semibold">我的学习目标</div><div className="text-xs text-slate-400 mt-1">还没设置，选一个学习目标</div></div><Button size="sm" variant="outline" onClick={() => toast('去设置', 'info')}>去设置</Button></div>
        <div className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center justify-between"><div><div className="font-semibold">我的英语水平</div><div className="text-xs text-slate-400 mt-1">还没测过，花 3 分钟测出词汇量</div></div><Button size="sm" variant="outline" onClick={() => toast('水平测试', 'info')}>去测</Button></div>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 p-6">
        <div className="flex gap-4 border-b border-slate-100 pb-3 mb-4 text-sm">{['我的动态', '正在学习', '我的创作', '加入的小组'].map((t, i) => <button key={t} onClick={() => setTab(t)} className={tab === t || (!tab && i === 0) ? 'text-brand-600 font-semibold' : 'text-slate-500'}>{t}</button>)}</div>
        <EmptyState emoji="📱" text="发布第一条动态，记录你的学习旅程" action={<Button size="sm" className="mt-4" onClick={() => toast('发布动态', 'info')}>发布动态</Button>} />
      </div>
    </div>
  )

  return <EmptyState text="页面开发中" />
}
