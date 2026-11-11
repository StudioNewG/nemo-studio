import {
  MessageSquareIcon,
  MonitorIcon,
  PhoneIcon,
  RefreshCwIcon,
  SearchIcon,
  UtensilsIcon,
} from 'lucide-react'

import AboutSection from '@/components/pages/Home/AboutSection'
import AutomationBanner from '@/components/pages/Home/AutomationBanner'
import DemosSection from '@/components/pages/Home/DemosSection'
import HeroVisual from '@/components/pages/Home/HeroVisual'
import ValuesSection from '@/components/pages/Home/ValuesSection'
import ContactSection from '@/components/ui/ContactSection'
import Hero from '@/components/ui/Hero'
import Seo from '@/components/ui/Seo'
import ServiceGridSection from '@/components/ui/ServiceGridSection'
import StepsSection from '@/components/ui/StepsSection'
import { home } from '@/data/home'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

const serviceIcons = {
  monitor: MonitorIcon,
  search: SearchIcon,
  phone: PhoneIcon,
  utensils: UtensilsIcon,
  messageSquare: MessageSquareIcon,
  refresh: RefreshCwIcon,
}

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
        secondaryCta={home.hero.demosCta}
        visual={<HeroVisual />}
      />
      <ServiceGridSection
        id="services"
        eyebrow={home.services.eyebrow}
        title={home.services.title}
        subtitle={home.services.subtitle}
        services={home.services.items.map((service) => ({
          ...service,
          icon: serviceIcons[service.icon],
        }))}
      />
      <StepsSection
        id="methode"
        eyebrow={home.method.eyebrow}
        title={home.method.title}
        subtitle={home.method.subtitle}
        steps={home.method.steps}
      />
      <DemosSection />
      <AutomationBanner />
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
