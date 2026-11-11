import { Card, CardDescription, CardTitle } from '@/components/ui/card'

export default function StepCard({
  number,
  title,
  text,
}: {
  number: number
  title: string
  text: string
}) {
  return (
    <Card className="flex items-start gap-5">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft font-heading text-h3 font-medium text-accent-strong">
        {number}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{text}</CardDescription>
      </div>
    </Card>
  )
}
