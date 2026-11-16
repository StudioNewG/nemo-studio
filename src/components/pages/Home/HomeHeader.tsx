import { Link } from 'react-router'

import { home } from '@/data/home'
import { navigation } from '@/data/navigation'
import { site } from '@/data/site'

export default function HomeHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between px-5 type-nav md:px-8">
        <Link
          to="/"
          aria-label={navigation.homeLabel}
          className="transition-opacity duration-300 hover:opacity-60"
        >
          {site.name}
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </Link>
        <nav aria-label={home.header.label}>
          <ul className="flex items-center gap-5 md:gap-7">
            {home.header.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-opacity duration-300 hover:opacity-60">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
