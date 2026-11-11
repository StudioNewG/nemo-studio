// Imports relatifs avec extension .js : ce module est aussi lu par api/contact.ts (voir schema.ts).
import type { ContactOffer, ContactRequest } from '../../../types/apiContract.js'
import { formatPhone } from '../phone/phone.js'

const offerLabels: Record<ContactOffer, string> = {
  sites: 'Sites web',
  automatisation: 'Automatisation',
}

const sentAtFormat = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'full',
  timeStyle: 'short',
  timeZone: 'Europe/Paris',
})

const orNotProvided = (value: string) => value || 'non renseigné'

export function buildContactEmail(request: ContactRequest, sentAt: Date) {
  return {
    subject: `Nouvelle demande · ${offerLabels[request.offer]} · ${request.name}`,
    text: [
      `Offre : ${offerLabels[request.offer]}`,
      `Nom : ${request.name}`,
      `Commerce ou entreprise : ${orNotProvided(request.business)}`,
      `Téléphone : ${formatPhone(request.phone)}`,
      `Email : ${orNotProvided(request.email)}`,
      '',
      'Message :',
      orNotProvided(request.message),
      '',
      `Envoyé le ${sentAtFormat.format(sentAt)}`,
    ].join('\n'),
    replyTo: request.email || undefined,
  }
}

export type ContactEmail = ReturnType<typeof buildContactEmail>
