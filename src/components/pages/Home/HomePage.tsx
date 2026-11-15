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
      {/* Si la vidéo en pleine largeur dépasse l'écran, on la cale sur le bas de l'écran plutôt que de couper le texte. */}
      <div className="sticky top-[min(0px,calc(100svh-3.5rem-1px-57.143vw))] flex min-h-svh flex-col overflow-hidden">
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
        <main className="relative flex flex-1 flex-col justify-end">
          <p className="absolute top-6 left-5 z-10 text-sm leading-5 font-semibold">
            {home.tagline[0]}
            <br />
            {home.tagline[1]}
          </p>
          <h1 className="sr-only">
            {name}
            {dot}
            {suffix}
          </h1>
          <video
            ref={videoRef}
            src={home.video.src}
            poster={home.video.poster}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="aspect-[1344/768] w-full"
          />
        </main>
      </div>
    </div>
  )
}
