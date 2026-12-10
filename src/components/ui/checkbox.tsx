import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'
import { CheckIcon, MinusIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] bg-surface shadow-[inset_0_0_0_1px_rgb(15_23_42/0.2)] transition-[background-color,box-shadow] outline-none after:absolute after:-inset-2 hover:shadow-[inset_0_0_0_1px_rgb(15_23_42/0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 data-checked:bg-accent data-checked:text-on-accent data-checked:shadow-none data-indeterminate:bg-accent data-indeterminate:text-on-accent data-indeterminate:shadow-none',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        keepMounted={false}
        className="grid place-content-center text-current [&>svg]:size-3"
      >
        {props.indeterminate ? <MinusIcon strokeWidth={2} /> : <CheckIcon strokeWidth={2} />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
