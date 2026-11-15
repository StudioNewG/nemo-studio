import { useEffect, useRef } from 'react'

import { scrollProgress } from '@/logic/animation/scrollProgress/scrollProgress'

// Le défilement fixe l'instant de la vidéo, en avant comme en arrière : elle ne joue jamais seule.
export default function useScrollScrubbedVideo() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return
    let frame = 0

    const seek = () => {
      frame = 0
      if (!Number.isFinite(video.duration)) return
      const { top, height } = section.getBoundingClientRect()
      const target = scrollProgress(top, height, window.innerHeight) * video.duration
      if (Math.abs(video.currentTime - target) > 0.01) video.currentTime = target
    }
    const requestSeek = () => {
      if (!frame) frame = requestAnimationFrame(seek)
    }
    // Safari iOS n'affiche les images d'une vidéo jamais lancée qu'après un premier play.
    const unlock = () => {
      video
        .play()
        .then(() => {
          video.pause()
          requestSeek()
        })
        .catch(() => {})
    }

    window.addEventListener('scroll', requestSeek, { passive: true })
    window.addEventListener('resize', requestSeek)
    window.addEventListener('touchstart', unlock, { once: true, passive: true })
    video.addEventListener('loadedmetadata', requestSeek)
    requestSeek()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestSeek)
      window.removeEventListener('resize', requestSeek)
      window.removeEventListener('touchstart', unlock)
      video.removeEventListener('loadedmetadata', requestSeek)
    }
  }, [])

  return { sectionRef, videoRef }
}
