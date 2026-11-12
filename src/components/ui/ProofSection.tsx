import AnimatedFigure from '@/components/ui/AnimatedFigure'
import Reveal from '@/components/ui/Reveal'
import Tilt from '@/components/ui/Tilt'
import { cn } from '@/lib/utils'

export default function ProofSection({
  id,
  eyebrow,
  title,
  subtitle,
  items,
  note,
}: {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  items: readonly { figure: string; text: string; source: string }[]
  note?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden bg-inverse px-5 py-16 text-on-inverse lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(45_75_255/0.35),transparent_65%)]"
      />
      <div className="relative mx-auto flex max-w-[1040px] flex-col gap-10 lg:gap-14">
        <Reveal className="flex max-w-[680px] flex-col gap-3 lg:gap-4">
          <p className="font-mono text-eyebrow font-medium text-[#8c9bff] uppercase">{eyebrow}</p>
          <h2 id={`${id}-title`} className="font-heading text-h2-sm font-medium lg:text-h2">
            {title}
          </h2>
          <p className="text-on-inverse-muted lg:text-lg">{subtitle}</p>
        </Reveal>
        <ul
          className={cn(
            'grid gap-4 sm:grid-cols-2 lg:gap-6',
            items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4',
          )}
        >
          {items.map((item, index) => (
            <li key={item.text} className="grid">
              <Reveal delay={index * 0.1} className="grid">
                <Tilt className="grid rounded-xl">
                  <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-6 lg:p-7">
                    <AnimatedFigure
                      figure={item.figure}
                      className="font-heading text-display-sm font-medium text-[#8c9bff]"
                    />
                    <p className="font-medium">{item.text}</p>
                    <p className="mt-auto text-xs text-on-inverse-muted">{item.source}</p>
                  </div>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
        {note && <p className="text-sm text-on-inverse-muted">{note}</p>}
      </div>
    </section>
  )
}
