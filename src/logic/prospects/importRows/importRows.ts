import { normalizeForSearch } from '@/logic/prospects/filter/filter'
import type { ProspectInput, ProspectStatus } from '@/types/apiContract'

export const importFields = [
  'business_name',
  'activity',
  'address',
  'city',
  'postal_code',
  'contact_name',
  'phone',
  'email',
  'profile',
  'status',
  'score',
  'web_presence',
  'reputation',
  'pitch_reason',
  'approach',
  'revenue',
  'net_income',
  'accounts_year',
  'headcount',
  'founded_year',
  'siren',
  'to_verify',
  'note',
  'links',
] as const

export type ImportField = (typeof importFields)[number]

export type ImportedProspect = Partial<ProspectInput> & { business_name: string }

const headerSynonyms: Record<ImportField, string[]> = {
  business_name: [
    'restaurant',
    'nom',
    'commerce',
    'etablissement',
    "nom de l'etablissement",
    'enseigne',
    'nom du commerce',
    'raison sociale',
  ],
  activity: ['type', 'activite', 'cuisine', 'categorie'],
  address: ['adresse'],
  city: ['ville'],
  postal_code: ['code postal', 'cp'],
  contact_name: ['contact', 'gerant', 'nom du contact', 'interlocuteur'],
  phone: ['telephone', 'tel', 'tél', 'portable'],
  email: ['email', 'mail', 'e-mail', 'courriel'],
  profile: ['profil'],
  status: ['statut', 'etat'],
  score: ['score'],
  web_presence: ['besoin web', 'presence en ligne', 'site web', 'site'],
  reputation: ['avis en ligne', 'notoriete', 'avis'],
  pitch_reason: ["pourquoi ca peut l'interesser", 'pourquoi'],
  approach: ["angle d'approche", 'angle', 'approche'],
  revenue: ['ca', "chiffre d'affaires"],
  net_income: ['resultat net', 'resultat'],
  accounts_year: ['annee', 'annee des comptes'],
  headcount: ['effectif', 'salaries'],
  founded_year: ['creation', 'annee de creation'],
  siren: ['siren', 'siret'],
  to_verify: ['a verifier'],
  note: ['note', 'notes', 'commentaire', 'commentaires'],
  links: ['liens', 'lien', 'url'],
}

const statusByLabel: Record<string, ProspectStatus> = {
  'a contacter': 'to_contact',
  contacte: 'contacted',
  rdv: 'meeting',
  'rendez-vous': 'meeting',
  'devis envoye': 'quote_sent',
  signe: 'signed',
  'pas interesse': 'not_interested',
}

function normalizeHeader(header: string): string {
  return normalizeForSearch(header.replace(/’/g, "'"))
    .replace(/\(.*?\)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// Une colonne « Notoriété /30 » est une part du score, pas la notoriété elle-même.
function isScorePart(header: string): boolean {
  return /\/\s*\d+/.test(header) && !normalizeHeader(header).startsWith('score')
}

export function guessMapping(headers: readonly string[]): (ImportField | null)[] {
  const taken = new Set<ImportField>()
  return headers.map((header) => {
    if (isScorePart(header)) return null
    const normalized = normalizeHeader(header).replace(/\s*\/\s*\d+$/, '')
    const field = importFields.find(
      (candidate) => !taken.has(candidate) && headerSynonyms[candidate].includes(normalized),
    )
    if (!field) return null
    taken.add(field)
    return field
  })
}

function parseNumber(value: string): number | null {
  const compact = value.replace(/[\s\u00a0\u202f€']/g, '').replace(',', '.')
  if (!/^-?\d+(\.\d+)?$/.test(compact)) return null
  return Number(compact)
}

function parisCity(postalCode: string): string | null {
  const district = /^750(\d\d)$/.exec(postalCode)?.[1]
  if (!district) return null
  const number = Number(district)
  return `Paris ${number}${number === 1 ? 'er' : 'e'}`
}

function applyCell(prospect: ImportedProspect, field: ImportField, value: string) {
  switch (field) {
    case 'score': {
      const score = parseNumber(value)
      if (score !== null) prospect.score = Math.min(100, Math.max(0, Math.round(score)))
      return
    }
    case 'revenue':
    case 'net_income':
    case 'accounts_year':
    case 'founded_year':
      prospect[field] = parseNumber(value)
      return
    case 'siren':
      prospect.siren = value.replace(/[\s']/g, '') || null
      return
    case 'status':
      prospect.status = statusByLabel[normalizeForSearch(value)] ?? 'to_contact'
      return
    case 'links':
      for (const url of value.match(/https?:\/\/[^\s)\]]+/g) ?? []) {
        if (url.includes('google.') && url.includes('/maps')) prospect.maps_url ??= url
        else if (url.includes('annuaire-entreprises')) prospect.registry_url ??= url
      }
      return
    default:
      prospect[field] = value
  }
}

function duplicateKey(prospect: { business_name: string; postal_code?: string | null }): string {
  return `${normalizeForSearch(prospect.business_name)}|${prospect.postal_code ?? ''}`
}

export function buildImport(
  rows: readonly string[][],
  mapping: readonly (ImportField | null)[],
  defaultProfile: string,
  existing: readonly { business_name: string; postal_code: string | null }[],
): { prospects: ImportedProspect[]; duplicateCount: number } {
  const knownKeys = new Set(existing.map(duplicateKey))
  const prospects: ImportedProspect[] = []
  let duplicateCount = 0

  for (const row of rows) {
    const prospect: ImportedProspect = { business_name: '' }
    mapping.forEach((field, column) => {
      const value = row[column]?.trim() ?? ''
      if (field && value) applyCell(prospect, field, value)
    })
    if (!prospect.business_name) continue

    if (!prospect.postal_code && prospect.address) {
      prospect.postal_code = /\b\d{5}\b/.exec(prospect.address)?.[0] ?? null
    }
    if (!prospect.city && prospect.postal_code) prospect.city = parisCity(prospect.postal_code)
    if (!prospect.profile && defaultProfile.trim()) prospect.profile = defaultProfile.trim()

    const key = duplicateKey(prospect)
    if (knownKeys.has(key)) {
      duplicateCount += 1
      continue
    }
    knownKeys.add(key)
    prospects.push(prospect)
  }

  return { prospects, duplicateCount }
}
