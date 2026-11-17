import { useEffect } from 'react'
import { useLocation } from 'react-router'

import ClosingSection from '@/components/pages/Home/ClosingSection'
import HomeFooter from '@/components/pages/Home/HomeFooter'
import HomeHeader from '@/components/pages/Home/HomeHeader'
import SequenceLoader from '@/components/pages/Home/SequenceLoader'
import StatementSection from '@/components/pages/Home/StatementSection'
import useSteppedImageSequence from '@/components/pages/Home/useSteppedImageSequence'
import WorkSection from '@/components/pages/Home/WorkSection'
import Seo from '@/components/ui/Seo'
import { home } from '@/data/home'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  const { sceneRef, curtainRef, shellRef, canvasRef, fabricRef, loaderPercent } =
    useSteppedImageSequence()
  const { hash } = useLocation()

  // La page défile dans le rideau et non dans la fenêtre : on y mène nous-mêmes vers l'ancre visée.
  useEffect(() => {
    const curtain = curtainRef.current
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (!curtain || !target) return
    const scrollToTarget = () => target.scrollIntoView({ behavior: 'smooth' })
    if (curtain.dataset.open === 'true') scrollToTarget()
    else curtain.addEventListener('curtainopen', scrollToTarget, { once: true })
    return () => curtain.removeEventListener('curtainopen', scrollToTarget)
  }, [hash, curtainRef])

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
      <div ref={shellRef} className="invisible absolute inset-0">
        <div
          ref={curtainRef}
          data-curtain=""
          tabIndex={-1}
          inert
          className="absolute inset-0 overflow-y-auto overscroll-contain bg-page outline-none"
        >
          <canvas
            ref={fabricRef}
            data-drape=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-40 h-svh w-full"
          />
          <HomeHeader />
          <div
            data-drape-content=""
            className="mx-auto flex h-svh max-w-[1240px] items-center justify-center px-8 text-center md:px-16"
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
          <main className="bg-page">
            <StatementSection />
            <div className="rounded-t-[2.5rem] bg-muted md:rounded-t-[4rem]">
              <WorkSection />
              <ClosingSection />
              <HomeFooter />
            </div>
          </main>
        </div>
      </div>
      {loaderPercent !== null && <SequenceLoader percent={loaderPercent} />}
    </div>
  )
}
