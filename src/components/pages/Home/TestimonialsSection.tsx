import RevealWords from '@/components/pages/Home/RevealWords'
import { home } from '@/data/home'

const { testimonials } = home

export default function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-title" className="pt-[6vh] pb-[4vh]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-baseline gap-4 px-5 md:px-8">
        <RevealWords
          as="h2"
          id="testimonials-title"
          text={testimonials.title}
          className="type-section"
        />
        <span className="rounded-full bg-accent-soft px-3 py-1 type-nav text-accent">
          {testimonials.placeholderLabel}
        </span>
      </div>
      <ul className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] md:px-[max(2rem,calc((100vw-1240px)/2+2rem))]">
        {testimonials.items.map((testimonial) => (
          <li
            key={testimonial.name}
            className="flex w-[min(85vw,440px)] shrink-0 snap-start flex-col justify-between gap-10 rounded-3xl border border-default bg-muted p-8 md:p-10"
          >
            <blockquote className="type-caption">“{testimonial.quote}”</blockquote>
            <p>
              <span className="block type-nav">{testimonial.name}</span>
              <span className="block type-body text-secondary">{testimonial.role}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
