# Nemo Studio

Site vitrine de l'agence Nemo Studio (création de sites web et automatisation IA), destiné aux commerçants, artisans et petites entreprises, en React 19, TypeScript strict, Vite, React Router 8 avec prérendu statique, Tailwind v4, hébergé sur Vercel avec une seule fonction serveur pour le formulaire de contact.

## Sources de vérité

- Maquette Figma, https://www.figma.com/design/9f3iOtk8SOB45Vzaf9aoWP. Pages `00 · Cover` (brief), `01 · Design system`, `02 · Flows` (parcours), puis un écran par page (`10 · Home`, `20 · Contact`, `30 · Mentions légales`, `50 · Sites web`, `60 · Services IA`), chacun avec son frame `Notes / …` qui porte les règles. Les pages qui commencent par `_` sont ignorées
- Pas de board Notion sur ce projet
- Contrat d'API dans le code, `src/types/apiContract.ts`, créé avec le formulaire de contact
- Conventions de code dans `.claude/rules/`
- Décisions d'architecture dans `docs/adr/`, dépendances et leur raison d'être dans `docs/DEPENDENCIES.md`

## Commandes

- `pnpm setup:env`, crée `.env` à partir de `.env.example` (sans écraser un `.env` existant), de quoi lancer le dashboard en local
- `pnpm dev`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm test`
- `pnpm build`
- `pnpm preview`, sert `dist/` avec la page 404 au bon statut
- `pnpm test:e2e`, les tests Playwright sur le site prérendu

## Workflow

Pas de `.claude/workflow.json` ni de `backlog-to-dev` : le travail suit les étapes données par l'utilisateur (design system, Home, formulaire de contact, Mentions légales, Automatisation, puis `dev-flow:check-seo`). Depuis le 2026-11-12, tout se fait directement sur `main`, sans branche ni PR (décision de l'utilisateur), `main` étant déployée en production par Vercel. Chaque commit attend l'accord de l'utilisateur, et ce qui ne se vérifie qu'à la main se liste dans le compte rendu de l'étape. Toute modification de code respecte `.claude/rules/` et se termine par typecheck, lint et tests au vert.

## Spécificités du projet

- **Textes.** Repris de la maquette tels quels, rangés dans `src/data/`. Ce qui est noté « À confirmer par Nico » dans les notes Figma garde la valeur de la maquette comme valeur provisoire.
- **Pages.** Depuis le 2026-11-16, seulement l'accueil (`/`, une reprise de cuberto.com en tons clairs depuis le 2026-11-17 : grand titre, bloc « Un seul projet à la fois. Le vôtre. », logos clients, réalisations, services (liste `service-list` de la boutique nemo-components, copiée dans `src/components/ui/`), « Comment nous travaillons » en cartes empilées façon mowa.studio, témoignages, puis le pied de page façon noth.in ; logos, projets et témoignages sont fictifs et marqués « Exemple » ; l'intro du cheval et le drap sont retirés, ils restent dans l'historique git) et les Mentions légales. `/sites-web`, `/services-ia` et `/automatisation` redirigent temporairement vers `/` (`vercel.json`). Le formulaire de contact (`ContactSection` et `api/contact.ts`) reste en place, sans page qui l'affiche.
- **Dashboard admin** (`/admin`, ADR 0002). Liste partagée des restaurants à démarcher pour Nico et 2 collègues, réduite au nom, au téléphone, à l'email et au statut (À contacter, Contacté, Client), avec import CSV, suppression et onglet Historique (journal écrit par un déclencheur Postgres), sur Supabase (base et connexion par email et mot de passe, un compte partagé par l’équipe depuis le 2026-12-10), accès réservé aux emails de `team_members` par RLS. Page privée, `noindex`, chargée à part de la vitrine.
- **Aucun prix affiché**, chaque projet reçoit un devis. Le composant `Card/Pricing` du design system n'est pas codé.
- **Prérendu** (ADR 0001, `seo.md`). `src/App.tsx` exporte les routes, `src/main.tsx` reprend le HTML, `src/prerender.tsx` rend chaque page au build et `scripts/prerender.ts` écrit les fichiers dans `dist/`. Une nouvelle page s'ajoute à `pagePaths` de `src/prerender.tsx` dans le commit de sa route. La page d'un écran est `src/components/pages/<Écran>/<Écran>Page.tsx`.
- **Domaine de production pas encore choisi.** Il s'écrira une seule fois dans `src/data/`, avec une valeur provisoire d'ici là. Tant qu'aucun domaine n'est vérifié dans Resend, l'email du formulaire part de `onboarding@resend.dev` vers l'adresse du compte Resend.
- **Serveur.** Une seule fonction Vercel, `api/contact.ts` à la racine du repo. Elle revalide avec le même schéma Zod que le client, puis envoie l'email via Resend. Rien n'est stocké, sauf le compteur anti-spam dans Upstash Redis. Sa logique testable vit dans `api/_contact/` (le `_` l'exclut des fonctions). Vercel compile `api/` fichier par fichier sans résoudre l'alias `@/` : les modules de `src/` qu'elle importe (`src/logic/contact/`, `src/types/apiContract.ts`) s'importent entre eux en relatif, avec l'extension `.js`, par exception à `imports-frontend.md`.
- **Tester l'envoi en local.** `pnpm dev` ne sert pas `api/`. Avec le projet relié à Vercel, `vercel dev` sert le site et la fonction avec les variables de `.env`. Les tests Playwright simulent la réponse de l'API pour ne pas envoyer de vrais emails.
- **Tests.** Pas de dossier `testing/`, ni inventaire, ni fichier de smoke : ce qui ne se vérifie qu'à la main tient en une courte liste dans le compte rendu de l'étape. Tests unitaires écrits avant le code, à côté du fichier testé. Un test Playwright par parcours de la page `02 · Flows`, dans `e2e/`.
