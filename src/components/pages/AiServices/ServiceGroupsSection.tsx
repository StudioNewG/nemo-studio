import type { LucideIcon } from 'lucide-react'

import SectionHeading from '@/components/ui/SectionHeading'
import ServiceCard from '@/components/ui/ServiceCard'

export default function ServiceGroupsSection({
  id,
  eyebrow,
  title,
  subtitle,
  groups,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  groups: readonly {
    title: string
    items: readonly { icon: LucideIcon; title: string; text: string }[]
  }[]
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="bg-surface px-5 py-16 lg:py-24">
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} subtitle={subtitle} />
        {groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">{group.title}</h3>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {group.items.map((item) => (
                <li key={item.title} className="grid">
                  <ServiceCard icon={item.icon} title={item.title} text={item.text} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
