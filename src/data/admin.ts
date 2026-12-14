import type { ImportField } from '@/logic/prospects/importRows/importRows'
import type { ProspectStatus } from '@/types/apiContract'

export const adminPage = {
  scrollLabel: 'Espace prospects',
  loading: 'Chargement',
}

export const login = {
  title: 'Espace prospects',
  description: 'Réservé à l’équipe Nemo Studio.',
  emailLabel: 'Email',
  passwordLabel: 'Mot de passe',
  submit: 'Se connecter',
  signingIn: 'Connexion',
  wrongPassword: 'Email ou mot de passe incorrect.',
  signInFailed: 'La connexion a échoué. Réessayez dans quelques minutes.',
}

export const noAccess = {
  title: 'Ce compte n’a pas accès aux prospects',
  description: (email: string) =>
    `${email} ne fait pas partie de l’équipe. Connectez-vous avec une autre adresse.`,
  signOut: 'Se déconnecter',
}

export const prospectsScreen = {
  title: 'Prospects',
  tableLabel: 'Liste des prospects',
  count: (count: number) =>
    count === 1 ? '1 restaurant dans la liste' : `${count} restaurants dans la liste`,
  add: 'Ajouter un prospect',
  signOut: 'Se déconnecter',
  searchLabel: 'Rechercher',
  searchPlaceholder: 'Rechercher un restaurant, un téléphone, un email',
  allStatuses: 'Tous',
  arrondissementLabel: 'Arrondissement',
  allArrondissements: 'Tous les arrondissements',
  arrondissement: (arrondissement: number) =>
    arrondissement === 1 ? '1er arrondissement' : `${arrondissement}e arrondissement`,
  columns: {
    business: 'Restaurant',
    phone: 'Téléphone',
    email: 'Email',
    address: 'Adresse',
    score: 'Score',
    assignees: 'Attribué à',
    status: 'Statut',
  },
  sortByScore: 'Trier par score, du plus haut au plus bas',
  sortByArrondissement: 'Trier par arrondissement, du 1er au 20e',
  sortByName: 'Revenir à l’ordre alphabétique',
  noScore: 'Aucun',
  noAssignee: 'Personne',
  assigneesLabel: (businessName: string, names: string[]) =>
    names.length > 0
      ? `${businessName}, attribué à ${names.join(', ')}`
      : `Attribuer ${businessName}`,
  assigneesFailed:
    'L’attribution n’a pas pu être changée. Vérifiez votre connexion puis réessayez.',
  statusLabel: (businessName: string) => `Statut de ${businessName}`,
  selectAll: 'Sélectionner les prospects de la page',
  selectOne: (businessName: string) => `Sélectionner ${businessName}`,
  selected: (count: number) => (count === 1 ? '1 sélectionné' : `${count} sélectionnés`),
  deleteSelection: 'Supprimer la sélection',
  clearSelection: 'Désélectionner',
  deleteOne: (businessName: string) => `Supprimer ${businessName}`,
  deleteTooltip: 'Supprimer',
  range: (first: number, last: number, total: number) => `${first} à ${last} sur ${total}`,
  previousPage: 'Page précédente',
  nextPage: 'Page suivante',
  showAll: 'Tout afficher',
  showPages: 'Afficher par pages',
  searchOnGoogle: (businessName: string) => `Voir ${businessName} sur Google Maps`,
  searchOnGoogleTooltip: 'Voir sur Google Maps',
  copyEmail: (email: string) => `Copier ${email}`,
  copyEmailTooltip: 'Copier l’email',
  emailCopied: 'Email copié',
  copyAddress: (address: string) => `Copier ${address}`,
  copyAddressTooltip: 'Copier l’adresse',
  addressCopied: 'Adresse copiée',
  noAddress: 'Aucune adresse',
  copiedTooltip: 'Copié',
  noPhone: 'Aucun téléphone',
  noEmail: 'Aucun email',
  statusFailed: 'Le statut n’a pas pu être changé. Vérifiez votre connexion puis réessayez.',
  emptyTitle: 'Aucun prospect pour l’instant',
  emptyDescription: 'Ajoutez le premier restaurant à démarcher.',
  noMatchTitle: 'Aucun prospect ne correspond',
  noMatchDescription: 'Essayez un autre mot, un autre statut ou un autre arrondissement.',
  clearFilters: 'Effacer la recherche',
  loadFailed: 'Les prospects n’ont pas pu être chargés.',
  retry: 'Réessayer',
}

