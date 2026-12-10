# 0002 · Dashboard admin des prospects

Date : 2026-12-10 · Statut : accepté

## Contexte

Nico et 2 collègues démarchent des commerces. Ils veulent une liste partagée de prospects, ajouter un commerce à la main et en importer depuis un fichier. Le site n'avait ni base de données ni connexion.

## Décision

- **Supabase** (choix de Nico, 2026-12-10) pour la base Postgres et la connexion par lien email. Le schéma vit dans `supabase/migrations/`.
- **Accès.** Seuls les emails de la table `team_members` lisent et écrivent, par des règles RLS. Le navigateur parle à Supabase avec la clé publiable, l'autorisation est vérifiée côté serveur par ces règles. Le lien crée le compte à la première connexion (`shouldCreateUser: true`), ce qui évite d'inviter chaque collègue : un compte hors de `team_members` ne voit rien. Ajouter un collègue revient à ajouter son email dans `team_members`.
- **Page `/admin`** dans le même repo, prérendue comme une coquille (`noindex`, hors du sitemap, `isPrivate` dans `data/pages.ts`). La session ne se lit qu'après l'hydratation.
- **Chargement à part.** La route `/admin` est en `lazy`, pour que la vitrine n'embarque ni Supabase ni le dashboard. `main.tsx` charge la route avant de reprendre le HTML.

## Conséquences

- Variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY` sur Vercel.
- Dans Supabase, l'adresse `/admin` du site doit figurer dans les adresses de redirection autorisées.

## Révision du 2026-12-10

Nico réduit le dashboard au nom du restaurant, au téléphone, à l'email et à trois statuts (À contacter, Contacté, Client), avec import d'un fichier CSV, suppression (un par un ou par sélection) et un onglet Historique. La migration 0003 restreint les statuts. La migration 0004 crée `prospect_events`, remplie par un déclencheur sur `prospects` (ajout, modification, suppression, avec l'email de l'auteur tiré du jeton), pour que le journal ne dépende pas du navigateur et ne puisse pas être réécrit : l'équipe le lit, personne ne l'écrit directement. Les autres colonnes restent en base, inutilisées, pour ne pas perdre les fiches déjà importées.

## Mise à jour du 2026-12-10, compte partagé

Nico trouve le lien par email trop lourd (Site URL à régler, 2 emails par heure avec l'envoi intégré de Supabase). La connexion passe à email et mot de passe, sur un seul compte partagé par l'équipe, créé à la main dans Supabase et inscrit dans `team_members`. Conséquence assumée : l'onglet Historique affiche l'email de ce compte pour toutes les actions, il ne dit plus qui a fait quoi.

## Mise à jour du 2026-12-10, attribution et score

Le compte partagé ne dit pas qui s'occupe d'un prospect. La migration 0006 crée `assignees` (nom, couleur), remplie avec Nico et 2 collègues, et `prospect_assignees` qui relie un prospect à une ou plusieurs personnes. Ajouter une personne revient à insérer une ligne dans `assignees`, sans écran de gestion. Le score sur 100 reprend la colonne `score` de la migration 0002, et le tableau se trie par score. L'historique ne journalise ni le score ni les attributions.
