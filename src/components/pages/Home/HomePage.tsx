import { useEffect } from 'react'
import { useLocation } from 'react-router'

import ClosingSection from '@/components/pages/Home/ClosingSection'
import CraftSection from '@/components/pages/Home/CraftSection'
import HeroSection from '@/components/pages/Home/HeroSection'
import HomeFooter from '@/components/pages/Home/HomeFooter'
import HomeHeader from '@/components/pages/Home/HomeHeader'
import ManifestoSection from '@/components/pages/Home/ManifestoSection'
import useSteppedImageSequence from '@/components/pages/Home/useSteppedImageSequence'
import WorkSection from '@/components/pages/Home/WorkSection'
import Seo from '@/components/ui/Seo'
import { home } from '@/data/home'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  const { sceneRef, curtainRef, shellRef, canvasRef } = useSteppedImageSequence()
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
      <div
        ref={shellRef}
        className="absolute inset-0 translate-y-[calc(-100%-100px)] shadow-[0_30px_80px_rgb(11_11_13/0.16)]"
      >
        <div
          ref={curtainRef}
          data-curtain=""
          tabIndex={-1}
          inert
          className="absolute inset-0 overflow-y-auto overscroll-contain bg-page outline-none"
        >
          <HomeHeader />
          <main>
            <HeroSection />
            <ManifestoSection />
            <WorkSection />
            <CraftSection />
            <ClosingSection />
          </main>
          <HomeFooter />
        </div>
        {/* La corde noire tressée pend sous le rideau, comme si le cheval venait de le tirer. */}
        <span
          aria-hidden="true"
          className="absolute -bottom-24 left-1/2 h-24 w-[3px] -translate-x-1/2 rounded-sm bg-[repeating-linear-gradient(160deg,var(--color-horse-black)_0_3px,#2b2b2e_3px_6px)] after:absolute after:-bottom-1.5 after:left-1/2 after:size-[9px] after:-translate-x-1/2 after:rounded-full after:bg-horse-black"
        />
      </div>
    </div>
  )
}
