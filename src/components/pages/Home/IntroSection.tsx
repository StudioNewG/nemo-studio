import { Link } from 'react-router'

import { home } from '@/data/home'

export default function IntroSection() {
  const { intro } = home

  return (
    <section
      aria-labelledby="intro-title"
      className="px-5 pt-10 pb-16 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs uppercase">
          {intro.tags.map((tag) => (
            <li key={tag}>[ {tag} ]</li>
          ))}
        </ul>
        <h1
          id="intro-title"
          className="mt-6 font-heading text-[clamp(3rem,8.5vw,8.5rem)] leading-[0.9] font-bold tracking-[-0.045em] uppercase"
        >
          {intro.title}
        </h1>
        <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-md flex-col gap-4">
            <p className="text-secondary lg:text-lg">{intro.text}</p>
            <p className="font-mono text-xs text-secondary uppercase">{intro.note}</p>
          </div>
          <div className="flex items-center gap-8">
            <Link
              to={intro.projectsCta.to}
              className="border-b border-primary pb-1 font-medium hover:border-accent hover:text-accent"
            >
              {intro.projectsCta.label}
            </Link>{' '}
            <Link
              to={intro.contactCta.to}
              className="flex size-32 shrink-0 items-center justify-center rounded-full bg-accent font-medium text-on-accent transition-transform hover:scale-105 hover:bg-accent-hover lg:size-40 lg:text-lg"
            >
              {intro.contactCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
