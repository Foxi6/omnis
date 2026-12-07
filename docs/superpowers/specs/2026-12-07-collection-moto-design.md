# Collection Moto — conception

Date : 2026-12-07 · Source : demande détaillée « OMNIS — Refonte de la collection Moto ».
Sauvegarde préalable : `sauvegardes/2026-12-07_avant-refonte-moto/` (locale, hors dépôt).

## Intention

Faire de la collection Moto une collection à part entière, avec sa propre personnalité
(magazine, catalogue de constructeur, beau livre), tout en restant reconnaissable comme
OMNIS. Public : débutants. On découvre d'abord ce qu'est une moto, puis son histoire, ses
usages, la compétition, et enfin on explore les familles, les marques et les modèles
dans un vrai catalogue visuel.

## Objectifs

1. Direction artistique Moto (palette ci-dessous, photos réalistes).
2. Page de collection : sommaire de 5 chapitres, en-tête immersif, 5 cartes, articles
   affichés dans la zone centrale sans quitter la page.
3. Interface « Famille des motos » : filtres marque / type / année, présentation du
   modèle avec galerie multi-angles, fiche technique commentée et « À retenir ».
4. Bandeau bas des pages Moto : chouette perchée sur une moto, plus de rayonnage.
5. Architecture réutilisable par les futures collections, données séparées.

## Non-objectifs (étape suivante)

- Rédaction définitive des articles (fiches de démonstration seulement).
- Catalogue complet : une dizaine de modèles de démonstration.
- Modification des autres collections, de l'accueil ou de la bibliothèque.

## Anti-objectifs

- Style jeu vidéo, futuriste, néons, effets métalliques appuyés, fonds chargés.
- Mécanique avancée, démontage, jargon technique non expliqué.
- Caractéristiques techniques inventées ou non sourcées.
- Bandeaux haut et bas différents du reste du site (hors illustration du bas sur Moto).

## Contraintes

- Palette Moto : bleu nuit `#101923`, or antique `#C5A16B`, ivoire `#F2EBDD`,
  bordeaux `#6B1F26`, noir graphite `#17191C`, gris métallique `#777B80`.
- Site statique, sans dépendance ni build ; CSP actuelle (`default-src 'self'`) :
  toutes les photos sont téléchargées et servies par le site.
- Photos : Wikimedia Commons (licences libres), auteur, licence et lien source
  conservés pour chaque photo et affichés (légende + crédits).
- Accessibilité : clavier, `aria-current`, textes alternatifs, « réduire les animations ».
- Les données techniques citent leur source ; une donnée introuvable reste
  « non renseignée ».

## Approches envisagées

| Approche | Avantages | Inconvénients |
|---|---|---|
| **A. Gabarit dédié dans `categorie.html`, choisi par les données** (retenue) | Même adresse `categorie.html?c=moto` : livre 3D, recherche, liens « collection voisine » et bandeaux continuent de fonctionner ; toute future collection active le même gabarit avec ses propres données | Le script de la page catégorie doit savoir déléguer à un gabarit |
| B. Page séparée `moto.html` | Indépendance totale | Doublon des bandeaux, liens à réécrire partout, rien de réutilisable |
| C. Seulement une feuille de thème sur le gabarit actuel | Très léger | Impossible d'obtenir les cartes, les vues et le catalogue demandés |

Choix (validé par la demande : « travailler sur l'architecture existante ») : **A**.

## Architecture

### Sélection du gabarit

`data.js`, collection `moto` : `gabarit: 'encyclopedie'`, `pied: { illustration }`,
`rayonnage: false`. `categorie.js` garde le gabarit commun pour les autres collections ;
pour Moto il importe `assets/js/gabarits/encyclopedie.js`, qui remplit `<main>`.
Les bandeaux haut et bas restent le balisage commun ; sur Moto seule l'image du
bas change et la section « Autres collections » n'est pas affichée.
`validerCategories` contrôle les nouveaux champs (gabarit connu, chemins locaux).

### Fichiers

```
assets/js/gabarits/encyclopedie.js   vue collection : sommaire, en-tête, cartes, articles, routage
assets/js/gabarits/catalogue.js      vue « Famille des motos »
assets/js/composants/filtres.js      filtres combinables (marque, type, année)
assets/js/composants/galerie.js      galerie multi-angles (flèches, miniatures, clavier)
assets/js/composants/fiche-technique.js  caractéristiques commentées + « À retenir »
assets/css/encyclopedie.css          mise en page générique des deux vues
themes/moto.css                      direction artistique Moto (couleurs, ambiance)
assets/data/moto/chapitres.js        5 chapitres (numéro, titre, icône, photo, résumé, rubriques)
assets/data/moto/articles.js         fiches d'articles par chapitre (démo)
assets/data/moto/constructeurs.js    marques (nom, pays, logo texte)
assets/data/moto/types.js            types de motos (nom, description simple)
assets/data/moto/modeles.js          modèles (marque, type, années, vues photo)
assets/data/moto/fiches-techniques.js caractéristiques + source + date de relevé
assets/data/moto/photos.js           chaque photo : fichier, auteur, licence, lien source
assets/img/moto/...                  photos WebP (ambiance/, modeles/<id>/<vue>-<largeur>.webp)
```

Les modèles ne sont jamais écrits dans le HTML : tout est généré depuis ces fichiers.
Une future collection crée `assets/data/<slug>/` et `themes/<slug>.css`, puis
déclare `gabarit: 'encyclopedie'` (le catalogue est facultatif).

### Compatibilité

- Le livre 3D et la recherche lisent `sections` : pour Moto, `sections` est dérivé des
  chapitres et articles (aucune double saisie).
- La recherche indexe aussi les modèles et ouvre directement leur fiche.

### Navigation (sans rechargement, bouton Retour du navigateur compris)

| Adresse | Vue |
|---|---|
| `categorie.html?c=moto` | accueil de la collection (en-tête + 5 cartes) |
| `…#chapitre-<id>` | articles du chapitre, sommaire actif |
| `…#<id-article>` | ouvre le chapitre de l'article et le met en lumière (liens de recherche) |
| `…#famille` | interface « Famille des motos » |
| `…#famille/<id-modele>` | modèle sélectionné |

## Interface 1 — Collection Moto

- **Sommaire gauche** (collant sur ordinateur, repliable sur mobile) : 5 chapitres dans
  l'ordre demandé, chacun avec numéro, titre, petite icône dessinée en SVG (même trait
  que les icônes OMNIS) et état actif visible (filet bordeaux + or). Les rubriques du
  chapitre actif se déplient sous son titre.
