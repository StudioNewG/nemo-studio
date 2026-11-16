import { type RefObject, useEffect, useState } from 'react'

// Passe à vrai la première fois que le rideau se pose, pour lancer les entrées de l'ouverture.
export default function useCurtainOpened(ref: RefObject<HTMLElement | null>) {
  const [openedAt, setOpenedAt] = useState<number | null>(null)

  useEffect(() => {
    const scroller = ref.current?.closest<HTMLElement>('[data-curtain]')
    if (!scroller) return
    const onOpen = () => setOpenedAt((current) => current ?? performance.now())
    if (scroller.dataset.open === 'true') onOpen()
    scroller.addEventListener('curtainopen', onOpen)
    return () => scroller.removeEventListener('curtainopen', onOpen)
  }, [ref])

  return openedAt
}
