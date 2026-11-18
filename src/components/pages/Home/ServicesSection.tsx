import RevealWords from '@/components/pages/Home/RevealWords'
import { ServiceList } from '@/components/ui/service-list'
import { home } from '@/data/home'

const { services } = home

const serviceItems = services.items.map(({ name, text, tags }) => ({ title: name, text, tags }))

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-[1240px] px-5 pb-[12vh] md:px-8"
    >
      <div className="grid gap-6 md:grid-cols-2 md:items-end">
        <h2 id="services-title" className="flex items-center gap-4 type-section">
          <RevealWords as="p" text={services.title} />
          <span aria-hidden="true" className="size-3 rounded-full bg-inverse md:size-4" />
        </h2>
        <p className="type-caption text-secondary">{services.intro}</p>
      </div>
      <ServiceList
        items={serviceItems}
        fillColor="var(--color-horse-blue)"
        fillDuration={1100}
        reveal="accordion"
        className="mt-14"
      />
    </section>
  )
}
