import { ArrowRightIcon } from 'lucide-react'

import DemoPreview from '@/components/pages/Websites/DemoPreview'
import { Badge } from '@/components/ui/badge'
import { Card, CardTitle } from '@/components/ui/card'
import { websites } from '@/data/websites'

type Demo = (typeof websites.demos.items)[number]

export default function DemoCard({ demo }: { demo: Demo }) {
  const card = (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <DemoPreview kind={demo.kind} />
      <div className="flex flex-col items-start gap-3 p-5">
        <Badge>{demo.badge}</Badge>
        <CardTitle>{demo.name}</CardTitle>
        <p className="text-sm text-secondary">{demo.text}</p>
        {demo.url && (
          <span className="flex items-center gap-1 text-sm font-medium text-accent">
            {websites.demos.linkLabel}
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </span>
        )}
      </div>
    </Card>
  )

  // La carte entière est le lien. Sans adresse (démo pas encore construite), elle reste une carte simple.
  return demo.url ? (
    <a
      href={demo.url}
      target="_blank"
      rel="noopener"
      className="block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {card}
    </a>
  ) : (
    card
  )
}
