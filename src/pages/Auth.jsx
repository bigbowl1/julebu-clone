import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, QrCode, MessageSquare, Lock, ChevronLeft } from 'lucide-react'
import { BrandLogo, Button, useToast } from '../components/UI'
import { useStore } from '../store'

export default function Auth({ register = false }) {
  const [mode, setMode] = useState('password') // password | code | qr
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()
  const { login } = useStore()

  const submit = (e) => {
    e.preventDefault()
    if (!account.trim()) return toast('请输入邮箱或手机号', 'error')
    if (mode === 'password' && password.length < 6) return toast('密码至少 6 位', 'error')
    if (!agreed) return toast('请先阅读并同意协议', 'error')
    setLoading(true)
    setTimeout(() => {
      login(account)
      toast(register ? '注册成功，欢迎加入！' : '登录成功')
      navigate('/app/home')
    }, 700)
  }

  return (
    <div className="min-h-screen flex bg-white">
      {/* 左侧油画风景 */}
      <div className="hidden lg:flex relative w-1/2 bg-gradient-to-br from-amber-100 via-purple-100 to-emerald-200 items-end p-10 overflow-hidden">
        <div className="absolute inset-0 opacity-90" style={{ background: 'linear-gradient(135deg,#dbeafe 0%,#e9d5ff 30%,#fef3c7 55%,#d1fae5 80%,#a7f3d0 100%)' }} />
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(253,224,71,.55), transparent 35%), radial-gradient(circle at 25% 75%, rgba(167,139,250,.35), transparent 40%)' }} />
        <div className="relative bg-black/25 backdrop-blur-md text-white rounded-2xl p-5 max-w-sm">
          <p className="font-semibold">“像玩游戏一样，用句子学英语”</p>
          <p className="text-xs mt-1 opacity-80 tracking-wider">MASTER ENGLISH, ONE SENTENCE AT A TIME.</p>
        </div>
      </div>

      {/* 右侧表单 */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative">
        <Link to="/" className="absolute top-8 left-10"><BrandLogo size={32} /></Link>
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-extrabold text-center text-slate-900">{register ? '创建账号' : mode === 'qr' ? '扫码登录' : '密码登录'}</h1>
          <p className="text-center text-slate-400 text-sm mt-2">{register ? '开启你的英语闯关之旅' : '欢迎回来，开启今日英语练习'}</p>

          {/* 二维码 */}
          {mode === 'qr' ? (
            <div className="mt-8 flex flex-col items-center">
              <div className="w-48 h-48 bg-white border border-slate-200 rounded-2xl p-3 grid grid-cols-8 gap-1">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className={`rounded-[2px] ${(i * 7 + Math.floor(i / 8) * 3) % 5 < 2 ? 'bg-slate-900' : 'bg-white'}`} />
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-500">打开微信扫一扫，快速登录</p>
              <button onClick={() => setMode('password')} className="mt-6 text-brand-600 text-sm hover:underline">使用其他方式登录</button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">邮箱或手机号</label>
                <input value={account} onChange={(e) => setAccount(e.target.value)} placeholder="请输入邮箱或手机号" className="mt-1.5 w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-sm" />
              </div>
              {mode === 'password' && (
                <div>
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-slate-700">密码</label>
                    <button type="button" className="text-xs text-brand-600 hover:underline">忘记密码？</button>
                  </div>
                  <div className="relative mt-1.5">
                    <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPwd ? 'text' : 'password'} placeholder="请输入密码" className="w-full px-4 py-3 pr-11 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-sm" />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{showPwd ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                  </div>
                </div>
              )}
              {mode === 'code' && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">验证码</label>
                  <div className="flex gap-2 mt-1.5">
                    <input placeholder="请输入验证码" className="flex-1 px-4 py-3 rounded-xl border border-slate-200 outline-none text-sm" />
                    <button type="button" className="px-4 text-brand-600 text-sm font-medium border border-brand-200 rounded-xl">获取验证码</button>
                  </div>
                </div>
              )}
              <label className="flex items-center gap-2 text-xs text-slate-500 cursor-pointer">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="accent-brand-500 w-4 h-4" />
                已阅读并同意 <span className="text-brand-600">《隐私政策》《用户协议》《监护人同意函》</span>
              </label>
              <Button type="submit" className="w-full" disabled={loading}>{loading ? '请稍候…' : register ? '注册' : '登录'}</Button>
            </form>
          )}

          <div className="flex items-center gap-4 my-6 text-xs text-slate-300"><div className="flex-1 h-px bg-slate-200" />其他登录方式<div className="flex-1 h-px bg-slate-200" /></div>
          <div className="flex justify-center gap-8 text-sm text-slate-600">
            <button onClick={() => setMode('qr')} className="flex items-center gap-1.5 hover:text-brand-600"><QrCode size={16} /> 扫码</button>
            <button onClick={() => setMode('code')} className="flex items-center gap-1.5 hover:text-brand-600"><MessageSquare size={16} /> 验证码</button>
            <button onClick={() => setMode('password')} className="flex items-center gap-1.5 hover:text-brand-600"><Lock size={16} /> 密码</button>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            {register ? '已有账号？' : '还没有账号？'}
            <Link to={register ? '/login' : '/register'} className="text-brand-600 font-semibold hover:underline">{register ? ' 登录' : ' 注册'}</Link>
          </p>
          <p className="mt-4 text-center text-xs text-slate-400 flex items-center justify-center gap-1"><ChevronLeft size={12} /> 登录遇到问题？联系小助手</p>
        </div>
      </div>
    </div>
  )
}
