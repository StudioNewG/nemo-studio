import Logo from '@/components/ui/Logo'
import { Link } from 'react-router'

import { contact } from '@/data/contact'
import { footer } from '@/data/footer'
import { home } from '@/data/home'

export default function ClosingSection() {
  const { closing } = home

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex min-h-svh flex-col bg-inverse px-5 pt-20 pb-8 text-on-inverse lg:pt-28"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col">
        <p className="font-mono text-xs text-on-inverse-muted uppercase">+ {closing.eyebrow}</p>
        <h2
          id="contact-title"
          className="mt-4 font-heading text-[clamp(3rem,11vw,10rem)] leading-[0.85] font-bold tracking-[-0.05em] uppercase"
        >
          {closing.title}
        </h2>
        <p className="mt-8 text-on-inverse-muted lg:text-lg">{closing.text}</p>
        <a
          href={contact.email.href}
          className="mt-6 self-start border-b-2 border-accent pb-1 font-heading text-[clamp(1.5rem,4vw,3.5rem)] font-bold tracking-[-0.03em] hover:text-accent"
        >
          {contact.email.label}
        </a>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs uppercase">
          <li>
            <a href={contact.phone.href} className="hover:text-accent">
              [ {contact.phone.label} ]
            </a>
          </li>
          <li>
            <a href={contact.whatsapp.href} className="hover:text-accent">
              [ {contact.whatsapp.label} ]
            </a>
          </li>
        </ul>
        <footer className="mt-20 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-on-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <Logo tone="inverse" />
          <p>{footer.copyright}</p>
          <Link to={footer.legalLink.to} className="hover:text-on-inverse">
            {footer.legalLink.label}
          </Link>
        </footer>
      </div>
    </section>
  )
}
