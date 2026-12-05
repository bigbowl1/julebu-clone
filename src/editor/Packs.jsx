import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Plus, Package, Search, ChevronDown, Video, FileText, Trash2, Pencil, Send, ArrowUpDown, MoreHorizontal, CheckCircle2, Clock } from 'lucide-react'
import { Button, Modal, useToast } from '../components/UI'
import { useStore } from '../store'
import CreateCourse from './CreateCourse'
import VideoCacheManager from './VideoCacheManager'

export default function EditorPacks() {
  const { packId } = useParams()
  const { packs, addPack, updatePack, deletePack } = useStore()
  const [filter, setFilter] = useState('全部')
  const [sort, setSort] = useState('正序')
  const [createOpen, setCreateOpen] = useState(false)
  const [editPack, setEditPack] = useState(null)
  const toast = useToast()
  const navigate = useNavigate()

  const currentPack = packId ? packs.find((p) => p.id === packId) : null
  const list = currentPack ? [] : packs

  // 课程包详情
  if (currentPack) {
    return (
      <div className="max-w-5xl">
        <div className="flex items-center gap-2 text-sm text-slate-400 mb-5">
          <button onClick={() => navigate('/editor/packs')} className="hover:text-brand-300">课程包</button><span>/</span><span className="text-white">{currentPack.title}</span>
        </div>
        <div className="bg-ink-800 border border-white/5 rounded-2xl p-6 mb-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><h1 className="text-2xl font-extrabold">{currentPack.title}</h1><p className="text-sm text-slate-400 mt-2">{currentPack.desc}</p></div>
            <div className="flex gap-2">
              <Button variant="dark" size="sm" onClick={() => setCreateOpen(true)}><Plus size={14} /> 创建课程</Button>
              <Button variant="dark" size="sm" onClick={() => toast('已同步到游戏端', 'success')}><Send size={14} /> 同步游戏端</Button>
            </div>
          </div>
          <div className="mt-5 pt-5 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div><div className="text-slate-500 text-xs">创建时间</div><div className="mt-1">{currentPack.createdAt}</div></div>
            <div><div className="text-slate-500 text-xs">更新时间</div><div className="mt-1">{currentPack.updatedAt}</div></div>
            <div><div className="text-slate-500 text-xs">课程数量</div><div className="mt-1">{currentPack.courses.length}</div></div>
            <div><div className="text-slate-500 text-xs">发布状态</div><div className="mt-1 text-emerald-400">{currentPack.published ? '已发布' : '未发布'}</div></div>
          </div>
          <div className="mt-5 flex gap-2">
            <Button variant="dark" size="sm" onClick={() => { setEditPack(currentPack) }}><Pencil size={14} /> 编辑</Button>
            <Button variant="dark" size="sm" onClick={() => { deletePack(currentPack.id); navigate('/editor/packs'); toast('已删除', 'success') }}><Trash2 size={14} /> 删除</Button>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          {['全部', '已发布', '未发布'].map((f) => <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm ${filter === f ? 'bg-brand-500/20 text-brand-300' : 'text-slate-400 hover:bg-white/5'}`}>{f}</button>)}
        </div>

        <div className="space-y-3">
          {currentPack.courses.map((c) => (
            <div key={c.id} className="bg-ink-800 border border-white/5 rounded-2xl p-5 hover:border-brand-500/30 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/30 to-fuchsia-500/20 flex items-center justify-center text-brand-300 flex-shrink-0"><Video size={22} /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2"><h3 className="font-semibold truncate">{c.title}</h3><span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded">{c.published ? '已发布' : '草稿'}</span></div>
                  <div className="text-xs text-slate-500 mt-1">视频课程 · {c.duration || '6:34'}</div>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">{c.source || c.title}</p>
                </div>
                <button onClick={() => navigate(`/editor/editor/${currentPack.id}/${c.id}`)} className="px-4 py-2 rounded-lg bg-brand-500/20 text-brand-300 text-sm hover:bg-brand-500/30 whitespace-nowrap">编辑课程</button>
              </div>
            </div>
          ))}
          {currentPack.courses.length === 0 && <div className="bg-ink-800 border border-white/5 rounded-2xl p-16 text-center text-slate-500"><Package size={40} className="mx-auto mb-3 opacity-30" />暂无课程，点击"创建课程"开始</div>}
        </div>

        <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="创建课程" dark width="max-w-2xl">
          <CreateCourse packId={currentPack.id} onDone={() => setCreateOpen(false)} />
        </Modal>
        <EditModal pack={editPack} onClose={() => setEditPack(null)} onSave={(title) => { updatePack(currentPack.id, { title }); setEditPack(null); toast('已保存', 'success') }} />
      </div>
    )
  }

  return (
    <div className="max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <div><h1 className="text-2xl font-extrabold">课程包</h1><p className="text-sm text-slate-400 mt-1">打造你的专属课程</p></div>
        <Button size="sm" onClick={() => setCreateOpen(true)}><Plus size={15} /> 创建课程包</Button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-ink-800 border border-white/5 rounded-2xl p-5"><div className="text-slate-500 text-xs">总课程包</div><div className="text-3xl font-extrabold mt-2">{packs.length}</div></div>
        <div className="bg-ink-800 border border-white/5 rounded-2xl p-5"><div className="text-slate-500 text-xs">已发布</div><div className="text-3xl font-extrabold mt-2 text-emerald-400">{packs.filter((p) => p.published).length}</div></div>
        <div className="bg-ink-800 border border-white/5 rounded-2xl p-5"><div className="text-slate-500 text-xs">未发布</div><div className="text-3xl font-extrabold mt-2">{packs.filter((p) => !p.published).length}</div></div>
      </div>

      {/* 视频缓存管理：长按/右键删除已缓存视频 */}
      <VideoCacheManager />

      <div className="flex flex-wrap items-center gap-2 mb-5">
        {['全部', '已发布', '未发布'].map((f) => <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm ${filter === f ? 'bg-brand-500/20 text-brand-300' : 'text-slate-400 hover:bg-white/5'}`}>{f}</button>)}
        <div className="flex-1" />
        <button onClick={() => setSort(sort === '正序' ? '倒序' : '正序')} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-slate-400 hover:bg-white/5"><ArrowUpDown size={14} /> {sort}</button>
        <Button variant="dark" size="sm" onClick={() => toast('批量选择模式', 'info')}>批量选择</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.filter((p) => filter === '全部' || (filter === '已发布' ? p.published : !p.published)).map((p) => (
          <div key={p.id} className="bg-ink-800 border border-white/5 rounded-2xl p-5 hover:border-brand-500/30 transition group">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/30 to-fuchsia-500/20 flex items-center justify-center text-brand-300"><Package size={22} /></div>
              <span className={`text-[10px] px-2 py-1 rounded-full ${p.published ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-600/30 text-slate-400'}`}>{p.published ? '已发布' : '未发布'}</span>
            </div>
            <h3 className="font-bold text-lg">{p.title}</h3>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2">{p.desc}</p>
            <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
              <span>{p.courses.length} 节课</span>
              <button onClick={() => navigate(`/editor/packs/${p.id}`)} className="text-brand-300 hover:text-brand-200 flex items-center gap-1">管理 →</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="创建课程包" dark>
        <CreatePack onDone={(pack) => { addPack(pack); setCreateOpen(false); toast('课程包已创建', 'success') }} />
      </Modal>
      <EditModal pack={editPack} onClose={() => setEditPack(null)} onSave={() => {}} />
    </div>
  )
}

function CreatePack({ onDone }) {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  return <div className="space-y-4">
    <div><label className="text-xs text-slate-400">标题</label><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="输入课程包标题" className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 outline-none focus:border-brand-500 text-sm" /></div>
    <div><label className="text-xs text-slate-400">描述</label><textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="输入描述（选填）" className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 outline-none focus:border-brand-500 text-sm h-20 resize-none" /></div>
    <Button className="w-full" disabled={!title.trim()} onClick={() => onDone({ id: 'pack_' + Date.now(), title, desc: desc || '自定义课程包', createdAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10), published: false, courses: [] })}>创建</Button>
  </div>
}

function EditModal({ pack, onClose, onSave }) {
  const [title, setTitle] = useState('')
  React.useEffect(() => { if (pack) setTitle(pack.title) }, [pack])
  if (!pack) return null
  return <Modal open={!!pack} onClose={onClose} title="编辑课程包" dark>
    <div className="space-y-4"><input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-brand-500 text-sm" /><Button className="w-full" onClick={() => onSave(title)}>保存</Button></div>
  </Modal>
}
