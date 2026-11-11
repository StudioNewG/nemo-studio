import SectionHeading from '@/components/ui/SectionHeading'
import StepCard from '@/components/ui/StepCard'
import { home } from '@/data/home'

export default function MethodSection() {
  const { method } = home

  return (
    <section id="methode" aria-labelledby="methode-title" className="bg-muted px-5 py-16 lg:py-24">
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading
          id="methode-title"
          eyebrow={method.eyebrow}
          title={method.title}
          subtitle={method.subtitle}
        />
        <ol className="grid gap-4 md:grid-cols-2 lg:gap-8">
          {method.steps.map((step, index) => (
            <li key={step.title} className="grid">
              <StepCard number={index + 1} title={step.title} text={step.text} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
