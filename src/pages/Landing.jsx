import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Menu, X, ArrowRight, Sparkles, Play, Check, Star, Gamepad2,
  BookOpen, Brain, Mic, Zap, Trophy, Users, ChevronDown, Smartphone,
} from 'lucide-react'
import { BrandLogo, Button } from '../components/UI'

const FEATURES = [
  { icon: BookOpen, title: '句子为核心', desc: '不改词、不背孤立单词，用真实场景的句子建立语感', color: 'from-violet-500 to-purple-600' },
  { icon: Gamepad2, title: '像玩游戏一样', desc: '闯关、连击、评级 C→SSS，让坚持变得上瘾', color: 'from-fuchsia-500 to-pink-600' },
  { icon: Brain, title: 'AI 深度讲解', desc: '逐句拆分、语法成分分析、知识点讲解，随堂 AI 助手答疑', color: 'from-blue-500 to-indigo-600' },
  { icon: Mic, title: '6 种练习模式', desc: '阅读/观看/听力/中译英/听写/口语，全方位输入输出', color: 'from-emerald-500 to-teal-600' },
]

const FAQ = [
  { q: '和背单词 App 有什么不同？', a: '句乐部以完整句子为单位，注重真实语境中的搭配和语序。你练的是「怎么用」而不是「什么意思」，配合六种模式和 AI 讲解，学完就能开口。' },
  { q: '适合什么英语水平？', a: '从零基础到雅思托福都能用。系统提供从单词、语块到整句的三种拆分方式，以及简单/普通/困难三档难度，任何人都能找到合适的起点。' },
  { q: '内容够不够？', a: '商城提供免费、教材同步、考试备考、少儿英语、影视英语、音乐英语等 nine 大分类课程包；你还可以用编辑端把 B 站/抖音视频、文章、音频、图片做成专属课程。' },
  { q: '要花钱吗？', a: '完全免费。所有课程、AI 讲解和做课功能都可以直接使用，无需付费或开通会员。' },
  { q: '我是老师，怎么给学生用？', a: '老师可以用编辑端把教学材料做成闯关课程包，同步到学习端让学生练习。' },
  { q: '怎么导入自定义内容？', a: '编辑端支持文本、音频、音乐、视频、看图学词五种课程类型，还能从 B 站/抖音链接一键导入，或用浏览器插件划词收集。' },
]

