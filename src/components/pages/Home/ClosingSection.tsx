import { ArrowUpRightIcon } from 'lucide-react'

import { contact } from '@/data/contact'
import { home } from '@/data/home'

const copy = home.contact

export default function ClosingSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto grid max-w-[1240px] scroll-mt-14 items-end gap-12 px-5 py-[16vh] md:grid-cols-[1.5fr_1fr] md:px-8"
    >
      <div>
        <h2 id="contact-title" className="type-statement">
          {copy.title.map((line) => (
            <span key={line} className="block md:whitespace-nowrap">
              {line}
            </span>
          ))}
        </h2>
        <ul className="mt-8 flex gap-6 type-nav">
          <li>
            <a
              href={contact.email.href}
              className="transition-opacity duration-300 hover:opacity-60"
            >
              {copy.emailLabel}
            </a>
          </li>
          <li>
            <a
              href={contact.whatsapp.href}
              className="inline-flex items-center gap-1 transition-opacity duration-300 hover:opacity-60"
            >
              {copy.whatsappLabel}
              <ArrowUpRightIcon aria-hidden="true" className="size-4" />
            </a>
          </li>
        </ul>
      </div>
      <p className="type-card md:text-right">
        <span className="text-secondary">{copy.asideLabel}</span> {copy.aside}
      </p>
    </section>
  )
}
