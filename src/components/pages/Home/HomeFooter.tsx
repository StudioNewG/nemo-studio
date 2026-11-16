import { Link } from 'react-router'

import { contact } from '@/data/contact'
import { footer } from '@/data/footer'
import { home } from '@/data/home'

const linkClass =
  'underline decoration-1 underline-offset-4 transition-opacity duration-300 hover:opacity-60'

export default function HomeFooter() {
  return (
    <footer className="bg-inverse text-on-inverse">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 pb-8 type-body md:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="type-nav text-on-inverse-muted">{home.footer.elsewhere}</p>
            <ul className="mt-3 grid gap-1.5">
              {home.footer.ask.map((assistant) => (
                <li key={assistant.label}>
                  <a href={assistant.href} className={linkClass}>
                    {assistant.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="type-nav text-on-inverse-muted">{home.footer.index}</p>
            <ul className="mt-3 grid gap-1.5">
              {home.header.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={footer.legalLink.to} className={linkClass}>
                  {footer.legalLink.label}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="type-nav text-on-inverse-muted">{home.footer.basedIn}</p>
            <ul className="mt-3 grid gap-1.5">
              <li>{contact.area}</li>
              <li>
                <a href={contact.email.href} className={linkClass}>
                  {contact.email.label}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-wrap justify-between gap-4 type-nav text-on-inverse-muted">
          <p>{footer.copyright}</p>
          <p>{home.footer.signature}</p>
        </div>
      </div>
    </footer>
  )
}
