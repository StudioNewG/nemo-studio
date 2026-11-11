import type { ContactField, ContactFieldErrorCode } from '@/types/apiContract'

export const contactForm = {
  fields: {
    name: { label: 'Votre nom', placeholder: 'Ex. Lucien Martin' },
    business: { placeholder: 'Ex. Chez Lucien' },
    phone: { label: 'Téléphone', placeholder: '06 12 34 56 78' },
    email: { label: 'Email (facultatif)', placeholder: 'vous@exemple.fr' },
    message: {
      label: 'Votre projet',
      placeholder: 'Parlez-nous de votre activité en quelques mots',
    },
  },
  honeypotLabel: 'Ne pas remplir ce champ',
  // Seuls les messages du nom et du téléphone incomplet viennent de la maquette. Les autres sont
  // provisoires, « À confirmer par Nico ».
  errors: {
    name: {
      required: 'Indiquez votre nom pour que nous sachions à qui parler.',
      tooLong: 'Ce nom est trop long.',
    },
    business: { tooLong: 'Ce nom est trop long.' },
    phone: {
      required: 'Indiquez votre numéro pour que nous puissions vous rappeler.',
      phoneIncomplete: 'Ce numéro semble incomplet. Il doit compter 10 chiffres.',
    },
    email: { emailInvalid: 'Cette adresse email semble incorrecte.' },
    message: { tooLong: 'Votre message dépasse 1000 caractères.' },
  } satisfies Record<ContactField, Partial<Record<ContactFieldErrorCode, string>>>,
  submit: 'Envoyer ma demande',
  submitting: 'Envoi en cours…',
  privacy:
    'Vos informations servent uniquement à vous recontacter. Elles ne sont jamais transmises à des tiers.',
  serverError: {
    title: 'L’envoi n’a pas abouti',
    text: (phone: string) =>
      `Réessayez dans un instant ou appelez-nous au ${phone}. Votre message est conservé.`,
    // Validé par Nicolas le 2026-11-11, absent de la maquette.
    rateLimitedText: (phone: string) =>
      `Vous nous avez déjà envoyé plusieurs demandes. Pour aller plus vite, appelez-nous au ${phone}.`,
  },
  confirmation: {
    title: (firstName: string) => `Merci ${firstName}, votre demande est bien partie`,
    text: (phone: string) =>
      `Nous vous rappelons sous 24 h ouvrées au ${phone}. Si c’est urgent, vous pouvez aussi nous appeler directement.`,
    reset: 'Envoyer une autre demande',
  },
}
