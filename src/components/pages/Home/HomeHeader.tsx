import { useRef, useState } from 'react'
import { Link } from 'react-router'

import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import { home } from '@/data/home'
import { navigation } from '@/data/navigation'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

export default function HomeHeader() {
  const headerRef = useRef<HTMLElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  useCurtainFrame(headerRef, () => {
    const scroller = headerRef.current?.closest('[data-curtain]')
    setIsScrolled((scroller?.scrollTop ?? 0) > 8)
  })

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-50 border-b bg-page/85 backdrop-blur-md transition-colors duration-300',
        isScrolled ? 'border-default' : 'border-transparent',
      )}
    >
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
