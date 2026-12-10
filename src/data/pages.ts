// Chaque page prérendue. `pendingConfirmations` reprend les notes « À confirmer par Nico » de la
// maquette : tant que la liste n'est pas vide, la page porte noindex et reste hors du sitemap.
export const pages = {
  home: {
    path: '/',
    title: 'Nemo Studio · Design et développement web, mobile et IA',
    shareImage: '/og/accueil.png',
    description:
      'Nemo Studio imagine, conçoit et développe des sites, des applications web et mobiles et des outils IA. Découvrez nos réalisations.',
    pendingConfirmations: ['Domaine de production', 'Textes de l’accueil', 'Projets présentés'],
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
  admin: {
    path: '/admin',
    title: 'Prospects · Nemo Studio',
    description: 'Espace privé de l’équipe Nemo Studio pour suivre les commerces à démarcher.',
    isPrivate: true,
    pendingConfirmations: [],
  },
}