const TYPING_DEMO = [
  { en: 'It looks so simple from the outside.', zh: '从外面看，这一切简单得很。' },
  { en: 'You sit in the aircraft and the lights are on.', zh: '你坐在机舱里，灯亮着。' },
]

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [typed, setTyped] = useState('')
  const [demoIdx, setDemoIdx] = useState(0)
  const navigate = useNavigate()

  const target = TYPING_DEMO[demoIdx]
  const isCorrect = typed.trim().toLowerCase() === target.en.toLowerCase()

  useEffect(() => {
    if (isCorrect) {
      const t = setTimeout(() => {
        setTyped('')
        setDemoIdx((i) => (i + 1) % TYPING_DEMO.length)
      }, 1500)
      return () => clearTimeout(t)
    }
  }, [isCorrect])

  const go = () => navigate('/app/home')

  return (
    <div className="min-h-screen bg-white">
      {/* 导航栏 */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link to="/"><BrandLogo size={34} /></Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-600 font-medium">
            <a href="#features" className="hover:text-brand-600">功能</a>
            <a href="#demo" className="hover:text-brand-600">体验</a>
            <Link to="/app/mall" className="hover:text-brand-600">课程包</Link>
            <a href="#faq" className="hover:text-brand-600">常见问题</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button onClick={go} size="sm" className="rounded-full px-5">开始学习</Button>
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden px-5 pb-4 flex flex-col gap-3 text-sm">
            <a href="#features" onClick={() => setMenuOpen(false)}>功能</a>
            <a href="#demo" onClick={() => setMenuOpen(false)}>体验</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>常见问题</a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-violet-50/60 to-white">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-brand-200/40 rounded-full blur-3xl" />
        <div className="absolute top-40 -right-20 w-80 h-80 bg-fuchsia-200/40 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-5 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 border border-brand-100 shadow-sm px-4 py-1.5 rounded-full text-sm text-slate-600 mb-7">
            <span className="flex -space-x-1">🧑‍🎓👩‍🎓👨‍🎓</span> 80万+ 用户的选择
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            像玩游戏一样，<br />用<span className="text-brand-600">句子</span>学英语
          </h1>
          <p className="mt-6 text-lg text-slate-500">谨慎体验 · 小心上瘾</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button size="lg" onClick={go} className="rounded-full px-8"><Play size={18} fill="white" /> 先玩一把</Button>
            <Button size="lg" variant="outline" onClick={go} className="rounded-full px-8">免费体验</Button>
          </div>
        </div>

        {/* 打字体验框 */}
        <div id="demo" className="relative max-w-3xl mx-auto px-5 pb-20">
          <div className="bg-white rounded-2xl shadow-xl shadow-brand-100 border border-slate-100 p-5 md:p-7">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-slate-400">用键盘输入英文，按空格确认 (1/9)</span>
              <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 font-bold flex items-center justify-center">0</span>
            </div>
            <div className="bg-slate-50 rounded-xl p-5 min-h-[80px] font-mono text-lg leading-relaxed">
              {target.en.split('').map((c, i) => {
                const typedChar = typed[i]
                let cls = 'text-slate-300'
                if (typedChar) cls = typedChar === c ? 'text-slate-800' : 'text-rose-500 bg-rose-100'
                return <span key={i} className={cls}>{c}</span>
              })}
              {isCorrect && <span className="ml-2 text-emerald-500 font-sans">✓ 正确！</span>}
            </div>
            <p className="mt-3 text-sm text-slate-400">{target.zh}</p>
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="在这里输入英文..."
              className="mt-4 w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-sm"
            />
          </div>
        </div>
      </section>

      {/* 功能介绍 */}
      <section id="features" className="py-20 bg-slate-50/70">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-slate-900">为什么选句乐派</h2>
            <p className="mt-3 text-slate-500">连对越多，越想继续</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => (
              <div key={i} className="animate-fade-up bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition" style={{ animationDelay: `${i * 80}ms` }}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} text-white flex items-center justify-center mb-4`}><f.icon size={24} /></div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {[
              { icon: Zap, n: '6 种模式', d: '阅读 · 观看 · 听力 · 中译英 · 听写 · 口语', c: 'text-amber-500' },
              { icon: Trophy, n: 'C → SSS 评级', d: '连击计分，每次练习都有成就感', c: 'text-rose-500' },
              { icon: Users, n: '80 万+ 用户', d: '动态广场、学习小组、PK 对战一起学', c: 'text-blue-500' },
            ].map((x, i) => (
              <div key={i} className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-slate-100">
                <x.icon className={x.c} size={28} />
                <div><div className="font-bold text-lg">{x.n}</div><div className="text-sm text-slate-500 mt-1">{x.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 数字 */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-5 grid grid-cols-3 gap-6 text-center">
          {[['80万+', '注册用户'], ['4000万+', '累计练习句数'], ['9 大分类', '精品课程包']].map(([n, l], i) => (
            <div key={i}><div className="text-3xl md:text-4xl font-extrabold text-brand-600">{n}</div><div className="mt-2 text-sm text-slate-500">{l}</div></div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-slate-50/70">
        <div className="max-w-3xl mx-auto px-5">
          <h2 className="text-3xl font-extrabold text-slate-900 text-center mb-12">常见问题</h2>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-slate-800">
                  {item.q}<ChevronDown size={18} className={`text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-600 to-fuchsia-600 text-white">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="text-4xl font-extrabold">立马玩起来</h2>
          <p className="mt-4 text-white/80">今天就开始，用一句话改变你的英语</p>
          <Button size="lg" onClick={go} className="mt-8 bg-white text-brand-700 hover:bg-slate-100 rounded-full px-10">免费体验</Button>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-4 gap-8 text-sm">
          <div><BrandLogo size={30} dark /><p className="mt-3 text-xs leading-relaxed">像玩游戏一样，用句子学英语。</p></div>
          <div><h4 className="text-white font-semibold mb-3">产品</h4><ul className="space-y-2"><li>功能</li><li>课程包商城</li><li>编辑端做课</li></ul></div>
          <div><h4 className="text-white font-semibold mb-3">学习</h4><ul className="space-y-2"><li>学习模式</li><li>AI 助手</li><li>成长分析</li></ul></div>
          <div><h4 className="text-white font-semibold mb-3">关于</h4><ul className="space-y-2"><li>常见问题</li><li>帮助中心</li><li>联系我们</li></ul></div>
        </div>
        <div className="max-w-6xl mx-auto px-5 mt-10 pt-6 border-t border-white/10 text-xs">Copyright © 2026 句乐派. All rights reserved.</div>
      </footer>
    </div>
  )
}
