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
  clients: {
    title: 'Ils nous font confiance',
    items: [
      { name: 'PMU', logo: 'pmu' },
      { name: 'Colorz', logo: 'colorz' },
      { name: 'Liora', logo: 'liora' },
      { name: 'Bonne Maman', logo: 'bonneMaman' },
      { name: 'Koncile', logo: 'koncile' },
    ],
  },
  // Témoignages fictifs, marqués « Exemple » à l'écran, en attendant les premiers retours clients.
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
        href: 'https://www.olivechicken.fr',
        client: 'Restaurant',
        year: '2026',
        cover: 'olive',
        alt: 'Page d’accueil du site Olive Chicken, « Le poulet frit coréen comme à Séoul ! » sur fond vert',
        text: 'Un site à l’image du restaurant, en trois langues, avec la carte, l’accès et la commande en livraison.',
      },
      {
        name: 'Nemo Job',
        href: 'https://nemo-job.vercel.app',
        client: 'Application IA',
        year: '2026',
        cover: 'jobDashboard',
        alt: 'Tableau de bord de Nemo Job, nouvelles offres du jour, meilleure correspondance et liste des offres',
        text: 'Les offres du jour triées par score, avec le CV adapté à chaque annonce.',
      },
      {
        name: 'Neway',
        href: 'https://neway-demo.vercel.app',
        client: 'Logiciel de caisse',
        year: '2026',
        cover: 'neway',
        alt: 'Tableau de bord de Neway pour un restaurant, chiffre d’affaires de la semaine, meilleures ventes, moyens de paiement et équipe',
        text: 'Une caisse pour restaurants qui range le stock, les clôtures et la compta toute seule.',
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
    title: 'Voici comment ça fonctionne',
    intro:
      'Site web ou automatisation, chaque projet commence par un échange gratuit et suit les mêmes quatre étapes.',
    stepLabel: 'Étape',
    steps: [
      {
        name: 'Consultation initiale',
        text: 'Gratuit et sans engagement\u00a0: objectifs, périmètre, échéancier et budget.',
      },
      {
        name: 'Conception et design',
        text: 'Structure, contenu et design, coordonnés avec vous avant même qu’une seule ligne de code ne soit écrite.',
      },
      {
        name: 'Mise en œuvre',
        text: 'Développement, création de contenu et tests sur tous les appareils.',
      },
      {
        name: 'Lancement et assistance',
        text: 'Mise en service, formation et maintenance continue sur demande.',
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
