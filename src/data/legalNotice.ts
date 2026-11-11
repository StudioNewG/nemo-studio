// Texte modèle de la maquette, à faire relire avant la mise en ligne (« À confirmer par Nico »).
export const legalNotice = {
  backHome: { label: 'Retour à l’accueil', to: '/' },
  eyebrow: 'Informations légales',
  title: 'Mentions légales',
  updatedAt: 'Dernière mise à jour en novembre 2026',
  sections: [
    {
      title: 'Éditeur du site',
      text: ({ phone, email }: { phone: string; email: string }) =>
        `Nemo Studio, entreprise individuelle de Nicolas Nguyen. SIRET [à compléter]. Adresse [à compléter]. Téléphone ${phone}. Email ${email}. Directeur de la publication, Nicolas Nguyen.`,
    },
    {
      title: 'Hébergement',
      text: () =>
        'Ce site est hébergé par [nom de l’hébergeur], [adresse de l’hébergeur], [téléphone de l’hébergeur].',
    },
    {
      title: 'Propriété intellectuelle',
      text: () =>
        'Les textes, visuels et éléments graphiques de ce site appartiennent à Nemo Studio, sauf mention contraire. Toute reproduction sans accord écrit est interdite.',
    },
    {
      title: 'Données personnelles',
      text: ({ email }: { email: string }) =>
        `Les informations envoyées par le formulaire de contact (nom, commerce, téléphone, email, message) servent uniquement à vous recontacter. Elles ne sont ni revendues ni transmises à des tiers et sont conservées 12 mois au maximum. Vous pouvez demander à les consulter, les corriger ou les supprimer en écrivant à ${email}.`,
    },
    {
      title: 'Cookies',
      text: () => 'Ce site n’utilise aucun cookie publicitaire ni traceur tiers.',
    },
  ],
}
