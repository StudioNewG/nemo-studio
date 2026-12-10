import { useSyncExternalStore } from 'react'

import { serverSessionSnapshot, sessionSnapshot, subscribeToSession } from '@/lib/api/auth'

export function useSession() {
  return useSyncExternalStore(subscribeToSession, sessionSnapshot, serverSessionSnapshot)
}
