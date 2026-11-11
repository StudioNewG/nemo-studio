import { CircleCheckIcon, FileTextIcon, LockIcon, UserCheckIcon } from 'lucide-react'

import FeatureRow from '@/components/pages/Automation/FeatureRow'
import Eyebrow from '@/components/ui/Eyebrow'
import { automation } from '@/data/automation'

const icons = {
  lock: LockIcon,
  userCheck: UserCheckIcon,
  circleCheck: CircleCheckIcon,
  fileText: FileTextIcon,
}

export default function TrustSection() {
  const { trust } = automation

  return (
    <section
      id="garanties"
      aria-labelledby="garanties-title"
      className="bg-page px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        <div className="flex flex-col gap-3 lg:w-[380px] lg:gap-5">
          <Eyebrow>{trust.eyebrow}</Eyebrow>
          <h2 id="garanties-title" className="font-heading text-h2-sm font-medium lg:text-h2">
            {trust.title}
          </h2>
          <p className="text-secondary lg:text-lg">{trust.subtitle}</p>
        </div>
        <ul className="flex min-w-0 flex-1 flex-col gap-6 lg:gap-8">
          {trust.items.map((item) => (
            <li key={item.title}>
              <FeatureRow icon={icons[item.icon]} title={item.title} text={item.text} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
