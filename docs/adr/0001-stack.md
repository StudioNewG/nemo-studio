# 0001 · Stack du site vitrine

Date : 2026-11-11 · Statut : accepté

## Contexte

Site vitrine de Nemo Studio, en un seul repo front : une Home en page unique, une page Automatisation et des Mentions légales, en desktop et mobile. Tous les contenus sont fixes dans le code, sans back-office. Les visiteurs arrivent aussi par Google et par les assistants IA, donc chaque page doit être servie en HTML complet. La seule action serveur est le formulaire de contact, présent sur la Home et sur la page Automatisation. Il envoie un email à Nico, avec un champ piège anti-spam et une limite de 5 envois par heure et par adresse IP. Socle de départ, dev-flow (React, TypeScript strict, Vite, Tailwind, Vitest, pnpm), hébergement Vercel.

## Décision

- **Front.** React 19, TypeScript strict (`noUncheckedIndexedAccess`), Vite, Tailwind v4, pnpm. ESLint en flat config, Prettier.
- **Pages.** React Router 8 en routeur de données, et prérendu câblé comme le décrit `references/prerendu.md` du skill `dev-flow:setup-project`, sans autre dépendance. Les 8 endroits :
  - `index.html` porte les repères `<!--app-head-->` et `<!--app-html-->`, sans `<title>` en dur.
  - `src/App.tsx` exporte les routes, avec une route `*` pour la page introuvable.
  - `src/main.tsx` reprend le HTML prérendu (`hydrateRoot`) quand la page porte ses données d'hydratation, et le rend (`createRoot`) sinon.
  - `src/prerender.tsx` rend chaque adresse de `pagePaths`, plus `404.html` non hydraté. La logique d'assemblage vit dans `src/logic/prerender/`.
  - `scripts/prerender.ts` écrit les fichiers dans `dist/` et vérifie que chaque fichier cité par une page existe.
  - `package.json` enchaîne `tsc -b`, `vite build`, `vite build --ssr src/prerender.tsx --outDir dist-ssr` et `node scripts/prerender.ts`.
  - `vite.config.ts` fait répondre `404.html` avec le statut 404 par la préversion.
  - `vercel.json` règle `cleanUrls: true` et `trailingSlash: false`, sans réécriture vers `index.html`.
- **Référencement.** Rule `seo.md`. Le composant `Seo`, `sitemap.xml`, `robots.txt` et `llms.txt` arrivent avec la Home, la première page qui a du contenu.
- **Domaine de production.** Pas encore choisi. Il s'écrira une seule fois dans `src/data/`, avec une valeur provisoire d'ici là.
- **Serveur.** Une fonction Vercel en Node, `api/contact.ts`. Validation Zod partagée entre le client et le serveur, envoi de l'email par Resend, limite d'envois par Upstash Redis : 5 par heure et par adresse IP, et 50 par jour pour tout le site, contre un robot qui change d'adresse (décision de Nicolas, 2026-11-11). Resend et Upstash sont installés depuis le Marketplace Vercel, qui fournit leurs variables d'environnement.
- **Tests.** Vitest pour la logique, Playwright pour un test par parcours de la maquette et pour `e2e/seo.spec.ts`.
- **Organisation.** Un seul repo, structure de `architecture-frontend.md`, avec `src/prerender.tsx` en second point d'entrée comme le prévoit `seo.md`.

## Conséquences

- Pages lisibles par les moteurs de recherche et les assistants IA sans serveur de rendu. Le site reste statique, plus une seule fonction.
- Une page ajoutée s'inscrit dans `pagePaths` de `src/prerender.tsx`, dans le même commit que sa route.
- Tant qu'aucun domaine n'est vérifié dans Resend, l'email part de `onboarding@resend.dev` et ne peut être envoyé qu'à l'adresse du compte Resend. Le jour où le domaine existe, on le vérifie par DNS dans Resend et on change `CONTACT_FROM_EMAIL` et `CONTACT_TO_EMAIL`, sans toucher au code.
- Adresse canonique et sitemap restent provisoires jusqu'au choix du domaine. `dev-flow:check-seo` le signalera.

## Alternatives écartées

- **React Router en mode framework.** Prérendu fourni, mais s'écarte de `prerendu.md` et de `seo.md` (point d'entrée, plugin de build), et ajoute `@react-router/dev`.
- **Vite en SPA sans prérendu.** Une seule page HTML vide pour toutes les routes, mauvais pour le référencement.
- **Next.js.** Sort du socle dev-flow, inutile pour 3 pages statiques et une fonction.
- **SMTP d'une boîte existante** à la place de Resend. Plus fragile, et les emails finissent plus souvent en spam.
- **Règle de limitation du pare-feu Vercel** à la place d'Upstash. Pas de code, mais impossible à tester dans le projet.
