const timeZone = 'Europe/Paris'

function parisDay(date: Date): string {
  return date.toLocaleDateString('fr-CA', { timeZone })
}

export function lastContactLabel(lastContactAt: string | null, now: Date): string {
  if (!lastContactAt) return 'Jamais'
  const date = new Date(lastContactAt)
  if (parisDay(date) === parisDay(now)) return 'Aujourd’hui'
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)
  if (parisDay(date) === parisDay(yesterday)) return 'Hier'
  const isSameYear =
    date.toLocaleDateString('fr-FR', { timeZone, year: 'numeric' }) ===
    now.toLocaleDateString('fr-FR', { timeZone, year: 'numeric' })
  return date.toLocaleDateString('fr-FR', {
    timeZone,
    day: 'numeric',
    month: 'short',
    ...(isSameYear ? {} : { year: 'numeric' }),
  })
}