- **En-tête** : « MOTO », « Deux roues et un moteur », courte présentation, grande photo.
- **5 cartes** : photo, numéro, titre, description, lien. Survol : légère élévation et
  zoom lent de la photo.
- **Chapitre ouvert** : titre, introduction, fiches d'articles (titre, description,
  illustration éventuelle, durée de lecture, bouton « Consulter », mention « démo »).
  Transition : fondu court. Le chapitre 05 ouvre l'interface 2.

## Interface 2 — Famille des motos

Pas de sommaire ni de cartes de chapitres ; bouton « Retour au sommaire » en haut à gauche.

- **Colonne gauche** : filtres marque, type, année (de 2000 à l'année en cours ; un
  modèle correspond si l'année tombe dans sa période de production), combinables,
  avec compteur et « Réinitialiser » ; dessous, la liste des modèles correspondants
  (miniature, nom, génération).
- **Colonne centrale** : nom complet, constructeur, années, grande photo, galerie
  (profil gauche, profil droit, avant, arrière, trois-quarts selon disponibilité),
  flèches, miniatures, clavier, légende avec le crédit.
- **Colonne droite** : fiche technique. Chaque ligne = nom, valeur, phrase simple qui
  explique ce que la donnée veut dire, et une petite jauge qui situe la valeur parmi les
  modèles du catalogue (contexte plutôt que chiffres bruts). Rubrique « À retenir »
  (2 ou 3 faits simples, tirés des sources). Source et date de relevé en bas.

## Responsive

- Ordinateur : sommaire fixe, grande zone centrale ; catalogue en 3 colonnes.
- Tablette : sommaire compact (numéros + icônes) ; catalogue en 2 colonnes
  (filtres + liste à gauche, moto puis fiche à droite).
- Mobile : sommaire repliable ; filtres dans un panneau dépliable ; la moto d'abord,
  la fiche technique ensuite ; bandeaux communs inchangés.

## Bandeau bas des pages Moto

Même structure, mêmes liens. L'illustration de la chouette sur sa branche est remplacée
par une illustration de **la même chouette** (image du logo, inchangée) perchée sur une
moto dessinée en fins traits dorés (SVG), dans la palette et la finesse du logo. Aperçu
validé avant intégration.

## Données de démonstration

Modèles prévus (un modèle est remplacé si Commons n'a pas assez de photos de la bonne
génération) : BMW R 1250 GS (trail), Yamaha YZF-R1 (sportive), Yamaha Tracer 9 GT (GT),
Honda CB650R (roadster), Honda Rebel 500 (custom), Kawasaki Z900 (roadster),
Suzuki GSX-R1000 K5 (sportive, 2005), Ducati Scrambler Icon (néo-rétro),
Triumph Bonneville T120 (néo-rétro), Aprilia Tuono V4 (roadster), KTM 690 SMC R
(supermotard). Neuf marques, sept types, années 2005 à aujourd'hui.

Caractéristiques : relevées dans des sources publiques (fiche constructeur ou article
Wikipédia citant le constructeur), source et date conservées dans la donnée.

Articles : une fiche de démonstration par rubrique listée dans la demande, marquée
« démo » ; les durées de lecture sont provisoires et marquées comme telles.

## Décisions de détail (choix de conception, à vérifier)

- **Bouton « Consulter »** d'un article de démo : ouvre l'article dans la zone centrale
  (titre, description, mention « contenu en préparation »), avec retour au chapitre.
- **Filtres** : toutes les marques et tous les types des fichiers de données sont
  listés avec leur nombre de modèles ; ceux sans modèle sont grisés. À l'ouverture,
  le premier modèle de la liste est sélectionné.
- **Collections voisines** (précédente / suivante) : conservées en bas de la vue
  collection, absentes de la vue catalogue.
- **Crédits photo** : légende sous chaque grande photo + section « Crédits
  photographiques » repliable en bas des deux vues.
- **Livre 3D de Moto** : ses pages imprimées suivent automatiquement les nouveaux
  chapitres.
- **Mobile, catalogue** : bouton « Filtres » (panneau), bande de modèles défilante,
  puis la moto, puis la fiche technique.

## Laissé au constructeur

Détails visuels fins (typographie des chiffres, rythme des cartes), choix exact des
photos d'ambiance, formulation des phrases d'explication des caractéristiques.
