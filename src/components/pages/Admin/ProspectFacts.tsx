import { ExternalLinkIcon } from 'lucide-react'

import { prospectFacts } from '@/data/admin'
import type { Prospect } from '@/types/apiContract'

const euros = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export default function ProspectFacts({ prospect }: { prospect: Prospect }) {
  const facts: [string, string | null][] = [
    [
      prospectFacts.score,
      prospect.score === null ? null : prospectFacts.scoreValue(prospect.score),
    ],
    [prospectFacts.address, prospect.address],
    [prospectFacts.webPresence, prospect.web_presence],
    [prospectFacts.reputation, prospect.reputation],
    [
      prospectFacts.revenue(prospect.accounts_year),
      prospect.revenue === null ? null : euros.format(prospect.revenue),
    ],
    [
      prospectFacts.netIncome(prospect.accounts_year),
      prospect.net_income === null ? null : euros.format(prospect.net_income),
    ],
    [
      prospectFacts.headcount,
      prospect.headcount && prospectFacts.headcountValue(prospect.headcount),
    ],
    [prospectFacts.foundedYear, prospect.founded_year?.toString() ?? null],
    [prospectFacts.siren, prospect.siren],
  ]
  const links = [
    { href: prospect.maps_url, label: prospectFacts.mapsLink },
    { href: prospect.registry_url, label: prospectFacts.registryLink },
  ].filter((link): link is { href: string; label: string } => !!link.href)
  const shownFacts = facts.filter(([, value]) => value)
  if (shownFacts.length === 0 && links.length === 0) return null

  return (
    <section className="flex flex-col gap-3 rounded-lg bg-[#fcfbfe] p-4 shadow-ring">
      <h3 className="font-medium">{prospectFacts.title}</h3>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
        {shownFacts.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-horse-grey">{label}</dt>
            <dd className="min-w-0 break-words">{value}</dd>
          </div>
        ))}
      </dl>
      {links.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent"
            >
              {link.label}
              <ExternalLinkIcon className="size-4" strokeWidth={1.5} />
            </a>
          ))}
        </div>
      )}
    </section>
  )
}
