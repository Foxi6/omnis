# Thèmes des catégories

Chaque catégorie aura plus tard sa propre direction artistique. Le gabarit
`categorie.html` reste commun (navigation, typographies, recherche, accès à la
bibliothèque) ; seule l'apparence change. Une collection peut aussi adopter un
**gabarit** complet, comme Moto (voir plus bas).

## Trois niveaux de personnalisation

1. **Couleurs** — dans `assets/js/data.js`, l'objet `theme` de la catégorie :

   ```js
   theme: { couleur: '#6b1f26', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' }
   ```

   Ces valeurs deviennent les variables CSS `--cat-couleur`, `--cat-accent`,
   `--cat-encre` et `--cat-papier`, utilisées partout dans la page.

2. **Feuille de style dédiée** — ajoutez `feuille: 'themes/<slug>.css'` à l'objet
   `theme`. Le fichier est chargé automatiquement après le style commun.

3. **Ciblage précis** — la page porte `<body data-category="<slug>">`. Dans la
   feuille dédiée, préfixez vos règles :

   ```css
   body[data-category="moto"] .cat-entete {
     background: url('../assets/img/moto-fond.webp') center / cover;
   }
   body[data-category="moto"] .fiche { border-radius: 0; }
   ```

## Éléments disponibles

| Classe | Rôle |
|---|---|
| `.cat-entete` | en-tête (page de titre) |
| `.cat-entete__medaillon` | couverture miniature avec l'icône |
| `.cat-entete__bandeau` | bande de cuir en haut de l'en-tête |
| `.sommaire` | sommaire latéral |
| `.cat-section` | une rubrique |
| `.fiche` | une fiche de contenu |
| `.cat-voisines` | précédente / suivante |
| `.autres` | autres collections (mini-livres) |

## Gabarit « encyclopédie » (collection Moto)

Une collection présentée comme un beau livre : sommaire de chapitres, cartes, articles et,
au besoin, un catalogue de modèles avec filtres, galerie et fiches techniques. Le code est
générique (`assets/js/gabarits/encyclopedie.js`, `assets/css/encyclopedie.css`) ; tout ce
qui est propre à une collection vit dans ses données et sa feuille de thème.

### Adopter le gabarit pour une autre collection

1. **Données** : créer `assets/data/<slug>/index.js` sur le modèle de `assets/data/moto/`.
   Il exporte `COLLECTION` (`entete: { photo }`, `chapitres`, `articles` ; pour un
   catalogue, `constructeurs`, `types`, `gammes`, `modeles`) et `chargerDetails()`, qui
   renvoie `{ fiches, photos }` (chargés à la demande). Un chapitre avec `vue: 'catalogue'`
   ouvre le catalogue, groupé par gamme et doté d'une recherche ; les autres listent leurs
   articles. Pour un grand catalogue, ranger modèles, fiches et photos un fichier par
   gamme, comme Moto. La page `sources.html?c=<slug>` liste ensuite d'elle-même les
   sites cités par les fiches et les auteurs des photos.
2. **`assets/js/data.js`**, dans le bloc de la collection :

   ```js
   gabarit: 'encyclopedie',
   sections: sectionsDepuisCollection(COLLECTION_X),          // livre 3D et recherche
   extraRecherche: entreesRechercheModeles(COLLECTION_X, 'X'), // facultatif : modèles
   pied: { illustration: 'assets/img/pieds/<slug>.webp' },     // logo du bandeau bas
   rayonnage: false,                                           // facultatif : sans « Autres collections »
   ```

3. **Thème** : `themes/<slug>.css` peut définir `--enc-sombre` (fond des photos et
   encadrés) et `--enc-gris` (filets) sur `body[data-category="<slug>"]`, en plus des
   couleurs `--cat-*` de `data.js`. Pour une page sombre, il redéfinit sur
   `body[data-category="<slug>"] .enc` les couleurs du gabarit (`--enc-texte`,
   `--enc-titre`, `--enc-libelle`, `--enc-accent`, `--enc-filet`, `--enc-carte`,
   `--enc-panneau`, `--enc-inverse-fond`…, liste au début de `encyclopedie.css`) et
   met un `papier` sombre dans `data.js` (voir `themes/moto.css`).
4. `npm test` puis vérifier la page : si le gabarit ne se charge pas, la collection
   s'affiche avec la présentation commune.

### Éléments du gabarit

| Classe | Rôle |
|---|---|
| `.enc-sommaire` | sommaire des chapitres (repliable sur mobile) |
| `.enc-lecture` | colonne de lecture à droite : « Par où commencer », « Dans ce chapitre » (sous le contenu en dessous de 1 200 px) |
| `.enc-entete` | en-tête de la collection (titre, présentation, grande photo) |
| `.enc-carte` | carte de chapitre sur l'accueil de la collection |
| `.enc-article` | vue d'un article |
| `.cat-fam` | catalogue : `.cat-fam__gauche` (filtres, modèles), `.cat-fam__moto`, `.cat-fam__fiche` |
| `.gal` | galerie photo (flèches, miniatures, légende et crédit) |
| `.fiche-tech`, `.jauge` | fiche technique et jauges |
| `.enc-sources` | lien discret « Sources et crédits » en bas de la collection |
