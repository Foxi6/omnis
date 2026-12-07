# Collection Moto — plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Donner à la collection Moto sa propre interface (collection à 5 chapitres + catalogue « Famille des motos ») dans le gabarit existant, pilotée par des données séparées.

**Architecture:** `categorie.js` délègue à un gabarit (`assets/js/gabarits/encyclopedie.js`) quand la collection déclare `gabarit: 'encyclopedie'`. Le gabarit route par l'ancre d'URL entre la vue collection et la vue catalogue. Les données vivent dans `assets/data/moto/`. Les modules de logique (filtres, routage, jauges, validation) sont purs et testés sous Node.

**Tech Stack:** HTML/CSS/JS natifs (modules ES), `node --test`, sharp (scratchpad, conversion WebP), API Wikimedia Commons depuis le navigateur intégré.

**Spec:** `docs/superpowers/specs/2026-12-07-collection-moto-design.md`

## Global Constraints

- Palette Moto : `#101923`, `#C5A16B`, `#F2EBDD`, `#6B1F26`, `#17191C`, `#777B80`.
- Bandeau haut identique aux autres pages ; bandeau bas identique sauf l'image (chouette sur moto) et sans « Autres collections », sur Moto seulement.
- Ne modifier ni les autres collections, ni l'accueil, ni la bibliothèque (hors code commun rendu générique sans changement visible).
- CSP actuelle inchangée : images servies par le site, aucun script en ligne, aucune ressource externe.
- Aucune dépendance npm ; `npm test` reste vert.
- Public débutant : pas de mécanique avancée. Caractéristiques sourcées, sinon « Non renseigné ».
- Chaque photo : auteur, licence, lien source conservés et affichés.
- Accessibilité : clavier, `aria-current`, `alt`, `prefers-reduced-motion`.
- Textes de démonstration marqués « démo ».

## Review Focus

1. Filtres sans résultat → message clair + « Réinitialiser », aucune fiche vide affichée.
2. Modèle avec peu de vues (1 ou 2 photos) → galerie limitée aux vues présentes, flèches cohérentes, aucune image cassée.
3. Caractéristique absente → « Non renseigné », pas de jauge, jamais `NaN` ni `undefined`.
4. Lien direct ou ancre inconnue (`#famille/inexistant`, `#chapitre-xyz`, ancre mal encodée) → vue de repli sensée.
5. Petit écran (375 px) et clavier : sommaire repliable, ordre moto puis fiche, galerie et filtres utilisables au clavier.

---

### Task 1 : Données de la collection et validation

**Files:**
- Create: `assets/data/moto/chapitres.js`, `articles.js`, `constructeurs.js`, `types.js`, `modeles.js`, `fiches-techniques.js`, `photos.js`, `index.js`
- Create: `assets/js/collection.js` (validation et dérivations pures)
- Modify: `assets/js/data.js` (collection moto), `assets/js/recherche.js` (entrées supplémentaires)
- Test: `tests/collection.test.mjs`, `tests/data.test.mjs`, `tests/recherche.test.mjs`

**Interfaces:**
- Produces (formes des données) :
  - chapitre `{ id, numero, titre, icone, photo, resume, introduction, rubriques: string[], vue?: 'catalogue' }`
  - article `{ id, chapitre, titre, description, duree, photo?, demo: true }`
  - constructeur `{ id, nom, pays }` ; type `{ id, nom, description }`
  - modèle `{ id, nom, constructeur, type, generation, annees: { debut, fin: number|null }, miniature: idPhoto, vues: { 'profil-gauche'?, 'profil-droit'?, avant?, arriere?, 'trois-quarts'? } }`
  - fiche `{ cylindree?, architecture?, puissance?, couple?, poids?, selle?, reservoir?, transmission?, aRetenir: string[], sources: [{ titre, url }], releve: 'AAAA-MM-JJ' }`
  - photo `{ fichier, largeurs: number[], alt, auteur, licence, licenceUrl, source }`
  - `index.js` : `export const COLLECTION_MOTO = { chapitres, articles, constructeurs, types, modeles }` ; `chargerDetails()` → `Promise<{ fiches, photos }>`
- Produces (fonctions de `assets/js/collection.js`) :
  - `validerCollection(collection, { fiches, photos }) → string[]`
  - `sectionsDepuisCollection(collection) → [{ id, titre, contenus: [{ id, titre, resume, type, duree }] }]`
  - `entreesRechercheModeles(collection, slug) → [{ titre, contexte, ancre, texte }]`
