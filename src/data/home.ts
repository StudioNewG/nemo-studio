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
  drape: {
    lines: ['Un seul projet', 'à la fois.'],
    accent: 'Le vôtre.',
  },
  statement: {
    lines: ['Nous imaginons.', 'Nous concevons.', 'Nous développons.'],
    text: 'Un studio indépendant qui pense et code des sites, des applications web et mobiles, et des outils d’intelligence artificielle. Du premier croquis à la mise en ligne.',
    nowLabel: 'En ce moment.',
    now: 'Nemo Job, une application qui repère les offres d’emploi, les compare au CV et l’adapte avec l’IA.',
  },
  projects: {
    title: 'Réalisations',
    // Projets fictifs, en attendant les vrais projets et leurs visuels.
    placeholderLabel: 'Exemple',
    items: [
      {
        name: 'Maison Lumen',
        text: 'Un site vitrine pour un atelier de luminaires, avec le catalogue et la prise de rendez-vous.',
      },
      {
        name: 'Café Brume',
        text: 'Un site pensé pour le téléphone, avec la carte du jour et la réservation en deux gestes.',
      },
      {
        name: 'Onde',
        text: 'Une application qui trie les demandes des clients et prépare les réponses avec l’IA.',
      },
      {
        name: 'Atelier Verre',
        text: 'Une boutique en ligne pour un souffleur de verre, avec la commande sur mesure.',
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
