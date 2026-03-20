import type { CSSProperties } from "react"
import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

type HlsVideoProps = {
  src: string
  poster?: string
  className?: string
  style?: CSSProperties
}

export function HlsVideo({ src, poster, className, style }: HlsVideoProps) {
  const ref = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = ref.current

    if (!video) {
      return
    }

    let isCancelled = false
    let destroyHls: (() => void) | null = null

    const playVideo = () => {
      void video.play().catch(() => {})
    }

    const setupVideo = async () => {
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = src
        video.addEventListener("canplay", playVideo, { once: true })
        return
      }

      const { default: Hls } = await import("hls.js")

      if (isCancelled || !Hls.isSupported()) {
        return
      }

      const hls = new Hls()
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, playVideo)
      destroyHls = () => hls.destroy()
    }

    void setupVideo()

    return () => {
      isCancelled = true
      video.removeEventListener("canplay", playVideo)
      if (destroyHls) {
        destroyHls()
      } else {
        video.pause()
        video.removeAttribute("src")
        video.load()
      }
    }
  }, [src])

  return (
    <video
      ref={ref}
      className={cn("size-full object-cover", className)}
      style={style}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
    />
  )
}
