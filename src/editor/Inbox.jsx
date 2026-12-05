import React, { useState } from 'react'
import { Inbox, Plus, RefreshCw, ArrowUpDown, Search, Trash2, Check, Globe } from 'lucide-react'
import { Button, Modal, useToast } from '../components/UI'
import { useStore } from '../store'

export default function EditorInbox() {
  const { inbox, update } = useStore()
  const [collectOpen, setCollectOpen] = useState(false)
  const [content, setContent] = useState('')
  const toast = useToast()

  const collect = () => {
    if (!content.trim()) return toast('请输入内容', 'error')
    update({ inbox: [{ id: 'inbox_' + Date.now(), content, createdAt: new Date().toISOString().slice(0, 10) }, ...inbox] })
    setContent(''); setCollectOpen(false); toast('已收集', 'success')
  }

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <div><h1 className="text-2xl font-extrabold">收集箱</h1><p className="text-sm text-slate-400 mt-1">收集你感兴趣的内容 · {inbox.length} 条</p></div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setCollectOpen(true)}><Plus size={15} /> 收集内容</Button>
          <Button variant="dark" size="sm" onClick={() => toast('已刷新', 'success')}><RefreshCw size={14} /> 刷新</Button>
          <Button variant="dark" size="sm" onClick={() => toast('批量选择模式', 'info')}><Check size={14} /> 批量选择</Button>
          <Button variant="dark" size="sm" onClick={() => toast('已切换排序', 'info')}><ArrowUpDown size={14} /> 正序</Button>
        </div>
      </div>

      {inbox.length === 0 ? (
        <div className="bg-ink-800 border border-white/5 rounded-2xl p-20 text-center">
          <Inbox size={48} className="mx-auto mb-4 text-slate-600 opacity-40" />
          <p className="text-slate-500">还没有收集任何内容</p>
          <p className="text-xs text-slate-600 mt-2">点击"收集内容"添加，或用浏览器插件划词收集</p>
        </div>
      ) : (
        <div className="space-y-3">
          {inbox.map((item) => <div key={item.id} className="bg-ink-800 border border-white/5 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-brand-500/15 flex items-center justify-center text-brand-300 flex-shrink-0"><Globe size={18} /></div>
            <div className="flex-1 min-w-0"><p className="text-sm text-slate-200 leading-relaxed">{item.content}</p><div className="text-xs text-slate-500 mt-2">{item.createdAt}</div></div>
            <button onClick={() => { update({ inbox: inbox.filter((x) => x.id !== item.id) }); toast('已删除', 'success') }} className="text-slate-500 hover:text-rose-400"><Trash2 size={16} /></button>
          </div>)}
        </div>
      )}

      <Modal open={collectOpen} onClose={() => setCollectOpen(false)} title="收集内容" dark>
        <div className="space-y-4">
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="粘贴英文句子、段落或网页内容..." className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 outline-none focus:border-brand-500 text-sm h-40 resize-none" />
          <p className="text-xs text-slate-500">也可以安装浏览器插件，阅读英文网页时划词即可一键收集。</p>
          <Button className="w-full" onClick={collect}>收集</Button>
        </div>
      </Modal>
    </div>
  )
}
