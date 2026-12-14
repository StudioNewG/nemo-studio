import { arrondissementOf } from '@/logic/prospects/arrondissement/arrondissement'
import type { Prospect } from '@/types/apiContract'

export type ProspectSort = 'name' | 'score' | 'arrondissement'

export function sortProspects(prospects: readonly Prospect[], sort: ProspectSort): Prospect[] {
  if (sort === 'name') return [...prospects]
  if (sort === 'arrondissement') {
    return [...prospects].sort(
      (first, second) =>
        (arrondissementOf(first.address) ?? 21) - (arrondissementOf(second.address) ?? 21),
    )
  }
  return [...prospects].sort((first, second) => (second.score ?? -1) - (first.score ?? -1))
}
