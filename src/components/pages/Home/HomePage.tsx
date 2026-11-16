import ClosingSection from '@/components/pages/Home/ClosingSection'
import CraftSection from '@/components/pages/Home/CraftSection'
import HomeHeader from '@/components/pages/Home/HomeHeader'
import IntroSection from '@/components/pages/Home/IntroSection'
import ManifestoSection from '@/components/pages/Home/ManifestoSection'
import ProjectsSection from '@/components/pages/Home/ProjectsSection'
import useSteppedImageSequence from '@/components/pages/Home/useSteppedImageSequence'
import Seo from '@/components/ui/Seo'
import { home } from '@/data/home'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  const { sceneRef, curtainRef, canvasRef } = useSteppedImageSequence()

  return (
    <div className="relative h-svh overflow-hidden overscroll-none bg-page">
      <Seo
        title={pages.home.title}
        description={pages.home.description}
        path={pages.home.path}
        shareImage={pages.home.shareImage}
        isIndexable={isIndexable(pages.home)}
        jsonLd={buildOrganizationJsonLd(site)}
      />
      <div
        ref={sceneRef}
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-center"
      >
        <div className="relative [mask-image:linear-gradient(to_bottom,transparent,black_8%)] aspect-[2560/1463] w-full shrink-0">
          <img src={home.sequence.poster} alt="" className="absolute inset-0 size-full" />
          <canvas ref={canvasRef} className="absolute inset-0 size-full" />
        </div>
      </div>
      <div
        ref={curtainRef}
        tabIndex={-1}
        inert
        className="absolute inset-0 translate-y-[calc(-100%-100px)] overflow-y-auto overscroll-contain bg-page shadow-[0_24px_60px_rgb(0_0_0/0.12)] outline-none"
      >
        <HomeHeader />
        <main>
          <IntroSection />
          <ManifestoSection />
          <ProjectsSection />
          <CraftSection />
          <ClosingSection />
        </main>
      </div>
    </div>
  )
}
