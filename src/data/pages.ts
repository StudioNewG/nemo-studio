// Chaque page prérendue. `pendingConfirmations` reprend les notes « À confirmer par Nico » de la
// maquette : tant que la liste n'est pas vide, la page porte noindex et reste hors du sitemap.
export const pages = {
  home: {
    path: '/',
    title: 'Sites web et services IA pour commerces en Île-de-France · Nemo Studio',
    shareImage: '/og/accueil.png',
    description:
      'Nous créons votre site, référencement inclus, et les outils IA qui vous font gagner du temps. Premier échange sans engagement, devis sans surprise.',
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
      'Vos clients vous cherchent déjà. Un site sur mesure et rapide, référencement Google inclus et visible sur les IA, pour commerçants et artisans.',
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
      'Appels manqués, rendez-vous, devis, relances, factures. Nous automatisons les tâches répétitives de votre commerce, et vous gardez la main.',
    pendingConfirmations: [
      'Domaine de production',
      'Réponses de la FAQ',
      'Faisabilité du SMS après un appel manqué',
      'Numéro de téléphone',
      'Adresse email',
      'Horaires de contact',
    ],
  },
}
