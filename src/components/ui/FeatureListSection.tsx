import type { LucideIcon } from 'lucide-react'

import Eyebrow from '@/components/ui/Eyebrow'
import FeatureRow from '@/components/ui/FeatureRow'

export default function FeatureListSection({
  id,
  eyebrow,
  title,
  subtitle,
  items,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  items: readonly { icon: LucideIcon; title: string; text: string }[]
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-page px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        <div className="flex flex-col gap-3 lg:w-[380px] lg:gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={`${id}-title`} className="font-heading text-h2-sm font-medium lg:text-h2">
            {title}
          </h2>
          <p className="text-secondary lg:text-lg">{subtitle}</p>
        </div>
        <ul className="flex min-w-0 flex-1 flex-col gap-6 lg:gap-8">
          {items.map((item) => (
            <li key={item.title}>
              <FeatureRow icon={item.icon} title={item.title} text={item.text} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
