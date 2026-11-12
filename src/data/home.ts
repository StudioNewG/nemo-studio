export const home = {
  hero: {
    eyebrow: 'Sites web et IA pour commerces de proximité',
    title: 'On prend le temps de comprendre votre commerce.',
    subtitle:
      'Vos clients, vos horaires, tout ce qui vous prend du temps. Nous partons de là pour créer votre site et les outils qui vous simplifient la vie.',
    contactCta: { label: 'Parlons de votre projet', to: '/#contact' },
    servicesCta: { label: 'Découvrir nos services', to: '/#services' },
  },
  offers: {
    eyebrow: 'Ce que nous faisons',
    title: 'Deux façons de vous faciliter la vie',
    subtitle:
      'Un site pour être trouvé, des outils pour gagner du temps. L’un, l’autre ou les deux, selon ce dont vous avez besoin.',
    items: [
      {
        icon: 'monitor',
        name: 'Sites web',
        title: 'Un site qui vous ressemble et qu’on trouve',
        text: 'Un site clair et rapide, pensé pour le mobile, avec le référencement Google travaillé dès la création.',
        points: [
          'Site vitrine sur mesure, beau sur mobile',
          'Référencement Google optimisé à chaque site',
          'Mises à jour simples, on reste à vos côtés',
        ],
        cta: { label: 'Découvrir nos sites web', to: '/sites-web' },
      },
      {
        icon: 'bot',
        name: 'Services IA',
        title: 'Des outils qui travaillent pour vous',
        text: 'Réponses aux clients, documents, relances, rendez-vous. On automatise ce qui vous prend du temps, et vous gardez la main.',
        points: [
          'Agents IA et réponses automatiques',
          'Automatisations et workflows sur mesure',
          'Testé sur vos vrais cas avant la mise en service',
        ],
        cta: { label: 'Découvrir nos services IA', to: '/services-ia' },
      },
    ],
  },
  method: {
    eyebrow: 'Comment ça se passe',
    title: 'Simple, du premier café au résultat',
    subtitle: 'Vous savez toujours où en est votre projet et qui s’en occupe.',
    steps: [
      {
        title: 'On vous écoute',
        text: 'Chez vous ou par téléphone, vous nous parlez de votre activité, de vos clients et de ce qui vous freine.',
      },
      {
        title: 'On vous propose',
        text: 'Une maquette ou un diagnostic, avec un devis clair. Rien ne démarre sans votre accord.',
      },
      {
        title: 'On construit et on reste là',
        text: 'Vous validez chaque étape, puis nous restons joignables pour les mises à jour et vos questions.',
      },
    ],
  },
  values: {
    eyebrow: 'Pourquoi nous faire confiance',
    title: 'Ce qui compte pour nous',
    subtitle:
      'Pas de jargon, pas de mauvaise surprise. Quelqu’un qui prend le temps de comprendre votre activité, et qui avance avec vous.',
    // Textes des quatre valeurs « À confirmer par Nico ».
    items: [
      {
        icon: 'rocket',
        name: 'Le goût d’entreprendre',
        title: 'Votre réalité, on la connaît',
        text: 'Les journées qui débordent, chaque euro qui compte, les clients à fidéliser. On en tient compte à chaque décision de votre projet.',
      },
      {
        icon: 'eye',
        name: 'Bienveillance et transparence',
        title: 'On vous dit tout, simplement',
        text: 'Nous vous expliquons ce qui est utile et ce qui ne l’est pas, avec des mots simples. Et le prix reste le même, que vous vous y connaissiez ou non.',
      },
      {
        icon: 'lightbulb',
        name: 'L’innovation',
        title: 'Aucun défi ne nous fait peur',
        text: 'Nous commençons par bien comprendre vos besoins, vos enjeux et vos attentes. Ensuite nous trouvons la solution, même quand elle sort de l’ordinaire.',
      },
      {
        icon: 'users',
        name: 'L’humain',
        title: 'La confiance avant tout',
        text: 'Derrière chaque projet, il y a une personne. Nous prenons le temps d’échanger, de vous écouter et de bâtir une relation saine, qui dure.',
      },
    ],
  },
  about: {
    eyebrow: 'À propos',
    title: 'Un seul interlocuteur, du premier café à la mise en service',
    paragraphs: [
      'Je m’appelle Nicolas, je suis développeur web et fondateur de Nemo Studio. J’ai conçu des applications utilisées chaque jour par des milliers de personnes et j’intègre l’IA dans des outils métier. Je mets ce savoir-faire au service des commerces de proximité.',
      'Ce que je préfère, c’est vous écouter, comprendre votre activité et donner vie à ce que vous avez en tête. Chez Nemo Studio, vous parlez toujours à la personne qui construit votre projet.',
    ],
    facts: [
      'Basé en Île-de-France',
      'Déplacement dans votre commerce',
      'Réponse sous 24 h ouvrées',
    ],
    portraitPlaceholder: { initial: 'N', label: 'Portrait à fournir' },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Parlons de votre projet',
    subtitle:
      'Racontez-nous votre activité en quelques lignes. Nous vous rappelons pour en discuter, sans engagement.',
    businessLabel: 'Nom de votre commerce',
  },
} as const
