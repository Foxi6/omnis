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
404.html              Page introuvable
assets/css/           omnis.css (identité commune) + une feuille par page
assets/js/            data.js (collections), livre.js (livres), mouvement.js (animation d'ouverture), pages.js (texte imprimé des livres), site.js (navigation, recherche)…
assets/img/           Images (temple, intérieur, logos)
assets/fonts/         Cinzel et Inter (auto-hébergées, licence OFL)
themes/               Feuilles de style propres à chaque catégorie (voir themes/README.md)
tests/                Tests de la logique (données, recherche)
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

Les livres se rangent automatiquement : livres décoratifs ajoutés pour remplir les
étagères, nouvelles étagères créées si besoin, disposition adaptée au mobile.

## Personnaliser une catégorie

Voir [`themes/README.md`](themes/README.md) : couleurs dans `data.js`, feuille
`themes/<slug>.css` chargée automatiquement, ciblage par `body[data-category]`.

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
