import { useEffect, useRef } from 'react'

import { home } from '@/data/home'
import { damp } from '@/logic/animation/damp/damp'
import { scrollProgress } from '@/logic/animation/scrollProgress/scrollProgress'

// Plus la valeur est basse, plus la vidéo glisse longtemps après un coup de molette.
const stiffness = 4.5
const settledGap = 0.004
// Au-delà de 1500 pixels réels de large (écran Retina compris), la version 2688 px reste nette.
const largeVideoFromPixels = 1500

// Le défilement fixe l'instant visé de la vidéo, en avant comme en arrière : elle ne joue jamais seule.
// Elle rejoint cet instant en glissant, ce qui donne l'élan des défilements rapides.
export default function useScrollScrubbedVideo() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return
    video.src =
      window.innerWidth * window.devicePixelRatio > largeVideoFromPixels
        ? home.video.large
        : home.video.small
    let frame = 0
    let shownTime = 0
    let lastTimestamp = 0

    const targetTime = () => {
      const { top, height } = section.getBoundingClientRect()
      return scrollProgress(top, height, window.innerHeight) * video.duration
    }
    const step = (timestamp: number) => {
      frame = 0
      if (!Number.isFinite(video.duration)) return
      const target = targetTime()
      const deltaSeconds = lastTimestamp
        ? Math.min((timestamp - lastTimestamp) / 1000, 0.1)
        : 1 / 60
      lastTimestamp = timestamp
      shownTime = damp(shownTime, target, stiffness, deltaSeconds)
      if (Math.abs(target - shownTime) < settledGap) shownTime = target
      video.currentTime = shownTime
      if (shownTime === target) lastTimestamp = 0
      else frame = requestAnimationFrame(step)
    }
    const start = () => {
      if (!frame) frame = requestAnimationFrame(step)
    }
    const jumpToScroll = () => {
      if (!Number.isFinite(video.duration)) return
      shownTime = targetTime()
      video.currentTime = shownTime
    }
    // Safari iOS n'affiche les images d'une vidéo jamais lancée qu'après un premier play.
    const unlock = () => {
      video
        .play()
        .then(() => {
          video.pause()
          start()
        })
        .catch(() => {})
    }

    window.addEventListener('scroll', start, { passive: true })
    window.addEventListener('resize', start)
    window.addEventListener('touchstart', unlock, { once: true, passive: true })
    video.addEventListener('loadedmetadata', jumpToScroll)
    jumpToScroll()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', start)
      window.removeEventListener('resize', start)
      window.removeEventListener('touchstart', unlock)
      video.removeEventListener('loadedmetadata', jumpToScroll)
    }
  }, [])

  return { sectionRef, videoRef }
}
