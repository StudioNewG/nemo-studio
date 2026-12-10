import type { ProspectStatus } from '@/types/apiContract'

export const adminPage = {
  loading: 'Chargement',
}

export const login = {
  title: 'Espace prospects',
  description:
    'Réservé à l’équipe Nemo Studio. Entrez votre email pour recevoir un lien de connexion.',
  emailLabel: 'Email',
  emailPlaceholder: 'prenom@exemple.fr',
  submit: 'Recevoir le lien de connexion',
  sending: 'Envoi en cours',
  invalidEmail: 'Entrez une adresse email complète, par exemple prenom@exemple.fr',
  sendFailed:
    'Le lien n’a pas pu être envoyé. Seules les adresses de l’équipe peuvent se connecter.',
  sentTitle: 'Vérifiez votre boîte mail',
  sentDescription: (email: string) =>
    `Un lien de connexion vient d’être envoyé à ${email}. Ouvrez-le sur cet appareil.`,
  useAnotherEmail: 'Utiliser une autre adresse',
}

export const noAccess = {
  title: 'Ce compte n’a pas accès aux prospects',
  description: (email: string) =>
    `${email} ne fait pas partie de l’équipe. Connectez-vous avec une autre adresse.`,
  signOut: 'Se déconnecter',
}

export const prospectsScreen = {
  breadcrumb: 'Prospects',
  title: 'Prospects',
  count: (count: number) =>
    count === 1 ? '1 restaurant dans la liste' : `${count} restaurants dans la liste`,
  add: 'Ajouter un prospect',
  signOut: 'Se déconnecter',
  searchLabel: 'Rechercher',
  searchPlaceholder: 'Rechercher un restaurant, un téléphone, un email',
  allStatuses: 'Tous',
  columns: {
    business: 'Restaurant',
    phone: 'Téléphone',
    email: 'Email',
    status: 'Statut',
  },
  statusLabel: (businessName: string) => `Statut de ${businessName}`,
  noPhone: 'Aucun téléphone',
  noEmail: 'Aucun email',
  statusFailed: 'Le statut n’a pas pu être changé. Vérifiez votre connexion puis réessayez.',
  shown: (shown: number, total: number) => `${shown} sur ${total} affichés`,
  emptyTitle: 'Aucun prospect pour l’instant',
  emptyDescription: 'Ajoutez le premier restaurant à démarcher.',
  noMatchTitle: 'Aucun prospect ne correspond',
  noMatchDescription: 'Essayez un autre mot ou un autre statut.',
  clearFilters: 'Effacer la recherche',
  loadFailed: 'Les prospects n’ont pas pu être chargés.',
  retry: 'Réessayer',
}

export const prospectPanel = {
  addTitle: 'Ajouter un prospect',
  editTitle: 'Modifier le prospect',
  description: 'Seul le nom du restaurant est obligatoire',
  close: 'Fermer',
  optional: 'facultatif',
  fields: {
    business_name: 'Nom du restaurant',
    phone: 'Téléphone',
    email: 'Email',
    status: 'Statut',
  },
  placeholders: {
    phone: '01 23 45 67 89',
    email: 'contact@restaurant.fr',
  },
  businessNameRequired: 'Entrez le nom du restaurant',
  emailInvalid: 'Entrez une adresse email complète, par exemple contact@restaurant.fr',
  cancel: 'Annuler',
  submitAdd: 'Ajouter le prospect',
  submitEdit: 'Enregistrer',
  saving: 'Enregistrement',
  saveFailed: 'L’enregistrement a échoué. Vérifiez votre connexion puis réessayez.',
}

export const statusLabels: Record<ProspectStatus, string> = {
  to_contact: 'À contacter',
  contacted: 'Contacté',
  client: 'Client',
}

export const statusOrder: ProspectStatus[] = ['to_contact', 'contacted', 'client']
