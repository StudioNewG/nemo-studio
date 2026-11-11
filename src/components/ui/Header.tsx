import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import Logo from '@/components/ui/Logo'
import MobileMenu from '@/components/ui/MobileMenu'
import { navigation } from '@/data/navigation'

export default function Header() {
  return (
    <header className="bg-page">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 lg:h-20">
        <Link to="/" aria-label={navigation.homeLabel}>
          <Logo />
        </Link>
        <nav aria-label={navigation.mainLabel} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-base font-medium hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button
          className="hidden lg:inline-flex"
          nativeButton={false}
          render={<Link to={navigation.quoteCta.to} />}
        >
          {navigation.quoteCta.label}
        </Button>
        <div className="lg:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
