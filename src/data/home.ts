// Textes de l'accueil repris de la maquette HTML validée le 2026-11-16, à confirmer par Nico.
export const home = {
  header: {
    label: 'Sections de l’accueil',
    links: [
      { label: 'Studio', to: '/#studio' },
      { label: 'Réalisations', to: '/#realisations' },
      { label: 'Services', to: '/#services' },
      { label: 'Contact', to: '/#contact' },
    ],
  },
  promise: {
    lines: ['Un seul projet', 'à la fois.'],
    accent: 'Le vôtre.',
  },
  // Le parcours du fondateur.
  experience: {
    title: 'Un savoir-faire forgé en entreprise',
    intro:
      'Avant Nemo Studio, des années à construire des produits utilisés chaque jour, de la start-up au grand groupe.',
    // Logos en couleur unie dans le bandeau. PMU reste en texte en attendant son fichier.
    logos: [
      { name: 'PMU', logo: null },
      { name: 'Koncile', logo: 'koncile' },
      { name: 'Davidson Consulting', logo: 'davidson' },
      { name: 'Shopify', logo: 'shopify' },
    ],
    items: [
      {
        name: 'PMU',
        role: 'Développeur front-end',
        text: 'Les applications KIWI et MANGO, en React et Electron, au cœur du Pari Mutuel Urbain.',
        tag: 'Applications',
      },
      {
        name: 'Koncile',
        role: 'Développeur full stack',
        text: 'Un produit SaaS en Next.js et TypeScript, branché aux automatisations n8n, Make et Zapier.',
        tag: 'Automatisation',
      },
      {
        name: 'Davidson Consulting',
        role: 'Ingénieur logiciel IA',
        text: 'Les outils ERP et CRM de plus de 3 000 collaborateurs, pour les commerciaux, la RH et la paie, développés avec des agents IA.',
        figure: 'plus de 3 000 collaborateurs',
        tag: 'IA',
      },
      {
        name: 'Boutiques Shopify',
        role: 'Création de boutiques',
        text: 'Des boutiques en ligne pour des marques, de la mise en place à la mise en vente.',
        tag: 'E-commerce',
      },
    ],
  },
  // Témoignages fictifs, marqués « Exemple » à l'écran, en attendant les premiers clients.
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
  services: {
    title: 'Services',
    intro:
      'Des sites qui donnent envie de vous appeler, et des outils d’IA qui répondent, trient et relancent à votre place.',
    items: [
      {
        name: 'Création de site',
        text: 'Un site sur mesure, de la maquette à la mise en ligne, pensé pour le téléphone et pour Google.',
        tags: ['Maquette', 'Développement', 'Référencement'],
      },
      {
        name: 'Refonte de site',
        text: 'Votre site actuel, plus rapide, plus clair et plus moderne, sans perdre ce qui marche déjà.',
        tags: ['Audit', 'Design', 'Vitesse'],
      },
      {
        name: 'Agents vocaux IA',
        text: 'Un agent qui décroche, répond aux questions, qualifie les demandes et prend les rendez-vous, jour et nuit.',
        tags: ['Appels entrants', 'Appels sortants', 'Rendez-vous'],
      },
      {
        name: 'Chat IA et support',
        text: 'Un assistant sur votre site qui répond à vos clients à toute heure, avec vos propres informations.',
        tags: ['Site', 'Questions fréquentes', '24 h/24'],
      },
      {
        name: 'Automatisation des tâches',
        text: 'Vos outils reliés entre eux, agenda, emails, CRM ou caisse, pour en finir avec les saisies en double.',
        tags: ['Workflows', 'CRM', 'Agenda'],
      },
      {
        name: 'Intégrations IA sur mesure',
        text: 'Des connexions entre vos logiciels, construites pour votre façon de travailler. Rien à coder de votre côté.',
        tags: ['API', 'Données', 'Sur mesure'],
      },
      {
        name: 'Suivi et tableaux de bord',
        text: 'Des chiffres clairs sur vos appels, vos demandes et le temps gagné, pour savoir ce que l’IA vous rapporte.',
        tags: ['Statistiques', 'Rapports', 'Rentabilité'],
      },
      {
        name: 'Hébergement et maintenance',
        text: 'Hébergement, mises à jour, sauvegardes et petites modifications, longtemps après la mise en ligne.',
        tags: ['Hébergement', 'Mises à jour', 'Support'],
      },
    ],
  },
  process: {
    eyebrow: 'Déroulé',
    title: 'Comment nous travaillons',
    intro:
      'Site web ou automatisation, chaque projet commence par un échange gratuit et suit les mêmes quatre étapes.',
    stepLabel: 'Étape',
    steps: [
      {
        name: 'Premier échange',
        text: 'Gratuit et sans engagement. On parle de vos objectifs, de vos délais et de votre budget.',
      },
      {
        name: 'Maquette',
        text: 'La structure, les textes et le design, validés avec vous avant la moindre ligne de code.',
      },
      {
        name: 'Développement',
        text: 'Le site ou l’automatisation prend vie, avec des points réguliers et des tests sur téléphone et ordinateur.',
      },
      {
        name: 'Mise en ligne et suivi',
        text: 'La mise en ligne, une prise en main simple, puis un suivi si vous le souhaitez.',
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
