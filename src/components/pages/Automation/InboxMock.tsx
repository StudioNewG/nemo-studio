import { cn } from '@/lib/utils'
import { MailIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { automation } from '@/data/automation'

export default function InboxMock({ isCompact }: { isCompact: boolean }) {
  const { visual } = automation

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-lg border bg-surface shadow-card">
      <div className="flex h-9 shrink-0 items-center gap-3 bg-muted px-4">
        <span className="flex gap-1">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-[#d5d7dd]" />
          ))}
        </span>
        <span className="text-sm font-medium text-secondary">{visual.inboxTitle}</span>
      </div>
      <div className="flex flex-col gap-3 p-4">
        {visual.requests.map((request, index) => (
          <div
            key={request.title}
            className={cn(
              'flex items-center gap-3 rounded-md border bg-surface p-3',
              index === 0 && 'border-accent',
            )}
          >
            {!isCompact && (
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent-soft">
                <MailIcon className="size-4 text-accent" />
              </span>
            )}
            <span className="flex min-w-0 flex-1 flex-col text-sm whitespace-nowrap">
              <span className="font-medium">{request.title}</span>{' '}
              <span className="text-secondary">
                {isCompact ? request.shortDetail : request.detail}
              </span>
            </span>{' '}
            <Badge tone={request.tone}>{request.status}</Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
