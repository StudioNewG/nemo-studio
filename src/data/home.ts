// Textes de l'accueil repris de la maquette HTML validée le 2026-11-16, à confirmer par Nico.
export const home = {
  sequence: {
    frameCount: 192,
    poster: '/sequence/small/000.webp',
    large: '/sequence/large',
    small: '/sequence/small',
    // L'image où le cheval tire la corde : le rideau tombe à ce moment-là.
    pullFrame: 102,
    loadingLabel: 'Chargement de l’intro',
  },
  header: {
    label: 'Sections de l’accueil',
    links: [
      { label: 'Studio', to: '/#studio' },
      { label: 'Réalisations', to: '/#realisations' },
      { label: 'Contact', to: '/#contact' },
    ],
  },
  statement: {
    lines: ['Nous imaginons.', 'Nous concevons.', 'Nous développons.'],
    text: 'Un studio indépendant qui pense et code des sites, des applications web et mobiles, et des outils d’intelligence artificielle. Du premier croquis à la mise en ligne.',
    nowLabel: 'En ce moment.',
    now: 'Nemo Job, une application qui repère les offres d’emploi, les compare au CV et l’adapte avec l’IA.',
  },
} as const
