import AboutSection from '@/components/pages/Home/AboutSection'
import OffersSection from '@/components/pages/Home/OffersSection'
import ValuesSection from '@/components/pages/Home/ValuesSection'
import ContactSection from '@/components/ui/ContactSection'
import Hero from '@/components/ui/Hero'
import HeroVisual from '@/components/ui/HeroVisual'
import Seo from '@/components/ui/Seo'
import StepsSection from '@/components/ui/StepsSection'
import { home } from '@/data/home'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  return (
    <main>
      <Seo
        title={pages.home.title}
        description={pages.home.description}
        path={pages.home.path}
        shareImage={pages.home.shareImage}
        isIndexable={isIndexable(pages.home)}
        jsonLd={buildOrganizationJsonLd(site)}
      />
      <Hero
        eyebrow={home.hero.eyebrow}
        title={home.hero.title}
        subtitle={home.hero.subtitle}
        primaryCta={home.hero.contactCta}
        secondaryCta={home.hero.servicesCta}
        visual={<HeroVisual />}
      />
      <OffersSection />
      <StepsSection
        id="methode"
        eyebrow={home.method.eyebrow}
        title={home.method.title}
        subtitle={home.method.subtitle}
        steps={home.method.steps}
      />
      <ValuesSection />
      <AboutSection />
      <ContactSection
        eyebrow={home.contact.eyebrow}
        title={home.contact.title}
        subtitle={home.contact.subtitle}
        offer="sites"
        businessLabel={home.contact.businessLabel}
      />
    </main>
  )
}
