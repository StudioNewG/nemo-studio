import AboutSection from '@/components/pages/Home/AboutSection'
import AutomationBanner from '@/components/pages/Home/AutomationBanner'
import ContactSection from '@/components/pages/Home/ContactSection'
import DemosSection from '@/components/pages/Home/DemosSection'
import HeroSection from '@/components/pages/Home/HeroSection'
import MethodSection from '@/components/pages/Home/MethodSection'
import ServicesSection from '@/components/pages/Home/ServicesSection'
import ValuesSection from '@/components/pages/Home/ValuesSection'
import Seo from '@/components/ui/Seo'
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
        isIndexable={isIndexable(pages.home)}
        jsonLd={buildOrganizationJsonLd(site)}
      />
      <HeroSection />
      <ServicesSection />
      <MethodSection />
      <DemosSection />
      <AutomationBanner />
      <ValuesSection />
      <AboutSection />
      <ContactSection />
    </main>
  )
}
