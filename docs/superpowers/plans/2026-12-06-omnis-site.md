# OMNIS — Site étape 1 : plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construire l'accueil « Parthénon », la transition d'entrée, la bibliothèque à livres interactifs et le gabarit de page catégorie, puis publier sur GitHub Pages.

**Architecture:** Site statique multi-pages (HTML sémantique + CSS natif + modules ES), aucune dépendance d'exécution. Données de démo dans `assets/js/data.js` ; rendu des livres et des catégories côté navigateur ; animations en CSS 3D + Web Animations API avec sortie de secours.

**Tech Stack:** HTML5, CSS (variables, `clamp`, 3D transforms), JavaScript ES2022 modules, `node --test` pour la logique pure, `sharp` (outil local hors dépôt) pour préparer les images.

**Spec:** `docs/superpowers/specs/2026-12-06-omnis-site-design.md`

## Global Constraints

- Palette exacte : `#101923` `#273747` `#C5A16B` `#F2EBDD` `#B7A58B` `#667158`.
- Cinzel = titres/monumental ; Inter = texte/interface ; polices auto-hébergées WOFF2.
- Textes imposés : « Un lieu dédié à la connaissance. » / « Explorer, comprendre et transmettre. Découvrez une bibliothèque où les connaissances prennent vie. » / « Accéder à la bibliothèque » / « Le savoir mérite un lieu. » / « Votre exploration commence ici. » / « Entrer dans OMNIS ».
- Nav : Accueil, Le concept, Les collections, À propos, bouton « Accéder à la bibliothèque ».
- Titres des livres = vrais éléments HTML ; liens réels (`href`) sous chaque animation.
- `prefers-reduced-motion` respecté ; navigation clavier complète ; contrastes AA.
- URLs relatives uniquement (servi sous `/omnis/`).

## Review Focus

1. Slug de catégorie absent ou inconnu dans `categorie.html` → message + lien bibliothèque, pas de page vide.
2. Animation interrompue (clic répété, Échap, onglet en arrière-plan) → la navigation se produit quand même, une seule fois.
3. Recherche avec accents/majuscules (« geographie », « HISTOIRE ») → mêmes résultats que la forme exacte ; requête vide → aucun résultat, pas d'erreur.
4. Petit écran (360 px) → livres lisibles, aucune barre de défilement horizontale, bouton du hero visible sans défiler.
5. Retour arrière du navigateur après une transition → page dans un état normal (pas de voile ni de portes figés).

---

### Task 1 : Socle, ressources et outillage

**Files:** Create `assets/img/*`, `assets/fonts/*`, `.gitignore`, `.nojekyll`, `.claude/launch.json` ; outils dans le scratchpad (hors dépôt).

- [ ] `git init`, branche `main`.
- [ ] Logos : découper les 4 variantes des planches `Logo/`, fond → alpha (couleur → alpha), exporter `logo-chouette-or.png`, `logo-chouette-encre.png`, `logo-complet-or.png`, `favicon-32.png`, `apple-touch-icon.png`.
- [ ] Planche : recadrer temple et intérieur, effacer les étiquettes, agrandir ×2 (lanczos3 + accentuation légère), exporter `temple-1600.webp`, `temple-900.webp`, `interieur-1600.webp`, `interieur-900.webp`.
- [ ] Polices : Cinzel et Inter variables, sous-ensemble latin, dans `assets/fonts/`.
- [ ] Serveur statique local + `.claude/launch.json` ; vérifier que les images s'affichent.

### Task 2 : Données et recherche (logique pure, testée)

**Files:** Create `assets/js/data.js`, `assets/js/recherche.js`, `tests/data.test.mjs`, `tests/recherche.test.mjs`.

