# Simplicité et réutilisation

Le code le plus simple qui satisfait les critères d'acceptation du ticket. Rien pour un besoin futur hypothétique.

## Réutiliser avant de créer

Avant d'écrire un composant, un hook, une fonction de `logic/` ou `services/`, un schéma Zod ou un appel API, chercher s'il existe déjà (`Grep` sur le nom métier, lecture du dossier du domaine, de `components/ui/` et du contrat d'API). Si un élément proche existe, l'étendre ou le paramétrer plutôt que d'en écrire un second.

## Factoriser au bon moment

- Deux occurrences d'un même code ne justifient pas encore une abstraction. À la troisième, on factorise.
- On factorise ce qui change pour la même raison. Deux blocs qui se ressemblent mais évolueront séparément restent séparés.
- Une abstraction (interface, factory, couche générique) ne se crée que si au moins 2 implémentations réelles existent aujourd'hui, ou si une rule d'architecture l'exige (le port d'un repository, par exemple).

## Ce qui ne s'écrit pas

- Un paramètre, une option ou une branche qu'aucun critère d'acceptation n'utilise
- Un wrapper qui ne fait que renommer une fonction ou un composant existant
- Du code commenté ou mort laissé « au cas où »
- Une gestion d'erreur générique qui avale l'erreur au lieu de la remonter

## Passe de simplification

Avant de considérer un ticket terminé, relire son diff complet et, dans cet ordre, supprimer ce qui ne sert aucun critère, fusionner ce qui fait doublon avec l'existant, puis renommer ce qui ne dit pas ce qu'il contient. Relancer les vérifications après chaque modification.
