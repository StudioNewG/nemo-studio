import { useEffect, useRef } from 'react'

import { createFabricCurtain } from '@/components/pages/Home/fabricCurtain'
import { home } from '@/data/home'
import { dropSeconds, releasedShare, settleSeconds } from '@/logic/animation/drapeCloth/drapeCloth'
import { damp } from '@/logic/animation/damp/damp'
import { easeInOutCubic, easeOutCubic } from '@/logic/animation/easing/easing'
import { rubberBand } from '@/logic/animation/rubberBand/rubberBand'
import { nextStop, stopProgress } from '@/logic/animation/sceneSteps/sceneSteps'
import { sequenceFrame } from '@/logic/animation/sequenceFrame/sequenceFrame'

// La scène n'a que deux arrêts, le début et la fin : un seul geste la joue en entier. Le 3e arrêt est le rideau baissé.
const sceneStopCount = 2
// Durée de la scène jouée d'un bout à l'autre, comme une intro.
const sceneSeconds = 3.5
const curtainStop = sceneStopCount
const stopCount = sceneStopCount + 1
const riseSeconds = 0.9
const fadeSeconds = 0.5
const relaxSeconds = 0.4
// Au-delà de 1500 pixels réels de large (écran Retina compris), on charge les images de 2560 px.
const largeFramesFromPixels = 1500
// Un geste de molette ou de trackpad, élan compris, est une suite d'événements sans pause de plus de 180 ms.
const wheelGestureGap = 180
// Le sens et la force d'un geste se lisent sur ses 90 premières ms.
const wheelDecisionDelay = 90
const strongWheel = 260
const strongSwipeSpeed = 1.1
const minimumSwipe = 24
const pullReleaseDelay = 120
const pullSpringStiffness = 10

function frameUrl(folder: string, index: number) {
  return `${folder}/${String(index).padStart(3, '0')}.webp`
}

function wheelPixels(event: WheelEvent) {
  if (event.deltaMode === 1) return event.deltaY * 16
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight
  return event.deltaY
}

