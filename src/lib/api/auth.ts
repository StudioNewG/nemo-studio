import { isAuthApiError, type Session } from '@supabase/supabase-js'

import { isSupabaseConfigured, supabase } from '@/lib/supabase'

export type SessionState = { status: 'loading' } | { status: 'ready'; session: Session | null }

let state: SessionState = { status: 'loading' }
const listeners = new Set<() => void>()
let isListening = false

function setState(next: SessionState) {
  state = next
  listeners.forEach((listener) => listener())
}

export function subscribeToSession(listener: () => void): () => void {
  listeners.add(listener)
  if (!isListening) {
    isListening = true
    // Sans variables Supabase (tests du prérendu), l'écran de connexion s'affiche quand même.
    if (!isSupabaseConfigured) {
      queueMicrotask(() => setState({ status: 'ready', session: null }))
      return () => listeners.delete(listener)
    }
    supabase().auth.onAuthStateChange((_event, session) => setState({ status: 'ready', session }))
  }
  return () => listeners.delete(listener)
}

export function sessionSnapshot(): SessionState {
  return state
}

export function serverSessionSnapshot(): SessionState {
  return { status: 'loading' }
}

export async function signInWithPassword(credentials: {
  email: string
  password: string
}): Promise<void> {
  if (!isSupabaseConfigured) throw new Error('Variables Supabase absentes')
  const { error } = await supabase().auth.signInWithPassword(credentials)
  if (error) throw error
}

export function isWrongPassword(error: unknown): boolean {
  return isAuthApiError(error) && error.code === 'invalid_credentials'
}

export async function signOut(): Promise<void> {
  const { error } = await supabase().auth.signOut()
  if (error) throw error
}
