export const home = {
  hero: {
    eyebrow: 'Sites web pour commerces de proximité',
    title: 'Un site à votre image, pensé avec vous.',
    subtitle:
      'Restaurant, garage, boutique ou salon, nous créons le site qui vous ressemble et qui vous amène des clients. On en discute d’abord, on construit ensuite.',
    contactCta: { label: 'Parler de mon projet', to: '/#contact' },
    demosCta: { label: 'Voir des exemples', to: '/#exemples' },
    reassurances: ['Premier échange gratuit', 'Devis sans surprise', 'Un seul interlocuteur'],
    chips: { google: 'Visible sur Google', together: 'Construit avec vous' },
  },
  services: {
    eyebrow: 'Ce que nous faisons',
    title: 'Tout pour exister en ligne',
    subtitle: 'Un site clair, rapide et facile à trouver, qui donne envie de pousser votre porte.',
    items: [
      {
        icon: 'monitor',
        title: 'Site vitrine sur mesure',
        text: 'Un site qui présente votre activité, vos horaires et vos photos, conçu autour de votre commerce.',
      },
      {
        icon: 'search',
        title: 'Visible sur Google',
        text: 'Fiche Google, référencement local et pages rapides pour que les clients du quartier vous trouvent.',
      },
      {
        icon: 'phone',
        title: 'Pensé pour le mobile',
        text: 'Vos clients vous cherchent depuis leur téléphone. Le site s’affiche vite et se lit sans zoomer.',
      },
      {
        icon: 'utensils',
        title: 'Carte et prestations',
        text: 'Menu, tarifs, catalogue ou réalisations, présentés clairement et simples à mettre à jour.',
      },
      {
        icon: 'messageSquare',
        title: 'Contact en un clic',
        text: 'Bouton d’appel, itinéraire, WhatsApp ou formulaire. Vos clients vous joignent sans chercher.',
      },
      {
        icon: 'refresh',
        title: 'Suivi après la livraison',
        text: 'Un nouvel horaire, un plat du jour, une promo. Vous nous écrivez et le site est mis à jour.',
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
  automation: {
    eyebrow: 'Automatisation et agents IA',
    title: 'Nous automatisons aussi vos tâches répétitives',
    text: 'Demandes clients, documents, relances. Une tâche à la fois, un devis clair avant de commencer, et vous gardez la main.',
    cta: { label: 'Découvrir l’automatisation', to: '/automatisation' },
  },
  values: {
    eyebrow: 'Nos valeurs',
    title: 'Entre entrepreneurs, on se comprend',
    subtitle:
      'Vous avez bâti votre commerce pas à pas. Nous construisons Nemo Studio de la même façon, et nous ferons tout ce qu’il faut pour votre projet.',
    // Textes des quatre valeurs « À confirmer par Nico ».
    items: [
      {
        icon: 'rocket',
        name: 'Le goût d’entreprendre',
        title: 'Entrepreneurs, comme vous',
        text: 'Nous savons ce que c’est de se lancer, de compter ses heures et de tout porter soi-même. Votre projet, nous le traitons comme le nôtre.',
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
    title: 'Un seul interlocuteur, du premier café à la mise en ligne',
    paragraphs: [
      'Je m’appelle Nicolas, je suis développeur web et fondateur de Nemo Studio. J’ai conçu des applications utilisées chaque jour par des milliers de personnes, et je mets aujourd’hui ce savoir-faire au service des commerces de proximité.',
      'Ce que je préfère, c’est vous écouter, comprendre votre activité et donner vie à ce que vous avez en tête. Chez Nemo Studio, vous parlez toujours à la personne qui construit votre site.',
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
