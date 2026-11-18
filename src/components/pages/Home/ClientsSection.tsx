import RevealWords from '@/components/pages/Home/RevealWords'
import { home } from '@/data/home'

const { clients } = home

// Les noms défilent en boucle : la liste est rendue deux fois pour que la fin rejoigne le début.
export default function ClientsSection() {
  return (
    <section aria-labelledby="clients-title" className="pb-[16vh]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-baseline gap-4 px-5 md:px-8">
        <RevealWords as="h2" id="clients-title" text={clients.title} className="type-section" />
        <span className="rounded-full bg-muted px-3 py-1 type-nav text-secondary">
          {clients.placeholderLabel}
        </span>
      </div>
      <div className="mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max animate-[marquee_40s_linear_infinite] motion-reduce:animate-none hover:[animation-play-state:paused]">
          {[...clients.names, ...clients.names].map((name, index) => (
            <li
              key={`${name}-${index}`}
              aria-hidden={index >= clients.names.length}
              className="px-[clamp(1.5rem,4vw,4rem)] text-[clamp(1.75rem,3.2vw,3rem)] font-semibold tracking-[-0.04em] whitespace-nowrap text-secondary/70"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
