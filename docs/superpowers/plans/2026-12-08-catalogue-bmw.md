# Catalogue BMW 2000 → aujourd'hui — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :**
- retirer les données de démonstration de la collection Moto ;
- écarter les trois colonnes du catalogue ;
- parcourir les modèles par gamme et par recherche ;
- rendre les crédits discrets ;
- publier la gamme BMW GS complète, puis préparer les gammes suivantes.

**Architecture :**
- **Données :** elles passent à un fichier par gamme (`modeles/<gamme>.js`, `fiches/<gamme>.js`, `photos/<gamme>.js`), regroupés par les fichiers actuels.
- **Logique pure :** recherche, regroupement par gamme et crédits ; elle est testée sous Node.
- **Catalogue :** `catalogue.js` utilise cette logique.
- **Nouvelle page :** `sources.html` affiche les crédits d'une collection.

**Tech Stack :**
- modules ES natifs sans build, `node --test` ;
- sharp (scratchpad, conversion WebP) ;
- curl avec un User-Agent générique pour l'API Wikipédia / Commons et les sites cités.

**Spec :** `docs/superpowers/specs/2026-12-08-catalogue-bmw-design.md`

## Global Constraints

- **Aucune valeur inventée.** Chaque chiffre vient d'une source citée dans la fiche ; une valeur introuvable est omise et s'affiche « Non renseigné ».
- **Rien de recopié.** Ni texte ni photo des sites protégés (constructeur, Moto Journal, motomag.com, Moto-Planète) : seulement des chiffres et des faits, cités.
- **Photos :** Wikimedia Commons uniquement, sous licence libre (CC0, CC BY, CC BY-SA, domaine public). Auteur, licence et lien conservés dans `photos/*.js`.
- **Périmètre :**
  - motos BMW vendues en Europe une partie de 2000 ou après ;
  - pas de scooters, ni de modèles réservés à d'autres marchés ;
  - pas de séries spéciales sans fiche propre ;
  - une fiche par version et par génération, découpage de Wikipédia.
- **Requêtes externes :** User-Agent générique, aucune donnée personnelle. Un site qui refuse la lecture automatique est abandonné, sans contournement.
- **Contraste et largeur :** contraste AA (≥ 4,5:1) et pas de débordement horizontal à 375 px.
- **Commits :** messages terminés par `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`, auteur `365524253+Foxi6@users.noreply.github.com`.
- **Publication :** pousser seulement après l'accord de l'utilisateur. Ne jamais publier `sauvegardes/`.

## Review Focus

1. **Recherche tolérante :** « R1300GS », « 1300 gs », « ADVENTURE », « r 1300 » trouvent les bonnes versions. Une requête sans résultat affiche l'état vide, sans erreur.
2. **Catalogue vide ou filtré à zéro :** aucun plantage, avec ou sans modèle (`modeles[0]` absent).
3. **Version sans photo :**
   - silhouette « Photo à venir » dans la galerie et dans la vignette de liste ;
   - aucune image cassée ni requête 404.
4. **Ancien lien de partage :** `#famille/yamaha-yzf-r1` ouvre le catalogue sur la première version, sans erreur.
5. **Colonne de gauche ≥ 1 200 px :**
   - la liste défile dans sa colonne ;
   - la version choisie reste visible (défilement jusqu'à elle à l'ouverture) ;
   - la page ne saute pas.

---

### Task 1 : retrait des données de démonstration, gammes, structure par gamme

**Files:**
- Create :
  - `assets/data/moto/gammes.js` ;
  - `assets/data/moto/modeles/gs.js`, `assets/data/moto/fiches/gs.js`, `assets/data/moto/photos/gs.js` (vides : `export const MODELES_GS = []`, etc.).
- Modify :
  - `assets/data/moto/modeles.js`, `fiches-techniques.js`, `photos.js` : ils deviennent des agrégateurs ;
  - `constructeurs.js` : BMW seul ;
  - `types.js` : ajouter `routiere` et `enduro` ;
  - `chapitres.js`, `articles.js`, `index.js` : retirer les clés `photo`, retirer `ENTETE.photo`, ajouter `gammes` à la collection ;
  - `assets/js/collection.js` : `validerCollection` contrôle `gamme`.
- Delete : `assets/img/moto/` en entier (`git rm -r`).
- Test : `tests/collection.test.mjs`, `tests/filtres.test.mjs`.

