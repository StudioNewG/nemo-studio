import { useRef } from 'react'

import ProjectScreen from '@/components/pages/Home/ProjectScreen'
import useInView from '@/components/pages/Home/useInView'
import { home } from '@/data/home'
import { cn } from '@/lib/utils'

const { projects } = home
// Deux rangées asymétriques, une grande et une petite carte, puis l'inverse.
const spans = ['md:col-span-2', 'md:col-span-1', 'md:col-span-1', 'md:col-span-2']

function ProjectCard({ index }: { index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const isInView = useInView(ref)
  const project = projects.items[index]
  if (!project) return null

  return (
    <li
      ref={ref}
      className={cn(
        'group transition-[opacity,translate] duration-1000 ease-studio motion-reduce:translate-y-0 motion-reduce:opacity-100',
        spans[index],
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0',
      )}
      style={{ transitionDelay: `${(index % 2) * 120}ms` }}
    >
      <div className="@container relative h-[62vw] overflow-hidden bg-muted [--card-width:100cqw] md:h-[min(34vw,440px)]">
        <div className="absolute inset-0 transition-transform duration-700 ease-studio group-hover:scale-[1.03]">
          <ProjectScreen screen={project.screen} />
        </div>
      </div>
      <h3 className="mt-4 type-card">{project.name}</h3>
      <p className="mt-1.5 max-w-[460px] type-body text-secondary">{project.text}</p>
    </li>
  )
}

export default function WorkSection() {
  return (
    <section
      id="realisations"
      aria-labelledby="work-title"
      className="mx-auto max-w-[1240px] scroll-mt-14 px-5 pb-[14vh] md:px-8"
    >
      <h2 id="work-title" className="type-statement">
        {projects.title}
      </h2>
      <ul className="mt-12 grid gap-x-5 gap-y-14 md:grid-cols-3">
        {projects.items.map((project, index) => (
          <ProjectCard key={project.name} index={index} />
        ))}
      </ul>
    </section>
  )
}
