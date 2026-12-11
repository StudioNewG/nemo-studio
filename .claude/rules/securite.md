# Sécurité

Les règles qui empêchent les failles les plus courantes (OWASP Top 10). Un manquement est toujours un défaut bloquant en revue.

## Entrées

- Toute donnée qui entre dans le système (body, params, query, headers, réponse d'une API tierce) est validée par un schéma Zod à la frontière, avant d'atteindre un service.
- Aucune requête de base construite par concaténation de chaînes. Toujours les paramètres de l'ORM ou du driver.
- Aucun HTML injecté depuis une donnée utilisateur (`dangerouslySetInnerHTML`, `v-html`) sans assainissement explicite.

## Accès

- L'autorisation se vérifie côté serveur, sur chaque route qui en a besoin. Masquer un bouton côté front n'est pas une protection.
- Une route qui lit ou modifie une ressource vérifie que l'utilisateur a le droit sur **cette** ressource, pas seulement qu'il est connecté.

## Secrets et données sensibles

- Aucun secret dans le code ni dans un fichier commité. Les secrets passent par les variables d'environnement, documentées dans `.env.example` sans valeur réelle. Seule exception, l'URL et la clé publiable Supabase, publiques par conception (décision de l'utilisateur du 2026-12-11).
- Aucun mot de passe, token, cookie de session ni donnée personnelle dans un log ou un message d'erreur renvoyé au client.
- Les erreurs internes (ORM, lib, stack trace) ne sortent jamais telles quelles vers le client. Elles sont ré-emballées en erreur métier avec un code du contrat d'API.

## Dépendances

- Une dépendance n'est ajoutée qu'en suivant `dependances.md`. Préférer une lib maintenue et largement utilisée à une lib confidentielle.
