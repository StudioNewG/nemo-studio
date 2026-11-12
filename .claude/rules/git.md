# Git

## Branches

- Décision de l'utilisateur du 2026-11-12 : sur ce repo, tout se fait directement sur `main`, sans branche ni PR. `main` part en production à chaque push (Vercel).
- `dev` n'est plus utilisée.

## Commits

- Conventional Commits (`feat(scope): …`, `fix(scope): …`, `test(scope): …`, `refactor(scope): …`, `chore(scope): …`), message en français, à l'impératif.
- Un commit = un changement cohérent qui laisse typecheck, lint et tests au vert. Seule exception, le commit de travail en cours d'un ticket passé en Blocked (`chore(<ID>): travail en cours, ticket bloqué`), jamais poussé.
- Pas de commit sans autorisation de l'utilisateur. Le mode enchaîné de `backlog-to-dev` vaut autorisation de commit, push et ouverture de PR pour les tickets de la session, et rien d'autre.

## Merge

- Jamais de merge sans l'accord explicite de l'utilisateur, donné pour cette PR précise. Une autorisation de merge ne vaut jamais pour la PR suivante.
- Le merge passe uniquement par le skill `merge-pr`, lancé par l'utilisateur.
- Jamais de `--force`, de `--no-verify`, ni de réécriture d'un historique déjà poussé.
