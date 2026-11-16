export function dayMoment(hour: number) {
  if (hour < 6 || hour >= 22) return 'Nuit'
  if (hour < 12) return 'Matin'
  if (hour < 18) return 'Journée'
  return 'Soir'
}
