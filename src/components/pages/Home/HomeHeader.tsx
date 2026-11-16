import { useRef, useState } from 'react'
import { Link } from 'react-router'

import useClock from '@/components/pages/Home/useClock'
import useCurtainFrame from '@/components/pages/Home/useCurtainFrame'
import { home } from '@/data/home'
import { navigation } from '@/data/navigation'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

export default function HomeHeader() {
  const headerRef = useRef<HTMLElement>(null)
  const [isOnDark, setIsOnDark] = useState(false)
  const clock = useClock()

  useCurtainFrame(headerRef, () => {
    const header = headerRef.current
    if (!header) return false
    const middle = header.getBoundingClientRect().height / 2
    const scroller = header.closest('[data-curtain]')
    const isDark = [...(scroller?.querySelectorAll('[data-theme="dark"]') ?? [])].some(
      (section) => {
        const { top, bottom } = section.getBoundingClientRect()
        return top < middle && bottom > middle
      },
    )
    setIsOnDark(isDark)
  })

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-50 -mb-16 grid h-16 grid-cols-[1fr_auto] items-center px-5 type-label transition-colors duration-500 ease-studio sm:grid-cols-[1fr_auto_1fr] lg:px-8',
        isOnDark ? 'text-on-inverse' : 'text-primary',
      )}
    >
      <Link
        to="/"
        aria-label={navigation.homeLabel}
        className="flex items-center gap-2 transition-opacity duration-300 ease-studio hover:opacity-50"
      >
        <span aria-hidden="true" className="text-base leading-none font-semibold">
          {site.logoMark}
        </span>{' '}
        <span>{site.name}</span>
      </Link>
      <nav aria-label={home.header.label} className="hidden sm:block">
        <ul className="flex items-center gap-7">
          {home.header.links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="py-3 transition-opacity duration-300 ease-studio hover:opacity-50"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="justify-self-end">{clock}</p>
    </header>
  )
}
