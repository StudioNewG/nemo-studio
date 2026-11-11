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

export type ContactErrorCode = 'VALIDATION_ERROR' | 'RATE_LIMITED' | 'SEND_FAILED'

export type ContactErrorResponse = { error: ContactErrorCode }
