import {
  ChartColumnIcon,
  ClockIcon,
  FileTextIcon,
  MailIcon,
  MessageCircleIcon,
  TagIcon,
} from 'lucide-react'

import AutomationHeroVisual from '@/components/pages/Automation/AutomationHeroVisual'
import TrustSection from '@/components/pages/Automation/TrustSection'
import ContactSection from '@/components/ui/ContactSection'
import Hero from '@/components/ui/Hero'
import Seo from '@/components/ui/Seo'
import ServiceGridSection from '@/components/ui/ServiceGridSection'
import StepsSection from '@/components/ui/StepsSection'
import { automation } from '@/data/automation'
import { pages } from '@/data/pages'
import { isIndexable } from '@/logic/seo/indexability/indexability'

const automationIcons = {
  mail: MailIcon,
  messageCircle: MessageCircleIcon,
  fileText: FileTextIcon,
  tag: TagIcon,
  clock: ClockIcon,
  barChart: ChartColumnIcon,
}

export default function AutomationPage() {
  return (
    <main>
      <Seo
        title={pages.automation.title}
        description={pages.automation.description}
        path={pages.automation.path}
        shareImage={pages.automation.shareImage}
        isIndexable={isIndexable(pages.automation)}
      />
      <Hero
        eyebrow={automation.hero.eyebrow}
        title={automation.hero.title}
        subtitle={automation.hero.subtitle}
        primaryCta={automation.hero.diagnosticCta}
        secondaryCta={automation.hero.automationsCta}
        visual={<AutomationHeroVisual />}
      />
      <ServiceGridSection
        id="automatisations"
        eyebrow={automation.automations.eyebrow}
        title={automation.automations.title}
        subtitle={automation.automations.subtitle}
        services={automation.automations.items.map((item) => ({
          ...item,
          icon: automationIcons[item.icon],
        }))}
      />
      <StepsSection
        id="methode"
        eyebrow={automation.method.eyebrow}
        title={automation.method.title}
        subtitle={automation.method.subtitle}
        steps={automation.method.steps}
      />
      <TrustSection />
      <ContactSection
        eyebrow={automation.contact.eyebrow}
        title={automation.contact.title}
        subtitle={automation.contact.subtitle}
        offer="automatisation"
        businessLabel={automation.contact.businessLabel}
      />
    </main>
  )
}
