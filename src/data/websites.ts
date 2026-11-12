// Délai de création, domaine au nom du client et réponses de la FAQ « À confirmer par Nico ». Chiffres vérifiés à la source le 2026-11-12.
export const websites = {
  hero: {
    eyebrow: 'Sites web',
    title: 'Vos clients vous cherchent déjà. Faites qu’ils vous trouvent.',
    subtitle:
      'Un site sur mesure, rapide et pensé pour le mobile, conçu autour de votre métier et de votre quartier. Le référencement Google est travaillé dès la création, et votre site se lit aussi par les assistants IA.',
    contactCta: { label: 'Parlons de votre projet', to: '/sites-web#contact' },
    demosCta: { label: 'Voir des exemples', to: '/sites-web#exemples' },
    reassurances: ['Référencement inclus', 'Visible sur Google et les IA', 'Un seul interlocuteur'],
  },
  visualChips: { google: 'Visible sur Google', together: 'Construit avec vous' },
  proof: {
    eyebrow: 'Ce que disent les chiffres',
    title: 'Le client choisit vite. Sans site, il choisit un autre.',
    subtitle:
      'Avant de pousser une porte ou de passer un appel, on cherche en ligne. Et on ne compare presque pas.',
    items: [
      {
        figure: '72 %',
        text: 'regardent trois commerces ou moins avant de choisir.',
        source: 'BrightLocal, 2026, consommateurs américains',
      },
      {
        figure: '75 %',
        text: 'se décident en moins de 30 minutes.',
        source: 'BrightLocal, 2026, consommateurs américains',
      },
      {
        figure: '18 %',
        text: 'renoncent à contacter un commerce dont ils ne trouvent pas le site.',
        source: 'BrightLocal, 2026, consommateurs américains',
      },
      {
        figure: '64 %',
        text: 'des TPE et PME françaises ont déjà un site. Vos confrères y sont.',
        source: 'Baromètre France Num, 2026',
      },
    ],
  },
  included: {
    eyebrow: 'Ce que vous obtenez',
    title: 'Un site qui travaille pendant que vous travaillez',
    subtitle: 'Pas un modèle recyclé. Un outil conçu pour vous faire gagner des clients.',
    items: [
      {
        icon: 'monitor',
        title: 'Sur mesure, pas un modèle',
        text: 'Un site conçu autour de votre métier, de votre zone et de vos clients, avec vos photos et vos mots.',
      },
      {
        icon: 'phone',
        title: 'Pensé pour générer des contacts',
        text: 'Bouton d’appel, demande de devis, réservation et lien vers votre fiche Google, là où on les cherche.',
      },
      {
        icon: 'clock',
        title: 'Il répond quand vous êtes occupé',
        text: 'Horaires, prestations, devis et réservations restent accessibles, même en plein service ou sur un chantier.',
      },
      {
        icon: 'sparkles',
        title: 'Professionnel jusqu’au détail',
        text: 'Design soigné, pages rapides et lecture parfaite sur mobile. Vous inspirez confiance avant le premier appel.',
      },
      {
        icon: 'key',
        title: 'Un outil qui vous appartient',
        text: 'Contrairement aux plateformes et aux réseaux sociaux, votre site et son nom de domaine restent à votre nom.',
      },
      {
        icon: 'handshake',
        title: 'Simple pour vous',
        text: 'Nous prenons tout en charge, de la rédaction à la mise en ligne. Ensuite, un message suffit pour une mise à jour.',
      },
    ],
  },
  seoProof: {
    eyebrow: 'Pourquoi le référencement',
    title: 'La page 2 n’existe pas',
    subtitle:
      'Sur Google, presque tout se joue en haut de la première page. Et les assistants IA lisent désormais votre site pour vous recommander.',
    items: [
      {
        figure: '27,6 %',
        text: 'des clics vont au premier résultat de Google.',
        source: 'Backlinko, 4 millions de résultats analysés',
      },
      {
        figure: '54 %',
        text: 'des clics se concentrent sur les trois premiers résultats.',
        source: 'Backlinko, 4 millions de résultats analysés',
      },
      {
        figure: '0,63 %',
        text: 'des internautes cliquent sur un résultat de la page 2.',
        source: 'Backlinko, 4 millions de résultats analysés',
      },
      {
        figure: '45 %',
        text: 'utilisent déjà ChatGPT ou un outil proche pour trouver un commerce local.',
        source: 'BrightLocal, 2026, consommateurs américains',
      },
    ],
    note: 'Google réalise 89 % des recherches en France (StatCounter, octobre 2026).',
  },
  seo: {
    eyebrow: 'Référencement inclus',
    title: 'Un référencement pensé pour votre métier et votre quartier',
    subtitle:
      'Sur chaque site, le référencement fait partie de la création. Ce n’est pas une option à payer en plus.',
    items: [
      {
        icon: 'mapPin',
        title: 'Les recherches de vos clients',
        text: 'Nous ciblons ce qu’ils tapent vraiment, par exemple « plombier » suivi de votre ville.',
      },
      {
        icon: 'globe',
        title: 'Votre fiche Google soignée',
        text: 'Des informations claires et complètes, puis vos avis. Ce sont les deux premiers critères de choix des clients.',
      },
      {
        icon: 'star',
        title: 'Une stratégie d’avis',
        text: 'Nous vous aidons à demander des avis à vos clients contents, au bon moment.',
      },
      {
        icon: 'search',
        title: 'Une optimisation complète',
        text: 'Contenu, technique, vitesse et mobile. Votre site se lit par Google dès son chargement.',
      },
      {
        icon: 'messageCircle',
        title: 'Recommandé par les IA',
        text: 'Les sites des entreprises font 58 % des sources de ChatGPT sur les recherches locales. Le vôtre est prêt à être lu.',
      },
      {
        icon: 'chart',
        title: 'Des résultats que vous suivez',
        text: 'Un rapport clair avec vos positions, vos appels et vos demandes de contact. Pas de première place promise, des progrès mesurés.',
      },
    ],
  },
  method: {
    eyebrow: 'Notre méthode',
    title: 'Quatre étapes, et vous êtes en ligne',
    subtitle: 'Vous savez toujours où en est votre site et qui s’en occupe.',
    steps: [
      {
        title: 'On se rencontre',
        text: 'Chez vous ou par téléphone, vous nous parlez de votre activité, de vos clients et de vos envies.',
      },
      {
        title: 'On vous montre une maquette',
        text: 'Vous voyez votre futur site avant qu’il soit construit, et on l’ajuste ensemble jusqu’à ce qu’il vous plaise.',
      },
      {
        title: 'On construit et on publie',
        text: 'Nous développons le site, vous validez chaque étape, puis nous le mettons en ligne à votre nom.',
      },
      {
        title: 'On reste à vos côtés',
        text: 'Une question, une mise à jour, une nouvelle idée. Nous restons joignables après la livraison.',
      },
    ],
  },
  demos: {
    eyebrow: 'Exemples',
    title: 'Des exemples pour vous projeter',
    subtitle:
      'Trois sites de démonstration pour trois métiers. Le vôtre sera construit autour de votre activité.',
    linkLabel: 'Voir la démo',
    disclaimer:
      'Sites de démonstration réalisés par Nemo Studio. Les commerces présentés sont fictifs.',
    // `url` reste vide tant que les sites de démonstration ne sont pas construits (hors MVP).
    items: [
      {
        kind: 'restaurant',
        badge: 'Démo · Restaurant',
        name: 'Chez Lucien',
        text: 'Carte en ligne, horaires du jour et appel en un clic pour réserver une table.',
        url: '',
      },
      {
        kind: 'garage',
        badge: 'Démo · Garage',
        name: 'Garage Morel',
        text: 'Prestations, tarifs indicatifs et demande de rendez-vous depuis le téléphone.',
        url: '',
      },
      {
        kind: 'boutique',
        badge: 'Démo · Boutique',
        name: 'Maison Colette',
        text: 'Vitrine des produits, nouveautés de la semaine et itinéraire jusqu’au magasin.',
        url: '',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Vos questions, nos réponses',
    subtitle: 'Et si la vôtre n’y est pas, posez-la nous directement.',
    items: [
      {
        question: 'Combien de temps faut-il pour créer mon site ?',
        answer:
          'En général trois à quatre semaines entre notre premier échange et la mise en ligne, selon le contenu à préparer.',
      },
      {
        question: 'Combien ça coûte ?',
        answer:
          'Chaque projet reçoit un devis clair après notre premier échange. Le prix dépend de ce dont vous avez besoin, et il reste le même pour tout le monde.',
      },
      {
        question: 'Est-ce que je pourrai modifier mon site ?',
        answer:
          'Oui. Pour un horaire ou un plat du jour, vous nous écrivez et c’est fait. Le site et son nom de domaine sont à votre nom.',
      },
      {
        question: 'Me garantissez-vous la première place sur Google ?',
        answer:
          'Non, et méfiez-vous de ceux qui le promettent. Le classement dépend aussi de la concurrence. Nous vous garantissons une méthode et un suivi clair de vos progrès, mois après mois.',
      },
      {
        question: 'Le référencement est-il vraiment inclus ?',
        answer:
          'Oui, sur chaque site. Il fait partie de la création, ce n’est pas une option à ajouter.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Parlons de votre projet',
    subtitle:
      'Racontez-nous votre activité en quelques lignes. Nous vous rappelons pour en discuter, sans engagement.',
    businessLabel: 'Nom de votre commerce',
  },
} as const