**Interfaces:**
- Produces :
  - `GAMMES = [{ id, nom, description }]`, dans l'ordre d'affichage : `gs`, `r`, `rs`, `rt`, `k`, `s-m`, `f`, `g`, `heritage` ;
  - noms affichés : « GS », « R », « RS · S · ST », « RT », « K », « S · M », « F », « G », « Heritage » ;
  - champ `gamme` obligatoire sur chaque modèle ;
  - `COLLECTION_MOTO.gammes`.

- [ ] **Step 1 : tests.**
  - `validerCollection` signale `modèle « m » : gamme inconnue « x »` (mini-collection avec `gammes: [{ id: 'gs', … }]`).
  - La mini-collection de référence reçoit `gammes` et `gamme: 'gs'`.
  - Remplacer le test « neuf marques et sept types » par « la collection Moto ne contient que des BMW, et chaque gamme utilisée existe ».
  - Remplacer « la collection Moto a une photo d'en-tête » par « l'en-tête et les chapitres n'ont pas de photo tant qu'aucune photo libre n'est choisie », c'est-à-dire `entete.photo` absent.
  - Supprimer :
    - « chaque modèle a au moins deux vues » (une version peut n'avoir aucune photo libre) ;
    - les tests de `filtres.test.mjs` qui visent les anciennes motos. Ils sont réécrits sur une mini-liste locale dans la Task 3.
- [ ] **Step 2 :** `npm test` → Expected : FAIL sur la gamme inconnue (non contrôlée).
- [ ] **Step 3 :** appliquer les retraits et la structure ; ajouter le contrôle `gamme` dans `validerCollection`.
- [ ] **Step 4 :** `npm test` → Expected : tout passe.
- [ ] **Step 5 :** commit « Moto : retrait des données de démonstration, gammes BMW ».

### Task 2 : emplacements sans photo et catalogue vide

**Files:**
- Modify :
  - `assets/js/gabarits/encyclopedie.js` : `figure()`, cartes de l'accueil ;
  - `assets/js/composants/galerie.js` : liste vide ;
  - `assets/js/gabarits/catalogue.js` : vignette sans photo, aucun modèle ;
  - `assets/css/encyclopedie.css`.

**Interfaces:**
- Produces : `.enc-sans-photo`. C'est un cadre graphite aux proportions de la photo, avec l'icône du chapitre ou `moto` et un libellé facultatif « Photo à venir ».

- [ ] **Step 1 : comportements.**
  - `figure(cle)` sans photo → cadre `.enc-sans-photo` avec l'icône du chapitre (en-tête : icône de la collection), sans légende.
  - Carte de l'accueil sans photo → même cadre en 4:3.
  - Galerie sans vue → cadre 16:10 « Photo à venir », à la place de `gal__vide`.
  - Vignette de liste sans miniature → cadre 4:3 avec l'icône `moto`.
  - Catalogue sans aucun modèle → message « Catalogue en préparation » dans la zone centrale, sans galerie ni fiche, et sans erreur console.
- [ ] **Step 2 : vérifier dans le navigateur** (`?c=moto`, à 1 440 et 375 px) :
  - présentation, chapitre et catalogue vide ;
  - Expected : aucun cadre cassé, aucune requête 404, aucune erreur console.
- [ ] **Step 3 :** `npm test` → vert ; commit « Moto : emplacements sans photo ».

### Task 3 : catalogue en trois colonnes écartées, recherche, gammes, liste groupée

**Files:**
- Modify :
  - `assets/js/composants/filtres.js` ;
  - `assets/js/gabarits/catalogue.js` ;
  - `assets/css/encyclopedie.css` ;
  - `themes/moto.css` (champ de recherche sombre).
- Test : `tests/filtres.test.mjs`.

**Interfaces:**
- Consumes : `normaliser(texte)` de `assets/js/recherche.js`.
- Produces :
  - critères `{ gamme, type, annee, texte }` pour `filtrerModeles` et `compterParOption` (`'gamme'` admis comme clé) ;
  - `correspondTexte(nom, requete) → boolean` : chaque mot de la requête normalisée, espaces retirés, est contenu dans le nom normalisé sans espaces ; une requête vide correspond à tout ;
  - `grouperParGamme(modeles, gammes) → [{ gamme, modeles }]` :
    - ordre de `gammes`, gammes vides omises ;
    - dans une gamme, tri par `annees.debut` décroissant, puis `nom`.

- [ ] **Step 1 : tests** (mini-liste locale de 4 modèles sur 2 gammes) :
  - `correspondTexte('BMW R 1300 GS Adventure', q)` vrai pour `'r1300gs'`, `'1300 gs'`, `'ADVENTURE'`, `'r 1300'` ; faux pour `'1250'`.
  - `filtrerModeles` combine `gamme`, `type`, `annee` et `texte` (ET).
  - `compterParOption(…, 'gamme')` ignore le critère de gamme mais applique `texte`.
  - `grouperParGamme` : ordre des gammes, gamme vide omise, tri récent → ancien.
- [ ] **Step 2 :** `node --test tests/filtres.test.mjs` → Expected : FAIL.
- [ ] **Step 3 : implémenter les fonctions pures, puis le rendu.**
  - **Haut de la colonne de gauche :** champ `input type="search"` étiqueté « Rechercher un modèle » ; filtrage au fil de la frappe ; annonce `aria-live` du nombre de résultats.
  - **Puces « Gamme »** à la place de « Marque ». Le groupe « Marque » n'est rendu que si plus d'un constructeur a des modèles.
  - **Liste :** un `h3.cat-fam__gamme` par groupe (« GS · 10 »), puis les versions.
  - **Ouverture :** la version choisie est amenée en vue dans la liste (`scrollIntoView({ block: 'nearest' })` sur le conteneur de liste).
  - **Note de démonstration :** retirer « sélection de démonstration » du titre « Modèles ».
- [ ] **Step 4 : CSS ≥ 1 200 px.**
  - Grille : `.enc[data-vue='catalogue'] .enc-grille { width: min(100% - 2 * clamp(1rem, 1.6vw, 2rem), 2200px); }`.
  - Colonnes : `.cat-fam__grille { grid-template-columns: clamp(260px, 19vw, 340px) minmax(0, 1fr) clamp(300px, 22vw, 400px); column-gap: clamp(1.6rem, 2.6vw, 3.2rem); }`.
  - Colonne de gauche : `position: sticky; top: 92px; max-height: calc(100vh - 110px); display: flex; flex-direction: column`. La liste prend `overflow: auto; flex: 1`.
  - Les règles tablette et mobile restent.
- [ ] **Step 5 : vérifier dans le navigateur** avec une liste de test (à retirer avant commit) :
  - Expected à 2 000, 1 440 et 1 200 px : colonnes écartées, centre plus large qu'avant (≥ 700 px à 1 440 px), liste qui défile seule.
  - Expected à 900 et 375 px : disposition actuelle.
  - Recherche « 1300 gs ». État vide puis « Réinitialiser ». Ancien lien `#famille/yamaha-yzf-r1`.
- [ ] **Step 6 :** `npm test` → vert ; commit « Catalogue : colonnes écartées, recherche et gammes ».

### Task 4 : crédits discrets et page « Sources et crédits »

**Files:**
- Create :
  - `sources.html` : en-tête et bas de page copiés de `categorie.html` ;
  - `assets/js/sources.js` ;
  - `assets/js/credits.js` (logique pure) ;
  - `tests/credits.test.mjs`.
- Modify :
  - `assets/js/gabarits/encyclopedie.js` : retirer `.enc-credits` et `majCredits` ; ajouter un lien « Sources et crédits » sous les voisines ; ne plus mettre de crédit dans `figure()` ;
  - `assets/js/composants/galerie.js` : retirer le crédit de la légende, garder la vue ;
  - `assets/css/encyclopedie.css`, `themes/moto.css`.

**Interfaces:**
- Produces :
  - `creditsDeCollection(collection, { photos, fiches }) → { photos: [{ titre, photos: [photo] }], sites: [{ nom, url }] }` ;
    - photos groupées par modèle (titre = nom du modèle) puis « Collection » (en-tête, chapitres, articles) ;
    - sites uniques par nom de domaine, à partir des `sources` des fiches, triés par nom ;
  - lien `sources.html?c=moto`.

- [ ] **Step 1 : tests de `creditsDeCollection`** sur la mini-collection :
  - groupement par modèle ;
  - photos sans doublon ;
  - sites dédoublonnés par domaine (`fr.wikipedia.org` et `en.wikipedia.org` restent distincts) ;
  - collection sans photo → `photos: []`.
- [ ] **Step 2 :** `node --test tests/credits.test.mjs` → Expected : FAIL.
- [ ] **Step 3 : implémenter `credits.js`, puis la page.**
  - `sources.js` lit `?c=` et valide le slug avec `getCategorie`.
  - Il importe `assets/data/<slug>/index.js`, appelle `chargerDetails()` et rend deux sections : « Sources des informations » et « Crédits photographiques ».
  - Slug inconnu → message et lien vers la bibliothèque.
- [ ] **Step 4 :** le lien « Sources et crédits » est en `.78rem`, couleur `--enc-texte-pale`, centré tout en bas du `.enc`.
- [ ] **Step 5 : vérifier dans le navigateur** :
  - plus aucun crédit photo visible sur la page Moto ;
  - le lien ouvre la page, qui liste sites et photos ;
  - aucune erreur console.
- [ ] **Step 6 :** `npm test` → vert ; commit « Crédits discrets : page Sources et crédits ».

### Task 5 : liste des versions BMW (recherche) — point d'arrêt

**Files:**
- Create : `docs/moto/bmw-versions.md`.

- [ ] **Step 1 : établir la liste.**
  - Sources : Wikipédia (fr, en, de), pages de liste et pages de séries BMW Motorrad, via l'API `action=parse&prop=wikitext`, avec curl et un User-Agent générique.
  - Pour chaque version, une ligne de tableau `| gamme | id | nom | génération | années | type | sources |`. L'`id` est celui du futur modèle (ex. `bmw-r-1300-gs`) ; le test de la Task 6 lit cette colonne.
  - Notes : versions écartées et raison (scooter, autre marché, série spéciale).
- [ ] **Step 2 :** montrer la liste à l'utilisateur et **attendre sa validation** avant la Task 6.
- [ ] **Step 3 :** commit « Liste des versions BMW 2000 à aujourd'hui ».

### Task 6 : gamme GS — fiches et photos

**Files:**
- Modify : `assets/data/moto/modeles/gs.js`, `fiches/gs.js`, `photos/gs.js`.
- Create : `assets/img/moto/modeles/<id>/<vue>-<largeur>.webp`.

- [ ] **Step 1 : tests de données** (dans `tests/collection.test.mjs`) :
  - chaque version GS de `docs/moto/bmw-versions.md` a un modèle et une fiche ;
  - chaque fiche a au moins une source https et une date de relevé ;
  - chaque photo existe sur le disque dans chacune de ses largeurs (test existant) ;
  - chaque modèle a `gamme: 'gs'`.
- [ ] **Step 2 :** `npm test` → Expected : FAIL (versions GS absentes).
- [ ] **Step 3 : fiches.**
  - Ordre des sources : constructeur (bmw-motorrad.fr, BMW Group PressClub), Wikipédia, Moto-Planète / Moto Journal / motomag.com.
  - Seuls les chiffres sont relevés. Les « À retenir » (2 à 3 phrases simples) sont rédigés par moi.
- [ ] **Step 4 : photos.**
  - API Commons, 1 à 3 vues par version, 5 au maximum.
  - Licence libre vérifiée dans `extmetadata` ; bonne génération vérifiée par la légende ou la catégorie.
  - WebP 400 / 800 / 1 600, qualité 80, sans métadonnées. Script dans le scratchpad, hors dépôt.
- [ ] **Step 5 :** `npm test` → vert ; vérifier le catalogue GS dans le navigateur ; commit « Catalogue BMW : gamme GS ».

### Task 7 : relecture, documentation, publication

- [ ] **Step 1 :** mettre à jour `README.md` et `themes/README.md` (structure par gamme, `sources.html`, ajout d'une gamme ou d'une marque).
- [ ] **Step 2 :** relire tout le diff depuis `748bf30`, en contrôlant la Review Focus ; `npm test` → vert ; commit « Documentation du catalogue BMW ».
- [ ] **Step 3 :** montrer le résultat. Publier après l'accord de l'utilisateur et vérifier le site en ligne.

### Gammes suivantes (plans de suite)

Chaque gamme (R, RT, RS · S · ST, K, S · M, F, G, Heritage) reprend la Task 6 et la Task 7, Step 3 : fiches, photos, tests, vérification, publication avec accord.
