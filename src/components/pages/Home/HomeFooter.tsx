import { ArrowRightIcon, AtSignIcon } from 'lucide-react'
import { Link } from 'react-router'

import FooterWordmark from '@/components/pages/Home/FooterWordmark'
import RevealWords from '@/components/pages/Home/RevealWords'
import { contact } from '@/data/contact'
import { footer } from '@/data/footer'
import { home } from '@/data/home'

const copy = home.contact

const pillClass =
  'group inline-flex h-11 cursor-pointer items-center gap-3 rounded-full border border-primary/25 px-5 font-mono text-xs uppercase tracking-[0.08em] transition-[border-color,scale] duration-200 ease-studio hover:border-primary active:scale-[0.97]'
const pillIconClass = 'size-3.5 transition-transform duration-200 ease-studio group-hover:translate-x-1'
// Un trait qui se dessine de gauche à droite sous le lien survolé.
const underlineClass =
  'relative text-secondary transition-colors duration-200 hover:text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-studio hover:after:scale-x-100'

export default function HomeFooter() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-[1240px] px-5 pt-[18vh] pb-6 md:px-8"
    >
      <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
        <div>
          <RevealWords as="h2" id="contact-title" text={copy.title} className="type-section" />
          <p className="mt-5 max-w-[420px] type-caption text-secondary">{copy.text}</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href={contact.email.href} className={pillClass}>
              {copy.emailLabel}
              <AtSignIcon aria-hidden="true" className={pillIconClass} />
            </a>
            <a href={contact.whatsapp.href} className={pillClass}>
              {copy.whatsappLabel}
              <ArrowRightIcon aria-hidden="true" className={pillIconClass} />
            </a>
          </div>
        </div>
        <ul className="grid gap-1 type-caption md:text-right">
          <li>
            <a href={contact.email.href} className={underlineClass}>
              {contact.email.label}
            </a>
          </li>
          <li>
            <Link to={footer.legalLink.to} className={underlineClass}>
              {footer.legalLink.label}
            </Link>
          </li>
        </ul>
      </div>

      <div className="@container mt-[14vh]">
        <FooterWordmark />
      </div>

      <div className="mt-4 flex flex-col gap-3 text-xs text-secondary md:flex-row md:items-center md:justify-between">
        <p>
          {footer.copyright} {contact.area}.
        </p>
        <nav aria-label={home.footer.navigation}>
          <ul className="flex gap-5 font-mono uppercase tracking-[0.08em] text-primary">
            {home.header.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={underlineClass.replace('text-secondary', 'text-primary')}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
