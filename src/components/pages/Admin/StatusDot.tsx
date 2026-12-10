import { cn } from '@/lib/utils'
import type { ProspectStatus } from '@/types/apiContract'

const dotColors: Record<ProspectStatus, string> = {
  to_contact: 'bg-[#a1a3ab]',
  contacted: 'bg-accent',
  client: 'bg-[#0e7a3e]',
}

export default function StatusDot({ status }: { status: ProspectStatus }) {
  return (
    <span aria-hidden="true" className={cn('size-1.5 shrink-0 rounded-full', dotColors[status])} />
  )
}
