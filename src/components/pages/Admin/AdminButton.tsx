import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Le Button du site est taillé pour la vitrine (48 px, 16 px) : le dashboard le resserre.
export default function AdminButton({
  variant = 'secondary',
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant={variant}
      className={cn(
        'h-9 gap-2 rounded-md px-4 text-[13px] font-medium transition-[scale,background-color,box-shadow] active:scale-[0.97] [&_svg:not([class*=size-])]:size-4',
        variant === 'secondary' &&
          'border-transparent bg-surface text-primary shadow-raised hover:bg-surface hover:shadow-[0_0_0_1px_rgb(15_23_42/0.14),0_1px_2px_rgb(15_23_42/0.06)]',
        variant === 'ghost' && 'text-primary hover:bg-muted hover:text-primary',
        className,
      )}
      {...props}
    />
  )
}
