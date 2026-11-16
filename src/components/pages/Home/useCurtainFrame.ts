import { type RefObject, useEffect, useRef } from 'react'

// Le contenu sous le rideau défile dans son propre conteneur, pas dans la fenêtre : on écoute donc le
// défilement de ce conteneur. Le rappel reçoit le temps écoulé et demande une image de plus tant qu'il
// renvoie vrai, ce qui laisse une valeur amortie rejoindre le défilement en douceur.
export default function useCurtainFrame(
  ref: RefObject<HTMLElement | null>,
  onFrame: (deltaSeconds: number) => boolean | void,
) {
  const callback = useRef(onFrame)
  useEffect(() => {
    callback.current = onFrame
  })

  useEffect(() => {
    const scroller = ref.current?.closest<HTMLElement>('[data-curtain]')
    if (!scroller) return
    let frame = 0
    let last = 0
    const run = (now: number) => {
      frame = 0
      const deltaSeconds = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60
      last = now
      if (callback.current(deltaSeconds)) frame = requestAnimationFrame(run)
      else last = 0
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run)
    }
    scroller.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    scroller.addEventListener('curtainopen', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      scroller.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      scroller.removeEventListener('curtainopen', schedule)
    }
  }, [ref])
}
