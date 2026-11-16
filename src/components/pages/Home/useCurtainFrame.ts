import { type RefObject, useEffect, useRef } from 'react'

// Le contenu sous le rideau défile dans son propre conteneur, pas dans la fenêtre :
// on écoute donc le défilement de ce conteneur, au rythme de l'affichage.
export default function useCurtainFrame(ref: RefObject<HTMLElement | null>, onFrame: () => void) {
  const callback = useRef(onFrame)
  useEffect(() => {
    callback.current = onFrame
  })

  useEffect(() => {
    const scroller = ref.current?.closest<HTMLElement>('[data-curtain]')
    if (!scroller) return
    let frame = 0
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0
          callback.current()
        })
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
