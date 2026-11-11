import { cn } from '@/lib/utils'
import { ClockIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import ContactForm from '@/components/ui/ContactForm'
import Eyebrow from '@/components/ui/Eyebrow'
import { contact } from '@/data/contact'
import type { ContactOffer } from '@/types/apiContract'

const infoIconClassName = 'size-5 shrink-0'
const quickActionClassName = cn(buttonVariants({ variant: 'secondary' }), 'flex-1 lg:flex-none')

export default function ContactSection({
  eyebrow,
  title,
  subtitle,
  offer,
  businessLabel,
}: {
  eyebrow: string
  title: string
  subtitle: string
  offer: ContactOffer
  businessLabel: string
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-page px-5 py-16 lg:section-screen lg:py-24"
    >
      <div className="mx-auto flex max-w-[904px] flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        <div className="flex flex-col gap-4 lg:w-[380px] lg:gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id="contact-title" className="font-heading text-h2-sm font-medium lg:text-h2">
            {title}
          </h2>
          <p className="text-secondary lg:text-lg">{subtitle}</p>
          <div className="flex gap-3 pt-2">
            <a href={contact.phone.href} className={quickActionClassName}>
              <PhoneIcon aria-hidden="true" />
              {contact.callLabel}
            </a>{' '}
            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener"
              className={quickActionClassName}
            >
              <MessageCircleIcon aria-hidden="true" />
              {contact.whatsapp.label}
            </a>
          </div>
          <ul className="flex flex-col gap-3 pt-2">
            <li className="flex items-center gap-3">
              <PhoneIcon aria-hidden="true" className={infoIconClassName} />
              <a href={contact.phone.href} className="hover:underline">
                {contact.phone.label}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MailIcon aria-hidden="true" className={infoIconClassName} />
              <a href={contact.email.href} className="hover:underline">
                {contact.email.label}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPinIcon aria-hidden="true" className={infoIconClassName} />
              {contact.area}
            </li>
            <li className="flex items-center gap-3">
              <ClockIcon aria-hidden="true" className={infoIconClassName} />
              {contact.hours}
            </li>
          </ul>
        </div>
        <div className="min-w-0 flex-1">
          <ContactForm offer={offer} businessLabel={businessLabel} />
        </div>
      </div>
    </section>
  )
}
