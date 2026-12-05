import React from 'react'
import { Link } from 'react-router-dom'
import { Diamond, Sparkles, Package, ArrowRight, PlayCircle, Clock, BarChart3, Gift } from 'lucide-react'
import { Button, Diamond as DiamondIcon } from '../components/UI'
import { useStore } from '../store'

export default function EditorDashboard() {
  const { diamonds, monthlyDiamonds, packs } = useStore()
  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white">欢迎回来</h1>
        <p className="text-slate-400 mt-2">今天又是美好的一天！</p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-6">
        {/* 钻石余额 */}
        <div className="bg-ink-800 border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-sm text-slate-300"><DiamondIcon size={18} /> 钻石余额</div>
            <div className="flex gap-3 text-xs text-brand-300"><button>查看规则</button><button>查看记录</button></div>
          </div>
          <div className="text-5xl font-extrabold text-white mt-3">{diamonds}</div>
          <p className="text-xs text-slate-500 mt-3">可用于句子拆分、生成知识点讲解等 AI 功能</p>
          <div className="mt-5 pt-4 border-t border-white/5 flex gap-6 text-sm">
            <div><div className="text-slate-500 text-xs">月度钻石</div><div className="font-bold mt-1">{monthlyDiamonds}</div></div>
            <div><div className="text-slate-500 text-xs">永久钻石</div><div className="font-bold mt-1">0</div></div>
          </div>
        </div>

        {/* 新手教程 */}
        <a href="https://www.bilibili.com/video/BV1a2GezAEur/" target="_blank" rel="noreferrer" className="bg-gradient-to-br from-brand-600/30 to-fuchsia-600/10 border border-brand-500/30 rounded-2xl p-6 hover:border-brand-400/50 transition flex flex-col group">
          <div className="flex items-center gap-2 mb-3"><Sparkles size={18} className="text-brand-300" /><span className="font-semibold">新手必看教程</span><span className="text-[10px] bg-brand-500 text-white px-1.5 py-0.5 rounded">推荐</span></div>
          <p className="text-sm text-slate-400 flex-1">全面了解如何使用编辑端的功能</p>
          <div className="mt-4 flex items-center justify-between text-brand-300 text-sm"><span className="flex items-center gap-1"><PlayCircle size={15} /> 视频教程</span><ArrowRight size={17} className="group-hover:translate-x-1 transition" /></div>
        </a>

        {/* 浏览课程包 */}
        <Link to="/editor/packs" className="bg-ink-800 border border-white/5 rounded-2xl p-6 hover:border-brand-500/30 transition flex flex-col group">
          <div className="flex items-center gap-2 mb-3"><Package size={18} className="text-blue-400" /><span className="font-semibold">浏览课程包</span></div>
          <p className="text-sm text-slate-400 flex-1">查看和管理你的课程包</p>
          <div className="mt-4 flex items-center justify-between text-blue-400 text-sm"><span>共 {packs.length} 个课程包</span><ArrowRight size={17} className="group-hover:translate-x-1 transition" /></div>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-ink-800 border border-white/5 rounded-2xl p-6 min-h-[220px]">
          <h2 className="font-bold text-lg mb-5 flex items-center gap-2"><Clock size={18} className="text-slate-400" /> 最近动态</h2>
          <div className="flex flex-col items-center justify-center h-32 text-slate-600"><Clock size={40} className="opacity-30 mb-2" /><span className="text-sm">暂无最近动态</span></div>
        </div>
        <div className="bg-ink-800 border border-white/5 rounded-2xl p-6 min-h-[220px]">
          <h2 className="font-bold text-lg mb-5 flex items-center gap-2"><BarChart3 size={18} className="text-slate-400" /> 使用统计</h2>
          <div className="flex flex-col items-center justify-center h-32 text-slate-600"><BarChart3 size={40} className="opacity-30 mb-2" /><span className="text-sm">暂无统计数据</span></div>
        </div>
      </div>

      <div className="mt-6 p-5 rounded-2xl bg-gradient-to-r from-brand-600/10 to-transparent border border-brand-500/20 flex flex-wrap items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center text-brand-300"><Gift size={20} /></div>
        <div className="flex-1"><div className="font-semibold text-sm">从视频、文章、音频快速做课</div><div className="text-xs text-slate-400 mt-1">支持 B站/抖音链接一键导入，AI 自动生成双语字幕与闯关练习</div></div>
        <Link to="/editor/packs"><Button size="sm">开始做课</Button></Link>
      </div>
    </div>
  )
}
