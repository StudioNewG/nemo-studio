// Textes de l'accueil repris de la maquette HTML validée le 2026-11-16, à confirmer par Nico.
export const home = {
  sequence: {
    frameCount: 192,
    poster: '/sequence/small/000.webp',
    large: '/sequence/large',
    small: '/sequence/small',
  },
  header: {
    label: 'Sections de l’accueil',
    tagline: ['Sites, applications et IA.', 'Fait en Île-de-France.'],
    links: [
      { label: 'Studio', to: '/#studio' },
      { label: 'Réalisations', to: '/#realisations' },
      { label: 'Contact', to: '/#contact' },
    ],
  },
  hero: {
    name: 'Nemo Studio',
    scrollCue: 'Défiler',
  },
  // Réglages choisis par Nico sur la page de réglage du flux, le 2026-11-16.
  lightFlow: {
    count: 5,
    length: 3,
    spread: 2,
    angle: 0,
    originX: 0.02,
    originY: 0.65,
    converge: 0.45,
    core: 1.55,
    body: 0.7,
    halo: 0.2,
    taper: 0.75,
    flow: 1,
    pulse: 1,
    wave: 3,
    waveSpeed: 0,
    turbulence: 0,
    attract: 3,
    growSeconds: 6,
    intensity: 0.95,
    depth: 0.5,
    seed: 0,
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
        screen: 'olive',
        text: 'Un site à l’image du restaurant, avec la carte et la commande à emporter en ligne.',
      },
      {
        name: 'Chicks',
        screen: 'chicks',
        text: 'Un site rapide, pensé pour le téléphone, qui fait venir les clients du quartier Saint-Lazare.',
      },
      {
        name: 'Nemo Job',
        screen: 'job',
        text: 'Une application qui compare chaque offre d’emploi au CV et l’adapte avec l’IA.',
      },
      {
        name: 'Nemo Studio',
        screen: 'nemo',
        text: 'Le site que vous parcourez, son cheval image par image et ses traînées de lumière.',
      },
    ],
  },
  screens: {
    olive: {
      nav: 'Carte · Commander · Accès',
      title: ['Poulet frit,', 'à la coréenne.'],
      cta: 'Commander',
    },
    chicks: { place: 'Saint-Lazare, Paris 9e', badge: ['Ouvert', 'midi et soir'], title: 'CHICKS' },
    job: { title: 'Nouvelles offres' },
    nemo: { title: 'Nemo Studio.' },
  },
  contact: {
    title: ['Une idée en tête ?', 'Parlons-en.'],
    emailLabel: 'Nous écrire',
    whatsappLabel: 'WhatsApp',
    asideLabel: 'Où nous trouver.',
    aside: 'En Île-de-France, chez vous, en visio ou au téléphone.',
  },
  footer: {
    elsewhere: 'Demandez à votre IA',
    ask: [
      { label: 'Claude', href: 'https://claude.ai/new?q=Pr%C3%A9sente-moi%20Nemo%20Studio' },
      { label: 'ChatGPT', href: 'https://chatgpt.com/?q=Pr%C3%A9sente-moi%20Nemo%20Studio' },
      { label: 'Perplexity', href: 'https://www.perplexity.ai/search?q=Nemo%20Studio' },
    ],
    index: 'Index',
    basedIn: 'Basés en',
    signature: 'Pensé et développé par le studio.',
  },
} as const
