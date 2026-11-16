import { Link } from 'react-router'

import { contact } from '@/data/contact'
import { footer } from '@/data/footer'
import { home } from '@/data/home'
import { site } from '@/data/site'

const letterDepth = Array.from({ length: 7 }, (_, step) => {
  const shade = 100 - (step + 1) * 4
  return `0 ${step + 1}px 0 color-mix(in srgb, var(--color-horse-grey-light) ${shade}%, var(--color-horse-black))`
})
// Lettres en relief avec une ombre noire douce, comme « Nemo.Studio » dans l'intro.
const wordmarkShadow = [
  ...letterDepth,
  '0 16px 22px rgb(11 11 13 / 0.22)',
  '0 34px 60px rgb(11 11 13 / 0.12)',
].join(', ')

export default function HomeFooter() {
  return (
    <footer className="overflow-hidden bg-page px-5 pt-14 lg:px-8">
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <ul className="grid gap-1">
          {home.footer.links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="text-3xl leading-tight tracking-[-0.03em] hover:text-accent"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="grid content-start gap-2.5 text-[15px]">
          <li>
            <Link to={footer.legalLink.to} className="hover:text-accent">
              {footer.legalLink.label}
            </Link>
          </li>
          <li>
            <a href={contact.email.href} className="hover:text-accent">
              {contact.email.label}
            </a>
          </li>
          <li>{contact.area}</li>
        </ul>
        <div>
          <p className="text-[15px]">{home.footer.askHeading}</p>
          <ul className="mt-4 flex flex-wrap gap-3.5 font-mono text-[11px] tracking-[0.06em] uppercase">
            {home.footer.ask.map((assistant) => (
              <li key={assistant.label}>
                <a href={assistant.href} className="underline hover:text-accent">
                  {assistant.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-12 text-xs text-secondary">{footer.copyright}</p>
      <p
        aria-hidden="true"
        className="mt-10 flex items-center justify-between pb-[0.12em] text-[clamp(4rem,14vw,14.5rem)] leading-[0.82] font-medium tracking-[-0.06em] text-horse-white"
      >
        <span style={{ textShadow: wordmarkShadow, WebkitTextStroke: '1px #e6e7eb' }}>
          {home.footer.wordmark[0]}
        </span>{' '}
        <span className="grid size-[0.62em] place-items-center rounded-[0.18em] bg-[radial-gradient(circle_at_35%_30%,var(--color-horse-aura),var(--color-horse-blue)_52%,var(--color-horse-core))] text-[0.5em] font-semibold tracking-normal shadow-[inset_0_2px_2px_rgb(255_255_255/0.85),inset_0_-6px_10px_rgb(0_0_0/0.25),0_0_50px_rgb(143_168_255/0.3)]">
          {site.logoMark}
        </span>{' '}
        <span style={{ textShadow: wordmarkShadow, WebkitTextStroke: '1px #e6e7eb' }}>
          {home.footer.wordmark[1]}
        </span>
      </p>
    </footer>
  )
}
