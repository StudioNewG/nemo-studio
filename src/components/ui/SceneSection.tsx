import type { ReactNode } from 'react'

import SectionHeading from '@/components/ui/SectionHeading'
import { cn } from '@/lib/utils'

export default function SceneSection({
  id,
  eyebrow,
  title,
  subtitle,
  isMuted = false,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  isMuted?: boolean
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('px-5 py-16 lg:py-24', isMuted ? 'bg-muted' : 'bg-page')}
    >
      <div className="mx-auto flex max-w-[1040px] flex-col gap-8 lg:gap-12">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} subtitle={subtitle} />
        {children}
      </div>
    </section>
  )
}