export const prospectPanel = {
  scrollLabel: 'Fiche du prospect',
  addTitle: 'Ajouter un prospect',
  editTitle: 'Modifier le prospect',
  description: 'Seul le nom du restaurant est obligatoire',
  close: 'Fermer',
  insights: {
    web_need: 'Besoin web',
    pitch_reason: 'Pourquoi ça peut l’intéresser',
    approach: 'Angle d’approche',
  },
  optional: 'facultatif',
  fields: {
    business_name: 'Nom du restaurant',
    phone: 'Téléphone',
    email: 'Email',
    status: 'Statut',
    score: 'Score sur 100',
  },
  placeholders: {
    phone: '01 23 45 67 89',
    email: 'contact@restaurant.fr',
    score: '0 à 100',
  },
  businessNameRequired: 'Entrez le nom du restaurant',
  emailInvalid: 'Entrez une adresse email complète, par exemple contact@restaurant.fr',
  scoreInvalid: 'Entrez un nombre entier entre 0 et 100',
  cancel: 'Annuler',
  submitAdd: 'Ajouter le prospect',
  submitEdit: 'Enregistrer',
  saving: 'Enregistrement',
  saveFailed: 'L’enregistrement a échoué. Vérifiez votre connexion puis réessayez.',
}

export const adminNav = {
  label: 'Sections du dashboard',
  prospects: 'Prospects',
  history: 'Historique',
}

export const historyScreen = {
  title: 'Historique',
  description: 'Chaque ajout, modification et suppression, du plus récent au plus ancien',
  columns: { date: 'Date', actor: 'Par', business: 'Restaurant', change: 'Changement' },
  created: 'Ajouté',
  deleted: 'Supprimé',
  unknownActor: 'Inconnu',
  empty: 'Aucun',
  emptyTitle: 'Aucun ajout ni modification pour l’instant',
  emptyDescription: 'Chaque changement sur un prospect apparaîtra ici, avec son auteur.',
  backToProspects: 'Voir les prospects',
  loadFailed: 'L’historique n’a pas pu être chargé.',
  retry: 'Réessayer',
}

export const deleteDialog = {
  close: 'Fermer',
  title: (count: number) =>
    count === 1 ? 'Supprimer le prospect' : `Supprimer ${count} prospects`,
  description: (names: string[]) =>
    names.length === 1
      ? `Le prospect « ${names[0]} » sera supprimé.`
      : `Les ${names.length} prospects sélectionnés seront supprimés.`,
  cancel: 'Annuler',
  submit: 'Supprimer',
  deleting: 'Suppression',
  failed: 'La suppression a échoué. Vérifiez votre connexion puis réessayez.',
}

export const importDialog = {
  scrollLabel: 'Aperçu de l’import',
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
  columnsTitle: 'Colonnes du fichier',
  columns: { file: 'Dans le fichier', example: 'Exemple', dashboard: 'Dans le dashboard' },
  ignore: 'Ne pas importer',
  noNameColumn: 'Choisissez la colonne qui contient le nom du restaurant.',
  duplicateRule: 'Un restaurant déjà dans la liste sous le même nom n’est pas importé une 2e fois.',
  cancel: 'Annuler',
  submit: (count: number) => (count === 1 ? 'Importer 1 prospect' : `Importer ${count} prospects`),
  nothingToImport: 'Aucun prospect à importer',
  importing: 'Import en cours',
  failed:
    'L’import a échoué et aucun prospect n’a été ajouté. Vérifiez votre connexion puis réessayez.',
  doneTitle: (count: number) =>
    count === 1 ? '1 prospect importé' : `${count} prospects importés`,
  doneDescription: 'Ils sont dans la liste, rangés par ordre alphabétique.',
}

export const importFieldLabels: Record<ImportField, string> = {
  business_name: 'Nom du restaurant',
  phone: 'Téléphone',
  email: 'Email',
  status: 'Statut',
}

export const statusLabels: Record<ProspectStatus, string> = {
  to_contact: 'À contacter',
  contacted: 'Contacté',
  client: 'Client',
}

export const statusOrder: ProspectStatus[] = ['to_contact', 'contacted', 'client']
