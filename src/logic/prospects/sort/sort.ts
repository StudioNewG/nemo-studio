import type { Prospect } from '@/types/apiContract'

export type ProspectSort = 'name' | 'score'

export function sortProspects(prospects: readonly Prospect[], sort: ProspectSort): Prospect[] {
  if (sort === 'name') return [...prospects]
  return [...prospects].sort((first, second) => (second.score ?? -1) - (first.score ?? -1))
}
