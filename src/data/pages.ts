// Chaque page prérendue. `pendingConfirmations` reprend les notes « À confirmer par Nico » de la
// maquette : tant que la liste n'est pas vide, la page porte noindex et reste hors du sitemap.
export const pages = {
  home: {
    path: '/',
    title: 'Création de site web pour commerces en Île-de-France · Nemo Studio',
    shareImage: '/og/accueil.png',
    description:
      'Restaurant, garage, boutique ou salon, nous créons le site qui vous ressemble et qui vous amène des clients. Premier échange gratuit, devis sans surprise.',
    pendingConfirmations: [
      'Domaine de production',
      'Textes des quatre valeurs',
      'Numéro de téléphone',
      'Adresse email',
      'Horaires de contact',
      'Délai de réponse de 24 h',
      'Portrait de Nicolas',
      'Captures des trois démos',
      'Adresses des trois sites de démonstration',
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
  automation: {
    path: '/automatisation',
    title: 'Automatisation des tâches répétitives et agents IA · Nemo Studio',
    shareImage: '/og/automatisation.png',
    description:
      'Demandes clients, documents, relances, rapports. Nous automatisons une tâche précise de votre activité, avec un devis clair, et vous gardez la main.',
    pendingConfirmations: [
      'Domaine de production',
      'Choix des six automatisations',
      'Textes des étapes et des garanties',
      'Numéro de téléphone',
      'Adresse email',
      'Horaires de contact',
    ],
  },
}
