// Contrat de POST /api/contact, partagé entre le formulaire et la fonction serveur.

export type ContactOffer = 'sites' | 'automatisation'

export type ContactRequest = {
  name: string
  business: string
  phone: string
  email: string
  message: string
  offer: ContactOffer
  // Champ leurre, invisible pour un visiteur. Rempli, la demande est ignorée.
  website: string
}

export type ContactField = 'name' | 'business' | 'phone' | 'email' | 'message'

export type ContactFieldErrorCode = 'required' | 'phoneIncomplete' | 'emailInvalid' | 'tooLong'

export type ContactSuccessResponse = { ok: true }

// RATE_LIMITED : 5 envois par heure depuis la même adresse IP.
// DAILY_LIMIT_REACHED : 50 envois par jour pour tout le site, contre un robot qui change d'adresse.
export type ContactErrorCode =
  'VALIDATION_ERROR' | 'RATE_LIMITED' | 'DAILY_LIMIT_REACHED' | 'SEND_FAILED'

export type ContactErrorResponse = { error: ContactErrorCode }

// Table public.prospects de Supabase (supabase/migrations), lue et écrite par le dashboard admin.

export type ProspectStatus =
  'to_contact' | 'contacted' | 'meeting' | 'quote_sent' | 'signed' | 'not_interested'

export type Prospect = {
  id: string
  business_name: string
  activity: string | null
  city: string | null
  postal_code: string | null
  address: string | null
  contact_name: string | null
  phone: string | null
  email: string | null
  profile: string | null
  status: ProspectStatus
  owner_email: string | null
  note: string | null
  last_contact_at: string | null
  created_at: string
  score: number | null
  web_presence: string | null
  reputation: string | null
  pitch_reason: string | null
  approach: string | null
  revenue: number | null
  net_income: number | null
  accounts_year: number | null
  headcount: string | null
  founded_year: number | null
  siren: string | null
  to_verify: string | null
  maps_url: string | null
  registry_url: string | null
}

export type ProspectInput = Omit<Prospect, 'id' | 'last_contact_at' | 'created_at'>

export type TeamMember = {
  email: string
  first_name: string
}
