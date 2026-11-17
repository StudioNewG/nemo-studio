import { useRef } from 'react'

import RevealWords from '@/components/pages/Home/RevealWords'
import useInView from '@/components/pages/Home/useInView'
import { home } from '@/data/home'
import { cn } from '@/lib/utils'

const { projects } = home

function ProjectCard({ index }: { index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const isInView = useInView(ref)
  const project = projects.items[index]
  if (!project) return null

  return (
    <li
      ref={ref}
      className={cn(
        'group md:even:relative md:even:top-[16vw] transition-[opacity,translate] duration-1000 ease-studio motion-reduce:translate-y-0 motion-reduce:opacity-100',
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0',
      )}
    >
      <div
        className={cn(
          'relative aspect-square overflow-hidden rounded-2xl md:rounded-3xl',
          index % 2 === 0 ? 'bg-surface' : 'bg-accent-soft',
        )}
      >
        <div className="absolute inset-0 grid place-items-center transition-transform duration-700 ease-studio group-hover:scale-[1.04]">
          <span aria-hidden="true" className="type-hero text-accent/15">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-page px-3 py-1 type-nav text-secondary md:top-5 md:left-5">
          {projects.placeholderLabel}
        </span>
      </div>
      <p className="mt-6 type-nav text-secondary">{project.name}</p>
      <p className="mt-1 max-w-[440px] type-caption">{project.text}</p>
    </li>
  )
}

// Deux colonnes, celle de droite descendue d'un cran : la grille de Cuberto. Sur téléphone, une seule colonne dans l'ordre.
export default function WorkSection() {
  return (
    <section
      id="realisations"
      aria-labelledby="work-title"
      className="mx-auto max-w-[1240px] px-5 pt-[16vh] pb-[12vh] md:px-8"
    >
      <h2 id="work-title" className="flex items-center gap-4 type-section">
        <RevealWords as="p" text={projects.title} />
        <span aria-hidden="true" className="size-3 rounded-full bg-accent md:size-4" />
      </h2>
      <ul className="mt-16 grid gap-16 md:grid-cols-2 md:gap-x-[8%] md:gap-y-28 md:pb-[16vw]">
        {projects.items.map((project, index) => (
          <ProjectCard key={project.name} index={index} />
        ))}
      </ul>
    </section>
  )
}
