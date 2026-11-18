import { useEffect, useRef } from 'react'

import { home } from '@/data/home'
import { scrollGrowth } from '@/logic/animation/scrollGrowth/scrollGrowth'

const { promise } = home

// Le grand bloc d'ouverture, à la place de la vidéo de Cuberto : il grandit à mesure qu'on le fait monter.
export default function PromiseCard() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = ref.current
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      card.style.scale = String(scrollGrowth(card.getBoundingClientRect().top, window.innerHeight))
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="px-[max(1rem,1.25vw)]">
      <div
        ref={ref}
        className="mx-auto grid aspect-[4/5] max-w-[1600px] origin-top place-items-center overflow-hidden rounded-3xl border border-default bg-muted px-8 text-center text-primary sm:aspect-[16/9] md:rounded-[2.5rem]"
      >
        <p className="type-promise">
          {promise.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}{' '}
          <span className="block text-secondary">{promise.accent}</span>
        </p>
      </div>
    </div>
  )
}