// Le premier geste vers le bas joue toute la scène. Arrivée à la fin, la scène laisse descendre un rideau
// qui porte la page, et la page défile alors normalement. Un geste vers le haut tout en haut de la page
// remonte le rideau. Au début de la scène, un geste vers le haut fait résister puis revenir la scène.
export default function useSteppedImageSequence() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fabricRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const scene = sceneRef.current
    const curtain = curtainRef.current
    const shell = shellRef.current
    const canvas = canvasRef.current
    const fabricCanvas = fabricRef.current
    const context = canvas?.getContext('2d')
    if (!scene || !curtain || !shell || !canvas || !fabricCanvas || !context) return
    let wasOpen = false
    const { frameCount, large, small } = home.sequence
    const folder =
      window.innerWidth * window.devicePixelRatio > largeFramesFromPixels ? large : small
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fabric = isReducedMotion ? null : createFabricCurtain(fabricCanvas)
    let relaxed = 0
    let liftedFrom = 0
    const frames = Array.from({ length: frameCount }, () => new Image())
    const isLoaded = new Array<boolean>(frameCount).fill(false)
    let stop = 0
    let shownProgress = 0
    let tween = { from: 0, to: 0, startedAt: 0, seconds: 0, ease: easeInOutCubic }
    let isMoving = false
    // 0 rideau remonté, 0,5 en mouvement, 0,75 posé avec ses plis, 1 détendu et laissant place à la page.
    let curtainShown = 0
    let fade = 0
    let relaxStartedAt: number | null = null
    let curtainTween = { from: 0, to: 0, startedAt: 0 }
    let pull = 0
    let isPulling = false
    let lastWheelAt = -Infinity
    let wheelSum = 0
    let hasWheelDecided = true
    let decisionTimer = 0
    let isPageGesture = false
    let touch = { startY: 0, lastY: 0, startedAt: 0, hasPulled: false, isPageScroll: false }
    let lastTimestamp = 0
    let frame = 0
    let isDisposed = false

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
      const { current, next, blend } = sequenceFrame(shownProgress, frameCount)
      const base = nearestLoaded(current)
      if (base < 0) return
      context.globalAlpha = 1
      context.drawImage(frames[base]!, 0, 0, pixelWidth, pixelHeight)
      if (blend > 0 && base === current && isLoaded[next]) {
        context.globalAlpha = blend
        context.drawImage(frames[next]!, 0, 0, pixelWidth, pixelHeight)
      }
    }
    const step = (timestamp: number) => {
      frame = 0
      const deltaSeconds = lastTimestamp
        ? Math.min((timestamp - lastTimestamp) / 1000, 0.1)
        : 1 / 60
      lastTimestamp = timestamp
      if (isMoving) {
        const elapsed = tween.seconds ? (timestamp - tween.startedAt) / 1000 / tween.seconds : 1
        shownProgress =
          elapsed >= 1 ? tween.to : tween.from + (tween.to - tween.from) * tween.ease(elapsed)
        isMoving = elapsed < 1
        const hasReachedEndGoingForward = !isMoving && tween.to === 1 && tween.from < 1
        if (hasReachedEndGoingForward) stop = curtainStop
      }
      const curtainTarget = stop === curtainStop && !isMoving ? 1 : 0
      if (curtainTarget !== curtainTween.to) {
        curtainTween = { from: 0, to: curtainTarget, startedAt: timestamp }
        relaxStartedAt = null
        liftedFrom = relaxed
        shell.style.translate = '0 0'
        if (curtainTarget === 1) fabric?.prepare(shell)
      }
      const curtainElapsed = (timestamp - curtainTween.startedAt) / 1000
      if (!fabric) {
        const share = Math.min(curtainElapsed / fadeSeconds, 1)
        fade = curtainTween.to === 1 ? Math.max(fade, share) : Math.min(fade, 1 - share)
        curtainShown = share === 1 ? curtainTween.to : 0.5
        shell.style.opacity = String(fade)
        shell.style.visibility = fade > 0 ? 'visible' : 'hidden'
      } else {
        let lifted = 0
        let wind = 1
        if (curtainTween.to === 1) {
          relaxed = 0
          if (relaxStartedAt !== null) {
            const share = Math.min((timestamp - relaxStartedAt) / 1000 / relaxSeconds, 1)
            relaxed = easeOutCubic(share)
            curtainShown = share === 1 ? 1 : 0.5
          } else {
            curtainShown = curtainElapsed >= dropSeconds + settleSeconds ? 0.75 : 0.5
          }
          // La brise retombe une fois le rideau posé, pour que le texte reste lisible.
          wind = curtainElapsed < dropSeconds ? 1 : 0.3
        } else {
          const share = Math.min(curtainElapsed / riseSeconds, 1)
          lifted = easeInOutCubic(share)
          relaxed = liftedFrom * (1 - share)
          curtainShown = share === 1 ? 0 : 0.5
        }
        const isFabricShown = curtainShown === 0.5 || curtainShown === 0.75
        shell.style.visibility = curtainShown === 1 ? 'visible' : 'hidden'
        fabricCanvas.style.visibility = isFabricShown ? 'visible' : 'hidden'
        if (isFabricShown) {
          fabric.frame(timestamp, {
            released: curtainTween.to === 1 ? releasedShare(curtainElapsed) : 1,
            relaxed,
            lifted,
            wind,
          })
        }
      }
      if (isPulling && lastWheelAt + pullReleaseDelay < timestamp && !touch.hasPulled) {
        isPulling = false
      }
      if (!isPulling && pull !== 0) {
        pull = damp(pull, 0, pullSpringStiffness, deltaSeconds)
        if (Math.abs(pull) < 0.5) pull = 0
      }
      scene.style.translate = `0 ${-rubberBand(pull, window.innerHeight * 0.12)}px`
      const isCurtainOpen = curtainShown >= 0.75 && stop === curtainStop
      if (isCurtainOpen !== wasOpen) {
        wasOpen = isCurtainOpen
        curtain.inert = !isCurtainOpen
        curtain.dataset.open = String(isCurtainOpen)
        if (isCurtainOpen) {
          curtain.focus({ preventScroll: true })
          curtain.dispatchEvent(new Event('curtainopen'))
        }
      }
      draw()
      // Posé, le rideau reste animé par la brise jusqu'au premier geste.
      const isCurtainMoving = curtainShown === 0.5 || curtainShown === 0.75
      if (isMoving || isCurtainMoving || isPulling || pull !== 0)
        frame = requestAnimationFrame(step)
      else lastTimestamp = 0
    }
    const start = () => {
      if (!frame && !isDisposed) frame = requestAnimationFrame(step)
    }
    // Rideau posé avec ses plis : le premier geste vers le bas les détend et laisse la place à la page nette.
    const relax = () => {
      if (curtainShown !== 0.75 || relaxStartedAt !== null) return
      relaxStartedAt = performance.now()
      start()
    }
    const move = (direction: number, isStrong: boolean) => {
      if (direction > 0 && curtainShown === 0.75) {
        relax()
        return
      }
      const target = nextStop(stop, direction, isStrong, stopCount)
      if (target === stop) return
      stop = target
      const to = stopProgress(Math.min(stop, sceneStopCount - 1), sceneStopCount, frameCount)
      if (to === shownProgress && !isMoving) {
        start()
        return
      }
      tween = {
        from: shownProgress,
        to,
        startedAt: performance.now(),
        seconds: isReducedMotion ? 0 : Math.max(0.6, sceneSeconds * Math.abs(to - shownProgress)),
        ease: isMoving ? easeOutCubic : easeInOutCubic,
      }
      isMoving = true
      start()
    }
    const isPastStart = (forward: number) => forward < 0 && stop === 0 && !isMoving
    const isCurtainOpen = () => stop === curtainStop && curtainShown === 1
    // Rideau baissé, la page défile d'elle-même ; seul un geste vers le haut commencé tout en haut
    // de la page remonte le rideau. Un geste lancé plus bas garde son élan sans remonter le rideau.
    const isPageScroll = (forward: number, hasStartedInPage: boolean) =>
      isCurtainOpen() && (forward > 0 || hasStartedInPage || curtain.scrollTop > 0)

    const decideWheel = () => {
      window.clearTimeout(decisionTimer)
      if (hasWheelDecided) return
      hasWheelDecided = true
      if (Math.abs(wheelSum) >= 4) move(wheelSum, Math.abs(wheelSum) > strongWheel)
    }
    const onWheel = (event: WheelEvent) => {
      const delta = wheelPixels(event)
      const now = performance.now()
      if (now - lastWheelAt > wheelGestureGap) {
        wheelSum = 0
        hasWheelDecided = false
        isPageGesture = isCurtainOpen() && curtain.scrollTop > 0
        window.clearTimeout(decisionTimer)
        decisionTimer = window.setTimeout(decideWheel, wheelDecisionDelay)
      }
      lastWheelAt = now
      if (isPageScroll(delta, isPageGesture)) {
        isPageGesture = true
        hasWheelDecided = true
        return
      }
      event.preventDefault()
      wheelSum += delta
      if (isPastStart(delta)) {
        pull += delta
        isPulling = true
        start()
      }
      if (Math.abs(wheelSum) > strongWheel) decideWheel()
    }
    const onTouchStart = (event: TouchEvent) => {
      const y = event.touches[0]!.clientY
      touch = {
        startY: y,
        lastY: y,
        startedAt: performance.now(),
        hasPulled: false,
        isPageScroll: isCurtainOpen() && curtain.scrollTop > 0,
      }
    }
    const onTouchMove = (event: TouchEvent) => {
      touch.lastY = event.touches[0]!.clientY
      const travel = touch.startY - touch.lastY
      if (isPageScroll(travel, touch.isPageScroll)) {
        touch.isPageScroll = true
        return
      }
      event.preventDefault()
      if (touch.hasPulled || isPastStart(travel)) {
        touch.hasPulled = true
        pull = travel
        isPulling = true
        start()
      }
    }
    const onTouchEnd = () => {
      if (touch.isPageScroll) return
      const travel = touch.startY - touch.lastY
      const speed = Math.abs(travel) / Math.max(performance.now() - touch.startedAt, 1)
      if (touch.hasPulled) {
        touch.hasPulled = false
        isPulling = false
        start()
        return
      }
      if (Math.abs(travel) < minimumSwipe) return
      move(travel, speed > strongSwipeSpeed || Math.abs(travel) > window.innerHeight * 0.45)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (isCurtainOpen() && (curtain.scrollTop > 0 || event.target !== curtain)) return
      const isBack =
        event.key === 'ArrowUp' || event.key === 'PageUp' || (event.key === ' ' && event.shiftKey)
      const isForward = event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' '
      if (event.key === 'Home') move(-1, true)
      else if (event.key === 'End' && !isCurtainOpen()) move(1, true)
      else if (isBack) move(-1, false)
      else if (isForward && !isCurtainOpen()) move(1, false)
      else return
      event.preventDefault()
    }

    // Une adresse avec ancre (/#contact) vise le contenu du rideau : on l'ouvre baissé.
    if (window.location.hash) {
      stop = curtainStop
      shownProgress = 1
      curtainShown = 1
      fade = 1
      curtainTween = { from: 1, to: 1, startedAt: 0 }
      shell.style.translate = '0 0'
      shell.style.visibility = 'visible'
    }
    if (window.location.hash) start()

    // La première image d'abord, puis les autres dans l'ordre de l'animation.
    frames.forEach((image, index) => {
      image.decoding = 'async'
      image.onload = () => {
        isLoaded[index] = true
        start()
      }
      image.src = frameUrl(folder, index)
    })

    // La souris pousse le tissu tant qu'il est affiché, comme dans le Drape de Kokonut.
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') fabric?.pointer(event.clientX, event.clientY, true)
    }
    const onPointerLeave = () => fabric?.pointer(0, 0, false)
    // Un clic sur le rideau posé le tend aussi, comme le premier geste de défilement.
    const onPointerDown = () => relax()
    curtain.addEventListener('scroll', relax)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerdown', onPointerDown)
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd)
    window.addEventListener('touchcancel', onTouchEnd)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', start)
    return () => {
      isDisposed = true
      cancelAnimationFrame(frame)
      window.clearTimeout(decisionTimer)
      frames.forEach((image) => {
        image.onload = null
      })
      curtain.removeEventListener('scroll', relax)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', start)
    }
  }, [])

  return { sceneRef, curtainRef, shellRef, canvasRef, fabricRef }
}
