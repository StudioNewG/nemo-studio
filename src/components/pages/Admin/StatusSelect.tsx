import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { statusLabels, statusOrder } from '@/data/admin'
import { cn } from '@/lib/utils'
import type { ProspectStatus } from '@/types/apiContract'

const statusItems = statusOrder.map((status) => ({ value: status, label: statusLabels[status] }))

export default function StatusSelect({
  id,
  value,
  label,
  isCompact = false,
  onChange,
}: {
  id?: string
  value: ProspectStatus
  label?: string
  isCompact?: boolean
  onChange: (status: ProspectStatus) => void
}) {
  return (
    <Select
      items={statusItems}
      value={value}
      onValueChange={(status) => status && onChange(status)}
    >
      <SelectTrigger
        id={id}
        aria-label={label}
        className={cn(
          isCompact
            ? '-ml-2 h-8 w-fit justify-start gap-1 bg-transparent px-2 shadow-none hover:bg-muted hover:shadow-none'
            : 'w-full',
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {statusItems.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
