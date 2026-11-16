import { Link } from 'react-router'

import { contact } from '@/data/contact'
import { footer } from '@/data/footer'
import { home } from '@/data/home'
import { site } from '@/data/site'

export default function HomeFooter() {
  return (
    <footer className="overflow-hidden bg-page px-5 pt-8 lg:px-8">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <ul className="grid content-start gap-1">
          {home.footer.links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="type-heading transition-opacity duration-300 ease-studio hover:opacity-50"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="grid content-start gap-1.5 type-body">
          <li>
            <Link
              to={footer.legalLink.to}
              className="transition-opacity duration-300 ease-studio hover:opacity-50"
            >
              {footer.legalLink.label}
            </Link>
          </li>
          <li>
            <a
              href={contact.email.href}
              className="transition-opacity duration-300 ease-studio hover:opacity-50"
            >
              {contact.email.label}
            </a>
          </li>
          <li>{contact.area}</li>
        </ul>
        <div className="type-body">
          <p>{home.footer.askHeading}</p>
          <ul className="mt-3 flex flex-wrap gap-4">
            {home.footer.ask.map((assistant) => (
              <li key={assistant.label}>
                <a
                  href={assistant.href}
                  className="border-b border-current transition-opacity duration-300 ease-studio hover:opacity-50"
                >
                  {assistant.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-16 type-label text-secondary">{footer.copyright}</p>
      <p
        aria-hidden="true"
        className="mt-16 flex items-center justify-between pb-6 text-[clamp(3rem,7vw,6.5rem)] leading-none font-medium tracking-[-0.04em]"
      >
        <span>{home.footer.wordmark[0]}</span>{' '}
        <span className="text-[0.6em] font-semibold">{site.logoMark}</span>{' '}
        <span>{home.footer.wordmark[1]}</span>
      </p>
    </footer>
  )
}
