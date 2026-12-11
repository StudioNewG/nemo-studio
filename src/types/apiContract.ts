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

export type ProspectStatus = 'to_contact' | 'contacted' | 'client'

export type Prospect = {
  id: string
  business_name: string
  phone: string | null
  email: string | null
  status: ProspectStatus
  address: string | null
  web_need: string | null
  pitch_reason: string | null
  approach: string | null
  score: number | null
  assignee_ids: string[]
  created_at: string
}

export type ProspectInput = Omit<
  Prospect,
  'id' | 'created_at' | 'address' | 'web_need' | 'pitch_reason' | 'approach' | 'assignee_ids'
>

export type Assignee = {
  id: string
  name: string
  color: string
}

// Table public.prospect_events, remplie par un déclencheur à chaque ajout ou modification.

export type ProspectField = 'business_name' | 'phone' | 'email' | 'status'

export type ProspectEvent = {
  id: number
  prospect_id: string | null
  business_name: string
  actor_email: string | null
  action: 'created' | 'updated' | 'deleted'
  changes: Partial<Record<ProspectField, { from: string | null; to: string | null }>>
  created_at: string
}

export type TeamMember = {
  email: string
  first_name: string
}
