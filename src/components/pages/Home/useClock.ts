import { useSyncExternalStore } from 'react'

import { home } from '@/data/home'
import { dayMoment } from '@/logic/time/dayMoment/dayMoment'

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 15000)
  return () => window.clearInterval(timer)
}

function readClock() {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes} ${dayMoment(now.getHours())}`
}

// Le HTML prérendu affiche la ville, l'heure arrive après la reprise par le navigateur.
export default function useClock() {
  return useSyncExternalStore(subscribe, readClock, () => home.header.clockPlaceholder)
}
