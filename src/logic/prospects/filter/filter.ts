import { arrondissementOf } from '@/logic/prospects/arrondissement/arrondissement'
import type { Prospect, ProspectStatus } from '@/types/apiContract'

export type ProspectFilters = {
  status: ProspectStatus | 'all'
  query: string
  arrondissement: number | 'all'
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
  const haystack = [prospect.business_name, prospect.phone, prospect.email]
    .filter(Boolean)
    .join(' ')
  return normalizeForSearch(haystack).includes(query)
}

export function filterProspects(
  prospects: readonly Prospect[],
  filters: ProspectFilters,
): Prospect[] {
  const query = normalizeForSearch(filters.query)
  return prospects.filter(
    (prospect) =>
      (filters.status === 'all' || prospect.status === filters.status) &&
      (filters.arrondissement === 'all' ||
        arrondissementOf(prospect.address) === filters.arrondissement) &&
      matchesQuery(prospect, query),
  )
}
