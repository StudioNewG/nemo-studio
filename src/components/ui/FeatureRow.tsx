import type { LucideIcon } from 'lucide-react'

export default function FeatureRow({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon
  title: string
  text: string
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-accent-soft">
        <Icon aria-hidden="true" className="size-6 text-accent" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-secondary">{text}</p>
      </div>
    </div>
  )
}
