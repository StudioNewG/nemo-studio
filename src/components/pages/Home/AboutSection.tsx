import { CheckIcon } from 'lucide-react'

import Eyebrow from '@/components/ui/Eyebrow'
import { home } from '@/data/home'

export default function AboutSection() {
  const { about } = home

  return (
    <section
      id="a-propos"
      aria-labelledby="a-propos-title"
      className="bg-surface px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
        <div className="flex h-[200px] w-40 shrink-0 flex-col items-center justify-center gap-2 rounded-xl bg-accent-soft font-medium text-accent-strong lg:h-[350px] lg:w-[280px]">
          <span className="font-heading text-display-sm lg:text-display">
            {about.portraitPlaceholder.initial}
          </span>{' '}
          <span className="text-sm">{about.portraitPlaceholder.label}</span>
        </div>
        <div className="flex flex-1 flex-col gap-4 lg:gap-5">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 id="a-propos-title" className="font-heading text-h2-sm font-medium lg:text-h2">
            {about.title}
          </h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-secondary lg:text-lg">
              {paragraph}
            </p>
          ))}
          <ul className="flex flex-col gap-3 pt-2">
            {about.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2 font-medium">
                <CheckIcon aria-hidden="true" className="size-5 text-accent" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
