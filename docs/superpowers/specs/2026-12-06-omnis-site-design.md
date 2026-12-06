# OMNIS — Conception du site (étape 1)

Date : 2026-12-06 · Statut : validée par l'utilisateur le 2026-12-06

## 1. Intention

OMNIS est une bibliothèque numérique universelle dont l'identité repose sur Athéna et sa chouette.
Le site ne doit pas ressembler à un wiki ni à un catalogue : l'utilisateur doit avoir l'impression
d'**entrer dans un temple du savoir**, d'y découvrir une grande bibliothèque antique, et de choisir
un livre (une catégorie) qu'il sort du rayonnage et ouvre. Prestige, intemporalité, fluidité.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs (étape 1)**
1. Page d'accueil complète (nav, hero Parthénon, « Le savoir mérite un lieu » + 3 piliers,
   aperçu des collections, section finale, à propos, pied de page).
2. Identité visuelle globale réutilisable (palette, typographies, boutons, ornements).
3. Transition d'entrée : portes du temple → avancée → bibliothèque.
4. Bibliothèque principale avec rayonnages et livres-catégories interactifs.
5. Animation de sélection / ouverture d'un livre jusqu'à la page catégorie.
6. Gabarit de page catégorie réutilisable et personnalisable par catégorie.
7. Navigation globale : accueil, bibliothèque, fil d'Ariane, recherche globale,
   navigation entre catégories, accès rapide aux contenus.
8. Hébergement sur GitHub Pages.

**Non-objectifs** : directions artistiques définitives des catégories, vrais contenus,
catégories définitives, back-office, comptes utilisateurs.

**Anti-objectifs** (échec même si « ça marche ») : esthétique fantasy médiévale, effets de jeu
vidéo, néons, interface futuriste, scène 3D lourde, animation qui ralentit la navigation,
texte de livre intégré dans une image, site inutilisable sans animation.

## 3. Contraintes

- Palette : bleu nuit `#101923`, bleu ardoise `#273747`, or antique `#C5A16B`, ivoire `#F2EBDD`,
  pierre `#B7A58B`, vert olivier `#667158`. Sombre = bleu nuit + or ; lumineux = ivoire + pierre.
  Or en accents uniquement.
- Typographies : Cinzel (titres, monumental), Inter (texte, interface).
- Responsive desktop / tablette / mobile ; clavier ; `prefers-reduced-motion` ; contrastes AA.
- Images optimisées ; aucune dépendance lourde.
- GitHub Pages sur compte gratuit → **dépôt public** obligatoire.

## 4. Approches envisagées

| Approche | Pour | Contre |
|---|---|---|
| **A. Site statique HTML/CSS/JS natif, sans framework** (retenue) | Rien à installer ni compiler, déployable tel quel sur GitHub Pages, très léger, facile à modifier | Pages catégories rendues côté navigateur (JS requis pour le contenu) |
| B. Générateur statique (Astro/Vite) + GitHub Actions | Une page HTML par catégorie, optimisation d'images intégrée | Chaîne de build et workflow à maintenir, plus lourd pour un site de 3 types de pages |
| C. Application React / scène 3D (WebGL) | Effets spectaculaires | Contraire au cahier des charges (léger, pas de 3D lourde) |

Choix : **A** (décision technique de Claude, le cahier des charges portant sur le résultat).

