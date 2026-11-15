import { Link } from 'react-router'

import Seo from '@/components/ui/Seo'
import { home } from '@/data/home'
import { navigation } from '@/data/navigation'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  const { name, dot, suffix } = home.wordmark

  return (
    <div className="flex min-h-svh flex-col overflow-hidden bg-page">
      <Seo
        title={pages.home.title}
        description={pages.home.description}
        path={pages.home.path}
        shareImage={pages.home.shareImage}
        isIndexable={isIndexable(pages.home)}
        jsonLd={buildOrganizationJsonLd(site)}
      />
      <header className="border-b">
        <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between px-5">
          <Link
            to="/"
            aria-label={navigation.homeLabel}
            className="text-base font-bold tracking-tight"
          >
            {name}
            <span className="text-accent">{dot}</span>
            {suffix}
          </Link>
          <nav aria-label={navigation.mainLabel}>
            <ul className="flex items-center gap-5 sm:gap-9">
              {home.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm font-semibold hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main className="flex flex-1 flex-col justify-between px-5 pt-6">
        <p className="text-sm leading-5 font-semibold">
          {home.tagline[0]}
          <br />
          {home.tagline[1]}
        </p>
        <h1 className="-mb-[0.1em] text-center text-[15.5vw] leading-none font-extrabold tracking-[-0.07em] whitespace-nowrap">
          {name}
          <span className="text-accent">{dot}</span>
          {suffix}
        </h1>
      </main>
    </div>
  )
}
