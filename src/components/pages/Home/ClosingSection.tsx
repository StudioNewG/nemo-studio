import { ArrowUpRightIcon } from 'lucide-react'

import RevealWords from '@/components/pages/Home/RevealWords'
import { contact } from '@/data/contact'
import { home } from '@/data/home'

const copy = home.contact

export default function ClosingSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden px-5 py-[20vh] text-center md:px-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[90%] bg-[radial-gradient(ellipse_50%_45%_at_50%_62%,rgb(143_168_255/0.5),rgb(238_242_255/0.5)_55%,transparent_100%)]"
      />
      <RevealWords
        as="h2"
        id="contact-title"
        text={copy.title}
        className="type-section"
      />
      <RevealWords
        text={copy.text}
        delay={250}
        className="mx-auto mt-6 max-w-[520px] type-caption text-secondary"
      />
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a
          href={contact.email.href}
          className="inline-flex h-14 cursor-pointer items-center rounded-full bg-inverse px-8 type-nav text-on-inverse transition-[scale,background-color] duration-150 ease-studio active:scale-[0.97] hover:bg-accent"
        >
          {copy.emailLabel}
        </a>
        <a
          href={contact.whatsapp.href}
          className="inline-flex h-14 cursor-pointer items-center gap-1.5 rounded-full border border-strong/40 bg-surface/60 px-8 type-nav transition-[scale,background-color] duration-150 ease-studio active:scale-[0.97] hover:bg-surface"
        >
          {copy.whatsappLabel}
          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </a>
      </div>
    </section>
  )
}
