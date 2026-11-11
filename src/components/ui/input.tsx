import * as React from 'react'
import { Input as InputPrimitive } from '@base-ui/react/input'
import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        'h-12 w-full min-w-0 rounded-md border border-strong bg-surface px-4 py-3 text-base text-primary placeholder:text-placeholder focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:border-default disabled:bg-muted disabled:text-disabled disabled:placeholder:text-disabled aria-invalid:outline-2 aria-invalid:-outline-offset-2 aria-invalid:outline-error',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
