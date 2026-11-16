import { useRef, useState } from 'react'

import ExtrudedGlyph from '@/components/pages/Home/ExtrudedGlyph'
import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import { home } from '@/data/home'
import { activeRow } from '@/logic/animation/activeRow/activeRow'

const { craft } = home
const lineRatio = 0.72

export default function CraftSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useCurtainFrame(sectionRef, () => {
    const section = sectionRef.current
    if (!section) return
    const tops = [...section.querySelectorAll('[data-skill]')].map(
      (row) => row.getBoundingClientRect().top,
    )
    setActive(activeRow(tops, window.innerHeight * lineRatio))
  })

  return (
    <section
      ref={sectionRef}
      id="savoir-faire"
      aria-labelledby="craft-title"
      className="relative bg-[linear-gradient(180deg,var(--color-horse-white)_0%,var(--color-horse-mist)_35%,var(--color-horse-mist)_70%,var(--color-horse-white)_100%)] pt-[18vh] pb-[22vh]"
    >
      {/* Ligne de balayage : collante à 72 % de l'écran, elle ne se montre que dans cette section. */}
      <div aria-hidden="true" className="pointer-events-none sticky top-[72vh] z-30 h-0">
        <div className="absolute inset-x-0 -top-px h-0.5 bg-accent shadow-[0_0_24px_4px_rgb(23_53_249/0.35),0_0_80px_20px_rgb(143_168_255/0.3)]" />
        <span className="absolute -top-[13px] left-5 rounded-full bg-accent px-3.5 py-1.5 font-mono text-[11px] tracking-[0.1em] text-on-accent uppercase lg:left-7">
          {craft.items[active]?.short}
        </span>
        <span className="absolute -top-[13px] right-5 rounded-full bg-accent px-3.5 py-1.5 font-mono text-[11px] tracking-[0.1em] text-on-accent uppercase lg:right-7">
          {String(active + 1).padStart(2, '0')} / {String(craft.items.length).padStart(2, '0')}
        </span>
      </div>
      <h2
        id="craft-title"
        className="text-center text-[clamp(3.5rem,11vw,10.5rem)] leading-[0.9] font-light tracking-[-0.05em] uppercase"
      >
        {craft.title}
      </h2>
      <p className="mx-auto mt-7 max-w-[520px] px-5 text-center leading-normal text-secondary">
        {craft.lede}
      </p>
      <ol className="mx-auto mt-[16vh] max-w-[1360px]">
        {craft.items.map((item, index) => (
          <li
            key={item.name}
            data-skill=""
            className="grid items-center gap-12 border-t px-6 py-18 last:border-b md:min-h-[76vh] md:grid-cols-[1.1fr_1fr] md:px-8 md:py-0"
          >
            <div>
              <p className="mb-5 font-mono text-[11px] tracking-[0.06em] text-secondary uppercase">
                [ {String(index + 1).padStart(2, '0')} ]
              </p>
              <h3 className="text-[clamp(2.25rem,5.2vw,5.1rem)] leading-[0.95] font-medium tracking-[-0.045em]">
                {item.name}
              </h3>
              <p className="mt-6 max-w-[420px] leading-[1.55]">{item.text}</p>
              <dl className="mt-9 grid max-w-[520px] grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                {item.specs.map(([term, value]) => (
                  <div key={term} className="grid gap-1.5">
                    <dt className="font-mono text-[11px] tracking-[0.06em] text-secondary uppercase">
                      {term}
                    </dt>
                    <dd className="font-mono text-xs uppercase">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative grid aspect-square w-full max-w-[560px] place-items-center justify-self-stretch overflow-hidden bg-muted [perspective:900px] md:max-h-[64vh] md:justify-self-end">
              <ExtrudedGlyph
                glyph={item.glyph}
                size={item.glyph.length > 2 ? 120 : 190}
                reverse={index % 2 === 1}
              />
              <span className="absolute bottom-3.5 left-4 font-mono text-[11px] tracking-[0.06em] text-secondary uppercase">
                {item.short}
              </span>
              <span className="absolute right-4 bottom-3.5 font-mono text-[11px] tracking-[0.06em] text-secondary uppercase">
                {craft.material}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
