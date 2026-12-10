import type { Prospect, ProspectStatus } from '@/types/apiContract'

export type ProspectFilters = {
  status: ProspectStatus | 'all'
  // 'none' garde les prospects que personne ne suit.
  ownerEmail: string
  profile: string
  query: string
}

export function normalizeForSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

function matchesQuery(prospect: Prospect, query: string): boolean {
  if (!query) return true
  const haystack = [prospect.business_name, prospect.city, prospect.contact_name, prospect.activity]
    .filter(Boolean)
    .join(' ')
  return normalizeForSearch(haystack).includes(query)
}

function matchesOwner(prospect: Prospect, ownerEmail: string): boolean {
  if (ownerEmail === 'all') return true
  if (ownerEmail === 'none') return prospect.owner_email === null
  return prospect.owner_email === ownerEmail
}

export function filterProspects(
  prospects: readonly Prospect[],
  filters: ProspectFilters,
): Prospect[] {
  const query = normalizeForSearch(filters.query)
  return prospects.filter(
    (prospect) =>
      (filters.status === 'all' || prospect.status === filters.status) &&
      matchesOwner(prospect, filters.ownerEmail) &&
      (filters.profile === 'all' || prospect.profile === filters.profile) &&
      matchesQuery(prospect, query),
  )
}
