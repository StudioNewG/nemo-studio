import Eyebrow from '@/components/ui/Eyebrow'

export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
}) {
  return (
    <div className="flex max-w-[680px] flex-col gap-3 lg:mx-auto lg:gap-4 lg:text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="font-heading text-h2-sm font-medium lg:text-h2">
        {title}
      </h2>
      <p className="text-secondary lg:text-lg">{subtitle}</p>
    </div>
  )
}
