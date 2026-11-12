import type { LucideIcon } from 'lucide-react'

import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import Tilt from '@/components/ui/Tilt'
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
          {services.map((service, index) => (
            <li key={service.title} className="grid">
              <Reveal delay={(index % 3) * 0.1} className="grid">
                <Tilt className="grid rounded-xl">
                  <ServiceCard icon={service.icon} title={service.title} text={service.text} />
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
