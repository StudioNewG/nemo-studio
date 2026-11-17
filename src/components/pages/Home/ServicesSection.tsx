import { useRef } from 'react'

import RevealWords from '@/components/pages/Home/RevealWords'
import useInView from '@/components/pages/Home/useInView'
import { home } from '@/data/home'
import { cn } from '@/lib/utils'

const { services } = home

function ServiceRow({ index }: { index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const isInView = useInView(ref, 0.3)
  const service = services.items[index]
  if (!service) return null

  return (
    <li
      ref={ref}
      className={cn(
        'grid gap-4 border-t border-default py-8 transition-[opacity,translate] duration-700 ease-studio motion-reduce:translate-y-0 md:grid-cols-[4rem_1fr_1fr] md:items-center md:gap-8 md:py-10',
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
      )}
    >
      <span className="type-nav text-secondary tabular-nums">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-medium tracking-[-0.03em]">
        {service.name}
      </h3>
      <div>
        <p className="type-body text-secondary">{service.text}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-default bg-page px-3 py-1 type-nav">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-[1240px] px-5 pb-[12vh] md:px-8"
    >
      <div className="grid gap-6 md:grid-cols-2 md:items-end">
        <h2 id="services-title" className="flex items-center gap-4 type-section">
          <RevealWords as="p" text={services.title} />
          <span aria-hidden="true" className="size-3 rounded-full bg-accent md:size-4" />
        </h2>
        <p className="type-caption text-secondary">{services.intro}</p>
      </div>
      <ul className="mt-14 border-b border-default">
        {services.items.map((service, index) => (
          <ServiceRow key={service.name} index={index} />
        ))}
      </ul>
    </section>
  )
}
