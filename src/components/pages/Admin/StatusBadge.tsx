import { statusLabels } from '@/data/admin'
import { cn } from '@/lib/utils'
import type { ProspectStatus } from '@/types/apiContract'

const dotColors: Record<ProspectStatus, string> = {
  to_contact: 'bg-[#a1a3ab]',
  contacted: 'bg-horse-grey',
  meeting: 'bg-accent',
  quote_sent: 'bg-[#b45309]',
  signed: 'bg-[#0e7a3e]',
  not_interested: 'bg-[#c81e1e]',
}

export default function StatusBadge({ status }: { status: ProspectStatus }) {
  return (
    <span className="inline-flex h-6 items-center gap-2 rounded-full px-2 whitespace-nowrap shadow-[inset_0_0_0_1px_rgb(15_23_42/0.1)]">
      <span aria-hidden="true" className={cn('size-1.5 rounded-full', dotColors[status])} />
      {statusLabels[status]}
    </span>
  )
}
