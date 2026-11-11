import {
  MessageSquareIcon,
  MonitorIcon,
  PhoneIcon,
  RefreshCwIcon,
  SearchIcon,
  UtensilsIcon,
} from 'lucide-react'

import SectionHeading from '@/components/ui/SectionHeading'
import ServiceCard from '@/components/ui/ServiceCard'
import { home } from '@/data/home'

const icons = {
  monitor: MonitorIcon,
  search: SearchIcon,
  phone: PhoneIcon,
  utensils: UtensilsIcon,
  messageSquare: MessageSquareIcon,
  refresh: RefreshCwIcon,
}

export default function ServicesSection() {
  const { services } = home

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-surface px-5 py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading
          id="services-title"
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.subtitle}
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.items.map((service) => (
            <li key={service.title} className="grid">
              <ServiceCard icon={icons[service.icon]} title={service.title} text={service.text} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
