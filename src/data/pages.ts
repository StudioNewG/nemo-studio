// Chaque page prérendue. `pendingConfirmations` reprend les notes « À confirmer par Nico » de la
// maquette : tant que la liste n'est pas vide, la page porte noindex et reste hors du sitemap.
export const pages = {
  home: {
    path: '/',
    title: 'Sites web et services IA pour commerces en Île-de-France · Nemo Studio',
    shareImage: '/og/accueil.png',
    description:
      'Nous créons votre site, référencement inclus, et les outils IA qui vous font gagner du temps. Premier échange gratuit, devis sans surprise.',
    pendingConfirmations: [
      'Domaine de production',
      'Textes des quatre valeurs',
      'Numéro de téléphone',
      'Adresse email',
      'Horaires de contact',
      'Délai de réponse de 24 h',
      'Portrait de Nicolas',
    ],
  },
  websites: {
    path: '/sites-web',
    title: 'Création de site web avec référencement inclus · Nemo Studio',
    shareImage: '/og/sites-web.png',
    description:
      'Un site clair, rapide et pensé pour le mobile, avec le référencement Google travaillé dès la création. Pour restaurants, garages, boutiques et salons.',
    pendingConfirmations: [
      'Domaine de production',
      'Réponses de la FAQ',
      'Image de partage propre à la page',
      'Captures des trois démos',
      'Adresses des trois sites de démonstration',
      'Numéro de téléphone',
      'Adresse email',
      'Horaires de contact',
    ],
  },
  legalNotice: {
    path: '/mentions-legales',
    title: 'Mentions légales · Nemo Studio',
    shareImage: '/og/mentions-legales.png',
    description:
      'Éditeur, hébergement, propriété intellectuelle, données personnelles et cookies du site Nemo Studio.',
    pendingConfirmations: [
      'SIRET',
      'Adresse',
      'Hébergeur',
      'Durée de conservation des données',
      'Relecture du texte modèle',
    ],
  },
  aiServices: {
    path: '/services-ia',
    title: 'Agents IA et automatisation pour commerces et TPE · Nemo Studio',
    shareImage: '/og/services-ia.png',
    description:
      'Agents IA, tri des demandes, documents, relances, workflows sur mesure. Nous automatisons vos tâches répétitives, et vous gardez la main.',
    pendingConfirmations: [
      'Domaine de production',
      'Choix des neuf services',
      'Textes des étapes, des garanties et de la FAQ',
      'Numéro de téléphone',
      'Adresse email',
      'Horaires de contact',
    ],
  },
}
