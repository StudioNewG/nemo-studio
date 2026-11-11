# Dépendances

On n'installe une dépendance que lorsque le ticket en cours l'exige, jamais « pour plus tard ».

## La règle

- Avant d'installer, vérifier qu'aucune dépendance existante ni l'API standard (plateforme web, Node) ne couvre déjà le besoin.
- Toute nouvelle dépendance, de production ou de dev, s'ajoute d'abord dans `docs/DEPENDENCIES.md` (nom, type prod ou dev, raison, ticket, date), puis s'installe. Un hook bloque l'installation d'un paquet absent de ce fichier.
- Une nouvelle dépendance de production est une décision structurante, elle attend l'accord de l'utilisateur.
- Une dépendance devenue inutile se retire dans le même commit que le code qui ne l'utilise plus, avec sa ligne dans `docs/DEPENDENCIES.md`.

## Déclencheurs, pour la stack par défaut

| Besoin réel | Dépendance |
|---|---|
| Une 2e page ou une URL partageable | react-router |
| Le 1er appel à une API serveur | @tanstack/react-query, zod |
| Le 1er composant UI au-delà du HTML stylé | shadcn (init, puis composant par composant), lucide-react |
| Le 1er formulaire avec validation | zod (et react-hook-form au-delà de 3 champs) |
| Le 1er composant testé en interaction | @testing-library/react, @testing-library/user-event, jsdom |
| Le 1er ticket [E2E] | @playwright/test |
| La 1re donnée persistée côté API | driver ou ORM, après un ADR dans `docs/adr/` |
| La 1re route protégée | la solution d'auth retenue dans un ADR |
