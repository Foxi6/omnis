# Thèmes des catégories

Chaque catégorie aura plus tard sa propre direction artistique. Le gabarit
`categorie.html` reste commun (navigation, typographies, recherche, accès à la
bibliothèque) ; seule l'apparence change.

## Trois niveaux de personnalisation

1. **Couleurs** — dans `assets/js/data.js`, l'objet `theme` de la catégorie :

   ```js
   theme: { couleur: '#1d2d4b', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' }
   ```

   Ces valeurs deviennent les variables CSS `--cat-couleur`, `--cat-accent`,
   `--cat-encre` et `--cat-papier`, utilisées partout dans la page.

2. **Feuille de style dédiée** — ajoutez `feuille: 'themes/<slug>.css'` à l'objet
   `theme`. Le fichier est chargé automatiquement après le style commun.

3. **Ciblage précis** — la page porte `<body data-category="<slug>">`. Dans la
   feuille dédiée, préfixez vos règles :

   ```css
   body[data-category="histoire"] .cat-entete {
     background: url('../assets/img/histoire-fond.webp') center / cover;
   }
   body[data-category="histoire"] .fiche { border-radius: 0; }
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
