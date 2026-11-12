import type { LucideIcon } from 'lucide-react'
import { ArrowRightIcon } from 'lucide-react'
import { Link } from 'react-router'

import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import Tilt from '@/components/ui/Tilt'

export default function StartHereSection({
  id,
  eyebrow,
  title,
  subtitle,
  items,
  cta,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  items: readonly { icon: LucideIcon; title: string; text: string }[]
  cta: { label: string; to: string }
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="bg-page px-5 py-16 lg:py-24">
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <ol className="grid gap-4 lg:grid-cols-3 lg:gap-8">
          {items.map((item, index) => (
            <li key={item.title} className="grid">
              <Reveal delay={index * 0.12} className="grid">
                <Tilt className="grid rounded-xl">
                  <div className="relative flex flex-col gap-4 overflow-hidden rounded-xl bg-accent p-6 text-on-accent lg:p-8">
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-5 font-heading text-[88px] leading-none font-medium text-white/10"
                    >
                      {index + 1}
                    </span>
                    <item.icon aria-hidden="true" className="size-7" />
                    <h3 className="font-heading text-h3 font-medium">{item.title}</h3>
                    <p className="text-white/80">{item.text}</p>
                  </div>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="flex justify-center">
          <Link
            to={cta.to}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-accent hover:text-accent-strong"
          >
            {cta.label}
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
