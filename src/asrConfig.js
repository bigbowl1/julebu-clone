// 腾讯云语音识别（ASR）API 凭证配置。
// 说明：网页版口语评测仍走本地 /api/assess（faster-whisper 词级比对），
// 此处保存的凭证专供后续 App / IPA 版接入腾讯云 ASR 使用，互不干扰。
// 使用独立 localStorage key，避免写入 sentence-quest-state 影响课程数据。

const KEY = 'sentence-quest-tencent-asr'

export const DEFAULT_ASR_CONFIG = {
  secretId: '',
  secretKey: '',
  appId: '',
  engineModel: '16k_en',      // 引擎模型：英文 16k
  region: 'ap-guangzhou',     // 地域
  enabled: false,             // 是否在 App 版启用腾讯云识别
  updatedAt: '',
}

// 常用引擎模型（腾讯云一句话识别），覆盖英/中/中英混合等口语学习场景
export const ENGINE_MODELS = [
  { value: '16k_en', label: '英语 · 16k_en' },
  { value: '16k_zh', label: '普通话 · 16k_zh' },
  { value: '16k_zh_en', label: '中英混合 · 16k_zh_en' },
  { value: '8k_zh', label: '电话普通话 · 8k_zh' },
  { value: '16k_zh_dialect', label: '多方言 · 16k_zh_dialect' },
]

export const REGIONS = [
  { value: 'ap-guangzhou', label: '广州 · ap-guangzhou' },
  { value: 'ap-shanghai', label: '上海 · ap-shanghai' },
  { value: 'ap-beijing', label: '北京 · ap-beijing' },
  { value: 'ap-chengdu', label: '成都 · ap-chengdu' },
  { value: 'ap-hongkong', label: '香港 · ap-hongkong' },
  { value: 'ap-singapore', label: '新加坡 · ap-singapore' },
]

export function loadAsrConfig() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...DEFAULT_ASR_CONFIG }
    return { ...DEFAULT_ASR_CONFIG, ...JSON.parse(raw) }
  } catch {
    return { ...DEFAULT_ASR_CONFIG }
  }
}

export function saveAsrConfig(patch) {
  const next = { ...loadAsrConfig(), ...patch, updatedAt: new Date().toISOString() }
  localStorage.setItem(KEY, JSON.stringify(next))
  return next
}

export function clearAsrConfig() {
  localStorage.removeItem(KEY)
  return { ...DEFAULT_ASR_CONFIG }
}

// 凭证是否填写完整（供界面显示「已配置/未配置」状态）
export function isAsrConfigured(cfg) {
  return Boolean(cfg && cfg.secretId && cfg.secretKey && cfg.appId)
}
