import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border px-6 text-base font-semibold whitespace-nowrap transition-colors select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:cursor-default aria-busy:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        // Chaque variante pose sa couleur de bordure : buttonVariants s'utilise aussi sans cn()
        // sur un lien, et deux couleurs de bordure dans la même classe se départagent alors à
        // l'ordre du CSS généré, pas à l'ordre d'écriture.
        primary:
          'border-transparent bg-accent text-on-accent hover:bg-accent-hover disabled:bg-disabled disabled:text-disabled',
        secondary:
          'border-strong bg-surface text-primary hover:bg-muted disabled:border-default disabled:text-disabled',
        ghost:
          'border-transparent text-accent hover:bg-accent-soft hover:text-accent-strong disabled:text-disabled',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
)

function Button({
  className,
  variant = 'primary',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
