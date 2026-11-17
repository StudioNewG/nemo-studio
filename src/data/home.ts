// Textes de l'accueil repris de la maquette HTML validée le 2026-11-16, à confirmer par Nico.
export const home = {
  header: {
    label: 'Sections de l’accueil',
    links: [
      { label: 'Studio', to: '/#studio' },
      { label: 'Réalisations', to: '/#realisations' },
      { label: 'Contact', to: '/#contact' },
    ],
  },
  promise: {
    lines: ['Un seul projet', 'à la fois.'],
    accent: 'Le vôtre.',
  },
  // Logos et témoignages fictifs, marqués « Exemple » à l'écran, en attendant les premiers clients.
  clients: {
    title: 'Ils nous font confiance',
    placeholderLabel: 'Exemple',
    names: [
      'Maison Lumen',
      'Café Brume',
      'Onde',
      'Atelier Verre',
      'Nord & Fils',
      'Pâtisserie Sève',
      'Kairo',
      'Les Ateliers Rive',
    ],
  },
  testimonials: {
    title: 'Ce qu’ils en disent',
    placeholderLabel: 'Exemple',
    items: [
      {
        quote:
          'Pendant trois mois, Nemo Studio n’a travaillé que sur notre site. On avait l’impression d’avoir un développeur dans l’équipe.',
        name: 'Claire Martin',
        role: 'Fondatrice, Maison Lumen',
      },
      {
        quote:
          'La réservation en ligne a remplacé la moitié de nos appels. Le site est rapide, et nos clients le trouvent tout de suite sur Google.',
        name: 'Karim Benali',
        role: 'Gérant, Café Brume',
      },
      {
        quote:
          'Ils ont compris notre métier avant de proposer quoi que ce soit. L’outil d’IA nous fait gagner une heure par jour.',
        name: 'Sophie Laurent',
        role: 'Directrice des opérations, Onde',
      },
      {
        quote:
          'Un interlocuteur unique, des points chaque semaine, et un site livré à la date prévue. Rien de plus à demander.',
        name: 'Julien Moreau',
        role: 'Artisan, Atelier Verre',
      },
    ],
  },
  statement: {
    lines: ['Nous imaginons.', 'Nous concevons.', 'Nous développons.'],
    text: 'Un studio indépendant qui pense et code des sites, des applications web et mobiles, et des outils d’intelligence artificielle. Du premier croquis à la mise en ligne.',
    nowLabel: 'En ce moment.',
    now: 'Nemo Job, une application qui repère les offres d’emploi, les compare au CV et l’adapte avec l’IA.',
  },
  projects: {
    title: 'Réalisations',
    items: [
      {
        name: 'Olive Chicken',
        cover: 'olive',
        alt: 'Page d’accueil du site Olive Chicken, « Le poulet frit coréen comme à Séoul ! » sur fond vert',
        text: 'Un site à l’image du restaurant, en trois langues, avec la carte, l’accès et la commande en livraison.',
      },
      {
        name: 'Nemo Job',
        cover: 'job',
        alt: 'Écran de connexion de l’application Nemo Job',
        text: 'Une application qui compare chaque offre d’emploi au CV et l’adapte avec l’IA.',
      },
    ],
  },
  contact: {
    title: 'Une idée en tête\u00a0?\nParlons-en.',
    text: 'En Île-de-France, chez vous, en visio ou au téléphone.',
    emailLabel: 'Nous écrire',
    whatsappLabel: 'WhatsApp',
  },
  footer: {
    navigation: 'Navigation',
    workLink: { label: 'Voir les réalisations', to: '/#realisations' },
  },
} as const
