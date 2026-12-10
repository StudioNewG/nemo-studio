import StatusDot from '@/components/pages/Admin/StatusDot'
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
        className={cn(isCompact ? 'h-7 w-[136px] rounded-full pl-3' : 'w-full')}
      >
        <StatusDot status={value} />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {statusItems.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            <StatusDot status={item.value} />
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
