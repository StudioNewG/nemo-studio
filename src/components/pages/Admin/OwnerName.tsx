import { initialsOf } from '@/logic/prospects/initials/initials'

export default function OwnerName({ name }: { name: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden="true"
        className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[11px] font-medium text-accent"
      >
        {initialsOf(name)}
      </span>
      <span className="truncate">{name}</span>
    </span>
  )
}
