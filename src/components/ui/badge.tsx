import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap',
  {
    variants: {
      tone: {
        accent: 'bg-accent-soft text-accent-strong',
        neutral: 'bg-muted text-secondary',
        success: 'bg-success-soft text-success',
      },
    },
    defaultVariants: {
      tone: 'accent',
    },
  },
)

function Badge({
  className,
  tone = 'accent',
  render,
  ...props
}: useRender.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(badgeVariants({ tone }), className),
      },
      props,
    ),
    render,
    state: {
      slot: 'badge',
      tone,
    },
  })
}

export { Badge, badgeVariants }
