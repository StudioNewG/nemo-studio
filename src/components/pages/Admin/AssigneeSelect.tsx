import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select'
import { prospectsScreen } from '@/data/admin'
import { initialsOf } from '@/logic/prospects/initials/initials'
import type { Assignee } from '@/types/apiContract'

export default function AssigneeSelect({
  assignees,
  value,
  businessName,
  onChange,
}: {
  assignees: Assignee[]
  value: string[]
  businessName: string
  onChange: (assigneeIds: string[]) => void
}) {
  const selected = assignees.filter((assignee) => value.includes(assignee.id))
  const items = assignees.map((assignee) => ({ value: assignee.id, label: assignee.name }))

  return (
    <Select multiple items={items} value={value} onValueChange={onChange}>
      <SelectTrigger
        aria-label={prospectsScreen.assigneesLabel(
          businessName,
          selected.map((assignee) => assignee.name),
        )}
        className="-ml-2 h-8 w-fit justify-start gap-1 bg-transparent px-2 shadow-none hover:bg-muted hover:shadow-none"
      >
        {selected.length > 0 ? (
          <span className="flex -space-x-1.5">
            {selected.map((assignee) => (
              <span
                key={assignee.id}
                title={assignee.name}
                style={{ backgroundColor: assignee.color }}
                className="flex size-6 items-center justify-center rounded-full text-[11px] font-medium text-white ring-2 ring-surface"
              >
                {initialsOf(assignee.name)}
              </span>
            ))}
          </span>
        ) : (
          <span className="text-horse-grey">{prospectsScreen.noAssignee}</span>
        )}
      </SelectTrigger>
      <SelectContent>
        {assignees.map((assignee) => (
          <SelectItem key={assignee.id} value={assignee.id}>
            <span
              aria-hidden="true"
              style={{ backgroundColor: assignee.color }}
              className="size-2.5 shrink-0 rounded-full"
            />
            {assignee.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
