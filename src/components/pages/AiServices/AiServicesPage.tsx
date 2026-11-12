import {
  BotIcon,
  CalendarIcon,
  ChartColumnIcon,
  CircleCheckIcon,
  ClockIcon,
  EyeIcon,
  FileTextIcon,
  LockIcon,
  MailIcon,
  PauseIcon,
  PhoneMissedIcon,
  RefreshCwIcon,
  StarIcon,
  UserCheckIcon,
} from 'lucide-react'

import AutomationHeroVisual from '@/components/pages/AiServices/AutomationHeroVisual'
import BeforeAfterScene from '@/components/pages/AiServices/BeforeAfterScene'
import ServiceGroupsSection from '@/components/pages/AiServices/ServiceGroupsSection'
import StartHereSection from '@/components/pages/AiServices/StartHereSection'
import TimeBackScene from '@/components/pages/AiServices/TimeBackScene'
import ContactSection from '@/components/ui/ContactSection'
import FaqSection from '@/components/ui/FaqSection'
import FeatureListSection from '@/components/ui/FeatureListSection'
import Hero from '@/components/ui/Hero'
import ProofSection from '@/components/ui/ProofSection'
import SceneSection from '@/components/ui/SceneSection'
import Seo from '@/components/ui/Seo'
import StepsSection from '@/components/ui/StepsSection'
import { aiServices } from '@/data/aiServices'
import { pages } from '@/data/pages'
import { scenes } from '@/data/scenes'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildFaqPageJsonLd } from '@/logic/seo/jsonLd/jsonLd'

const icons = {
  bot: BotIcon,
  mail: MailIcon,
  calendar: CalendarIcon,
  fileText: FileTextIcon,
  clock: ClockIcon,
  phoneMissed: PhoneMissedIcon,
  star: StarIcon,
  pause: PauseIcon,
  eye: EyeIcon,
  refresh: RefreshCwIcon,
  barChart: ChartColumnIcon,
  lock: LockIcon,
  userCheck: UserCheckIcon,
  circleCheck: CircleCheckIcon,
}

const withIcons = (items: readonly { icon: keyof typeof icons; title: string; text: string }[]) =>
  items.map((item) => ({ ...item, icon: icons[item.icon] }))

export default function AiServicesPage() {
  return (
    <main>
      <Seo
        title={pages.aiServices.title}
        description={pages.aiServices.description}
        path={pages.aiServices.path}
        shareImage={pages.aiServices.shareImage}
        isIndexable={isIndexable(pages.aiServices)}
        jsonLd={buildFaqPageJsonLd(aiServices.faq.items)}
      />
      <Hero
        eyebrow={aiServices.hero.eyebrow}
        title={aiServices.hero.title}
        subtitle={aiServices.hero.subtitle}
        primaryCta={aiServices.hero.diagnosticCta}
        secondaryCta={aiServices.hero.servicesCta}
        reassuranceItems={aiServices.hero.reassurances}
        visual={<AutomationHeroVisual />}
      />
      <ProofSection
        id="chiffres"
        eyebrow={aiServices.proof.eyebrow}
        title={aiServices.proof.title}
        subtitle={aiServices.proof.subtitle}
        items={aiServices.proof.items}
      />
      <SceneSection
        id="temps"
        eyebrow={scenes.timeBack.eyebrow}
        title={scenes.timeBack.title}
        subtitle={scenes.timeBack.subtitle}
      >
        <TimeBackScene />
      </SceneSection>
      <ServiceGroupsSection
        id="services"
        eyebrow={aiServices.services.eyebrow}
        title={aiServices.services.title}
        subtitle={aiServices.services.subtitle}
        groups={aiServices.services.groups.map((group) => ({
          title: group.title,
          items: withIcons(group.items),
        }))}
      />
      <StartHereSection
        id="commencer"
        eyebrow={aiServices.startHere.eyebrow}
        title={aiServices.startHere.title}
        subtitle={aiServices.startHere.subtitle}
        items={withIcons(aiServices.startHere.items)}
        cta={aiServices.startHere.cta}
      />
      <SceneSection
        id="avant-apres"
        eyebrow={scenes.beforeAfter.eyebrow}
        title={scenes.beforeAfter.title}
        subtitle={scenes.beforeAfter.subtitle}
        isMuted
      >
        <BeforeAfterScene />
      </SceneSection>
      <StepsSection
        id="methode"
        eyebrow={aiServices.method.eyebrow}
        title={aiServices.method.title}
        subtitle={aiServices.method.subtitle}
        steps={aiServices.method.steps}
      />
      <FeatureListSection
        id="garanties"
        eyebrow={aiServices.trust.eyebrow}
        title={aiServices.trust.title}
        subtitle={aiServices.trust.subtitle}
        items={withIcons(aiServices.trust.items)}
      />
      <FaqSection
        eyebrow={aiServices.faq.eyebrow}
        title={aiServices.faq.title}
        subtitle={aiServices.faq.subtitle}
        items={aiServices.faq.items}
      />
      <ContactSection
        eyebrow={aiServices.contact.eyebrow}
        title={aiServices.contact.title}
        subtitle={aiServices.contact.subtitle}
        offer="automatisation"
        businessLabel={aiServices.contact.businessLabel}
      />
    </main>
  )
}
