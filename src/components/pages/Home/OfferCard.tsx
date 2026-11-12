import type { LucideIcon } from 'lucide-react'
import { CheckIcon } from 'lucide-react'
import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Eyebrow from '@/components/ui/Eyebrow'

export default function OfferCard({
  icon: Icon,
  name,
  title,
  text,
  points,
  cta,
}: {
  icon: LucideIcon
  name: string
  title: string
  text: string
  points: readonly string[]
  cta: { label: string; to: string }
}) {
  return (
    <Card className="flex flex-col gap-6 p-8 shadow-card">
      <div className="flex size-14 items-center justify-center rounded-md bg-accent-soft">
        <Icon aria-hidden="true" className="size-7 text-accent" />
      </div>
      <div className="flex flex-col gap-2">
        <Eyebrow>{name}</Eyebrow>
        <h3 className="font-heading text-h3 font-medium">{title}</h3>
      </div>
      <p className="text-secondary">{text}</p>
      <ul className="flex flex-col gap-3">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3 font-medium">
            <CheckIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
            {point}
          </li>
        ))}
      </ul>
      <Link
        to={cta.to}
        className={buttonVariants({ variant: 'secondary', className: 'mt-auto self-start' })}
      >
        {cta.label}
      </Link>
    </Card>
  )
}
