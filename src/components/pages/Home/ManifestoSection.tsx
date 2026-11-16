import { LightbulbIcon, RocketIcon } from 'lucide-react'

import { home } from '@/data/home'

const icons = { idea: LightbulbIcon, launch: RocketIcon }

export default function ManifestoSection() {
  return (
    <section className="bg-muted px-5 py-20 lg:py-32">
      <p className="mx-auto max-w-[900px] text-center text-[clamp(1.5rem,3.2vw,2.75rem)] leading-[1.25] font-medium tracking-[-0.02em]">
        {home.manifesto.map((part) => {
          if ('text' in part) return <span key={part.text}>{part.text} </span>
          const Icon = icons[part.icon]
          return (
            <span
              key={part.icon}
              aria-hidden="true"
              className="mr-[0.3em] inline-flex h-[0.95em] w-[1.9em] translate-y-[0.1em] items-center justify-center rounded-md bg-accent align-baseline"
            >
              <Icon className="size-[0.55em] text-on-accent" />
            </span>
          )
        })}
      </p>
    </section>
  )
}
