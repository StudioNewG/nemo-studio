import { cn } from '@/lib/utils'

import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import Tilt from '@/components/ui/Tilt'
import StepCard from '@/components/ui/StepCard'

export default function StepsSection({
  id,
  eyebrow,
  title,
  subtitle,
  steps,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  steps: readonly { title: string; text: string }[]
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-muted px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <ol
          className={cn(
            'grid gap-4 lg:gap-8',
            steps.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2',
          )}
        >
          {steps.map((step, index) => (
            <li key={step.title} className="grid">
              <Reveal delay={index * 0.12} className="grid">
                <Tilt className="grid rounded-xl">
                  <StepCard number={index + 1} title={step.title} text={step.text} />
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
