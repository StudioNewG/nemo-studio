import { BotIcon, MonitorIcon } from 'lucide-react'

import OfferCard from '@/components/pages/Home/OfferCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { home } from '@/data/home'

const icons = { monitor: MonitorIcon, bot: BotIcon }

export default function OffersSection() {
  const { offers } = home

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-surface px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading
          id="services-title"
          eyebrow={offers.eyebrow}
          title={offers.title}
          subtitle={offers.subtitle}
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-8">
          {offers.items.map((offer) => (
            <li key={offer.name} className="grid">
              <OfferCard
                icon={icons[offer.icon]}
                name={offer.name}
                title={offer.title}
                text={offer.text}
                points={offer.points}
                cta={offer.cta}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
