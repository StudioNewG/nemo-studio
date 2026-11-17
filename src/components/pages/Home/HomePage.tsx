import ClosingSection from '@/components/pages/Home/ClosingSection'
import HomeFooter from '@/components/pages/Home/HomeFooter'
import HomeHeader from '@/components/pages/Home/HomeHeader'
import StatementSection from '@/components/pages/Home/StatementSection'
import useDrape from '@/components/pages/Home/useDrape'
import WorkSection from '@/components/pages/Home/WorkSection'
import Seo from '@/components/ui/Seo'
import { home } from '@/data/home'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  const { pageRef, drapeRef } = useDrape()

  return (
    <div ref={pageRef} className="relative">
      <Seo
        title={pages.home.title}
        description={pages.home.description}
        path={pages.home.path}
        shareImage={pages.home.shareImage}
        isIndexable={isIndexable(pages.home)}
        jsonLd={buildOrganizationJsonLd(site)}
      />
      <canvas
        ref={drapeRef}
        data-drape=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-40 h-svh w-full"
      />
      <HomeHeader />
      <div
        data-drape-content=""
        className="mx-auto flex h-svh max-w-[1240px] items-center justify-center px-10 text-center md:px-16"
      >
        <p className="type-drape">
          {home.drape.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}{' '}
          <span className="block text-accent">{home.drape.accent}</span>
        </p>
      </div>
      <main>
        <StatementSection />
        <div className="rounded-t-[2.5rem] bg-muted md:rounded-t-[4rem]">
          <WorkSection />
          <ClosingSection />
          <HomeFooter />
        </div>
      </main>
    </div>
  )
}
