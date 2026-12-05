// 平台适配层：区分网页版 / App(iOS WebView) 版。
// 设计原则：网页版行为完全不变；App 版仅做必要的兼容（sharecode 持久化、环境识别）。

import { Capacitor } from '@capacitor/core'

const SHARE_KEY = 'sq-app-sharecode'

// 是否运行在原生 App（iOS/Android WebView）内
export function isNativeApp() {
  try { return Capacitor.getPlatform() !== 'web' } catch { return false }
}

export function getPlatform() {
  try { return Capacitor.getPlatform() } catch { return 'web' }
}

// 启动时调用：App 首次加载 server.url 带 sharecode，把它固化下来；
// 之后前端路由跳转丢失 query 时仍能拿到，保证 API 请求带访问控制码。
// 网页版此函数不改变任何行为（URL 里有就用，没有就不写）。
export function initPlatform() {
  try {
    const code = new URLSearchParams(window.location.search).get('sharecode')
    if (code && isNativeApp()) localStorage.setItem(SHARE_KEY, code)
  } catch { /* ignore */ }
}

// 统一读取 sharecode：URL 优先，其次 App 固化的值。
export function getShareCode() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('sharecode')
    if (fromUrl) return fromUrl
  } catch { /* ignore */ }
  try {
    if (isNativeApp()) return localStorage.getItem(SHARE_KEY) || ''
  } catch { /* ignore */ }
  return ''
}
