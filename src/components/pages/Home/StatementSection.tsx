import RevealWords from '@/components/pages/Home/RevealWords'
import { home } from '@/data/home'

const { statement } = home

export default function StatementSection() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      className="mx-auto flex min-h-[80svh] max-w-[1240px] flex-col items-center justify-center px-5 py-[14vh] text-center md:px-8"
    >
      <RevealWords
        as="h1"
        id="studio-title"
        text={statement.lines.join('\n')}
        className="type-hero"
      />
      <RevealWords
        text={statement.text}
        delay={250}
        className="mt-8 max-w-[640px] type-caption text-secondary"
      />
      <p className="mt-10 max-w-[560px] type-body">
        <span className="text-accent">{statement.nowLabel}</span> {statement.now}
      </p>
    </section>
  )
}
