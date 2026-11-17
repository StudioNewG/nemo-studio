import { useEffect, useRef } from 'react'

import { createFabricCurtain } from '@/components/pages/Home/fabricCurtain'
import { dropSeconds, releasedShare, settleSeconds } from '@/logic/animation/drapeCloth/drapeCloth'

const breeze = 0.6

// À l'arrivée sur la page, le drap se déroule depuis la tringle, puis reste vivant dans une brise. La souris
// le pousse au passage et peut le saisir. La page, elle, défile normalement sous le drap.
export default function useDrape() {
  const pageRef = useRef<HTMLDivElement>(null)
  const drapeRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const page = pageRef.current
    const canvas = drapeRef.current
    const content = page?.querySelector<HTMLElement>('[data-drape-content]')
    if (!page || !canvas || !content) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Sans drap (animations réduites, pas de WebGL), la phrase reste simplement en texte.
    const fabric = createFabricCurtain(canvas)
    if (!fabric) return
    let frame = 0
    let startedAt = 0
    let isDisposed = false

    const drop = (timestamp: number) => {
      startedAt ||= timestamp
      const elapsed = (timestamp - startedAt) / 1000
      fabric.setState({
        released: releasedShare(elapsed),
        lifted: 0,
        wind: elapsed < dropSeconds ? 1 : breeze,
      })
      if (elapsed < dropSeconds + settleSeconds) frame = requestAnimationFrame(drop)
      else delete page.dataset.draping
    }
    // Le texte est peint sur le tissu : il faut que la police soit chargée avant.
    void document.fonts.ready.then(() => {
      if (isDisposed) return
      fabric.prepare(content)
      fabric.setActive(true)
      // Arrivé par une ancre (/#contact), le visiteur trouve le drap déjà tombé en remontant.
      if (window.location.hash) {
        fabric.setState({ released: 1, lifted: 0, wind: breeze })
        return
      }
      page.dataset.draping = ''
      frame = requestAnimationFrame(drop)
    })

    const isOnInterface = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest('a, button, input, textarea, header'))
    let isHolding = false
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      if (isHolding) fabric.drag(event.clientX, event.clientY)
      else fabric.hover(event.clientX, event.clientY, true)
    }
    const onPointerLeave = () => fabric.hover(0, 0, false)
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || isOnInterface(event.target)) return
      if (!fabric.grab(event.clientX, event.clientY)) return
      isHolding = true
      event.preventDefault()
      document.documentElement.style.cursor = 'grabbing'
    }
    const onPointerUp = () => {
      if (!isHolding) return
      isHolding = false
      fabric.release()
      document.documentElement.style.cursor = ''
    }
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp)
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    return () => {
      isDisposed = true
      cancelAnimationFrame(frame)
      delete page.dataset.draping
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      fabric.dispose()
    }
  }, [])

  return { pageRef, drapeRef }
}
