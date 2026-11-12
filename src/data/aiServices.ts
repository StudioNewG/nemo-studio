// Choix des neuf services, textes des étapes, des garanties et de la FAQ « À confirmer par Nico ».
export const aiServices = {
  hero: {
    eyebrow: 'Services IA',
    title: 'Récupérez les heures perdues chaque semaine.',
    subtitle:
      'Agents IA, automatisations, workflows sur mesure. Nous confions aux outils les tâches qui se répètent, avec un devis clair avant de commencer, et vous gardez la main sur ce qui part chez vos clients.',
    diagnosticCta: { label: 'Demander un diagnostic', to: '/services-ia#contact' },
    servicesCta: { label: 'Voir nos services IA', to: '/services-ia#services' },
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
  services: {
    eyebrow: 'Ce que nous mettons en place',
    title: 'Les services IA les plus demandés',
    subtitle:
      'Nous partons d’une tâche précise qui vous coûte du temps, puis nous l’automatisons, une à la fois.',
    groups: [
      {
        title: 'Répondre à vos clients',
        items: [
          {
            icon: 'bot',
            title: 'Agent IA sur votre site',
            text: 'Il répond aux questions fréquentes jour et nuit avec vos informations, et vous passe la main si besoin.',
          },
          {
            icon: 'mail',
            title: 'Emails et messages triés',
            text: 'Les demandes sont lues et classées par urgence, avec un brouillon de réponse prêt à relire.',
          },
          {
            icon: 'calendar',
            title: 'Prise de rendez-vous',
            text: 'Vos clients réservent un créneau, l’agenda se met à jour et le rappel part tout seul.',
          },
        ],
      },
      {
        title: 'Gagner du temps sur l’administratif',
        items: [
          {
            icon: 'fileText',
            title: 'Factures et documents',
            text: 'Bons de commande, factures, pièces. Les données sont extraites et saisies après votre validation.',
          },
          {
            icon: 'clock',
            title: 'Devis et relances',
            text: 'Devis préparés à partir de vos modèles, relances envoyées au bon moment, après validation.',
          },
          {
            icon: 'tag',
            title: 'Fiches et contenus',
            text: 'Fiches produits, descriptions et posts préparés à partir de vos infos, dans votre ton.',
          },
        ],
      },
      {
        title: 'Relier vos outils',
        items: [
          {
            icon: 'workflow',
            title: 'Workflows sur mesure',
            text: 'Vos outils se parlent enfin. Nous construisons le flux avec n8n, Make ou Zapier selon votre cas.',
          },
          {
            icon: 'refresh',
            title: 'Connexion à vos logiciels',
            text: 'Caisse, CRM, agenda, tableur. Les informations passent de l’un à l’autre sans ressaisie.',
          },
          {
            icon: 'barChart',
            title: 'Rapport du lundi',
            text: 'Ventes, demandes clients et publicité réunies dans une synthèse claire, chaque semaine.',
          },
        ],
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
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Vos questions, nos réponses',
    subtitle: 'Et si la vôtre n’y est pas, posez-la nous directement.',
    items: [
      {
        question: 'L’IA va-t-elle répondre n’importe quoi à mes clients ?',
        answer:
          'Non. Elle s’appuie uniquement sur vos informations, et rien de sensible ne part sans votre validation. Nous la testons sur vos vrais cas avant la mise en service.',
      },
      {
        question: 'Et mes données, et le RGPD ?',
        answer:
          'Les outils sont ouverts à votre nom, hébergés en Europe quand c’est possible. Nous vous disons où vont vos données et ce qu’il faut indiquer à vos clients.',
      },
      {
        question: 'Combien ça coûte ?',
        answer:
          'Le diagnostic vous donne un devis clair, et les abonnements des outils sont annoncés avant de commencer. Pas de mauvaise surprise.',
      },
      {
        question: 'Faut-il être à l’aise avec l’informatique ?',
        answer:
          'Non. Nous installons, nous vous montrons, et une notice d’une page vous dit quoi faire en cas de souci.',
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
