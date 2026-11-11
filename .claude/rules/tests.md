# Stratégie de tests

Quel test écrire pour quel comportement. La façon d'écrire un test (Arrange, Act, Assert, nommage) est dans `tests-arrange-act-assert.md`.

## Principe

On teste des **comportements**, jamais des fonctions. Une fonction peut porter plusieurs comportements qui méritent chacun un test, et 10 petites fonctions internes peuvent servir un seul comportement qui ne mérite qu'un test. Chaque critère d'acceptation du ticket est couvert par au moins un test ou une vérification manuelle.

## Le tri d'une règle en 3 états

| État | Quand | Ce qu'on écrit |
|---|---|---|
| 🟢 Unitaire | La règle porte sur **notre code**. Ses dépendances externes peuvent être mockées sans rien perdre | Test unitaire automatisé, écrit avant le code |
| 🟠 Mixte | Notre code consomme une **forme** venant d'une dépendance (erreur d'une lib, réponse d'une API) qu'aucun test ne confirme encore | Test unitaire sur notre tranche, plus une vérification manuelle qui confirme la forme réelle |
| 🔴 Smoke | La règle porte sur le **branchement réel** d'une dépendance (cookie posé, email envoyé, contrainte de base) | Vérification manuelle, faite par l'utilisateur après l'implémentation |

Le critère qui tranche est une question. Si je mocke la dépendance, est-ce que le test vérifie encore ce que la règle exige ? Oui donne 🟢. Non, parce que tout l'intérêt est dans le comportement réel, donne 🔴. Oui pour notre part mais la forme mockée est une supposition donne 🟠.

Une forme mockée se constate à la source (types de la lib, documentation, appel réel isolé), elle ne se devine jamais. Un mock inventé rend le test vert sur une fiction.

## Frontend

- La logique vit dans `logic/`, en fonctions pures, testées avec Vitest sans rendu. C'est le test par défaut.
- Avant de rendre un composant pour le tester, se demander si la logique peut sortir dans une fonction pure. Si oui, l'extraire et la tester sans rendu.
- Un test de composant (React Testing Library) est l'exception. Il se justifie pour un comportement inséparable du rendu (focus piégé, glisser-déposer) ou le câblage d'un flux hors parcours critique. Assertions par rôle et par texte, jamais par classe CSS ni état interne.
- Ne pas tester ce qu'une librairie garantit (comportement des composants shadcn et Base UI, primitives Zod, react-hook-form), ni le rendu statique et les constantes.

## Backend

- Les services se testent en unitaire, le repository remplacé par un faux injecté.
- Le branchement réel (routeur, middlewares, validation, session, base) se vérifie en smoke, ou en test d'intégration contre une vraie base quand le projet en a une de test. Jamais en mockant la base dans un test d'intégration.

## End-to-end

- Chaque journey du board a un ticket [E2E]. Il se couvre avec Playwright, sur le vrai front et le vrai back, en suivant le parcours décrit par le journey.
- Un test e2e couvre le **chemin principal** du journey et au plus 1 ou 2 cas d'erreur visibles par l'utilisateur. Les variantes de règles métier restent en unitaire.
- Les tests e2e vivent dans `e2e/` à la racine du repo front (ou de l'app web en monorepo), jamais colocalisés.

## Emplacement

Tests unitaires et de composant colocalisés à côté du fichier testé, tests e2e dans `e2e/`.

Une vérification manuelle tient en une ligne (précondition, action, résultat attendu) dans la description de la PR et le commentaire Notion du ticket. Ni l'inventaire du tri ni ces vérifications ne s'écrivent dans un fichier du repo. Pas de dossier `testing/`.
