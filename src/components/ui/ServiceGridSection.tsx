import type { LucideIcon } from 'lucide-react'

import SectionHeading from '@/components/ui/SectionHeading'
import ServiceCard from '@/components/ui/ServiceCard'

export default function ServiceGridSection({
  id,
  eyebrow,
  title,
  subtitle,
  services,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  services: readonly { icon: LucideIcon; title: string; text: string }[]
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-surface px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <li key={service.title} className="grid">
              <ServiceCard icon={service.icon} title={service.title} text={service.text} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