- `data.js`, collection moto : `gabarit: 'encyclopedie'`, `pied: { illustration: 'assets/img/moto/pied-chouette-moto.svg' }`, `rayonnage: false`, `sections` = `sectionsDepuisCollection(COLLECTION_MOTO)`, `extraRecherche` = `entreesRechercheModeles(...)`. `validerCategories` accepte `gabarit` ∈ `['encyclopedie']`, `pied.illustration` = chemin `assets/img/…` local, `rayonnage` booléen.
- `construireIndex` ajoute pour chaque `c.extraRecherche` une entrée `genre: 'contenu'`, `href: categorie.html?c=<slug>#<ancre>`.

- [ ] **Step 1 : tests en échec** — `tests/collection.test.mjs` :
  - `validerCollection(COLLECTION_MOTO, details)` renvoie `[]`.
  - 5 chapitres, ids dans l'ordre `['quoi', 'histoire', 'quotidien', 'competition', 'famille']`, le dernier a `vue: 'catalogue'`.
  - chaque article référence un chapitre existant ; chaque modèle référence constructeur et type existants ; chaque photo référencée existe dans `photos` avec `auteur`, `licence`, `source` non vides.
  - chaque fiche a au moins une source `https://` et une date `releve`.
  - `validerCollection` détecte : chapitre inconnu, photo sans auteur, fiche sans source, année `debut` < 2000 ou `fin` < `debut`.
  - `sectionsDepuisCollection` : 4 sections (le chapitre catalogue n'a pas d'articles), contenus = articles du chapitre.
  - `entreesRechercheModeles` : une entrée par modèle, `ancre` = `famille/<id>`.
  - `tests/recherche.test.mjs` : rechercher « tracer » renvoie un résultat dont `href` se termine par `#famille/yamaha-tracer-9-gt`.
  - `tests/data.test.mjs` : `validerCategories` refuse `gabarit: 'inconnu'` et `pied: { illustration: 'https://x/y.svg' }`.
