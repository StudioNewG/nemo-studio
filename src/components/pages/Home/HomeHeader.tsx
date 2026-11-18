import { Link } from 'react-router'

import { home } from '@/data/home'
import { navigation } from '@/data/navigation'
import { site } from '@/data/site'

export default function HomeHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 type-nav md:px-8">
        <Link
          to="/"
          aria-label={navigation.homeLabel}
          className="whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60"
        >
          {site.name}
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </Link>
        <nav aria-label={home.header.label}>
          <ul className="flex items-center gap-3 md:gap-7">
            {home.header.links.map((link, index) => {
              const isLast = index === home.header.links.length - 1
              const isHiddenOnPhone = index < home.header.links.length - 2
              return (
                <li key={link.to} className={isHiddenOnPhone ? 'max-sm:hidden' : undefined}>
                  <Link
                    to={link.to}
                    className={
                      isLast
                        ? 'inline-flex h-10 items-center rounded-full bg-inverse px-4 text-on-inverse md:px-5 transition-[scale,background-color] duration-150 ease-studio active:scale-[0.97] hover:bg-accent'
                        : 'transition-opacity duration-200 ease-out hover:opacity-60'
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
