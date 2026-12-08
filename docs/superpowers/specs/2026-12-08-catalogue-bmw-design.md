# Collection Moto — catalogue BMW 2000 → aujourd'hui (design)

Date : 2026-12-08 · Statut : à valider par l'utilisateur.

## Intention

Le catalogue « La famille des motos » devient une vraie référence pour une marque. On
commence par BMW : toutes les motos vendues de 2000 à aujourd'hui, une fiche par
version, avec des chiffres sourcés et des photos libres. Les données de démonstration
(11 motos de 9 marques, 111 photos) disparaissent. Sur la page du catalogue, les trois
colonnes s'écartent et la moto au centre s'agrandit. Les crédits deviennent discrets.
D'autres marques suivront plus tard, avec la même méthode.

## Décisions de l'utilisateur

1. **Catalogue :** BMW uniquement pour l'instant, de 2000 à aujourd'hui, toutes gammes.
   Une fiche par version : R 1250 GS et R 1250 GS Adventure séparées, chaque génération
   aussi. **Pas de scooters** (C 400, C 650, CE 04, CE 02, C1).
2. **Sources des informations :** Wikipédia, sites constructeur, Moto Journal, Moto
   Magazine (motomag.com), Moto-Planète. On ne reprend que les chiffres et les faits, cités
   comme sources sur chaque fiche. Aucun texte n'est recopié.
3. **Photos :** uniquement des photos libres de Wikimedia Commons. Les photos des sites
   constructeur et des magazines sont protégées et ne sont pas reprises.
4. **Crédits photo :**
   - ils quittent la page de la collection et vont sur une page « Sources et crédits »,
     liée en petit tout en bas ;
   - les licences libres imposent de citer l'auteur, donc la mention ne disparaît pas,
     elle est seulement déplacée ;
   - les sources des informations restent visibles sur chaque fiche.
5. **À retirer :** les 11 motos de démonstration et les 111 photos, y compris celles de
   l'en-tête et des chapitres. Les chapitres et les articles de démonstration restent,
   avec un emplacement sans photo.
6. **Parcours du catalogue :**
   - un champ de recherche ;
   - des filtres par gamme, puis par type et par année ;
   - une liste groupée par gamme, qui défile dans sa colonne.
7. **Mise en page :** les trois colonnes du catalogue s'écartent jusqu'aux bords (comme les
   pages chapitre) et le centre (moto, galerie) s'agrandit.

## Objectifs

### A. Mise en page du catalogue (≥ 1 200 px)

- **Grille :** même logique que les pages chapitre. Largeur `min(100 % − 2 × clamp(1rem,
  1.6vw, 2rem), 2200px)`. L'en-tête du chapitre (titre, introduction) est au-dessus.
- **Colonne de gauche :** recherche, filtres et liste, d'environ 260 à 340 px. Elle est
  collante (`sticky`) et sa liste défile à l'intérieur, sans faire défiler la page.
- **Centre :** fluide et nettement plus large qu'aujourd'hui ; la galerie suit la largeur.
- **Colonne de droite :** fiche technique, d'environ 300 à 400 px.
- **Tablette :** la disposition actuelle reste : filtres à gauche, moto puis fiche.
- **Mobile :** la disposition actuelle reste : filtres repliables, bande de modèles, moto,
  fiche.

### B. Parcours de plus de 100 versions

- **Recherche :** elle filtre la liste au fil de la frappe, sans tenir compte des
  majuscules ni des accents (« r1300 », « 1300 gs », « adventure »). Elle se combine
  avec les filtres.
- **Gamme :** elle remplace le filtre « Marque », qui ne sert plus avec une seule marque.
  Le filtre redevient visible quand une deuxième marque arrive. Gammes de départ :

  | Gamme | Contenu |
  |---|---|
  | GS | trails boxer |
  | R | roadsters boxer |
  | RS · S · ST | routières sportives boxer |
  | RT | GT boxer |
  | K | 4 et 6 cylindres |
  | S · M | S 1000, HP4, M 1000 |
  | F | bicylindres parallèles et F 650 monocylindre |
  | G | monocylindres G 310, G 450, G 650, F 450 GS |
  | Heritage | R 1200 C, R nineT, R 12, R 18 |

  Le constructeur ajuste cette liste aux sources.
- **Type :** le type et l'année restent. Types complétés au besoin, en gardant les
  descriptions pour débutants. Exemples : « Routière » pour les RS, ST et XR, « Enduro »
  pour la G 450 X et la HP2 Enduro.
- **Liste groupée par gamme :** un intertitre par gamme, avec son nombre de versions.
  Dans une gamme, les versions sont classées de la plus récente à la plus ancienne.
- **Aucun résultat :** l'état vide actuel reste (« Aucun modèle ne correspond »,
  avec « Réinitialiser »).

### C. Contenu BMW

