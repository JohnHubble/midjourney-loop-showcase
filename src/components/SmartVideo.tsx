import { useEffect, useRef, useState } from 'react'

type SmartVideoProps = {
  src: string
  poster: string
  className?: string
  label: string
  eager?: boolean
}

export function SmartVideo({ src, poster, className, label, eager = false }: SmartVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVisible, setIsVisible] = useState(eager)

  useEffect(() => {
    const video = videoRef.current
    if (!video || eager) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { rootMargin: '220px 0px', threshold: 0.18 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [eager])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isVisible) {
      void video.play().catch(() => undefined)
    } else {
      video.pause()
    }
  }, [isVisible])

  return (
    <video
      ref={videoRef}
      className={className}
      aria-label={label}
      poster={poster}
      src={isVisible || eager ? src : undefined}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'metadata'}
      autoPlay={eager}
    />
  )
}
