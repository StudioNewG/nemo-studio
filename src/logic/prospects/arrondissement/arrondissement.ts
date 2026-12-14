export function arrondissementOf(address: string | null): number | null {
  const postalCode = address?.match(/\b75(\d{3})\b/)?.[1]
  if (!postalCode) return null
  const arrondissement = postalCode === '116' ? 16 : Number(postalCode)
  return arrondissement >= 1 && arrondissement <= 20 ? arrondissement : null
}

export function arrondissementCounts(
  prospects: readonly { address: string | null }[],
): Record<number | 'all', number> {
  const counts: Record<number | 'all', number> = { all: prospects.length }
  for (let arrondissement = 1; arrondissement <= 20; arrondissement += 1) counts[arrondissement] = 0
  for (const { address } of prospects) {
    const arrondissement = arrondissementOf(address)
    if (arrondissement !== null) counts[arrondissement] = (counts[arrondissement] ?? 0) + 1
  }
  return counts
}
