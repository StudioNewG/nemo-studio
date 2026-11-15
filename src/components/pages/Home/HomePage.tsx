import { Link } from 'react-router'

import useScrollScrubbedVideo from '@/components/pages/Home/useScrollScrubbedVideo'
import Seo from '@/components/ui/Seo'
import { home } from '@/data/home'
import { navigation } from '@/data/navigation'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  const { name, dot, suffix } = home.wordmark
  const { sectionRef, videoRef } = useScrollScrubbedVideo()

  return (
    <div ref={sectionRef} className="relative h-[400svh] bg-page">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Seo
          title={pages.home.title}
          description={pages.home.description}
          path={pages.home.path}
          shareImage={pages.home.shareImage}
          isIndexable={isIndexable(pages.home)}
          jsonLd={buildOrganizationJsonLd(site)}
        />
        <header className="absolute inset-x-0 top-0 z-20">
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
        <main className="absolute inset-0 flex flex-col justify-end">
          <h1 className="sr-only">
            {name}
            {dot}
            {suffix}
          </h1>
          <video
            ref={videoRef}
            poster={home.video.poster}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="mx-auto [mask-image:linear-gradient(to_bottom,transparent,black_8%)] aspect-[1344/768] w-[min(100%,calc((100svh-6rem)*1.75))] shrink-0"
          />
        </main>
      </div>
    </div>
  )
}
