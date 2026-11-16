import RevealLines from '@/components/pages/Home/RevealLines'
import SectionLabel from '@/components/pages/Home/SectionLabel'
import { home } from '@/data/home'

const { craft } = home

export default function CraftSection() {
  return (
    <section id="savoir-faire" aria-labelledby="craft-title" className="pt-24 pb-[20vh]">
      <SectionLabel label={craft.label} />
      <div className="mt-6 grid gap-16 px-5 md:grid-cols-2 lg:px-8">
        <div className="self-start md:sticky md:top-24">
          <h2 id="craft-title" className="type-display">
            <RevealLines lines={craft.title} />
          </h2>
          <p className="mt-6 max-w-[360px] type-body text-secondary">{craft.lede}</p>
        </div>
        <ol className="md:mt-[28vh]">
          {craft.items.map((item, index) => (
            <li key={item.name} className="border-t py-8 last:border-b">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="type-heading">{item.name}</h3>
                <span className="type-label text-secondary">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-3 max-w-[400px] type-body text-secondary">{item.text}</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 type-label">
                {item.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
