import { cn } from '@/lib/utils'

import { site } from '@/data/site'

export default function Logo({ tone = 'default' }: { tone?: 'default' | 'inverse' }) {
  return (
    <span className="flex items-center gap-3 font-heading text-h3 font-medium">
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center rounded-md bg-inverse text-on-inverse"
      >
        {site.logoMark}
      </span>{' '}
      <span
        className={cn('whitespace-nowrap', tone === 'inverse' ? 'text-on-inverse' : 'text-primary')}
      >
        {site.name}
      </span>
    </span>
  )
}