**Interfaces — Produces:**
- `CATEGORIES: Categorie[]` ; `getCategorie(slug: string): Categorie | null` ; `validerCategories(list): string[]` (liste d'erreurs).
- `Categorie = { slug, titre, sousTitre, description, couleur, icone, etagere, ordre, theme: { couleur, accent, encre, papier, feuille? }, sections: [{ id, titre, contenus: [{ id, titre, resume, type, duree }] }] }`.
- `normaliser(s: string): string` (minuscules, sans accents, espaces réduits) ; `construireIndex(categories): Entree[]` ; `rechercher(index, requete, limite = 12): Resultat[]` avec `Resultat = { genre: 'categorie'|'contenu', titre, contexte, href }`.

- [ ] Tests : 6 catégories démo, slugs uniques, `validerCategories(CATEGORIES)` → `[]`, `getCategorie('inconnu')` → `null`, `getCategorie('')` → `null`.
- [ ] Tests : `rechercher(idx, 'geographie')[0].href === 'categorie.html?c=geographie'` ; `'HISTOIRE'` ≡ `'histoire'` ; `''` et `'   '` → `[]` ; un titre de contenu renvoie `href` avec `#<id du contenu>` ; les catégories passent avant les contenus.
- [ ] Lancer `node --test tests/` → échec, implémenter, relancer → succès. Commit.

### Task 3 : Identité commune (CSS, nav, pied de page, recherche)

**Files:** Create `assets/css/omnis.css`, `assets/js/site.js`, `assets/js/icones.js`.

**Interfaces — Produces:** `icone(nom: string, classe?: string): string` (SVG inline, `aria-hidden`) pour `sablier, atome, colonne, lyre, engrenage, globe, loupe, livre, laurier, chouette, boussole, flambeau, fleche` ; `initSite({ page })` (nav transparente→opaque via classe `is-scrolled`, menu mobile, dialogue de recherche `Ctrl+K` et `/`, gestion de `pageshow` pour nettoyer les états de transition) ; composants CSS `.btn-or`, `.nav`, `.fil-ariane`, `.frise`, `.pied`.

- [ ] Implémenter, vérifier sur une page de test : nav, menu mobile, recherche clavier (flèches, Entrée, Échap). Commit.

### Task 4 : Composant livre

**Files:** Create `assets/js/livre.js`, styles `.livre*` dans `assets/css/omnis.css`.

**Interfaces — Produces:** `creerDos(cat: Categorie, { taille?: 'normal'|'mini' }): HTMLAnchorElement` ; `creerDecoratifs(nombre: number, graine: number): HTMLElement[]` ; `ouvrirLivre(lien: HTMLAnchorElement, cat: Categorie): Promise<void>` (animation 5 étapes, `sessionStorage['omnis:arrivee'] = 'livre'`, navigation garantie par minuterie ≤ 2,6 s, mouvement réduit → navigation immédiate, garde anti double-clic) ; `brancherLivres(racine: Element)` (délégation du clic).

- [ ] Implémenter, vérifier survol/focus/clic sur une page de test. Commit.

### Task 5 : Page d'accueil + transition des portes

**Files:** Create `index.html`, `assets/css/accueil.css`, `assets/js/accueil.js`.

**Interfaces — Consumes:** `initSite`, `icone`, `creerDos`, `brancherLivres`, `CATEGORIES`. **Produces:** `entrerDansLeTemple(href)` (zoom vers la porte, portes SVG 3D, lumière, `sessionStorage['omnis:arrivee'] = 'portes'`, navigation garantie).

- [ ] Hero (image + surcouches SVG alignées, voile, textes imposés), concept + 3 piliers, aperçu collections, à propos, section finale SVG, pied. Interception de tous les liens `[data-entrer]`. Commit.

### Task 6 : Bibliothèque

**Files:** Create `bibliotheque.html`, `assets/css/bibliotheque.css`, `assets/js/bibliotheque.js`.

- [ ] Fond intérieur, colonnes SVG, meuble (corniche, étagères en planches répétées), livres placés par `etagere`/`ordre` + décoratifs, index des collections, arrivée (`omnis:arrivee` = `portes` → voile doré + recul + montée du meuble). Commit.

### Task 7 : Gabarit catégorie

**Files:** Create `categorie.html`, `assets/css/categorie.css`, `assets/js/categorie.js`, `themes/README.md`.

- [ ] Rendu depuis `?c=`, variables `--cat-*` depuis `theme`, chargement de `theme.feuille`, `data-category`, frontispice, sommaire collant, fiches, ancre + mise en évidence, autres collections, précédent/suivant, slug inconnu → message. Arrivée `livre` → fondu depuis la page. Commit.

### Task 8 : Finitions, vérification, publication

**Files:** Create `404.html`, `README.md`.

- [ ] Vérifier au navigateur : desktop 1440, tablette 768, mobile 375 ; clavier ; mouvement réduit ; Review Focus 1-5 ; console sans erreur ; `node --test tests/`.
- [ ] Créer le dépôt public `Foxi6/omnis`, pousser `main`, activer GitHub Pages (racine), vérifier l'URL publique.
