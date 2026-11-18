import ClientsSection from '@/components/pages/Home/ClientsSection'
import HomeFooter from '@/components/pages/Home/HomeFooter'
import HomeHeader from '@/components/pages/Home/HomeHeader'
import ProcessSection from '@/components/pages/Home/ProcessSection'
import ServicesSection from '@/components/pages/Home/ServicesSection'
import StatementSection from '@/components/pages/Home/StatementSection'
import TestimonialsSection from '@/components/pages/Home/TestimonialsSection'
import WorkSection from '@/components/pages/Home/WorkSection'
import Seo from '@/components/ui/Seo'
import { pages } from '@/data/pages'
import { site } from '@/data/site'
import { isIndexable } from '@/logic/seo/indexability/indexability'
import { buildOrganizationJsonLd } from '@/logic/seo/jsonLd/jsonLd'

export default function HomePage() {
  return (
    <div className="relative">
      <Seo
        title={pages.home.title}
        description={pages.home.description}
        path={pages.home.path}
        shareImage={pages.home.shareImage}
        isIndexable={isIndexable(pages.home)}
        jsonLd={buildOrganizationJsonLd(site)}
      />
      <HomeHeader />
      <main>
        <StatementSection />
        <ClientsSection />
        <div className="theme-inverse rounded-t-[2.5rem] md:rounded-t-[4rem]">
          <WorkSection />
          <ServicesSection />
          <ProcessSection />
          <TestimonialsSection />
          <HomeFooter />
        </div>
      </main>
    </div>
  )
}
