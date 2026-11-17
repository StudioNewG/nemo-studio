import { Link } from 'react-router'

import { contact } from '@/data/contact'
import { footer } from '@/data/footer'
import { home } from '@/data/home'

const linkClass = 'transition-opacity duration-200 ease-out hover:opacity-60'

export default function HomeFooter() {
  return (
    <footer className="mx-auto max-w-[1240px] px-5 pt-[10vh] pb-8 md:px-8">
      <div className="grid gap-12 border-t border-default pt-12 md:grid-cols-2">
        <div>
          <p className="type-nav text-secondary">{home.footer.reach}</p>
          <ul className="mt-4 grid gap-1 type-caption">
            <li>
              <a href={contact.email.href} className={linkClass}>
                {contact.email.label}
              </a>
            </li>
            <li className="text-secondary">{contact.area}</li>
          </ul>
        </div>
        <nav aria-label={home.footer.navigation}>
          <p className="type-nav text-secondary">{home.footer.navigation}</p>
          <ul className="mt-4 grid gap-1 type-caption">
            {home.header.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mt-20 flex flex-wrap justify-between gap-4 type-nav text-secondary">
        <Link to={footer.legalLink.to} className={linkClass}>
          {footer.legalLink.label}
        </Link>
        <p>{footer.copyright}</p>
      </div>
    </footer>
  )
}
