import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  KeyRound, ShieldCheck, Eye, EyeOff, Save, Trash2, Info,
  Smartphone, Monitor, CheckCircle2,
} from 'lucide-react'
import { Button } from './UI'
import {
  loadAsrConfig, saveAsrConfig, clearAsrConfig, isAsrConfigured,
  ENGINE_MODELS, REGIONS,
} from '../asrConfig'

const fieldCls = 'w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-800 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100'
const labelCls = 'block text-xs font-semibold text-slate-600 mb-1.5'

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-slate-400 mt-1">{hint}</span>}
    </label>
  )
}

function Toggle({ checked, onChange, label, sub }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-left">
      <span>
        <span className="block text-sm font-semibold text-slate-700">{label}</span>
        <span className="block text-[11px] text-slate-400 mt-0.5">{sub}</span>
      </span>
      <span className={`relative flex-shrink-0 w-11 h-6 rounded-full transition ${checked ? 'bg-brand-500' : 'bg-slate-300'}`}>
        <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition ${checked ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  )
}

export function ApiConfigModal({ open, onClose, toast }) {
  const [cfg, setCfg] = useState(() => loadAsrConfig())
  const [showKey, setShowKey] = useState(false)

  useEffect(() => {
    if (open) { setCfg(loadAsrConfig()); setShowKey(false) }
  }, [open])

  if (!open) return null
  const configured = isAsrConfigured(cfg)
  const set = (k, v) => setCfg((c) => ({ ...c, [k]: v }))

  const doSave = () => {
    if (!cfg.secretId.trim() || !cfg.secretKey.trim() || !cfg.appId.trim()) {
      toast?.('请先填写 SecretId、SecretKey 和 AppId', 'error')
      return
    }
    saveAsrConfig({
      secretId: cfg.secretId.trim(),
      secretKey: cfg.secretKey.trim(),
      appId: cfg.appId.trim(),
      engineModel: cfg.engineModel,
      region: cfg.region,
      enabled: cfg.enabled,
    })
    toast?.('腾讯云 ASR 凭证已保存到本机', 'success')
    onClose?.()
  }

  const doClear = () => {
    setCfg(clearAsrConfig())
    toast?.('已清空本机保存的 API 凭证', 'info')
  }

  // 用 Portal 挂到 body，避免被顶栏 header 的 backdrop-filter 创建包含块
  // 导致 fixed 遮罩相对 header 定位（高度被限制成 55px，弹窗被顶出屏幕）。
  return createPortal(
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onMouseDown={onClose}>
      <div className="w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-fade-up bg-white text-slate-900" onMouseDown={(e) => e.stopPropagation()}>
        {/* 头部 */}
        <div className="relative px-6 pt-6 pb-5 border-b border-slate-100 bg-gradient-to-br from-brand-50 via-white to-white">
          <button onClick={onClose} className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition">✕</button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-white flex items-center justify-center shadow-lg shadow-brand-500/25">
              <KeyRound size={22} />
            </div>
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                语音识别 API 设置
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${configured ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                  {configured ? <><CheckCircle2 size={11} /> 已配置</> : '未配置'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">腾讯云语音识别（ASR）凭证 · 供 App / IPA 版使用</p>
            </div>
          </div>
        </div>

        <div className="px-6 py-5 max-h-[68vh] overflow-y-auto space-y-4">
          {/* 模式说明 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Monitor size={16} className="text-brand-500" /> 网页版</div>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">口语评测继续使用<strong className="text-slate-700">本地识别分析</strong>（faster-whisper 词级比对），不读取此凭证，行为保持不变。</p>
            </div>
            <div className="p-3 rounded-xl border border-brand-200 bg-brand-50/60">
              <div className="flex items-center gap-2 text-sm font-semibold text-brand-700"><Smartphone size={16} className="text-brand-600" /> App / IPA 版</div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">后续打包时用此处凭证接入<strong className="text-brand-700">腾讯云 ASR</strong>，提升识别准确率与速度。</p>
            </div>
          </div>

          {/* 凭证表单 */}
          <div className="space-y-3.5">
            <Field label="SecretId" hint="腾讯云控制台 → 访问管理 → API 密钥管理">
              <input className={fieldCls} value={cfg.secretId} onChange={(e) => set('secretId', e.target.value)} placeholder="AKIDxxxxxxxxxxxxxxxxxxxxxxxx" autoComplete="off" spellCheck={false} />
            </Field>

            <Field label="SecretKey">
              <div className="relative">
                <input className={`${fieldCls} pr-11`} type={showKey ? 'text' : 'password'} value={cfg.secretKey} onChange={(e) => set('secretKey', e.target.value)} placeholder="••••••••••••••••••••••••" autoComplete="off" spellCheck={false} />
                <button type="button" onClick={() => setShowKey(!showKey)} className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-slate-100 transition" title={showKey ? '隐藏' : '显示'}>
                  {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>

            <Field label="AppId" hint="腾讯云账号 APPID（控制台右上角可查看）">
              <input className={fieldCls} value={cfg.appId} onChange={(e) => set('appId', e.target.value)} placeholder="例如 1300000000" autoComplete="off" spellCheck={false} />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Field label="引擎模型">
                <select className={fieldCls} value={cfg.engineModel} onChange={(e) => set('engineModel', e.target.value)}>
                  {ENGINE_MODELS.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
                </select>
              </Field>
              <Field label="地域">
                <select className={fieldCls} value={cfg.region} onChange={(e) => set('region', e.target.value)}>
                  {REGIONS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
              </Field>
            </div>

            <Toggle
              checked={cfg.enabled}
              onChange={(v) => set('enabled', v)}
              label="在 App 版启用腾讯云识别"
              sub="关闭时 App 版也使用本地识别；网页版不受此开关影响"
            />
          </div>

          {/* 安全提示 */}
          <div className="flex gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-100 text-amber-800">
            <ShieldCheck size={17} className="flex-shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              凭证仅保存在<strong>本机浏览器</strong>（localStorage），不会上传到任何服务器，也不写入课程数据。请在受信任的设备上填写；清除浏览器数据会同时清除此配置。
            </p>
          </div>

          {cfg.updatedAt && (
            <p className="text-[11px] text-slate-400 flex items-center gap-1"><Info size={12} /> 上次保存：{new Date(cfg.updatedAt).toLocaleString('zh-CN')}</p>
          )}
        </div>

        {/* 底部操作 */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={doClear} className="!text-rose-500 hover:!bg-rose-50">
            <Trash2 size={15} /> 清空
          </Button>
          <div className="flex-1" />
          <Button variant="secondary" size="sm" onClick={onClose}>取消</Button>
          <Button size="sm" onClick={doSave}><Save size={15} /> 保存配置</Button>
        </div>
      </div>
    </div>,
    document.body
  )
}

// 顶栏入口按钮（亮/暗两色）+ 弹窗，两端复用
export function ApiConfigButton({ dark = false, toast }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        title="语音识别 API 设置"
        className={`flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold transition ${dark ? 'text-slate-300 hover:bg-white/10 hover:text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-brand-600'}`}
      >
        <KeyRound size={16} />
        <span className="hidden sm:inline">API 设置</span>
      </button>
      <ApiConfigModal open={open} onClose={() => setOpen(false)} toast={toast} />
    </>
  )
}
