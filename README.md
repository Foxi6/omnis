# OMNIS — bibliothèque numérique universelle

Site vitrine et bibliothèque immersive d'OMNIS : on entre dans un temple du savoir,
on découvre une grande bibliothèque antique et on ouvre les livres-collections.

**Étape 1** : page d'accueil, identité visuelle, bibliothèque et rayonnages,
animation d'ouverture des livres, gabarit de page catégorie.

## Structure

```
index.html            Accueil (le Parthénon) + transition des portes
bibliotheque.html     Bibliothèque principale (rayonnages)
categorie.html        Gabarit commun des catégories (?c=<slug>)
sources.html          Sources et crédits d'une collection (?c=<slug>) : sites consultés, auteurs des photos
404.html              Page introuvable
assets/css/           omnis.css (identité commune) + une feuille par page ; encyclopedie.css (gabarit de collection)
assets/js/            data.js (collections), livre.js (livres), mouvement.js (animation d'ouverture), pages.js (texte imprimé des livres), site.js (navigation, recherche), credits.js + sources.js (page Sources et crédits)…
assets/js/gabarits/   Gabarits de collection : encyclopedie.js (trois colonnes : sommaire, contenu, lecture), lecture.js (colonne de droite), catalogue.js, routage.js (ancres)
assets/js/composants/ Briques des gabarits : galerie, fiche technique, filtres, jauges, photos, collections voisines
assets/data/<slug>/   Données d'une collection à gabarit (Moto : chapitres, articles, modèles, fiches, photos)
assets/img/           Images (temple, intérieur, logos) ; assets/img/moto/ : photos Wikimedia Commons ; assets/img/pieds/ : logo du bandeau bas de chaque collection
assets/fonts/         Cinzel et Inter (auto-hébergées, licence OFL)
themes/               Feuilles de style propres à chaque catégorie (voir themes/README.md)
tests/                Tests de la logique (données, recherche, livre, filtres, jauges, fiches)
```

Aucune dépendance, aucune compilation : ce sont des fichiers statiques.

## Modifier les collections

Tout se passe dans **`assets/js/data.js`**. Les quatre collections sont : Moto, Avion,
Équipement militaire et armes, Instruments de musique. Leurs rubriques et contenus sont
encore des **exemples** (`CONTENUS_EXEMPLES = true` affiche « en préparation » sur les
pages). Pour chaque catégorie : titre, couleur du cuir, icône, étagère et position dans
la bibliothèque, rubriques et contenus.

- Ajouter une catégorie : copier un bloc existant, changer le `slug` et les textes.
- Icônes disponibles : `moto`, `avion`, `casque`, `lyre`, `sablier`, `atome`, `colonne`,
  `engrenage`, `globe`, `livre`, `boussole`, `flambeau`, `laurier` (voir `assets/js/icones.js`).
- Les titres longs passent à la ligne entre les mots sur la tranche du livre.
- Vérifier les données : `npm test` (ou `node --test tests/`).
- La collection **Moto** utilise le gabarit `encyclopedie` : ses chapitres, articles et
  modèles sont dans `assets/data/moto/` (voir ci-dessous). Ses rubriques du livre 3D et ses
  entrées de recherche en sont tirées automatiquement.

Les livres se rangent automatiquement : livres décoratifs ajoutés pour remplir les
étagères, nouvelles étagères créées si besoin, disposition adaptée au mobile.

## Collection Moto : chapitres, articles et catalogue

La page Moto est un beau livre : sommaire des cinq chapitres à gauche, contenu au centre
qui change sans quitter la page. Les vues suivent l'ancre de l'adresse (le bouton Retour
fonctionne) : `#chapitre-<id>`, `#<id-article>`, `#famille`, `#famille/<id-modèle>`.
Les fichiers de `assets/data/moto/` documentent chacun leurs champs en tête.

- **Chapitre ou article** : `chapitres.js` et `articles.js`. Un article garde
  `demo: true` tant qu'il n'est pas rédigé (marqué « démo » sur la page).
- **Catalogue BMW** : la liste validée des versions (2000 à aujourd'hui, une fiche par
  version et par génération) est dans [`docs/moto/bmw-versions.md`](docs/moto/bmw-versions.md).
  Les données sont rangées **un fichier par gamme** : `modeles/<gamme>.js`,
  `fiches/<gamme>.js` et `photos/<gamme>.js` (ex. `modeles/gs.js`), regroupés par
  `modeles.js`, `fiches-techniques.js` et `photos.js`.
- **Ajouter un modèle** au catalogue « Famille des motos » :
  1. `modeles/<gamme>.js` : un objet `{ id, nom, constructeur, type, gamme, generation,
     annees: { debut, fin }, miniature, vues }` (`fin: null` si la moto est toujours
     produite ; une version lancée avant 2000 est acceptée si elle était encore vendue en
     2000). Le constructeur, le type et la gamme doivent exister dans `constructeurs.js`,
     `types.js` et `gammes.js` (les filtres se mettent à jour seuls).
  2. Ses photos dans `photos/<gamme>.js` (ci-dessous), une clé par vue : `profil-gauche`,
     `profil-droit`, `avant`, `arriere`, `trois-quarts`. Seules les vues fournies sont
     affichées ; sans photo libre, une silhouette « Photo à venir » s'affiche.
  3. Sa fiche dans `fiches/<gamme>.js`, sous le même `id`.
  4. `npm test` : `validerCollection` signale un identifiant inconnu, une photo non déclarée, une fiche ou une source manquante.
