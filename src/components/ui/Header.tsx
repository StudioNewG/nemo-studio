import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import Logo from '@/components/ui/Logo'
import { navigation } from '@/data/navigation'

export default function Header() {
  return (
    <header className="bg-page">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 lg:h-20">
        <Link to="/" aria-label={navigation.homeLabel}>
          <Logo />
        </Link>
        <Link to={navigation.quoteCta.to} className={buttonVariants()}>
          {navigation.quoteCta.label}
        </Link>
      </div>
    </header>
  )
}
