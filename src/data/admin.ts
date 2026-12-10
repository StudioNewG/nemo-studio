import type { ImportField } from '@/logic/prospects/importRows/importRows'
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
    count === 1 ? '1 commerce dans la liste' : `${count} commerces dans la liste`,
  add: 'Ajouter un prospect',
  signOut: 'Se déconnecter',
  searchLabel: 'Rechercher',
  searchPlaceholder: 'Rechercher un commerce, une ville, un contact',
  ownerFilterLabel: 'Suivi par',
  ownerAll: 'Tout le monde',
  ownerNone: 'Personne',
  profileFilterLabel: 'Profil',
  profileAll: 'Tous',
  allStatuses: 'Tous',
  columns: {
    business: 'Commerce',
    score: 'Score',
    contact: 'Contact',
    profile: 'Profil',
    status: 'Statut',
    owner: 'Suivi par',
    lastContact: 'Dernier échange',
  },
  noContact: 'Aucun contact',
  noProfile: 'Aucun',
  noScore: '–',
  shown: (shown: number, total: number) => `${shown} sur ${total} affichés`,
  emptyTitle: 'Aucun prospect pour l’instant',
  emptyDescription: 'Ajoutez le premier commerce à démarcher.',
  noMatchTitle: 'Aucun prospect ne correspond',
  noMatchDescription: 'Essayez un autre mot ou retirez des filtres.',
  clearFilters: 'Effacer les filtres',
  loadFailed: 'Les prospects n’ont pas pu être chargés.',
  retry: 'Réessayer',
}

export const prospectPanel = {
  addTitle: 'Ajouter un prospect',
  editTitle: 'Modifier le prospect',
  description: 'Seul le nom du commerce est obligatoire',
  close: 'Fermer',
  optional: 'facultatif',
  fields: {
    business_name: 'Nom du commerce',
    activity: 'Activité',
    city: 'Ville',
    contact_name: 'Nom du contact',
    phone: 'Téléphone',
    email: 'Email',
    profile: 'Profil',
    owner_email: 'Suivi par',
    status: 'Statut',
    pitch_reason: 'Pourquoi ça peut l’intéresser',
    approach: 'Angle d’approche',
    to_verify: 'À vérifier',
    note: 'Note',
  },
  placeholders: {
    activity: 'Restauration rapide',
    city: 'Vincennes',
    contact_name: 'Mme Martin',
    phone: '01 23 45 67 89',
    email: 'contact@commerce.fr',
    profile: 'Olive Chicken',
    note: 'Ce que vous savez du commerce, le meilleur moment pour passer',
  },
  businessNameRequired: 'Entrez le nom du commerce',
  emailInvalid: 'Entrez une adresse email complète, par exemple contact@commerce.fr',
  cancel: 'Annuler',
  submitAdd: 'Ajouter le prospect',
  submitEdit: 'Enregistrer',
  saving: 'Enregistrement',
  saveFailed: 'L’enregistrement a échoué. Vérifiez votre connexion puis réessayez.',
}

export const prospectFacts = {
  title: 'Fiche',
  score: 'Score',
  scoreValue: (score: number) => `${score} sur 100`,
  webPresence: 'Présence en ligne',
  reputation: 'Notoriété',
  revenue: (year: number | null) => (year ? `Chiffre d’affaires ${year}` : 'Chiffre d’affaires'),
  netIncome: (year: number | null) => (year ? `Résultat net ${year}` : 'Résultat net'),
  headcount: 'Effectif',
  headcountValue: (headcount: string) => `${headcount} salariés`,
  foundedYear: 'Création',
  siren: 'SIREN',
  address: 'Adresse',
  mapsLink: 'Voir sur Google Maps',
  registryLink: 'Voir la fiche officielle',
}

export const importDialog = {
  open: 'Importer un fichier',
  title: 'Importer des prospects',
  close: 'Fermer',
  pickDescription: 'Un fichier CSV avec une ligne d’en-têtes, exporté depuis votre tableur',
  pickButton: 'Choisir un fichier CSV',
  unreadable:
    'Ce fichier ne peut pas être lu. Choisissez un fichier .csv avec une ligne d’en-têtes.',
  reviewDescription: 'Vérifiez la correspondance des colonnes avant l’import',
  rowCount: (count: number) => (count === 1 ? '1 ligne' : `${count} lignes`),
  changeFile: 'Changer de fichier',
  newProspects: (count: number) => (count === 1 ? 'nouveau prospect' : 'nouveaux prospects'),
  duplicates: 'déjà dans la liste, ignorés',
  profileLabel: 'Profil attribué à l’import',
  profilePlaceholder: 'Olive Chicken',
  columnsTitle: 'Colonnes du fichier',
  columns: { file: 'Dans le fichier', example: 'Exemple', dashboard: 'Dans le dashboard' },
  ignore: 'Ne pas importer',
  noNameColumn: 'Choisissez la colonne qui contient le nom du commerce.',
  duplicateRule:
    'Un prospect est reconnu comme déjà présent s’il a le même nom et le même code postal.',
  cancel: 'Annuler',
  submit: (count: number) => (count === 1 ? 'Importer 1 prospect' : `Importer ${count} prospects`),
  nothingToImport: 'Aucun prospect à importer',
  importing: 'Import en cours',
  failed:
    'L’import a échoué et aucun prospect n’a été ajouté. Vérifiez votre connexion puis réessayez.',
  doneTitle: (count: number) =>
    count === 1 ? '1 prospect importé' : `${count} prospects importés`,
  doneDescription: 'Ils sont dans la liste, triés par score.',
}

export const importFieldLabels: Record<ImportField, string> = {
  business_name: 'Commerce',
  activity: 'Activité',
  address: 'Adresse',
  city: 'Ville',
  postal_code: 'Code postal',
  contact_name: 'Contact',
  phone: 'Téléphone',
  email: 'Email',
  profile: 'Profil',
  status: 'Statut',
  score: 'Score',
  web_presence: 'Présence en ligne',
  reputation: 'Notoriété',
  pitch_reason: 'Pourquoi ça peut l’intéresser',
  approach: 'Angle d’approche',
  revenue: 'Chiffre d’affaires',
  net_income: 'Résultat net',
  accounts_year: 'Année des comptes',
  headcount: 'Effectif',
  founded_year: 'Année de création',
  siren: 'SIREN',
  to_verify: 'À vérifier',
  note: 'Note',
  links: 'Liens Maps et fiche officielle',
}

export const statusLabels: Record<ProspectStatus, string> = {
  to_contact: 'À contacter',
  contacted: 'Contacté',
  meeting: 'Rendez-vous',
  quote_sent: 'Devis envoyé',
  signed: 'Signé',
  not_interested: 'Pas intéressé',
}

export const statusOrder: ProspectStatus[] = [
  'to_contact',
  'contacted',
  'meeting',
  'quote_sent',
  'signed',
  'not_interested',
]
