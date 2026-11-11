import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import { home } from '@/data/home'

export default function AutomationBanner() {
  const { automation } = home

  return (
    <section aria-labelledby="automatisation-title" className="bg-surface px-5 pb-16 lg:pb-24">
      <div className="mx-auto flex max-w-[904px] flex-col gap-5 rounded-xl bg-accent-soft p-6 lg:flex-row lg:items-center lg:gap-12 lg:p-12">
        <div className="flex flex-1 flex-col gap-3">
          <p className="font-mono text-eyebrow font-medium text-accent-strong uppercase">
            {automation.eyebrow}
          </p>
          <h2 id="automatisation-title" className="font-heading text-h3 font-medium">
            {automation.title}
          </h2>
          <p className="text-secondary">{automation.text}</p>
        </div>
        <Link to={automation.cta.to} className={buttonVariants({ variant: 'secondary' })}>
          {automation.cta.label}
        </Link>
      </div>
    </section>
  )
}
