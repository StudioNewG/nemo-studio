import { useRef } from 'react'

import LogoMarquee from '@/components/pages/Home/LogoMarquee'
import RevealWords from '@/components/pages/Home/RevealWords'
import useInView from '@/components/pages/Home/useInView'
import { home } from '@/data/home'
import { cn } from '@/lib/utils'

const { experience } = home

// Le chiffre clé ressort en bleu, seul usage du bleu dans la carte avec son étiquette.
function FigureText({ text, figure }: { text: string; figure?: string }) {
  if (!figure || !text.includes(figure)) return text
  const [before, after] = text.split(figure)
  return (
    <>
      {before}
      <strong className="font-medium text-accent">{figure}</strong>
      {after}
    </>
  )
}

function ExperienceCard({ index }: { index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const isInView = useInView(ref, 0.3)
  const item = experience.items[index]
  if (!item) return null

  return (
    <li
      ref={ref}
      className={cn(
        'flex flex-col justify-between gap-10 rounded-3xl border border-default bg-muted p-7 transition-[opacity,translate] duration-700 ease-studio motion-reduce:translate-y-0 md:min-h-[22rem]',
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
      )}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div>
        <p className="type-nav text-secondary">{item.role}</p>
        <h3 className="mt-3 text-[clamp(1.75rem,2.4vw,2.25rem)] leading-tight font-medium tracking-[-0.03em]">
          {item.name}
        </h3>
        <p className="mt-4 type-body text-secondary">
          <FigureText text={item.text} figure={'figure' in item ? item.figure : undefined} />
        </p>
      </div>
      <span className="self-start rounded-full bg-accent-soft px-3 py-1 type-nav text-accent">
        {item.tag}
      </span>
    </li>
  )
}

export default function ExperienceSection() {
  return (
    <section aria-labelledby="experience-title" className="pb-[16vh]">
      <div className="mx-auto grid max-w-[1240px] gap-6 px-5 md:grid-cols-2 md:items-end md:px-8">
        <RevealWords
          as="h2"
          id="experience-title"
          text={experience.title}
          className="type-section"
        />
        <p className="type-caption text-secondary">{experience.intro}</p>
      </div>
      <div className="mt-14">
        <LogoMarquee />
      </div>
      <ul className="mx-auto mt-14 grid max-w-[1240px] gap-4 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        {experience.items.map((item, index) => (
          <ExperienceCard key={item.name} index={index} />
        ))}
      </ul>
    </section>
  )
}
