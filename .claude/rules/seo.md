# Référencement et prérendu

Ce site doit être trouvé et compris par les moteurs de recherche, les aperçus de partage et les assistants IA. La plupart ne lancent pas le JavaScript. Ils ne lisent que le HTML que le serveur envoie.

## Chaque page arrive en HTML complet

- Le build écrit une page HTML par adresse, avec son contenu. Le navigateur la reprend ensuite par hydratation. Le câblage est consigné dans un ADR de `docs/adr/`.
- **Un composant ne lit ni `window`, ni `document`, ni l'heure pendant son rendu.** Le build n'a pas de navigateur, et un premier rendu différent du HTML reçu fait échouer la reprise. Ce que seul le navigateur connaît (heure, stockage, cookie, ancre de l'adresse) se lit après l'hydratation, par un hook bâti sur `useSyncExternalStore`. Le HTML prérendu affiche à la place une valeur toujours vraie.
- Une page nouvelle s'ajoute à la liste des pages que le build prérend, dans le même commit que sa route. Cette liste sert aussi au sitemap.
- Une adresse sans page reçoit `404.html` et le statut 404. Jamais de réécriture de toutes les adresses vers `index.html`.

## Ce que le prérendu change à l'architecture

Sur ces 3 points, cette rule l'emporte sur `architecture-frontend.md`.

- **`src/prerender.tsx`** est le second point d'entrée, appelé seulement par le build. Aucun composant ne l'importe. C'est le seul fichier admis à la racine de `src/` avec `main.tsx` et `App.tsx`.
- **`App.tsx`** exporte les routes. Les providers vivent dans l'élément de la route racine, parce que les mêmes routes servent au navigateur et au prérendu, chacun avec son routeur.
- **`main.tsx`** crée le routeur du navigateur à partir de ces routes, puis reprend le HTML prérendu de la page.

## Ce que chaque page porte

- Chaque page rend le composant `Seo` (`components/ui/Seo.tsx`), qui pose son titre, sa description, son adresse canonique, ses balises de partage et ses données structurées. React hisse `<title>`, `<meta>` et `<link>` dans `<head>`, aucune librairie n'est nécessaire.
- Ce que `Seo` affiche se calcule dans `logic/seo/`, à partir des données du site. Titres et descriptions sont du contenu, ils vivent dans `data/`.
- Un seul `<h1>` par page, puis des titres dans l'ordre. Un titre et une description propres à chaque page. La description vise 155 caractères au plus, au-delà Google la coupe dans ses résultats.
- L'adresse canonique est absolue, sur le domaine de production. Ce domaine s'écrit une seule fois, dans `data/`.
- Une image de partage par page, en 1200 × 630, dans `public/`.
- Toute image de contenu porte un `alt` qui la décrit.
- Un site en plusieurs langues déclare les versions de chaque page entre elles (`hreflang`), dans la page et dans le sitemap. Chaque version cite toutes les autres, sinon Google ignore la déclaration.

## Ce qui reste hors des moteurs

Une page incomplète (mentions légales sans SIRET, texte provisoire), une page sans intérêt dans les résultats (cookies, 404) et une langue pas encore relue portent `noindex` et restent hors du sitemap. Ce verdict se calcule à partir des données du site, il ne s'écrit pas en dur page par page. La page entre d'elle-même dans le sitemap le jour où ses données sont complètes.

## Données structurées

- En JSON-LD (schema.org), calculées dans `logic/seo/`.
- Elles ne disent que ce que la page affiche et que les données du site contiennent. Jamais de note ni d'avis (`aggregateRating`) sur l'entreprise elle-même, Google ne les retient pas quand une entreprise se note sur son propre site.
- Le JSON part dans une balise `<script>`. Il ne contient que du contenu du site, jamais une saisie de visiteur, et `<` y est échappé.

## Fichiers du site

- `sitemap.xml`, généré au build à partir de la liste des pages indexables. Pas de `<lastmod>`, la date du build n'est pas celle où le contenu a changé.
- `robots.txt`, dans `public/`, qui ouvre le site et annonce le sitemap.
- `llms.txt`, généré au build à partir des données du site. C'est la fiche en Markdown que lisent les assistants IA, une convention récente et pas une norme.

## Texte lisible sans mise en page

Deux textes voisins portés par des éléments en ligne (`span`, `a`, `button`) se séparent par `{' '}` dans le JSX. Un lecteur de texte brut ne met pas d'espace entre eux et lirait « Richelieu75001 ».

## Vérification

- `e2e/seo.spec.ts` lit ce que le serveur répond sans JavaScript et vérifie que le navigateur reprend chaque page sans erreur. Une page ajoutée s'y ajoute.
- Avant la mise en ligne, puis après tout changement de pages ou de textes, lancer `dev-flow:check-seo`.