- **Périmètre :**
  - toute moto BMW vendue en France ou en Europe une partie de l'année 2000 ou après,
    y compris celles lancées avant 2000 et encore vendues ensuite (ex. K 1200 RS,
    R 1150 GS) ;
  - exclues : les scooters, les modèles réservés à d'autres marchés (ex. G 310 RR en
    Inde) et les séries spéciales sans fiche technique propre (Option 719, éditions
    anniversaire), qui sont citées dans « À retenir » ;
  - une nouvelle fiche à chaque nouvelle génération (moteur ou cadre changés), selon le
    découpage de Wikipédia ; les évolutions mineures sont signalées dans « À retenir ».
- **Fiche :**
  - même modèle de données qu'aujourd'hui (`modeles.js`, `fiches-techniques.js`),
    plus un champ `gamme` ;
  - règle inchangée : **aucune valeur inventée** ;
  - une valeur sans source affiche « Non renseigné » ;
  - chaque fiche liste ses sources et sa date de relevé ;
  - les textes « À retenir » sont rédigés pour un débutant.
- **Sources par ordre de préférence :**
  1. fiche ou communiqué du constructeur (bmw-motorrad.fr, BMW Group PressClub), texte seulement ;
  2. Wikipédia (fr, en, de) ;
  3. Moto-Planète, Moto Journal, motomag.com.
  Un site qui refuse la lecture automatique est laissé de côté.
- **Photos :**
  - Wikimedia Commons uniquement, d'une à trois vues par version, cinq au maximum ;
  - même traitement qu'avant : WebP à plusieurs largeurs, auteur, licence et lien ;
  - sans photo libre trouvée, une silhouette graphite avec « Photo à venir » s'affiche
    à la place de la galerie et de la vignette.
- **Livraison par gamme, GS d'abord.** Chaque gamme terminée est publiable : le
  catalogue n'affiche que les gammes faites. Ordre proposé : GS, R, RT, RS · S · ST, K,
  S · M, F, G, Heritage.

### D. Retrait des données de démonstration

- **Ce qui part :**
  - les 111 fichiers de `assets/img/moto/` ;
  - leurs entrées dans `photos.js` ;
  - les 11 modèles et fiches ;
  - les constructeurs autres que BMW.
- **En-tête de la collection, chapitres et cartes de l'accueil :** un emplacement sans
  photo, c'est-à-dire un cadre graphite avec l'icône du chapitre, aux mêmes proportions.
- **Ce qui reste :** les textes des chapitres et les articles de démonstration.

### E. Crédits discrets

- **Page de la collection :** le bloc « Crédits photographiques » disparaît. Il est
  remplacé par un petit lien « Sources et crédits » tout en bas, sous les collections
  voisines.
- **Page « Sources et crédits » de la collection :**
  - les photos utilisées, groupées par modèle, avec auteur, licence et lien ;
  - la liste des sites d'information consultés.
- **Fiche technique :** la légende de crédit sous la photo de la galerie disparaît.
  Les sources d'information restent en bas de chaque fiche.

## Non-objectifs

- Les autres marques, les scooters et la rédaction des articles.
- Une recherche globale du site par modèle : elle existe déjà via
  `entreesRechercheModeles` et suivra les nouvelles données.

## Anti-objectifs

- Un chiffre inventé ou « estimé » sans source.
- Un texte, une photo ou une mise en page recopiés d'un site protégé.
- Des crédits de photos libres supprimés : ce serait une violation de licence.
- Une colonne de gauche interminable qui fait défiler toute la page.

## Approches

- **Parcours (choix de l'utilisateur) :**
  - retenu : « gammes + recherche » ;
  - écarté : « gamme d'abord » (un clic de plus pour changer de gamme) ;
  - écarté : « frise chronologique » (bien pour l'histoire, moins direct pour trouver
    une moto).
- **Données :** un fichier par gamme (`modeles/gs.js`, `fiches/gs.js`…) plutôt qu'un seul
  fichier de plus de 100 entrées. Les livraisons gamme par gamme restent lisibles et les
  conflits rares. `index.js` les rassemble.
- **Crédits :** une page dédiée plutôt qu'une fenêtre. On peut la lier, elle s'imprime et
  ne gêne pas la lecture.

## Laissé au constructeur

- La liste exacte des versions, établie à partir des sources et consignée avec les sources
  qui la justifient. Elle est montrée à l'utilisateur avant de remplir les fiches.
- Les largeurs exactes, la forme de la silhouette et le style du lien « Sources et crédits ».
- La mise à jour des tests liés aux anciennes motos : filtres, recherche, validation des
  données.

## Décisions de Claude (à relire)

- **Page des crédits :** `sources.html?c=<slug>`, une page commune à toutes les
  collections, avec l'en-tête et le bas de page du site.
- **Première publication :** mise en page, retrait des données de démonstration, crédits
  discrets et gamme GS complète. Les gammes suivantes sont publiées au fur et à mesure,
  chaque fois avec l'accord de l'utilisateur.
- **Filtre de gamme :** il ne propose que les gammes qui ont au moins une version.
