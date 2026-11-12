import {
  ChartColumnIcon,
  ClockIcon,
  GlobeIcon,
  HandshakeIcon,
  KeyRoundIcon,
  MapPinIcon,
  MessageCircleIcon,
  MonitorIcon,
  PhoneIcon,
  SearchIcon,
  SparklesIcon,
  StarIcon,
} from 'lucide-react'

import DemosSection from '@/components/pages/Websites/DemosSection'
import NoWebsiteScene from '@/components/pages/Websites/NoWebsiteScene'
import SearchClimbScene from '@/components/pages/Websites/SearchClimbScene'
import ContactSection from '@/components/ui/ContactSection'
import FaqSection from '@/components/ui/FaqSection'
import FeatureListSection from '@/components/ui/FeatureListSection'
import Hero from '@/components/ui/Hero'
import HeroVisual from '@/components/ui/HeroVisual'
import ProofSection from '@/components/ui/ProofSection'
import SceneSection from '@/components/ui/SceneSection'
import Seo from '@/components/ui/Seo'
import ServiceGridSection from '@/components/ui/ServiceGridSection'
import StepsSection from '@/components/ui/StepsSection'
import { pages } from '@/data/pages'
import { scenes } from '@/data/scenes'
import { websites } from '@/data/websites'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildFaqPageJsonLd } from '@/logic/seo/jsonLd/jsonLd'

const icons = {
  monitor: MonitorIcon,
  search: SearchIcon,
  phone: PhoneIcon,
  clock: ClockIcon,
  sparkles: SparklesIcon,
  key: KeyRoundIcon,
  handshake: HandshakeIcon,
  mapPin: MapPinIcon,
  globe: GlobeIcon,
  star: StarIcon,
  messageCircle: MessageCircleIcon,
  chart: ChartColumnIcon,
}

const withIcons = (items: readonly { icon: keyof typeof icons; title: string; text: string }[]) =>
  items.map((item) => ({ ...item, icon: icons[item.icon] }))

export default function WebsitesPage() {
  return (
    <main>
      <Seo
        title={pages.websites.title}
        description={pages.websites.description}
        path={pages.websites.path}
        shareImage={pages.websites.shareImage}
        isIndexable={isIndexable(pages.websites)}
        jsonLd={buildFaqPageJsonLd(websites.faq.items)}
      />
      <Hero
        eyebrow={websites.hero.eyebrow}
        title={websites.hero.title}
        subtitle={websites.hero.subtitle}
        primaryCta={websites.hero.contactCta}
        secondaryCta={websites.hero.demosCta}
        reassuranceItems={websites.hero.reassurances}
        visual={<HeroVisual />}
      />
      <ProofSection
        id="chiffres"
        eyebrow={websites.proof.eyebrow}
        title={websites.proof.title}
        subtitle={websites.proof.subtitle}
        items={websites.proof.items}
      />
      <SceneSection
        id="sans-site"
        eyebrow={scenes.noWebsite.eyebrow}
        title={scenes.noWebsite.title}
        subtitle={scenes.noWebsite.subtitle}
      >
        <NoWebsiteScene />
      </SceneSection>
      <ServiceGridSection
        id="inclus"
        eyebrow={websites.included.eyebrow}
        title={websites.included.title}
        subtitle={websites.included.subtitle}
        services={withIcons(websites.included.items)}
      />
      <ProofSection
        id="pourquoi-referencement"
        eyebrow={websites.seoProof.eyebrow}
        title={websites.seoProof.title}
        subtitle={websites.seoProof.subtitle}
        items={websites.seoProof.items}
        note={websites.seoProof.note}
      />
      <FeatureListSection
        id="referencement"
        eyebrow={websites.seo.eyebrow}
        title={websites.seo.title}
        subtitle={websites.seo.subtitle}
        items={withIcons(websites.seo.items)}
      />
      <SceneSection
        id="remontee"
        eyebrow={scenes.searchClimb.eyebrow}
        title={scenes.searchClimb.title}
        subtitle={scenes.searchClimb.subtitle}
        isMuted
      >
        <SearchClimbScene />
      </SceneSection>
      <StepsSection
        id="methode"
        eyebrow={websites.method.eyebrow}
        title={websites.method.title}
        subtitle={websites.method.subtitle}
        steps={websites.method.steps}
      />
      <DemosSection />
      <FaqSection
        eyebrow={websites.faq.eyebrow}
        title={websites.faq.title}
        subtitle={websites.faq.subtitle}
        items={websites.faq.items}
      />
      <ContactSection
        eyebrow={websites.contact.eyebrow}
        title={websites.contact.title}
        subtitle={websites.contact.subtitle}
        offer="sites"
        businessLabel={websites.contact.businessLabel}
      />
    </main>
  )
}