- [ ] **Step 2 :** `npm test` → échecs attendus (modules absents).
- [ ] **Step 3 :** écrire les fichiers de données (squelette : chapitres, articles de démo d'après les rubriques de la demande, constructeurs et types de la demande, 11 modèles sans photos ni fiches réelles encore — `photos.js`/`fiches-techniques.js` remplis en Task 2) puis `collection.js`, `data.js`, `recherche.js`.
- [ ] **Step 4 :** `npm test` → tout passe sauf les contrôles photos/fiches réels (marqués `todo` jusqu'à la Task 2).
- [ ] **Step 5 :** commit « Données de la collection Moto ».

### Task 2 : Photos Commons et fiches techniques sourcées

**Files:**
- Create: `assets/img/moto/ambiance/*.webp`, `assets/img/moto/modeles/<id>/<vue>-<largeur>.webp`
- Modify: `assets/data/moto/photos.js`, `assets/data/moto/fiches-techniques.js`, `assets/data/moto/modeles.js`
- Outils (scratchpad, hors dépôt) : planche-contact et conversion avec sharp

**Interfaces:**
- Consumes : formes de la Task 1.
- Produces : photos locales en 2 largeurs (800, 1600 ; miniatures 400), métadonnées complètes.

- [ ] **Step 1 :** pour chaque modèle, interroger l'API Commons (navigateur intégré, origine commons.wikimedia.org) : fichiers de la bonne génération, licence libre (`CC0`, `CC BY`, `CC BY-SA`, domaine public), `extmetadata` (Artist, LicenseShortName, LicenseUrl).
- [ ] **Step 2 :** télécharger des miniatures, composer une planche-contact numérotée par modèle, la regarder, choisir les vues (profil gauche/droit, avant, arrière, trois-quarts) ; remplacer un modèle si moins de 2 vues correctes. La YZF-R1 retenue est une génération postérieure à 2006 (les tests de la Task 3 supposent que seule la GSX-R1000 couvre 2005) ; si un modèle est remplacé, mettre à jour les valeurs attendues des tests de filtres.
- [ ] **Step 3 :** télécharger les originaux choisis, convertir en WebP (qualité 80, métadonnées retirées), remplir `photos.js` et `modeles.js`.
- [ ] **Step 4 :** photos d'ambiance (en-tête + 5 cartes de chapitre) : même méthode.
- [ ] **Step 5 :** fiches techniques : relever chaque valeur dans une source publique (fiche constructeur ou article qui la cite), noter la source et `releve: '2026-12-07'` ; valeur introuvable → champ absent.
- [ ] **Step 6 :** retirer les `todo` de la Task 1 ; `npm test` → vert ; test ajouté : chaque `fichier` de `photos.js` existe sur le disque pour chaque largeur.
- [ ] **Step 7 :** commit « Photos Commons et fiches techniques sourcées ».

### Task 3 : Logique pure — filtres, routage, jauges

**Files:**
- Create: `assets/js/composants/filtres.js`, `assets/js/gabarits/routage.js`, `assets/js/composants/jauges.js`
- Test: `tests/filtres.test.mjs`, `tests/routage.test.mjs`, `tests/jauges.test.mjs`

**Interfaces:**
- `filtrerModeles(modeles, { constructeur?, type?, annee? }) → modele[]` (critères combinés en ET ; année incluse si `debut ≤ annee ≤ (fin ?? anneeCourante)`)
- `compterParOption(modeles, criteres, cle: 'constructeur'|'type') → Map<id, nombre>` (compte en appliquant les autres critères)
- `anneesProposees(anneeCourante) → number[]` (de `anneeCourante` à 2000, décroissant)
- `lireRoute(hash, collection) → { vue: 'accueil'|'chapitre'|'article'|'catalogue', chapitre?, article?, modele? }`
- `ancreDe(route) → string`
- `bornesCaracteristique(fiches, cle) → { min, max } | null` ; `positionJauge(valeur, bornes) → number` entre 0 et 1

- [ ] **Step 1 : tests en échec** :
  - `filtrerModeles` : par marque `honda` → 2 modèles ; `type: 'sportive', annee: 2005` → seulement la GSX-R1000 ; combinaison impossible → `[]`.
  - `compterParOption(modeles, { type: 'roadster' }, 'constructeur')` : Honda 1, Kawasaki 1, Aprilia 1, BMW 0.
  - `anneesProposees(2026)` commence par 2026 et finit par 2000 (27 valeurs).
  - `lireRoute('', c)` → accueil ; `'#chapitre-histoire'` → chapitre histoire ; `'#chapitre-xyz'` → accueil ; `'#famille'` → catalogue sans modèle ; `'#famille/inexistant'` → catalogue sans modèle ; `'#<id article>'` → article + son chapitre ; `'#%E0%A4%A'` → accueil sans exception ; `ancreDe(lireRoute(h))` redonne `h` pour les ancres valides.
  - `positionJauge(150, { min: 50, max: 250 })` = 0.5 ; valeur absente → `null` ; `min === max` → 0.5.
- [ ] **Step 2 :** `npm test` → échecs attendus.
- [ ] **Step 3 :** implémenter les trois modules.
- [ ] **Step 4 :** `npm test` → vert.
- [ ] **Step 5 :** commit « Filtres, routage et jauges de la collection Moto ».

### Task 4 : Délégation au gabarit et bandeau bas

**Files:**
- Modify: `assets/js/categorie.js`, `categorie.html` (repères `data-pied-illustration`, `data-autres-section` uniquement)
- Create: `assets/img/moto/pied-chouette-moto.svg` (moto au trait doré + même chouette `logo-chouette-or.webp`), `assets/js/gabarits/encyclopedie.js` (point d'entrée `afficher(cat, main)`)

**Interfaces:**
- Consumes : `cat.gabarit`, `cat.pied.illustration`, `cat.rayonnage` (Task 1).
- Produces : `export async function afficher(cat, main)` dans chaque gabarit ; `GABARITS = { encyclopedie: () => import('./gabarits/encyclopedie.js') }` dans `categorie.js`.

- [ ] **Step 1 :** `categorie.js` : si `cat.gabarit` est connu, importer le gabarit et appeler `afficher` ; sinon comportement actuel. Appliquer `pied.illustration` (même `alt`, mêmes dimensions de cadre) et masquer « Autres collections » si `rayonnage === false`.
- [ ] **Step 2 :** dessiner l'illustration du bas ; envoyer un aperçu à l'utilisateur (le chemin est une seule donnée, facile à changer).
- [ ] **Step 3 :** vérifier dans le navigateur : Avion, Militaire, Musique strictement inchangées (capture avant/après) ; Moto charge le gabarit (contenu provisoire) avec le nouveau bas et sans rayonnage.
- [ ] **Step 4 :** commit « Gabarits de collection et bandeau bas de la collection Moto ».

### Task 5 : Vue collection (sommaire, en-tête, cartes, chapitres, articles)

**Files:**
- Modify: `assets/js/gabarits/encyclopedie.js`
- Create: `assets/css/encyclopedie.css`, `themes/moto.css`, icônes de chapitre dans `assets/js/icones.js` (`moto-question`, `sablier`, `route`, `drapeau`, `motos`)

**Interfaces:**
- Consumes : `lireRoute`, `ancreDe` (Task 3) ; `COLLECTION_MOTO`, `chargerDetails` (Task 1).
- Produces : `rendreCollection(main, collection, route)`, `rendreChapitre(...)`, `rendreArticle(...)` ; écoute `hashchange`.

- [ ] **Step 1 :** sommaire (collant ≥ 1024 px, compact 768–1023 px, repliable < 768 px), état actif `aria-current`, rubriques du chapitre actif dépliées.
- [ ] **Step 2 :** en-tête (titre, sous-titre, présentation, grande photo + crédit), 5 cartes (photo, numéro, titre, description, lien) avec survol sobre.
- [ ] **Step 3 :** vue chapitre (introduction + fiches d'articles : titre, description, illustration, durée, « Consulter », mention démo) ; vue article ; fondu court désactivé en mouvement réduit ; chapitre 05 → `#famille`.
- [ ] **Step 4 :** collections voisines en bas, section « Crédits photographiques » repliable.
- [ ] **Step 5 :** vérifier dans le navigateur à 1440, 900 et 375 px ; clavier ; ancres directes ; console sans erreur.
- [ ] **Step 6 :** commit « Vue collection de la collection Moto ».

### Task 6 : Vue catalogue « Famille des motos »

**Files:**
- Create: `assets/js/gabarits/catalogue.js`, `assets/js/composants/galerie.js`, `assets/js/composants/fiche-technique.js`
- Modify: `assets/css/encyclopedie.css`, `themes/moto.css`

**Interfaces:**
- Consumes : `filtrerModeles`, `compterParOption`, `anneesProposees`, `bornesCaracteristique`, `positionJauge` (Task 3) ; données et détails (Task 1–2).
- Produces : `rendreCatalogue(main, collection, details, route)` ; `creerGalerie(conteneur, vues, photos) → { aller(i) }` ; `creerFicheTechnique(conteneur, modele, fiche, bornes)`.

- [ ] **Step 1 :** bouton « Retour au sommaire » ; colonne gauche (3 filtres avec compteurs, options sans modèle grisées, « Réinitialiser », liste de modèles avec miniature, nom, génération, état sélectionné, message si vide).
- [ ] **Step 2 :** colonne centrale : nom complet, constructeur, années, galerie (flèches, miniatures, ←/→, légende + crédit, vues absentes non affichées).
- [ ] **Step 3 :** colonne droite : lignes de caractéristiques (libellé, valeur, explication simple, jauge sur les bornes du catalogue), « Non renseigné » si absent, « À retenir », sources et date.
- [ ] **Step 4 :** sélection sans rechargement (`#famille/<id>`), responsive (3 colonnes ≥ 1200 px, 2 colonnes tablette, mobile : filtres en panneau, bande de modèles, moto puis fiche).
- [ ] **Step 5 :** vérifier les 5 points de la Review Focus dans le navigateur ; console sans erreur ; CSP sans violation.
- [ ] **Step 6 :** commit « Catalogue Famille des motos ».

### Task 7 : Intégration, documentation, publication

**Files:**
- Modify: `README.md`, `themes/README.md` (gabarit `encyclopedie`, ajout d'une collection), `assets/js/pages.js` si le livre 3D a besoin d'un ajustement pour les sections dérivées

- [ ] **Step 1 :** livre 3D de Moto : pages imprimées issues des nouveaux chapitres, aucune page qui déborde ; recherche : « tuono »/« tracer » ouvre le bon modèle.
- [ ] **Step 2 :** documentation (comment ajouter un modèle, une photo, une fiche ; comment une autre collection adopte le gabarit).
- [ ] **Step 3 :** `npm test` vert ; tour complet dans le navigateur (accueil → bibliothèque → livre Moto → chapitres → catalogue → retour) à 1440 et 375 px.
- [ ] **Step 4 :** commit, `git push origin main`, attente du déploiement Pages, vérification en ligne.
