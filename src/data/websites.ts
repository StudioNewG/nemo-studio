// Délai de création, domaine au nom du client et réponses de la FAQ « À confirmer par Nico ».
export const websites = {
  hero: {
    eyebrow: 'Sites web',
    title: 'Un site qui vous ressemble, et que vos clients trouvent.',
    subtitle:
      'Restaurant, garage, boutique ou salon, nous créons un site clair et rapide, pensé pour le mobile. Le référencement Google est travaillé dès la création, sur chaque site.',
    contactCta: { label: 'Parlons de votre projet', to: '/sites-web#contact' },
    demosCta: { label: 'Voir des exemples', to: '/sites-web#exemples' },
    reassurances: ['Référencement inclus', 'Devis sans surprise', 'Un seul interlocuteur'],
  },
  visualChips: { google: 'Visible sur Google', together: 'Construit avec vous' },
  included: {
    eyebrow: 'Ce qui est inclus',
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
  seo: {
    eyebrow: 'Référencement inclus',
    title: 'Pensé pour être trouvé',
    subtitle:
      'Sur chaque site, nous travaillons le référencement dès la création. Ce n’est pas une option à payer en plus.',
    items: [
      {
        icon: 'mapPin',
        title: 'Référencement local',
        text: 'Votre commerce ressort quand on cherche votre métier dans votre quartier.',
      },
      {
        icon: 'globe',
        title: 'Fiche Google cohérente',
        text: 'Horaires, photos et lien vers votre site, à jour et identiques partout.',
      },
      {
        icon: 'search',
        title: 'Un site rapide et bien construit',
        text: 'Pages légères, titres et descriptions travaillés, contenu lisible par Google dès le chargement.',
      },
      {
        icon: 'messageCircle',
        title: 'Visible par les assistants IA',
        text: 'Votre site se lit aussi par ChatGPT et les assistants que vos clients interrogent.',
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
