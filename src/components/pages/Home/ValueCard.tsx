import type { LucideIcon } from 'lucide-react'

import { Card } from '@/components/ui/card'
import Eyebrow from '@/components/ui/Eyebrow'

export default function ValueCard({
  icon: Icon,
  name,
  title,
  text,
}: {
  icon: LucideIcon
  name: string
  title: string
  text: string
}) {
  return (
    <Card className="flex flex-col gap-4 p-8">
      <div className="flex size-12 items-center justify-center rounded-md bg-accent-soft">
        <Icon aria-hidden="true" className="size-6 text-accent" />
      </div>
      <div className="flex flex-col gap-2">
        <Eyebrow>{name}</Eyebrow>
        <h3 className="font-heading text-h3 font-medium">{title}</h3>
      </div>
      <p className="text-secondary">{text}</p>
    </Card>
  )
}
