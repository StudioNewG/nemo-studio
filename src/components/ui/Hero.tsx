import { CheckIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import Eyebrow from '@/components/ui/Eyebrow'
import { reassurances } from '@/data/reassurances'

type Cta = { label: string; to: string }

export default function Hero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  visual,
  reassuranceItems = reassurances,
}: {
  eyebrow: string
  title: string
  subtitle: string
  primaryCta: Cta
  secondaryCta: Cta
  visual: ReactNode
  reassuranceItems?: readonly string[]
}) {
  return (
    <section className="px-5 pt-8 pb-16 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:justify-center xl:pt-16 xl:pb-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-12">
        <div className="flex flex-col gap-5 xl:w-[580px] xl:gap-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-heading text-display-sm font-medium xl:text-display">{title}</h1>
          <p className="text-secondary xl:text-lg">{subtitle}</p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link to={primaryCta.to} className={buttonVariants()}>
              {primaryCta.label}
            </Link>{' '}
            <Link to={secondaryCta.to} className={buttonVariants({ variant: 'secondary' })}>
              {secondaryCta.label}
            </Link>
          </div>
          <ul className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap sm:gap-x-5">
            {reassuranceItems.map((reassurance) => (
              <li key={reassurance} className="flex items-center gap-2 text-sm font-medium">
                <CheckIcon aria-hidden="true" className="size-5 text-accent" />
                {reassurance}
              </li>
            ))}
          </ul>
        </div>
        {visual}
      </div>
    </section>
  )
}
