import { Link } from 'react-router'

import Logo from '@/components/ui/Logo'
import { home } from '@/data/home'
import { navigation } from '@/data/navigation'

export default function HomeHeader() {
  return (
    <header className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 lg:h-20">
      <Link to="/" aria-label={navigation.homeLabel}>
        <Logo />
      </Link>
      <nav aria-label={home.header.label} className="hidden sm:block">
        <ul className="flex items-center gap-4 font-mono text-xs uppercase sm:gap-8">
          {home.header.links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
