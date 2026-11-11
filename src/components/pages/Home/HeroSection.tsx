import { CheckIcon } from 'lucide-react'
import { Link } from 'react-router'

import HeroVisual from '@/components/pages/Home/HeroVisual'
import { buttonVariants } from '@/components/ui/button'
import Eyebrow from '@/components/ui/Eyebrow'
import { home } from '@/data/home'

export default function HeroSection() {
  const { hero } = home

  return (
    <section className="px-5 pt-8 pb-16 xl:pt-16 xl:pb-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-12">
        <div className="flex flex-col gap-5 xl:w-[580px] xl:gap-6">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="font-heading text-display-sm font-medium xl:text-display">{hero.title}</h1>
          <p className="text-secondary xl:text-lg">{hero.subtitle}</p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link to={hero.contactCta.to} className={buttonVariants()}>
              {hero.contactCta.label}
            </Link>
            <Link to={hero.demosCta.to} className={buttonVariants({ variant: 'secondary' })}>
              {hero.demosCta.label}
            </Link>
          </div>
          <ul className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap sm:gap-x-5">
            {hero.reassurances.map((reassurance) => (
              <li key={reassurance} className="flex items-center gap-2 text-sm font-medium">
                <CheckIcon aria-hidden="true" className="size-5 text-accent" />
                {reassurance}
              </li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}
