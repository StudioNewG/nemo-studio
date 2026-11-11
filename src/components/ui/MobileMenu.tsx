import { MenuIcon, PhoneIcon, XIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import Logo from '@/components/ui/Logo'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { contact } from '@/data/contact'
import { navigation } from '@/data/navigation'

const iconButtonClassName =
  'flex size-11 cursor-pointer items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-accent'

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger aria-label={navigation.openMenuLabel} className={iconButtonClassName}>
        <MenuIcon aria-hidden="true" className="size-6" />
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="sr-only">{navigation.menuTitle}</SheetTitle>
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <Link to="/" aria-label={navigation.homeLabel} onClick={close}>
            <Logo />
          </Link>
          <SheetClose aria-label={navigation.closeMenuLabel} className={iconButtonClassName}>
            <XIcon aria-hidden="true" className="size-6" />
          </SheetClose>
        </div>
        <nav aria-label={navigation.mainLabel} className="px-5 pt-4">
          <ul>
            {navigation.links.map((link) => (
              <li key={link.to} className="border-b">
                <Link
                  to={link.to}
                  onClick={close}
                  className="flex h-14 items-center font-heading text-h3 font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 px-5 pt-8 pb-5">
          <Button
            nativeButton={false}
            render={<Link to={navigation.quoteCta.to} onClick={close} />}
          >
            {navigation.quoteCta.label}
          </Button>
          <Button variant="secondary" nativeButton={false} render={<a href={contact.phone.href} />}>
            <PhoneIcon aria-hidden="true" />
            {navigation.callCta}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
