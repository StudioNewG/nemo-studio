import { useEffect, useRef } from 'react'

import { home } from '@/data/home'
import { damp } from '@/logic/animation/damp/damp'
import { scrollProgress } from '@/logic/animation/scrollProgress/scrollProgress'
import { sequenceFrame } from '@/logic/animation/sequenceFrame/sequenceFrame'

// Plus la valeur est basse, plus l'animation glisse longtemps après un coup de molette.
const stiffness = 4.5
const settledGap = 0.0005
// Au-delà de 1500 pixels réels de large (écran Retina compris), on charge les images de 2560 px.
const largeFramesFromPixels = 1500

function frameUrl(folder: string, index: number) {
  return `${folder}/${String(index).padStart(3, '0')}.webp`
}

// Le défilement fixe l'image visée de la suite ; l'image affichée la rejoint en glissant, ce qui donne
// l'élan des défilements rapides.
export default function useScrollImageSequence() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!section || !canvas || !context) return
    const { frameCount, large, small } = home.sequence
    const folder =
      window.innerWidth * window.devicePixelRatio > largeFramesFromPixels ? large : small
    const frames = Array.from({ length: frameCount }, () => new Image())
    const isLoaded = new Array<boolean>(frameCount).fill(false)
    let shownProgress = -1
    let lastTimestamp = 0
    let frame = 0
    let isDisposed = false

    const targetProgress = () => {
      const { top, height } = section.getBoundingClientRect()
      return scrollProgress(top, height, window.innerHeight)
    }
    const nearestLoaded = (index: number) => {
      for (let distance = 0; distance < frameCount; distance += 1) {
        if (isLoaded[index - distance]) return index - distance
        if (isLoaded[index + distance]) return index + distance
      }
      return -1
    }
    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const pixelWidth = Math.round(width * window.devicePixelRatio)
      const pixelHeight = Math.round(height * window.devicePixelRatio)
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth
        canvas.height = pixelHeight
      }
      const shown = nearestLoaded(sequenceFrame(shownProgress, frameCount))
      if (shown >= 0) context.drawImage(frames[shown]!, 0, 0, pixelWidth, pixelHeight)
    }
    const step = (timestamp: number) => {
      frame = 0
      const target = targetProgress()
      const deltaSeconds = lastTimestamp
        ? Math.min((timestamp - lastTimestamp) / 1000, 0.1)
        : 1 / 60
      lastTimestamp = timestamp
      shownProgress =
        shownProgress < 0 ? target : damp(shownProgress, target, stiffness, deltaSeconds)
      if (Math.abs(target - shownProgress) < settledGap) shownProgress = target
      draw()
      if (shownProgress === target) lastTimestamp = 0
      else frame = requestAnimationFrame(step)
    }
    const start = () => {
      if (!frame && !isDisposed) frame = requestAnimationFrame(step)
    }

    // La première image d'abord, puis les autres dans l'ordre de l'animation.
    frames.forEach((image, index) => {
      image.decoding = 'async'
      image.onload = () => {
        isLoaded[index] = true
        start()
      }
      image.src = frameUrl(folder, index)
    })

    window.addEventListener('scroll', start, { passive: true })
    window.addEventListener('resize', start)
    return () => {
      isDisposed = true
      cancelAnimationFrame(frame)
      frames.forEach((image) => {
        image.onload = null
      })
      window.removeEventListener('scroll', start)
      window.removeEventListener('resize', start)
    }
  }, [])

  return { sectionRef, canvasRef }
}
