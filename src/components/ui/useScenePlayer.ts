import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { phaseAt } from '@/logic/animation/scenePhase/scenePhase'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const TICK_MS = 1000

// Le HTML prérendu montre la première étape ; la scène ne démarre qu'une fois visible à l'écran.
export default function useScenePlayer(thresholds: readonly number[]) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [tick, setTick] = useState(0)
  const [run, setRun] = useState(0)
  const isReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  )
  const lastTick = (thresholds.at(-1) ?? 0) + 2

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || isReducedMotion) return
    let timer: number | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        timer = window.setInterval(() => {
          setTick((current) => Math.min(current + 1, lastTick))
        }, TICK_MS)
      },
      { threshold: 0.4 },
    )
    observer.observe(stage)
    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [run, lastTick, isReducedMotion])

  const currentTick = isReducedMotion ? lastTick : tick

  return {
    stageRef,
    phase: phaseAt(thresholds, currentTick),
    tick: currentTick,
    replay: () => {
      setTick(0)
      setRun((current) => current + 1)
    },
  }
}
