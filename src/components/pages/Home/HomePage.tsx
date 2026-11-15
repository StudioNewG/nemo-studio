import useScrollImageSequence from '@/components/pages/Home/useScrollImageSequence'
import Seo from '@/components/ui/Seo'
import { home } from '@/data/home'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  const { name, dot, suffix } = home.wordmark
  const { sectionRef, canvasRef } = useScrollImageSequence()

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
        <main className="absolute inset-0 flex flex-col justify-center">
          <h1 className="sr-only">
            {name}
            {dot}
            {suffix}
          </h1>
          <div
            aria-hidden="true"
            className="relative [mask-image:linear-gradient(to_bottom,transparent,black_8%)] aspect-[2560/1463] w-full shrink-0"
          >
            <img src={home.sequence.poster} alt="" className="absolute inset-0 size-full" />
            <canvas ref={canvasRef} className="absolute inset-0 size-full" />
          </div>
        </main>
      </div>
    </div>
  )
}
