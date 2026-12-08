# Moto en trois colonnes — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Afficher les vues présentation, chapitre et article de la collection Moto en trois colonnes. La disposition est : sommaire | contenu | colonne de lecture (« Par où commencer » / « Dans ce chapitre »).

**Architecture:**
- Une fonction pure `colonneLecture(collection, route)` décrit le contenu de la colonne de droite ; elle est testée sous Node.
- Le gabarit `encyclopedie.js` ajoute à son squelette une `<aside class="enc-lecture">` permanente, remplie à chaque changement de vue.
- `encyclopedie.css` passe la grille à trois colonnes au-dessus de 1 200 px, et `themes/moto.css` lui donne l'aspect sombre.

**Tech Stack:** modules ES natifs sans build, CSS, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-08-moto-trois-colonnes-design.md`

## Global Constraints

- Ne rien changer aux autres collections ni à l'identité commune. Le gabarit encyclopédie ne sert qu'à Moto.
- Le catalogue (`data-vue='catalogue'`) garde sa disposition actuelle, sans colonne de lecture.
- Textes en français, avec apostrophes typographiques comme dans le reste du code.
- Contraste AA (≥ 4,5:1) pour tout texte ; pas de débordement horizontal à 375 px.
- Messages de commit terminés par `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`, auteur noreply `365524253+Foxi6@users.noreply.github.com`.
- Pousser sur main seulement après accord de l'utilisateur.

## Review Focus

1. Chapitre sans article : pas de colonne vide affichée (`colonneLecture` renvoie null, l'aside est masquée).
2. Retour du catalogue vers un chapitre : la colonne réapparaît, l'article courant reste marqué après un clic dans la colonne.
3. Titres longs (« L'évolution des motocyclettes ») : ils passent à la ligne dans une colonne de 250 px sans couper la mise en page.
4. Seuil de 1 200 px : à 1 199 px la colonne passe sous le contenu, à 1 200 px elle est à droite, sans saut de défilement.
5. Lecteur d'écran : la colonne est une `aside` nommée, et l'entrée courante porte `aria-current="page"`.

---

### Task 1 : contenu de la colonne de lecture (logique pure)

**Files:**
- Create: `assets/js/gabarits/lecture.js`
- Test: `tests/lecture.test.mjs`

**Interfaces:**
- Consumes: `ancreDe(route)` de `assets/js/gabarits/routage.js`.
- Produces:
  - Signature : `colonneLecture(collection, route) → null | { titre: string, demo: boolean, entrees: Entree[] }`.
  - Type des entrées : `Entree = { href: string, surtitre: string|null, titre: string, description: string|null, duree: string|null, courant: boolean }`.

- [ ] **Step 1 : écrire les tests** (mini-collection locale au fichier) :
  - **Présentation** :
    - `colonneLecture(c, { vue: 'accueil' })` → `titre === 'Par où commencer'` ;
    - une entrée par chapitre documentaire qui a au moins un article, avec son **premier** article : `href: '#<id-article>'`, `surtitre: 'Chapitre 01'`, `description: null`, `courant: false` ;
    - pour le chapitre `vue: 'catalogue'`, une entrée `{ href: '#chapitre-<id>', surtitre: 'Chapitre 0N', titre: 'Explorer le catalogue', duree: null }` ;
    - un chapitre sans article est ignoré.
  - **Chapitre** : `colonneLecture(c, { vue: 'chapitre', chapitre: 'a' })` → `titre === 'Dans ce chapitre'` :
    - les articles de `a` dans l'ordre, avec `description` et `duree` ;
    - `surtitre: null` ;
    - aucune entrée `courant`.
  - **Article** : `{ vue: 'article', chapitre: 'a', article: 'a2' }` → même liste, seule l'entrée `a2` a `courant: true`.
  - **Démo** : `demo === true` si au moins une entrée vient d'un article `demo: true`, sinon `false`.
  - **Null** : catalogue → `null` ; chapitre sans article → `null` ; chapitre inconnu → `null`.
  - **Données réelles** : avec `COLLECTION_MOTO`, la présentation donne 5 entrées, dont la dernière est « Explorer le catalogue ».

- [ ] **Step 2 : lancer** `node --test tests/lecture.test.mjs` → Expected : FAIL (module introuvable).

- [ ] **Step 3 : écrire `colonneLecture`** dans `assets/js/gabarits/lecture.js`, sans DOM, avec un en-tête de doc. `num` (padStart 2) est local.

- [ ] **Step 4 : lancer** `npm test` → Expected : tout passe (80 + les nouveaux).

- [ ] **Step 5 : commit**
  ```bash
  git add assets/js/gabarits/lecture.js tests/lecture.test.mjs
  git commit -m "Contenu de la colonne de lecture de la collection Moto"
  ```

### Task 2 : trois colonnes dans le gabarit et le thème

**Files:**
- Modify: `assets/js/gabarits/encyclopedie.js`, qui comprend :
  - l'en-tête de doc ;
  - `construireSquelette` ;
  - `aller` ;
  - `majSommaire` ;
  - `vueChapitre`.
- Modify: `assets/css/encyclopedie.css` (grille, sommaire, nouvelle section « Colonne de lecture », media queries).
- Modify: `themes/moto.css` (panneau sombre de la colonne).

**Interfaces:**
- Consumes: `colonneLecture` (Task 1).
- Produces:
  - Rendu DOM de la colonne :
    ```
    aside.enc-lecture[aria-labelledby="enc-lecture-titre"]
      div.enc-lecture__tete
        h2#enc-lecture-titre.enc-lecture__titre + span.enc-demo?
      ol.enc-lecture__liste
        li
          a.enc-lecture__entree[aria-current?]
            small.enc-lecture__surtitre?
            span.enc-lecture__nom
            span.enc-lecture__description?
            span.enc-lecture__duree?
    ```
  - Bouton de la vue chapitre : `a.enc-bouton.enc-chapitre__commencer`.

- [ ] **Step 1 : modifier le JS**
  - **Squelette** : créer `this.lecture = el('aside', { class: 'enc-lecture', 'aria-labelledby': 'enc-lecture-titre' })`. La grille devient `el('div', { class: 'enc-grille' }, this.sommaire, this.zone, this.lecture)` : la classe `conteneur` est retirée, la largeur vient du CSS.
  - **`majLecture()`** : elle appelle `colonneLecture(this.collection, this.route)`.
    - Si le résultat est `null`, elle met `hidden = true` et vide l'aside.
    - Sinon, elle reconstruit l'aside selon le schéma ci-dessus. Le badge « démo » (`this.marqueDemo()`) va dans le titre quand `demo` est vrai, et `aria-current="page"` va sur l'entrée courante.
  - **Appel** : `majLecture()` est appelée dans `aller()`, juste après `majSommaire()`, avant le chemin rapide du catalogue.
  - **Sommaire** : `majSommaire` n'ajoute plus de rubriques. Supprimer la boucle d'ajout et l'import `rubriquesDuChapitre`.
  - **Vue chapitre** :
    - supprimer la section `.enc-chapitre__articles` et sa note démo ;
    - sous `.enc-chapitre__intro`, s'il existe un premier article, ajouter `el('p', { class: 'enc-chapitre__commencer' }, el('a', { class: 'enc-bouton', href: '#<premier>' }, 'Commencer la lecture', icône flèche))`.
  - **En-tête de doc** : décrire les trois colonnes.

- [ ] **Step 2 : modifier `encyclopedie.css`**
  - **Variables** : ajouter `--enc-lecture-l: clamp(250px, 19vw, 340px)` et `--enc-sommaire-l: clamp(240px, 17vw, 320px)` dans `.enc`.
  - **`.enc-grille`** : `width: min(100% - 2 * var(--marge), 2200px); margin-inline: auto;`.
    - Sous 1 200 px : `width: min(1180px, 100% - 2 * var(--marge))`, la largeur actuelle de `.conteneur`.
    - Catalogue : garder la règle à 1 400 px existante.
  - **≥ 1 200 px** :
    - `grid-template-columns: var(--enc-sommaire-l) minmax(0, 1fr) var(--enc-lecture-l)` ;
    - `.enc-contenu { width: 100%; max-width: 1040px; justify-self: center; }` ;
    - `.enc-lecture { position: sticky; top: 92px; }`.
  - **< 1 200 px** : deux colonnes. Le sommaire est en `grid-row: span 2` et `.enc-lecture` en `grid-column: 2`, sous le contenu.
  - **Mobile (< 768 px)** : une colonne, ordre DOM (sommaire, contenu, lecture).
  - **Catalogue** : `.enc[data-vue='catalogue'] .enc-lecture { display: none; }`.
  - **Section « Colonne de lecture »** :
    - titre en petites capitales `--enc-libelle`, comme `.enc-sommaire__titre` ;
    - entrées en blocs `display: grid; gap: .15rem; padding: .7rem .8rem`, séparées par `--enc-filet` ;
    - survol `--enc-voile` ;
    - entrée courante : filet gauche `--cat-couleur` et nom `--enc-titre` en gras ;
    - surtitre `.7rem` `--enc-accent` ;
    - nom `.95rem` `--enc-titre` ;
    - description `.84rem` `--enc-texte-doux`, limitée à 2 lignes (`-webkit-line-clamp: 2`) ;
    - durée `.76rem` `--enc-texte-pale`.
  - **Bouton de la vue chapitre** : `.enc-chapitre__commencer { margin: 1.4rem 0 0; }`.
  - **Rubriques** : supprimer les règles `.enc-sommaire__rubriques` (l. 69–72 et la mention l. 392).

- [ ] **Step 3 : modifier `themes/moto.css`**
  - `.enc-lecture` reçoit le même panneau que `.enc-sommaire__boite` : fond `var(--enc-panneau)`, filet, rayon 4 px, padding `1rem .8rem`.
  - L'entrée courante a pour fond `var(--enc-voile)`.

- [ ] **Step 4 : vérifier dans le navigateur** (serveur `omnis`, `?c=moto`) :
  - **Largeurs** : à 2000, 1440, 1200, 1199, 900 et 375 px, sur la présentation, un chapitre, un article et le catalogue.
  - Expected : trois colonnes à partir de 1 200 px, avec le centre ≤ 1 040 px.
  - Expected : la colonne passe sous le contenu en dessous de 1 200 px, et elle est absente du catalogue.
  - Expected : `scrollWidth === innerWidth` à 375 px.
  - Expected : contraste ≥ 4,5 (même audit qu'au thème sombre), et aucune erreur console.
  - **Parcours de clics** :
    1. clic sur un article dans la colonne → l'article s'affiche au centre, avec l'entrée marquée ;
    2. « Commencer la lecture » → premier article ;
    3. aller au catalogue puis revenir → la colonne revient.

- [ ] **Step 5 : lancer** `npm test` → Expected : tout passe.

- [ ] **Step 6 : commit**
  ```bash
  git add assets/js/gabarits/encyclopedie.js assets/css/encyclopedie.css themes/moto.css
  git commit -m "Collection Moto en trois colonnes : sommaire, contenu, colonne de lecture"
  ```

### Task 3 : documentation, relecture, publication

**Files:**
- Modify: `themes/README.md` (ajouter `.enc-lecture` au tableau « Éléments du gabarit », retirer les rubriques du sommaire s'il en parle).
- Modify: `README.md` (ajouter `assets/js/gabarits/lecture.js` à la liste des modules s'il y en a une).

- [ ] **Step 1 :** mettre la doc à jour, puis relire le diff complet depuis le commit de départ (`git diff 61f55a4..HEAD`). Points à contrôler : la Review Focus et les conventions du code.
- [ ] **Step 2 :** lancer `npm test` → Expected : tout passe ; commit `Documentation de la colonne de lecture`.
- [ ] **Step 3 :** montrer le résultat à l'utilisateur, puis pousser sur main après son accord et vérifier le site en ligne.
