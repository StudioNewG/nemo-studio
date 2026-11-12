import type { LucideIcon } from 'lucide-react'

import Eyebrow from '@/components/ui/Eyebrow'
import FeatureRow from '@/components/ui/FeatureRow'
import Reveal from '@/components/ui/Reveal'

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
        <Reveal className="flex flex-col gap-3 lg:sticky lg:top-28 lg:w-[380px] lg:gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={`${id}-title`} className="font-heading text-h2-sm font-medium lg:text-h2">
            {title}
          </h2>
          <p className="text-secondary lg:text-lg">{subtitle}</p>
        </Reveal>
        <ul className="flex min-w-0 flex-1 flex-col gap-6 lg:gap-8">
          {items.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 0.08}>
                <FeatureRow icon={item.icon} title={item.title} text={item.text} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
