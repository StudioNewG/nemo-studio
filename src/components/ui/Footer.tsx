import { Link } from 'react-router'

import Logo from '@/components/ui/Logo'
import { contact } from '@/data/contact'
import { footer } from '@/data/footer'
import { navigation } from '@/data/navigation'
import { site } from '@/data/site'

const columnHeadingClassName = 'font-mono text-eyebrow font-medium text-on-inverse-muted uppercase'

export default function Footer() {
  return (
    <footer className="bg-inverse px-5 py-12 text-on-inverse lg:py-16">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 lg:gap-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div className="flex flex-col gap-4 lg:w-[380px]">
            <Logo tone="inverse" />
            <p className="text-on-inverse-muted">{footer.tagline}</p>
          </div>
          <div className="flex gap-12 lg:gap-24">
            <nav aria-label={footer.navigationHeading} className="flex flex-col gap-3">
              <h2 className={columnHeadingClassName}>{footer.navigationHeading}</h2>
              <ul className="flex flex-col gap-3">
                {[...navigation.links, footer.contactLink].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-col gap-3">
              <h2 className={columnHeadingClassName}>{footer.contactHeading}</h2>
              <ul className="flex flex-col gap-3">
                <li>
                  <a href={contact.phone.href} className="hover:underline">
                    {contact.phone.label}
                  </a>
                </li>
                <li>
                  <a href={contact.email.href} className="hover:underline">
                    {contact.email.label}
                  </a>
                </li>
                <li>{site.area}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="h-px bg-current text-on-inverse-muted" />
        <div className="flex flex-col gap-3 text-sm lg:flex-row lg:items-center lg:justify-between">
          <p className="text-on-inverse-muted">{footer.copyright}</p>
          <Link to={footer.legalLink.to} className="font-medium hover:underline">
            {footer.legalLink.label}
          </Link>
        </div>
      </div>
    </footer>
  )
}
