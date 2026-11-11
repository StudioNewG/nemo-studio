import * as React from 'react'
import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex h-32 w-full rounded-md border border-strong bg-surface px-4 py-3 text-base text-primary placeholder:text-placeholder focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:border-default disabled:bg-muted disabled:text-disabled disabled:placeholder:text-disabled aria-invalid:outline-2 aria-invalid:-outline-offset-2 aria-invalid:outline-error',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
