import DemoCard from '@/components/pages/Websites/DemoCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { websites } from '@/data/websites'

export default function DemosSection() {
  const { demos } = websites

  return (
    <section
      id="exemples"
      aria-labelledby="exemples-title"
      className="bg-page px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading
          id="exemples-title"
          eyebrow={demos.eyebrow}
          title={demos.title}
          subtitle={demos.subtitle}
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {demos.items.map((demo) => (
            <li key={demo.kind}>
              <DemoCard demo={demo} />
            </li>
          ))}
        </ul>
        <p className="text-sm text-secondary lg:text-center">{demos.disclaimer}</p>
      </div>
    </section>
  )
}
