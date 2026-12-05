import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react'

// 从 B站/抖音链接中提取可用于播放的参数
export function parseVideoSource(source) {
  if (!source) return null
  const bv = source.match(/(BV[0-9A-Za-z]{10})/)
  if (bv) return { platform: 'bilibili', id: bv[1] }
  const av = source.match(/\/av(\d+)/)
  if (av) return { platform: 'bilibili', id: `av${av[1]}` }
  if (/douyin/i.test(source)) return { platform: 'douyin', source }
  return null
}

function withShare(url) {
  try {
    const code = new URLSearchParams(window.location.search).get('sharecode')
    if (code) return `${url}${url.includes('?') ? '&' : '?'}sharecode=${encodeURIComponent(code)}`
  } catch { /* ignore */ }
  return url
}

/**
 * 真实视频播放器：后端把 B站 DASH 视频流+音频流合并为带音轨的 MP4，
 * 前端用原生 <video> 播放，可读取真实 currentTime，实现与句子的精确联动。
 * seek/pause 直接操作 video 元素。
 */
const VideoPlayer = forwardRef(function VideoPlayer(
  { source, currentTime, playing, onTimeUpdate, onPlayStateChange, onDuration, fill = false },
  ref
) {
  const videoRef = useRef(null)
  const info = parseVideoSource(source)
  const [seeking, setSeeking] = useState(false)

  useImperativeHandle(ref, () => ({
    seek(t) {
      const v = videoRef.current
      if (!v) return
      setSeeking(true)
      try { v.currentTime = Math.max(0, Number(t) || 0) } catch { /* ignore */ }
      setTimeout(() => setSeeking(false), 300)
    },
    pause() { videoRef.current?.pause() },
    play() { videoRef.current?.play().catch(() => {}) },
    setRate(r) { if (videoRef.current) videoRef.current.playbackRate = r || 1 },
    getDuration() { return videoRef.current?.duration || 0 },
  }), [])

  // 外部 currentTime 变化（点击句子）时 seek（避免与自身 timeupdate 循环冲突）
  useEffect(() => {
    if (!seeking && info?.platform === 'bilibili') {
      const v = videoRef.current
      if (v && Math.abs(v.currentTime - (currentTime || 0)) > 1.2) {
        try { v.currentTime = Math.max(0, currentTime || 0) } catch { /* ignore */ }
      }
    }
  }, [currentTime, info?.platform])

  if (!info) {
    return (
      <div className={`${fill ? 'h-full w-full' : 'aspect-video'} bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center relative overflow-hidden`}>
        <div className="text-center text-slate-400 px-6">
          <div className="text-4xl mb-3">🎬</div>
          <p className="text-sm">该课程没有关联视频源</p>
          <p className="text-xs text-slate-500 mt-1">通过「从 URL 导入」创建的视频课程可播放原视频</p>
        </div>
      </div>
    )
  }

  if (info.platform === 'bilibili') {
    const videoUrl = withShare(`/api/video/${info.id}`)
    const originUrl = info.id.startsWith('BV')
      ? `https://www.bilibili.com/video/${info.id}`
      : `https://www.bilibili.com/video/av${info.id.replace('av', '')}`
    return (
      <div className={fill
        ? 'relative h-full w-full bg-black'
        : 'aspect-video rounded-2xl overflow-hidden bg-black relative group shadow-lg'}>
        <video
          ref={videoRef}
          src={videoUrl}
          className={fill ? 'h-full w-full object-contain' : 'w-full h-full'}
          controls={!fill}
          playsInline
          preload="metadata"
          onClick={() => {
            if (!fill) return
            const v = videoRef.current
            if (!v) return
            if (v.paused) v.play().catch(() => {})
            else v.pause()
          }}
          onTimeUpdate={(e) => {
            if (!seeking) onTimeUpdate?.(e.currentTarget.currentTime)
          }}
          onLoadedMetadata={(e) => onDuration?.(e.currentTarget.duration || 0)}
          onPlay={() => onPlayStateChange?.(true)}
          onPause={() => onPlayStateChange?.(false)}
          onEnded={() => onPlayStateChange?.(false)}
        />
        {!fill && (
          <a
            href={originUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-black/60 text-white/80 text-[11px] hover:bg-black/80 transition opacity-0 group-hover:opacity-100 z-10"
          >
            在 B站 打开原视频 ↗
          </a>
        )}
      </div>
    )
  }

  if (info.platform === 'douyin') {
    return (
      <div className="aspect-video rounded-2xl overflow-hidden bg-black">
        <iframe src={info.source} className="w-full h-full border-0" allowFullScreen allow="autoplay; fullscreen" title="抖音视频播放器" />
      </div>
    )
  }
  return null
})

export default VideoPlayer
