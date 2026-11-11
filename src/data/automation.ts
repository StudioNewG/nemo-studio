// Choix des six automatisations, textes des étapes et des garanties « À confirmer par Nico ».
export const automation = {
  hero: {
    eyebrow: 'Automatisation et agents IA',
    title: 'Récupérez les heures perdues chaque semaine.',
    subtitle:
      'Demandes clients, documents, relances, rapports. Nous automatisons une tâche précise de votre activité, avec un devis clair avant de commencer, et vous gardez la main sur tout ce qui part chez vos clients.',
    diagnosticCta: { label: 'Demander un diagnostic', to: '/automatisation#contact' },
    automationsCta: { label: 'Voir ce qu’on automatise', to: '/automatisation#automatisations' },
  },
  visual: {
    inboxTitle: 'Demandes reçues',
    requests: [
      {
        title: 'Demande de devis',
        detail: 'Brouillon de réponse prêt',
        shortDetail: 'Brouillon prêt',
        status: 'À valider',
        tone: 'accent',
      },
      {
        title: 'Suivi de commande',
        detail: 'Réponse validée et envoyée',
        shortDetail: 'Réponse envoyée',
        status: 'Traité',
        tone: 'success',
      },
      {
        title: 'Retour produit',
        detail: 'Fiche créée dans votre outil',
        shortDetail: 'Fiche créée',
        status: 'Classé',
        tone: 'neutral',
      },
    ],
    draft: { title: 'Brouillon de réponse', approve: 'Valider', edit: 'Modifier' },
    chips: { sorted: 'Demandes triées', approved: 'Vous validez avant l’envoi' },
  },
  automations: {
    eyebrow: 'Ce que nous automatisons',
    title: 'Une tâche à la fois, bien faite',
    subtitle:
      'Nous partons d’une tâche précise qui vous coûte du temps chaque semaine, pas d’un grand projet.',
    items: [
      {
        icon: 'mail',
        title: 'Tri des demandes',
        text: 'Mails et formulaires sont lus, classés et rangés, avec un brouillon de réponse prêt à relire.',
      },
      {
        icon: 'messageCircle',
        title: 'Service client en ligne',
        text: 'Suivi de commande, retours, questions fréquentes. La réponse est préparée pour vous.',
      },
      {
        icon: 'fileText',
        title: 'Documents entrants',
        text: 'Bons de commande, devis, pièces. Les données sont extraites et saisies après votre validation.',
      },
      {
        icon: 'tag',
        title: 'Fiches produits',
        text: 'Fiches et référencement créés et mis à jour à partir du fichier de votre fournisseur.',
      },
      {
        icon: 'clock',
        title: 'Relances',
        text: 'Devis sans réponse, factures en retard. Les relances partent au bon moment, après validation.',
      },
      {
        icon: 'barChart',
        title: 'Rapport du lundi',
        text: 'Ventes, publicité et demandes clients réunies dans une synthèse claire, chaque lundi.',
      },
    ],
  },
  method: {
    eyebrow: 'Notre méthode',
    title: 'Du diagnostic à la mise en service',
    subtitle: 'Vous savez à chaque étape ce qui est fait, et ce que ça coûte.',
    steps: [
      {
        title: 'On en parle',
        text: 'Vingt minutes pour comprendre la tâche qui vous pèse et le temps qu’elle vous prend.',
      },
      {
        title: 'Le diagnostic',
        text: 'Nous regardons dix cas réels avec vous et vous recevez une page de recommandations.',
      },
      {
        title: 'On automatise',
        text: 'Devis et délai annoncés à l’avance. Le résultat est testé sur vos vrais cas avant la mise en service.',
      },
      {
        title: 'On assure le suivi',
        text: 'Nous surveillons, corrigeons et ajustons. Vous pouvez tout mettre en pause à tout moment.',
      },
    ],
  },
  trust: {
    eyebrow: 'Vos garanties',
    title: 'Vous gardez la main',
    subtitle:
      'L’automatisation prépare le travail. Les décisions restent les vôtres, et vos outils restent à votre nom.',
    items: [
      {
        icon: 'lock',
        title: 'Vos comptes, vos données',
        text: 'Les outils sont ouverts à votre nom. Vous gardez les accès et vous pouvez tout arrêter.',
      },
      {
        icon: 'userCheck',
        title: 'Rien ne part sans validation',
        text: 'L’automatisation prépare, une personne de votre équipe valide ce qui part chez vos clients.',
      },
      {
        icon: 'circleCheck',
        title: 'Testé sur vos vrais cas',
        text: 'Avant la mise en service, vous vérifiez les résultats sur une vingtaine de cas réels.',
      },
      {
        icon: 'fileText',
        title: 'Une notice d’une page',
        text: 'Ce que fait l’automatisation, comment la mettre en pause et qui prévenir en cas de souci.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Parlons de la tâche qui vous pèse',
    subtitle:
      'Décrivez-la en quelques lignes. Nous vous rappelons pour un premier échange, sans engagement.',
    businessLabel: 'Nom de votre entreprise',
  },
} as const
