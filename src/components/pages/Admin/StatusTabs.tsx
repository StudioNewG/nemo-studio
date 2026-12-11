import { prospectsScreen, statusLabels, statusOrder } from '@/data/admin'
import { cn } from '@/lib/utils'
import type { ProspectStatus } from '@/types/apiContract'

type StatusFilter = ProspectStatus | 'all'

export default function StatusTabs({
  counts,
  selected,
  onSelect,
}: {
  counts: Record<StatusFilter, number>
  selected: StatusFilter
  onSelect: (status: StatusFilter) => void
}) {
  const tabs: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: prospectsScreen.allStatuses },
    ...statusOrder.map((status) => ({ value: status, label: statusLabels[status] })),
  ]

  return (
    <div className="-mx-1 flex gap-1 overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {tabs.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={selected === value}
          onClick={() => onSelect(value)}
          className={cn(
            'flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-md px-3 whitespace-nowrap text-horse-grey transition-[background-color,box-shadow,scale] hover:bg-muted active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-accent',
            selected === value &&
              'bg-surface font-medium text-primary shadow-raised hover:bg-surface',
          )}
        >
          {label}
          <span className="font-normal text-horse-grey">{counts[value]}</span>
        </button>
      ))}
    </div>
  )
}
