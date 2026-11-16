// Textes de l'accueil écrits sans maquette, à confirmer par Nico.
export const home = {
  sequence: {
    frameCount: 192,
    poster: '/sequence/small/000.webp',
    large: '/sequence/large',
    small: '/sequence/small',
  },
  header: {
    label: 'Sections de l’accueil',
    links: [
      { label: 'Réalisations', to: '/#realisations' },
      { label: 'Savoir-faire', to: '/#savoir-faire' },
      { label: 'Contact', to: '/#contact' },
    ],
  },
  intro: {
    tags: ['Design', 'Développement', 'Intelligence artificielle'],
    title: 'Nous imaginons, concevons et développons.',
    text: 'Des sites, des applications et des outils IA, pensés dans le détail et construits pour durer. Voici quelques-uns de nos projets.',
    note: 'Studio indépendant, Île-de-France',
    contactCta: { label: 'Nous écrire', to: '/#contact' },
    projectsCta: { label: 'Voir les réalisations', to: '/#realisations' },
  },
  manifesto: [
    { text: 'De la première idée' },
    { icon: 'idea' },
    { text: 'au dernier pixel, chaque projet est pensé, dessiné et développé' },
    { icon: 'launch' },
    { text: 'avec la même exigence.' },
  ],
  projects: {
    eyebrow: 'Réalisations',
    title: 'Réalisations',
    items: [
      {
        name: 'Olive Chicken',
        category: 'Restaurant, Paris',
        text: 'Un site à l’image du restaurant, avec la carte et la commande à emporter en ligne.',
        tags: ['Site vitrine', 'Click & collect', 'SEO'],
        year: '2026',
      },
      {
        name: 'Chicks',
        category: 'Fast food, Paris 9e',
        text: 'Un site rapide, pensé pour le téléphone, qui fait venir les clients du quartier Saint-Lazare.',
        tags: ['Site web', 'Mobile', 'SEO local'],
        year: '2026',
      },
      {
        name: 'Nemo Job',
        category: 'Application web et mobile',
        text: 'Une app qui repère les nouvelles offres d’emploi, compare chaque annonce au CV et l’adapte avec l’IA.',
        tags: ['Application', 'IA', 'Notifications'],
        year: '2026',
      },
      {
        name: 'Nemo Studio',
        category: 'Site de l’agence',
        text: 'Le site que vous parcourez, avec son intro animée image par image et un référencement soigné.',
        tags: ['Site vitrine', 'Animation', 'SEO'],
        year: '2026',
      },
    ],
  },
  craft: {
    eyebrow: 'Savoir-faire',
    title: 'Ce que nous savons faire.',
    items: [
      {
        name: 'Design d’interface',
        text: 'Des interfaces claires et soignées, du premier croquis à la maquette haute fidélité.',
        tags: ['Figma', 'Design system', 'Prototypage'],
      },
      {
        name: 'Développement web et mobile',
        text: 'Des applications rapides et robustes, typées de bout en bout et testées.',
        tags: ['React', 'TypeScript', 'Node.js'],
      },
      {
        name: 'Animation et interactions',
        text: 'Des mouvements qui racontent quelque chose, comme le cheval qui ouvre cette page.',
        tags: ['Canvas', 'Défilement', 'Motion'],
      },
      {
        name: 'Intelligence artificielle',
        text: 'Des agents et des automatisations qui comprennent, trient et rédigent.',
        tags: ['Claude', 'Agents', 'Automatisation'],
      },
      {
        name: 'Référencement et performance',
        text: 'Des pages légères, prérendues, lisibles par Google comme par les assistants IA.',
        tags: ['SEO', 'Prérendu', 'Performance'],
      },
    ],
  },
  closing: {
    eyebrow: 'Contact',
    title: 'Une idée en tête\u00a0?',
    text: 'Écrivez-nous, on en parle.',
  },
} as const
