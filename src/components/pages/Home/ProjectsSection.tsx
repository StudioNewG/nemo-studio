import Reveal from '@/components/ui/Reveal'
import { home } from '@/data/home'

export default function ProjectsSection() {
  const { projects } = home

  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="bg-inverse px-5 py-20 text-on-inverse lg:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <p className="font-mono text-xs text-on-inverse-muted uppercase">+ {projects.eyebrow}</p>
        <h2
          id="realisations-title"
          className="mt-4 font-heading text-[clamp(3rem,13vw,11rem)] leading-[0.85] font-bold tracking-[-0.05em] uppercase"
        >
          {projects.title}
        </h2>
        <ol className="mt-12 border-b border-white/15 lg:mt-20">
          {projects.items.map((project, index) => (
            <li key={project.name}>
              <Reveal delay={index * 0.08}>
                <article className="-mx-5 grid gap-4 border-t border-white/15 px-5 py-8 transition-colors duration-300 hover:bg-accent lg:grid-cols-[4rem_1.2fr_1fr_8rem] lg:items-center lg:gap-8 lg:py-10">
                  <p className="font-mono text-xs text-on-inverse-muted">
                    [ {String(index + 1).padStart(2, '0')} ]
                  </p>
                  <h3 className="font-heading text-[clamp(2.25rem,5vw,4.5rem)] leading-none font-bold tracking-[-0.04em] uppercase">
                    {project.name}
                  </h3>
                  <div className="flex flex-col gap-3">
                    <p className="text-on-inverse-muted">{project.text}</p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs uppercase">
                      {project.tags.map((tag) => (
                        <li key={tag}>[ {tag} ]</li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-sm lg:text-right">
                    {project.category}{' '}
                    <span className="block font-mono text-xs text-on-inverse-muted">
                      {project.year}
                    </span>
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
