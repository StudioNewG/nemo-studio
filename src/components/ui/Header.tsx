import { cn } from '@/lib/utils'
import { Link, useLocation } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import Logo from '@/components/ui/Logo'
import MobileMenu from '@/components/ui/MobileMenu'
import { navigation } from '@/data/navigation'

export default function Header() {
  const { pathname } = useLocation()
  const quoteTo = navigation.pagesWithContact.includes(pathname)
    ? `${pathname}#contact`
    : navigation.quoteCta.to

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
                <Link
                  to={link.to}
                  aria-current={link.to === pathname ? 'page' : undefined}
                  className="text-base font-medium hover:text-accent aria-[current=page]:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link to={quoteTo} className={cn(buttonVariants(), 'hidden lg:inline-flex')}>
          {navigation.quoteCta.label}
        </Link>
        <div className="lg:hidden">
          <MobileMenu quoteTo={quoteTo} />
        </div>
      </div>
    </header>
  )
}
