import PromiseCard from '@/components/pages/Home/PromiseCard'
import RevealWords from '@/components/pages/Home/RevealWords'
import { home } from '@/data/home'

const { statement } = home

export default function StatementSection() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="pt-[22vh] pb-[12vh] md:pt-[26vh]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center px-5 text-center md:px-8">
        <RevealWords as="h1" id="studio-title" text={statement.lines.join('\n')} className="type-hero" />
        <RevealWords
          text={statement.text}
          delay={250}
          className="mt-8 max-w-[640px] type-caption text-secondary"
        />
      </div>
      <div className="mt-[10vh]">
        <PromiseCard />
      </div>
    </section>
  )
}
