import type { ProspectEvent, ProspectField } from '@/types/apiContract'

const fieldOrder: ProspectField[] = ['business_name', 'phone', 'email', 'status']

export type FieldChange = { field: ProspectField; from: string | null; to: string | null }

export function eventChanges(event: ProspectEvent): FieldChange[] {
  return fieldOrder.flatMap((field) => {
    const change = event.changes[field]
    return change ? [{ field, from: change.from, to: change.to }] : []
  })
}

const timeZone = 'Europe/Paris'
const dayKey = new Intl.DateTimeFormat('fr-FR', { timeZone, dateStyle: 'short' })
const time = new Intl.DateTimeFormat('fr-FR', { timeZone, hour: '2-digit', minute: '2-digit' })
const dayMonth = new Intl.DateTimeFormat('fr-FR', { timeZone, day: 'numeric', month: 'short' })
const fullDate = new Intl.DateTimeFormat('fr-FR', {
  timeZone,
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})
const year = new Intl.DateTimeFormat('fr-FR', { timeZone, year: 'numeric' })

export function eventDateLabel(iso: string, now: Date): string {
  const date = new Date(iso)
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)
  const hour = time.format(date)
  if (dayKey.format(date) === dayKey.format(now)) return `Aujourd’hui, ${hour}`
  if (dayKey.format(date) === dayKey.format(yesterday)) return `Hier, ${hour}`
  const day = year.format(date) === year.format(now) ? dayMonth : fullDate
  return `${day.format(date)}, ${hour}`
}
