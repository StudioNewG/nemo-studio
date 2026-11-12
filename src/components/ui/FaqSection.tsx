import SectionHeading from '@/components/ui/SectionHeading'

export default function FaqSection({
  eyebrow,
  title,
  subtitle,
  items,
}: {
  eyebrow: string
  title: string
  subtitle: string
  items: readonly { question: string; answer: string }[]
}) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-muted px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:gap-12">
        <SectionHeading id="faq-title" eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <dl className="mx-auto flex w-full max-w-[680px] flex-col">
          {items.map((item) => (
            <div key={item.question} className="flex flex-col gap-2 border-b py-6">
              <dt className="text-lg font-semibold">{item.question}</dt>
              <dd className="text-secondary">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