**Illustrations** (décision de l'utilisateur) : s'inspirer fortement de la planche fournie ;
utiliser / retoucher ses images là où c'est pertinent ; **tout le reste en SVG dans le code**.

## 5. Décisions de réalisation

### 5.1 Images issues de la planche (1672×941 px)
- **Temple** (panneau « Temple principal ») → fond du hero.
- **Intérieur** (panneau « Intérieur de la bibliothèque », statue d'Athéna) → fond de la bibliothèque.
- Recadrées, étiquettes de la planche retirées (retouche/recadrage), agrandies ≈2× avec
  rééchantillonnage soigné, exportées en WebP (version desktop + mobile, `srcset`).
- Résolution d'origine faible (≈835 px de large par panneau) : compensée par voile sombre,
  vignettage et éléments SVG nets superposés. Remplaçables par des originaux HD sans toucher au code.
- Panneaux portes, livres, livre ouvert, éléments UI, panorama → **références de style**,
  redessinés en SVG/CSS (les titres doivent être du vrai texte et les portes doivent s'animer).

### 5.2 Logos
- Découpés dans les deux planches (`Logo/`) ; fond rendu transparent par algorithme
  « couleur → alpha ». Version sombre (or) pour les espaces sombres, claire pour les espaces ivoire.
- Barre de navigation : chouette (image) + « OMNIS » en Cinzel (vrai texte), comme sur la planche.
- Favicon dérivé de la chouette.

### 5.3 Page d'accueil (`index.html`)
- **Nav** : logo à gauche ; Accueil, Le concept, Les collections, À propos, icône recherche,
  bouton or « Accéder à la bibliothèque ». Transparente sur le hero, fond bleu nuit opaque +
  flou au défilement. Menu tiroir sur mobile.
- **Hero** plein écran : image du temple dans un conteneur au ratio de l'image (les surcouches
  restent alignées sur la porte et les braseros) ; surcouches SVG : rayons de lumière depuis
  l'entrée, poussière dorée flottante, lueur des braseros ; léger parallaxe. Texte centré :
  « Un lieu dédié à la connaissance. », description, bouton « Accéder à la bibliothèque »
  visible sans défilement (voile radial derrière le texte pour la lisibilité).
- **Le savoir mérite un lieu** (`#concept`) : texte de présentation + 3 piliers
  (Explorer, Comprendre, Transmettre) avec icônes SVG gravées.
- **Collections** (`#collections`) : rangée de dos de livres (même composant que la
  bibliothèque) générée depuis les données de démo, lien vers la bibliothèque. Un clic sur
  un livre de l'aperçu joue la même animation d'ouverture et mène à sa catégorie (choix de Claude).
- **À propos** (`#apropos`) : court texte sur la mission (lien de la nav ; absent du cahier
  des charges détaillé — ajouté par Claude).
- **Section finale** : nouvelle représentation du temple **en SVG** (façade gravée or sur
  ciel nocturne étoilé, colline, cyprès), « Votre exploration commence ici. », bouton
  « Entrer dans OMNIS ».
- **Pied de page** : frise grecque SVG, logo, liens.

### 5.4 Transition d'entrée (accueil → bibliothèque)
Tous les boutons d'accès sont de vrais liens `bibliotheque.html` ; le JS intercepte le clic :
1. Zoom de la caméra vers l'entrée du temple, assombrissement (~0,5 s).
2. Deux battants de porte SVG (bronze, moulures or, médaillon chouette, couronne de laurier,
   inspirés du panneau « Portes ») s'ouvrent en 3D (`rotateY`) ; la lumière dorée envahit l'écran (~0,9 s).
3. Navigation vers `bibliotheque.html` (drapeau `sessionStorage`).
4. Arrivée : voile doré qui se dissipe, l'intérieur recule de 1,2× à 1× (avancée), puis les
   rayonnages montent au premier plan.
Durée totale ≈ 2 s ; clic / Échap pour passer ; avec `prefers-reduced-motion` : navigation
directe et simple fondu. Si le JS échoue, le lien fonctionne normalement.

### 5.5 Bibliothèque (`bibliotheque.html`)
- Fond : intérieur (Athéna, coupole), légèrement assombri et flouté pour la profondeur ;
  colonnes de pierre SVG en premier plan latéral.
- Titre « La Bibliothèque », sous-titre, fil d'Ariane, recherche.
- **Grand meuble de rayonnage** en bois sombre (CSS/SVG : corniche, montants, moulures or)
  avec plusieurs étagères. Livres-catégories (larges, titrés) mêlés à des livres décoratifs
  (fins, sans texte, `aria-hidden`). Position de chaque catégorie définie dans les données
  (`etagere`, `ordre`) → positionnement cohérent.
- **Dos de livre** (inspiré du panneau « Livres ») : cuir de la couleur de la catégorie
  (dégradés + grain SVG), nerfs dorés, cartouche avec le titre en Cinzel (vrai texte),
  icône SVG or, laurier. Chaque livre est un lien `<a href="categorie.html?c=…">`.
- **Survol / focus** : le livre ressort, halo doré discret, titre mis en lumière ;
  même rendu au focus clavier + contour visible.
- **Clic** (animation ≈ 1,6 s, Web Animations API, CSS 3D léger) :
  1. le livre sort du rayonnage (avance + monte) ;
  2. il vient au centre et pivote pour présenter sa couverture (cuir, cadre or, chouette, titre) ;
  3. la couverture s'ouvre ;
  4. quelques pages se tournent ;
  5. zoom sur la page → fondu vers la page catégorie.
  Clic / Échap pour passer ; mouvement réduit → navigation directe.
- **Index des collections** sous le meuble : liste textuelle de toutes les catégories
  (accès rapide, accessibilité).
- **Mobile** : même meuble, les livres passent sur plus d'étagères (planches répétées en CSS,
  hauteur de rangée fixe) ; dos un peu plus petits, identité conservée ; animation simplifiée.

### 5.6 Page catégorie (`categorie.html?c=<slug>`)
Gabarit unique rendu depuis les données :
- Nav commune (opaque), fil d'Ariane Accueil › Bibliothèque › Catégorie.
- **Frontispice** (espace lumineux ivoire/pierre) : bandeau couleur de la catégorie, icône,
  titre Cinzel, description, compteurs.
- **Sommaire** latéral collant (accès rapide aux sections) + sections de fiches de contenu
  de démonstration (titre, résumé, type, durée de lecture ; badge « À venir »).
- **Autres collections** : mini-dos de livres, précédent / suivant, retour à la bibliothèque.
- **Personnalisation** : chaque catégorie fournit dans les données un objet `theme`
  (couleurs → variables CSS `--cat-*`) et peut référencer une feuille `themes/<slug>.css`
  chargée automatiquement ; `<body data-category="<slug>">` permet de tout surcharger.
- Slug inconnu → message élégant + retour à la bibliothèque.

### 5.7 Navigation et recherche globales
- Présentes sur toutes les pages : logo → accueil, bouton bibliothèque, fil d'Ariane (hors accueil).
- **Recherche** : boîte de dialogue (`<dialog>`) ouverte par l'icône loupe, `Ctrl+K` ou `/` ;
  cherche dans les catégories et les contenus de démo (accents ignorés) ; navigation clavier ;
  résultat → page catégorie, ancre sur la fiche, fiche mise en évidence.

### 5.8 Données de démonstration
- Un seul fichier `assets/js/data.js`. Six catégories reprises de la planche fournie :
  Histoire, Sciences, Philosophie, Arts, Technologie, Géographie — **clairement marquées
  « démonstration »**, faciles à renommer, ajouter ou supprimer.
- Champs : `slug`, `titre`, `sousTitre`, `description`, `couleur` (cuir), `icone`, `etagere`,
  `ordre`, `theme`, `sections[{ titre, contenus[{ id, titre, resume, type, duree }] }]`.

### 5.9 Technique, accessibilité, performance
- HTML sémantique, CSS natif (variables, `clamp()`), JS en modules ES, aucune bibliothèque.
- Polices Cinzel et Inter **auto-hébergées** (WOFF2, sous-ensemble latin) : pas d'appel à
  Google Fonts (performance et RGPD).
- Images WebP + `srcset`, `fetchpriority="high"` pour le hero, `loading="lazy"` ailleurs.
- Contrastes : or sur bleu nuit ≈ 7:1 ; jamais d'or clair en texte sur ivoire (bronze foncé à la place).
- Toutes les animations ont une sortie de secours (minuterie) qui garantit la navigation.
- URLs relatives (site servi sous `https://foxi6.github.io/omnis/`).

### 5.10 Arborescence prévue
```
index.html  bibliotheque.html  categorie.html  404.html
assets/css/   omnis.css (identité, nav, boutons, pied) + accueil.css, bibliotheque.css, categorie.css
assets/js/    data.js, site.js (nav, recherche), icones.js, livre.js (composant dos de livre),
              accueil.js (portes), bibliotheque.js (rayonnage, ouverture), categorie.js
assets/img/   temple-*.webp, interieur-*.webp, logo-*.png, favicon
assets/fonts/ Cinzel, Inter
themes/       feuilles optionnelles par catégorie (+ README)
README.md     modifier les catégories, ajouter un thème, publier
```

### 5.11 Hébergement
Dépôt **public** `github.com/Foxi6/omnis`, branche `main`, GitHub Pages depuis la racine.
L'activation de Pages peut nécessiter un clic dans *Settings → Pages* si l'API ne le permet pas.

## 6. Laissé au constructeur
Dimensions exactes, courbes d'animation, nombre de livres décoratifs, textes de démo,
détails des SVG, découpage fin des fichiers CSS/JS.

## 7. Points ouverts
- Originaux haute définition des images de la planche (amélioreraient le hero et la bibliothèque).
