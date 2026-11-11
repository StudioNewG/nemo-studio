import { describe, expect, test } from 'vitest'

import { buildContactEmail } from '@/logic/contact/email/email'
import type { ContactRequest } from '@/types/apiContract'

const sitesRequest: ContactRequest = {
  name: 'Lucien Martin',
  business: 'Chez Lucien',
  phone: '0612345678',
  email: 'lucien@chezlucien.fr',
  message: 'Je voudrais un site avec ma carte.',
  offer: 'sites',
  website: '',
}
const sentAt = new Date('2026-11-11T14:04:00Z')

describe('buildContactEmail', () => {
  test('annonce l’offre et le nom dans l’objet', () => {
    expect(buildContactEmail(sitesRequest, sentAt).subject).toBe(
      'Nouvelle demande · Sites web · Lucien Martin',
    )
  })

  test('nomme l’offre automatisation dans l’objet', () => {
    const automationRequest = { ...sitesRequest, offer: 'automatisation' as const }

    expect(buildContactEmail(automationRequest, sentAt).subject).toBe(
      'Nouvelle demande · Automatisation · Lucien Martin',
    )
  })

  test('reprend chaque champ et l’heure d’envoi, à l’heure de Paris', () => {
    expect(buildContactEmail(sitesRequest, sentAt).text).toBe(
      [
        'Offre : Sites web',
        'Nom : Lucien Martin',
        'Commerce ou entreprise : Chez Lucien',
        'Téléphone : 06 12 34 56 78',
        'Email : lucien@chezlucien.fr',
        '',
        'Message :',
        'Je voudrais un site avec ma carte.',
        '',
        'Envoyé le mercredi 11 novembre 2026 à 15:04',
      ].join('\n'),
    )
  })

  test('signale les champs facultatifs laissés vides', () => {
    const minimalRequest = { ...sitesRequest, business: '', email: '', message: '' }

    expect(buildContactEmail(minimalRequest, sentAt).text).toBe(
      [
        'Offre : Sites web',
        'Nom : Lucien Martin',
        'Commerce ou entreprise : non renseigné',
        'Téléphone : 06 12 34 56 78',
        'Email : non renseigné',
        '',
        'Message :',
        'non renseigné',
        '',
        'Envoyé le mercredi 11 novembre 2026 à 15:04',
      ].join('\n'),
    )
  })

  test('propose de répondre au visiteur quand il a laissé son email', () => {
    expect(buildContactEmail(sitesRequest, sentAt).replyTo).toBe('lucien@chezlucien.fr')
  })

  test('ne propose aucune adresse de réponse sans email', () => {
    const requestWithoutEmail = { ...sitesRequest, email: '' }

    expect(buildContactEmail(requestWithoutEmail, sentAt).replyTo).toBeUndefined()
  })
})
