// Textes de la FAQ « À confirmer par Nico ». Chiffres vérifiés à la source le 2026-11-12.
export const aiServices = {
  hero: {
    eyebrow: 'Services IA',
    title: 'Reprenez du temps sur vos journées, sans perdre la main.',
    subtitle:
      'Nous automatisons les tâches répétitives de votre commerce, celles qui vous prennent vos soirées. Vous gardez le contrôle sur tout ce qui compte, nous nous occupons du reste.',
    diagnosticCta: { label: 'Parlons de vos journées', to: '/services-ia#contact' },
    servicesCta: { label: 'Voir nos services IA', to: '/services-ia#services' },
    reassurances: ['Testé sur vos vrais cas', 'Comptes à votre nom', 'Un bouton pause'],
  },
  proof: {
    eyebrow: 'Vous n’êtes pas seul',
    title: 'L’administratif mange les journées des petites entreprises',
    subtitle:
      'Et très peu ont déjà confié ces tâches à des outils. C’est là que vous pouvez prendre de l’avance.',
    items: [
      {
        figure: '13 h',
        text: 'par semaine, c’est le temps que les dirigeants de TPE du bâtiment passent sur l’administratif.',
        source: 'OpinionWay pour Qonto, 2026',
      },
      {
        figure: '58 %',
        text: 'des TPE jugent l’impact des retards de paiement sur leur trésorerie très important ou critique.',
        source: 'Coface, 2026',
      },
      {
        figure: '11 %',
        text: 'seulement des TPE et PME françaises automatisent déjà des tâches avec l’IA.',
        source: 'Baromètre France Num, 2026',
      },
    ],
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
    title: 'Neuf services, trois façons de vous soulager',
    subtitle:
      'Nous partons d’une tâche précise qui vous coûte du temps, puis nous l’automatisons, une à la fois.',
    groups: [
      {
        title: 'Ne plus perdre de clients',
        items: [
          {
            icon: 'phoneMissed',
            title: 'Appels manqués rattrapés',
            text: 'Vous êtes sur un chantier ou en plein service. Le client reçoit aussitôt un SMS avec vos disponibilités, et vous retrouvez la liste des personnes à rappeler.',
          },
          {
            icon: 'bot',
            title: 'Réponses aux questions sur votre site',
            text: 'Horaires, tarifs, zone d’intervention. Un assistant répond jour et nuit à partir des seules informations que vous avez validées, et vous transmet la demande dès qu’elle sort du cadre.',
          },
          {
            icon: 'calendar',
            title: 'Rendez-vous et rappels',
            text: 'Le client réserve en ligne, votre agenda se met à jour et le rappel part avec le message que vous avez choisi.',
          },
        ],
      },
      {
        title: 'Gagner du temps sur l’administratif',
        items: [
          {
            icon: 'mail',
            title: 'Emails et messages triés',
            text: 'Vos demandes sont classées par urgence, avec un brouillon de réponse prêt à relire. Vous validez, ça part.',
          },
          {
            icon: 'clock',
            title: 'Devis et relances',
            text: 'Vos devis sont préparés à partir de vos modèles. Les relances de devis et de factures partent au bon moment, avec vos mots.',
          },
          {
            icon: 'fileText',
            title: 'Factures et documents',
            text: 'Les informations de vos bons de commande et factures sont lues et préparées. Vous vérifiez, elles sont enregistrées, sans rien retaper.',
          },
        ],
      },
      {
        title: 'Piloter sans rien ressaisir',
        items: [
          {
            icon: 'refresh',
            title: 'Vos outils connectés',
            text: 'Caisse, agenda, fichier clients et tableur échangent leurs informations tout seuls. Une saisie, une seule fois.',
          },
          {
            icon: 'star',
            title: 'Avis et contenus',
            text: 'Une demande d’avis part après chaque prestation. Réponses aux avis, fiches produits et publications sont rédigées dans votre ton, prêtes à relire.',
          },
          {
            icon: 'barChart',
            title: 'Le rapport du lundi',
            text: 'Ventes, demandes clients et publicité réunies dans une synthèse claire chaque semaine, lisible en deux minutes.',
          },
        ],
      },
    ],
  },
  startHere: {
    eyebrow: 'Par où commencer',
    title: 'Un seul service pour démarrer',
    subtitle:
      'La plupart de nos clients commencent par l’un de ces trois services, celui qui leur rapporte le plus vite.',
    items: [
      {
        icon: 'phoneMissed',
        title: 'Les appels manqués rattrapés',
        text: 'Chaque appel sans réponse devient un client rappelé, au lieu d’un client parti chez le voisin.',
      },
      {
        icon: 'calendar',
        title: 'Les rendez-vous avec rappels',
        text: 'Moins de créneaux perdus, moins d’allers-retours au téléphone.',
      },
      {
        icon: 'clock',
        title: 'Les relances de devis et de factures',
        text: 'Vos devis ne dorment plus et vos factures sont réglées plus tôt.',
      },
    ],
    cta: { label: 'Parlons de celui qui vous aiderait le plus', to: '/services-ia#contact' },
  },
  method: {
    eyebrow: 'Notre méthode',
    title: 'Du premier échange à la mise en service',
    subtitle: 'Vous savez à chaque étape ce qui est fait, et pourquoi.',
    steps: [
      {
        title: 'On en parle',
        text: 'Vingt minutes. Vous nous décrivez vos journées, sans engagement.',
      },
      {
        title: 'Le diagnostic',
        text: 'Nous étudions dix cas réels. Vous savez combien d’heures par semaine vous pouvez récupérer avant de décider.',
      },
      {
        title: 'On automatise',
        text: 'Devis et délai annoncés à l’avance, résultat testé sur une vingtaine de vos vrais cas.',
      },
      {
        title: 'On assure le suivi',
        text: 'Surveillance, corrections et ajustements. Vous n’avez pas à y penser.',
      },
    ],
  },
  trust: {
    eyebrow: 'Nos garanties',
    title: 'Vous gardez la main',
    subtitle:
      'L’automatisation prépare le travail. Les décisions restent les vôtres, et vos outils restent à votre nom.',
    items: [
      {
        icon: 'lock',
        title: 'Vous restez propriétaire',
        text: 'Tous les comptes sont ouverts à votre nom, et le coût de chaque abonnement est indiqué dans le devis.',
      },
      {
        icon: 'userCheck',
        title: 'Rien d’improvisé chez vos clients',
        text: 'Les messages automatiques utilisent des textes que vous avez approuvés. Tout ce qui est rédigé au cas par cas attend votre validation.',
      },
      {
        icon: 'circleCheck',
        title: 'Testé sur vos vrais cas',
        text: 'Chaque automatisation est vérifiée sur une vingtaine de situations réelles avant sa mise en service.',
      },
      {
        icon: 'pause',
        title: 'Un bouton pause',
        text: 'Une notice d’une page vous explique comment arrêter ou relancer chaque automatisation vous-même.',
      },
      {
        icon: 'eye',
        title: 'Transparence',
        text: 'Vos clients savent quand ils échangent avec un assistant automatique.',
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
          'Non. Elle s’appuie uniquement sur les informations que vous avez validées, les messages automatiques utilisent vos textes approuvés, et le reste attend votre validation. Nous la testons sur vos vrais cas avant la mise en service.',
      },
      {
        question: 'Et mes données, et le RGPD ?',
        answer:
          'Les outils sont ouverts à votre nom, hébergés en Europe quand c’est possible. Nous vous disons où vont vos données et ce qu’il faut indiquer à vos clients.',
      },
      {
        question: 'Combien ça coûte ?',
        answer:
          'Chaque projet reçoit un devis clair avant de commencer, abonnements des outils compris. Pas de mauvaise surprise.',
      },
      {
        question: 'Mes clients sauront-ils qu’ils parlent à un assistant ?',
        answer:
          'Oui, toujours. L’assistant se présente comme tel, et il vous passe la main dès qu’une demande sort de ce que vous avez validé.',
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
