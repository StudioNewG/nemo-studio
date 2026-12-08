import jobDashboardCover from '@/assets/nemo-job-tableau-de-bord.webp'
import newayCover from '@/assets/neway-tableau-de-bord.webp'
import oliveCover from '@/assets/olive-chicken-accueil.webp'

import RevealWords from '@/components/pages/Home/RevealWords'
import { ProjectList } from '@/components/ui/project-list'
import { home } from '@/data/home'

const { projects } = home

const covers = { olive: oliveCover, jobDashboard: jobDashboardCover, neway: newayCover }

const items = projects.items.map((project) => ({
  title: project.name,
  href: project.href,
  client: project.client,
  year: project.year,
  media: (
    <img
      src={covers[project.cover]}
      alt={project.alt}
      width={1389}
      height={868}
      loading="lazy"
      decoding="async"
    />
  ),
}))

export default function WorkSection() {
  return (
    <section
      id="realisations"
      aria-labelledby="work-title"
      className="mx-auto max-w-[1440px] px-5 pt-[16vh] pb-[12vh] md:px-8 md:pb-[4vh]"
    >
      <h2 id="work-title" className="mx-auto flex max-w-[1176px] items-center gap-4 type-section">
        <RevealWords as="p" text={projects.title} />
        <span aria-hidden="true" className="size-3 rounded-full bg-accent md:size-4" />
      </h2>
      {/* Avec deux projets la liste est basse : la marge garde le visuel du survol entre le titre et la section suivante. */}
      <ProjectList items={items} className="mt-16 md:my-[clamp(8rem,15vw,13rem)]" />
    </section>
  )
}
