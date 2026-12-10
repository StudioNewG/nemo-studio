import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)

let client: SupabaseClient | undefined

// Créé au premier appel, jamais pendant le prérendu, qui n'a ni navigateur ni variables Supabase.
export function supabase(): SupabaseClient {
  client ??= createClient(
    import.meta.env.VITE_SUPABASE_URL as string,
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string,
  )
  return client
}
