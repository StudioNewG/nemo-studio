import type { LucideIcon } from 'lucide-react'

import { Card, CardDescription, CardTitle } from '@/components/ui/card'

export default function ServiceCard({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon
  title: string
  text: string
}) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex size-12 items-center justify-center rounded-md bg-accent-soft">
        <Icon aria-hidden="true" className="size-6 text-accent" />
      </div>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{text}</CardDescription>
    </Card>
  )
}
