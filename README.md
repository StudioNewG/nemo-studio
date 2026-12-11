# Nemo Studio

Le site vitrine de l'agence Nemo Studio et son dashboard de prospects (`/admin`), en React, TypeScript, Vite et Tailwind, hébergés sur Vercel.

## Prérequis

- Node 24 (la version est dans `.nvmrc`, `nvm use` la sélectionne)
- pnpm 10, activé par `corepack enable`
- Un accès en écriture au repo `StudioNewG/nemo-studio`

## Installer le projet

```bash
git clone https://github.com/StudioNewG/nemo-studio.git
cd nemo-studio
pnpm install
pnpm setup:env
```

`pnpm setup:env` crée le fichier `.env` à partir de `.env.example`, avec l'URL et la clé publiable Supabase. Si un `.env` existe déjà, la commande n'y touche pas.

## Lancer le site en local

```bash
pnpm dev
```

Le site s'ouvre sur http://localhost:5173 et le dashboard sur http://localhost:5173/admin. On s'y connecte avec le compte partagé de l'équipe. Demandez l'email et le mot de passe à Nico, ils ne sont pas dans le repo.

> **Attention, le local utilise la vraie base.** Il n'y a pas de base de test. Un prospect ajouté, modifié ou supprimé en local l'est aussi pour toute l'équipe.

Le formulaire de contact de la vitrine ne marche pas avec `pnpm dev`, qui ne sert pas la fonction `api/`. Il demande aussi des clés Resend et Upstash qui restent hors du repo.

## Vérifier avant de pousser

```bash
pnpm typecheck
pnpm lint
pnpm test
```

Les tests de bout en bout se lancent avec `pnpm test:e2e`, qui construit le site avant de le tester. La première fois, installez le navigateur avec `pnpm exec playwright install chromium`.

## Mettre en ligne

On travaille directement sur `main`, sans branche ni pull request. Chaque push sur `main` est déployé automatiquement par Vercel sur https://studionewg-nemo-studio.vercel.app, en une à deux minutes. Ne poussez donc que du code qui passe les trois vérifications ci-dessus. Le repo est public, Vercel déploie donc les commits de toute l'équipe, sans compte Vercel payant.

Si un commit ajoute une migration dans `supabase/migrations/`, elle doit aussi être appliquée sur la base Supabase, sinon le dashboard en ligne tombe en erreur.

## Où trouver quoi

- `src/components/pages/Admin/`, les écrans du dashboard
- `src/data/admin.ts`, tous les textes du dashboard
- `src/types/apiContract.ts`, la forme des données partagées avec Supabase
- `supabase/migrations/`, le schéma de la base et ses règles d'accès
- `.claude/rules/`, les conventions de code
- `CLAUDE.md`, le contexte complet du projet