- **Ajouter une gamme** : la déclarer dans `gammes.js` (`id`, `nom`, `description`), créer
  ses trois fichiers `modeles/`, `fiches/` et `photos/<gamme>.js`, puis les importer dans
  `modeles.js`, `fiches-techniques.js` et `photos.js`. Pour une **autre marque**, ajouter
  aussi le constructeur dans `constructeurs.js`.
- **Ajouter une photo** : choisir une photo sous licence libre (Wikimedia Commons), l'exporter
  en WebP sans métadonnées à 400, 800 et 1600 px de large, nommées
  `<fichier>-<largeur>.webp` (ex. `assets/img/moto/modeles/<id>/profil-gauche-800.webp`),
  puis la déclarer dans `photos/<gamme>.js` avec `fichier`, `largeurs`, `alt`, `auteur`,
  `licence`, `licenceUrl` et `source` (page Commons). Auteur et licence sont affichés
  sur la page « Sources et crédits » (lien discret en bas de la collection) : ils sont obligatoires.
- **Ajouter une fiche technique** : aucune valeur inventée. Chaque valeur vient d'une
  source citée (`sources`, avec la date du relevé `releve`) ; une valeur introuvable est
  omise et s'affiche « Non renseigné ». Les jauges situent chaque valeur entre la plus
  petite et la plus grande du catalogue ; les poids ne sont comparés qu'entre motos pesées
  de la même façon (`mesure`). « À retenir » (`aRetenir`) résume la moto en quelques phrases.
  Les sites cités apparaissent d'eux-mêmes sur la page « Sources et crédits », un par nom
  de domaine ; pour un nouveau site, ajouter son nom lisible dans `NOMS_SITES` (`credits.js`).

## Personnaliser une catégorie

Voir [`themes/README.md`](themes/README.md) : couleurs dans `data.js`, feuille
`themes/<slug>.css` chargée automatiquement, ciblage par `body[data-category]`, et
comment une autre collection adopte le gabarit `encyclopedie` de Moto.

## Remplacer les illustrations

Le hero et la bibliothèque utilisent `assets/img/temple-*.webp` et
`assets/img/interieur-*.webp` (originaux 1672 × 941, exportés en 1660 et 830 px de
large). Pour les remplacer, gardez **le même cadrage et les mêmes noms**. Si le cadrage
change, ajustez la position des lueurs (porte, braseros) dans `index.html`.

## Prévisualiser en local

Le site est servi sous `/omnis/` sur GitHub Pages ; toutes les URLs sont relatives.
N'importe quel serveur statique convient, par exemple :

```
npx serve .
```

## Accessibilité et performances

- Navigation complète au clavier (livres, recherche `Ctrl+K` ou `/`, menu mobile).
- Préférence « réduire les animations » respectée : navigation directe, sans transition.
- Chaque animation a une sortie de secours : la navigation a toujours lieu.
- L'ouverture des livres suit une seule ligne de temps (`assets/js/mouvement.js`) :
  les gestes se chevauchent, sans arrêt entre les étapes (vérifié par `npm test`).
- Les pages des livres ouverts sont composées à partir de `data.js` (`assets/js/pages.js`) :
  avant-propos, un chapitre par rubrique, sommaire et page de titre. Le texte est découpé
  ligne à ligne, calibré dans le navigateur sur la police réelle.
- Le passage des portes du temple se fait sans éclair : on avance dans la salle, qui
  devient le fond de la bibliothèque.
- Titres des livres en vrai texte ; contrastes conformes AA.
- Images WebP avec `srcset`, polices auto-hébergées (aucun appel à un service tiers).

## Sécurité

- Site 100 % statique : aucun secret, aucune clé d'API, aucun formulaire, aucun appel à un
  service tiers (polices et images hébergées avec le site).
- Politique de sécurité du contenu (CSP) dans chaque page : seuls les scripts, styles,
  images et polices du site lui-même sont chargés ; aucun script en ligne.
- Toutes les données affichées passent par `textContent` ou sont échappées ; les
  paramètres d'URL (`?c=`, `#ancre`) ne servent qu'à chercher dans `data.js`.
- `validerCategories` (`npm test`) refuse les identifiants, couleurs ou feuilles de
  thème qui pourraient injecter du code : lancer les tests après chaque modification
  de `data.js`.
- Ne jamais mettre de jeton, mot de passe ou fichier `.env` dans ce dépôt : il est public.

## Publication

Hébergé sur GitHub Pages depuis la branche `main` (racine du dépôt).
