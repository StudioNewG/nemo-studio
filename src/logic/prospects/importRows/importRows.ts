import { normalizeForSearch } from '@/logic/prospects/filter/filter'
import type { ProspectInput, ProspectStatus } from '@/types/apiContract'

export const importFields = ['business_name', 'phone', 'email', 'status'] as const

export type ImportField = (typeof importFields)[number]

const headerSynonyms: Record<ImportField, string[]> = {
  business_name: [
    'restaurant',
    'nom',
    'nom du restaurant',
    'commerce',
    'etablissement',
    "nom de l'etablissement",
    'enseigne',
    'raison sociale',
  ],
  phone: ['telephone', 'tel', 'portable', 'numero'],
  email: ['email', 'mail', 'e-mail', 'courriel', 'adresse email', 'adresse mail'],
  status: ['statut', 'etat'],
}

const statusByLabel: Record<string, ProspectStatus> = {
  'a contacter': 'to_contact',
  contacte: 'contacted',
  client: 'client',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeHeader(header: string): string {
  return normalizeForSearch(header.replace(/’/g, "'"))
    .replace(/\(.*?\)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function guessMapping(headers: readonly string[]): (ImportField | null)[] {
  const taken = new Set<ImportField>()
  return headers.map((header) => {
    const normalized = normalizeHeader(header)
    const field = importFields.find(
      (candidate) => !taken.has(candidate) && headerSynonyms[candidate].includes(normalized),
    )
    if (!field) return null
    taken.add(field)
    return field
  })
}

export function buildImport(
  rows: readonly string[][],
  mapping: readonly (ImportField | null)[],
  existing: readonly { business_name: string }[],
): { prospects: ProspectInput[]; duplicateCount: number } {
  const knownNames = new Set(existing.map((prospect) => normalizeForSearch(prospect.business_name)))
  const prospects: ProspectInput[] = []
  let duplicateCount = 0

  for (const row of rows) {
    const prospect: ProspectInput = {
      business_name: '',
      phone: null,
      email: null,
      status: 'to_contact',
      score: null,
    }
    mapping.forEach((field, column) => {
      const value = row[column]?.trim() ?? ''
      if (!field || !value) return
      if (field === 'status')
        prospect.status = statusByLabel[normalizeForSearch(value)] ?? 'to_contact'
      else if (field === 'email') prospect.email = emailPattern.test(value) ? value : null
      else prospect[field] = value
    })
    if (!prospect.business_name) continue

    const name = normalizeForSearch(prospect.business_name)
    if (knownNames.has(name)) {
      duplicateCount += 1
      continue
    }
    knownNames.add(name)
    prospects.push(prospect)
  }

  return { prospects, duplicateCount }
}
