import Reveal from '@/components/ui/Reveal'
import { home } from '@/data/home'

export default function CraftSection() {
  const { craft } = home

  return (
    <section id="savoir-faire" aria-labelledby="savoir-faire-title" className="px-5 py-20 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <p className="font-mono text-xs text-secondary uppercase">+ {craft.eyebrow}</p>
        <h2
          id="savoir-faire-title"
          className="mt-4 max-w-[900px] font-heading text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.9] font-bold tracking-[-0.045em] uppercase"
        >
          {craft.title}
        </h2>
        <ol className="mt-12 border-b border-default lg:mt-20">
          {craft.items.map((item, index) => (
            <li key={item.name}>
              <Reveal delay={index * 0.06}>
                <article className="-mx-5 grid gap-4 border-t border-default px-5 py-7 transition-colors duration-300 hover:bg-accent hover:text-on-accent lg:grid-cols-[4rem_1.3fr_1fr] lg:items-center lg:gap-8 lg:py-9">
                  <p className="font-mono text-xs">[ {String(index + 1).padStart(2, '0')} ]</p>
                  <h3 className="font-heading text-[clamp(1.75rem,4vw,3.5rem)] leading-none font-bold tracking-[-0.04em] uppercase">
                    {item.name}
                  </h3>
                  <div className="flex flex-col gap-3">
                    <p>{item.text}</p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs uppercase">
                      {item.tags.map((tag) => (
                        <li key={tag}>[ {tag} ]</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
