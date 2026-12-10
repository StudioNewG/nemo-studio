# Dépendances

Chaque paquet installé dans ce repo a sa ligne ici, ajoutée avant son installation. Le hook de dev-flow bloque l'installation d'un paquet absent de cette liste. Règles complètes dans `.claude/rules/dependances.md`.

| Paquet                             | Type | Raison                                                                                  | Ticket           | Date       |
| ---------------------------------- | ---- | --------------------------------------------------------------------------------------- | ---------------- | ---------- |
| react                              | prod | Bibliothèque d'interface                                                                | Setup            | 2026-11-11 |
| react-dom                          | prod | Rendu de React dans le navigateur et pré-rendu HTML                                     | Setup            | 2026-11-11 |
| react-router                       | prod | Routage des pages et prérendu statique (ADR 0001)                                       | Setup            | 2026-11-11 |
| vite                               | dev  | Serveur de dev et bundler                                                               | Setup            | 2026-11-11 |
| @vitejs/plugin-react               | dev  | Plugin React de Vite (Fast Refresh), gabarit react-ts                                   | Setup            | 2026-11-11 |
| typescript                         | dev  | Typage strict                                                                           | Setup            | 2026-11-11 |
| @types/node                        | dev  | Types Node pour la config et la fonction serveur                                        | Setup            | 2026-11-11 |
| @types/react                       | dev  | Types React                                                                             | Setup            | 2026-11-11 |
| @types/react-dom                   | dev  | Types React DOM                                                                         | Setup            | 2026-11-11 |
| tailwindcss                        | dev  | Styles utilitaires et tokens de la maquette                                             | Setup            | 2026-11-11 |
| @tailwindcss/vite                  | dev  | Intégration de Tailwind v4 dans Vite                                                    | Setup            | 2026-11-11 |
| eslint                             | dev  | Lint                                                                                    | Setup            | 2026-11-11 |
| @eslint/js                         | dev  | Règles ESLint recommandées                                                              | Setup            | 2026-11-11 |
| typescript-eslint                  | dev  | Lint du TypeScript                                                                      | Setup            | 2026-11-11 |
| eslint-plugin-react-hooks          | dev  | Règles des hooks React                                                                  | Setup            | 2026-11-11 |
| globals                            | dev  | Variables globales navigateur et Node pour ESLint                                       | Setup            | 2026-11-11 |
| prettier                           | dev  | Formatage                                                                               | Setup            | 2026-11-11 |
| vitest                             | dev  | Tests unitaires                                                                         | Setup            | 2026-11-11 |
| @base-ui/react                     | prod | Primitives des composants shadcn (base Base UI)                                         | 01 Design system | 2026-11-11 |
| class-variance-authority           | prod | Variantes des composants shadcn                                                         | 01 Design system | 2026-11-11 |
| cn                                 | prod | Helper cn() de fusion des classes Tailwind (shadcn)                                     | 01 Design system | 2026-11-11 |
| lucide-react                       | prod | Icônes de l'interface (rule icones.md)                                                  | 01 Design system | 2026-11-11 |
| @fontsource-variable/space-grotesk | prod | Police des titres, auto-hébergée                                                        | 01 Design system | 2026-11-11 |
| @fontsource-variable/inter         | prod | Police du texte, auto-hébergée                                                          | 01 Design system | 2026-11-11 |
| @fontsource-variable/geist-mono    | prod | Police des petits labels, auto-hébergée                                                 | 01 Design system | 2026-11-11 |
| @playwright/test                   | dev  | Tests end-to-end des parcours de la page 02 · Flows                                     | 02 Home          | 2026-11-11 |
| zod                                | prod | Schéma de validation du formulaire, partagé client et serveur                           | 03 Contact       | 2026-11-11 |
| react-hook-form                    | prod | Formulaire de contact de 5 champs                                                       | 03 Contact       | 2026-11-11 |
| @hookform/resolvers                | prod | Branche le schéma Zod sur react-hook-form                                               | 03 Contact       | 2026-11-11 |
| @tanstack/react-query              | prod | État de l'envoi du formulaire (en cours, succès, erreur)                                | 03 Contact       | 2026-11-11 |
| resend                             | prod | Envoi de l'email du formulaire à Nico                                                   | 03 Contact       | 2026-11-11 |
| @upstash/ratelimit                 | prod | Limite de 5 envois par heure et par adresse IP                                          | 03 Contact       | 2026-11-11 |
| @upstash/redis                     | prod | Stockage du compteur de la limite d'envois                                              | 03 Contact       | 2026-11-11 |
| motion                             | prod | Animations des scènes des pages d'offre (étapes, réordonnancement, effets 3D au survol) | Scènes animées   | 2026-11-12 |
| @supabase/supabase-js              | prod | Base des prospects et connexion par lien email du dashboard admin (ADR 0002)            | Dashboard admin  | 2026-12-10 |
