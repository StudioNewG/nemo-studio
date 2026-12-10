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

export async function sendSignInLink(email: string): Promise<void> {
  if (!isSupabaseConfigured) throw new Error('Variables Supabase absentes')
  const { error } = await supabase().auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true, emailRedirectTo: `${window.location.origin}/admin` },
  })
  if (error) throw error
}

// Vu dans les journaux Auth du projet (2026-12-10) : l'email intégré de Supabase plafonne à quelques envois par heure.
export function isSignInLinkRateLimited(error: unknown): boolean {
  return isAuthApiError(error) && error.code === 'over_email_send_rate_limit'
}

export async function signOut(): Promise<void> {
  const { error } = await supabase().auth.signOut()
  if (error) throw error
}
