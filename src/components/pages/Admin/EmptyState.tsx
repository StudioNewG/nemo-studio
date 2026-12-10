import AdminButton from '@/components/pages/Admin/AdminButton'

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string
  description?: string
  actionLabel: string
  onAction: () => void
}) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
      <div className="flex flex-col gap-1">
        <p className="font-medium">{title}</p>
        {description && <p className="text-horse-grey">{description}</p>}
      </div>
      <AdminButton onClick={onAction}>{actionLabel}</AdminButton>
    </div>
  )
}
