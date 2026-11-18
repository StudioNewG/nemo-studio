import { AtSignIcon, MoveRightIcon } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router'

import FooterWordmark from '@/components/pages/Home/FooterWordmark'
import useInView from '@/components/pages/Home/useInView'
import { contact } from '@/data/contact'
import { footer } from '@/data/footer'
import { home } from '@/data/home'
import { cn } from '@/lib/utils'

const copy = home.contact

const pillClass =
  'group inline-flex h-12 cursor-pointer items-center gap-4 rounded-full border border-default pr-9 pl-6 font-mono text-[13px] uppercase tracking-[0.08em] [transition:border-color_300ms_ease-out,color_300ms_ease-out,scale_150ms_var(--ease-studio)] hover:border-accent hover:text-accent active:scale-[0.97]'
// La flèche s'allonge vers la droite au survol, vite à l'aller, plus doucement au retour.
const arrowClass =
  'size-4 origin-left transition-[scale] duration-[800ms] ease-noth-out group-hover:scale-x-[1.45] group-hover:duration-[400ms] group-hover:ease-noth'
// Le trait se dessine de gauche à droite à l'entrée de la souris, puis s'en va vers la droite à la sortie.
const underlineClass =
  'relative after:absolute after:inset-x-0 after:-bottom-[3px] after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-[scale] after:duration-[600ms] after:ease-noth hover:after:origin-left hover:after:scale-x-100'

export default function HomeFooter() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const isHeadingInView = useInView(headingRef, 0.05, true)
  const linksRef = useRef<HTMLDivElement>(null)
  const isLinksInView = useInView(linksRef, 0.05, true)
  const fadeIn = cn(
    'transition-opacity duration-1000 ease-out motion-reduce:opacity-100',
    isLinksInView ? 'opacity-100' : 'opacity-0',
  )

  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="flex min-h-svh flex-col justify-end px-[max(1rem,1.25vw)] pt-[20vh] pb-3"
    >
      <div
        ref={linksRef}
        className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <h2
            ref={headingRef}
            id="contact-title"
            className="text-[clamp(2.75rem,5vw,6rem)] leading-[1.05] font-medium tracking-[-0.01em]"
          >
            {copy.title.split('\n').map((line, index) => (
              <span key={line} className="-mb-[0.15em] block overflow-hidden pb-[0.15em]">
                <span
                  className={cn(
                    'block transition-[translate] duration-1000 ease-noth motion-reduce:translate-y-0',
                    isHeadingInView ? 'translate-y-0' : 'translate-y-full',
                  )}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <div className={cn('mt-7 flex flex-wrap gap-2', fadeIn)}>
            <a href={contact.email.href} className={pillClass}>
              {copy.emailLabel}
              <AtSignIcon
                aria-hidden="true"
                className="size-3.5 transition-[scale] duration-200 ease-studio group-hover:scale-[1.2]"
              />
            </a>
            <a href={contact.whatsapp.href} className={pillClass}>
              {copy.whatsappLabel}
              <MoveRightIcon aria-hidden="true" className={arrowClass} />
            </a>
            <Link to={home.footer.workLink.to} className={pillClass}>
              {home.footer.workLink.label}
              <MoveRightIcon aria-hidden="true" className={arrowClass} />
            </Link>
          </div>
        </div>
        <ul className={cn('grid gap-0.5 text-lg md:mr-[8vw] md:text-xl', fadeIn)}>
          <li>
            <a href={contact.email.href} className={underlineClass}>
              {contact.email.label}
            </a>
          </li>
          <li>
            <a href={contact.whatsapp.href} className={underlineClass}>
              {contact.whatsapp.label}
            </a>
          </li>
          <li>
            <Link to={footer.legalLink.to} className={underlineClass}>
              {footer.legalLink.label}
            </Link>
          </li>
        </ul>
      </div>

      <div className="@container mt-[12vh]">
        <FooterWordmark />
      </div>

      <div className="mt-3 flex flex-col gap-3 text-xs md:flex-row md:items-center md:justify-between">
        <p className="text-secondary">
          {footer.copyright} · {contact.area}
        </p>
        <nav aria-label={home.footer.navigation}>
          <ul className="flex gap-4 font-mono text-[13px] font-semibold uppercase tracking-[0.04em]">
            {home.header.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={underlineClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
