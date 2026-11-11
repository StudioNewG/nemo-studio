import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const alertVariants = cva(
  "group/alert grid w-full gap-y-1 rounded-md border p-4 text-left has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg:not([class*='size-'])]:size-6",
  {
    variants: {
      tone: {
        success: 'border-success bg-success-soft text-success',
        error: 'border-error bg-error-soft text-error',
      },
    },
    defaultVariants: {
      tone: 'success',
    },
  },
)

function Alert({
  className,
  tone,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ tone }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn('text-base font-medium group-has-[>svg]/alert:col-start-2', className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn('text-sm text-primary group-has-[>svg]/alert:col-start-2', className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }
