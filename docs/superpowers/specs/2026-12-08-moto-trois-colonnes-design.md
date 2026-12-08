# Collection Moto — mise en page en trois colonnes (design court)

Date : 2026-12-08 · Statut : validé par l'utilisateur.

## Intention

Rendre la page Moto agréable à lire sur grand écran. Le sommaire va à gauche, le contenu
choisi au centre et une colonne de lecture à droite, sur le modèle du catalogue (filtres |
moto | fiche technique). L'utilisateur se concentre sur le design : les contenus
(articles de démonstration) ne changent pas. La page ne doit être ni vide ni trop pleine.

## Objectifs

- **Grand écran (≥ 1200 px).** Trois colonnes collées aux bords de la fenêtre :
  - à gauche, le sommaire ;
  - au centre, le contenu (au plus ≈ 1 040 px, centré) ;
  - à droite, la colonne de lecture.
  Les colonnes latérales sont des panneaux bleu nuit qui restent visibles au défilement
  (`position: sticky`). Leur largeur suit l'écran, d'environ 250 à 340 px.
- **Colonne de droite selon la vue :**

  | Vue | Titre de la colonne | Contenu |
  |---|---|---|
  | Présentation | « Par où commencer » | premier article de chaque chapitre (numéro, titre, durée), puis « Explorer le catalogue » pour le chapitre catalogue |
  | Chapitre | « Dans ce chapitre » | les articles du chapitre ; un clic affiche l'article au centre |
  | Article | « Dans ce chapitre » | la même liste, article en cours marqué (`aria-current`) |
  | Catalogue | aucune | le catalogue garde sa propre disposition, sans sommaire ni colonne de droite |

- **Centre de la vue chapitre :**
  - la liste « Les articles » disparaît ;
  - un bouton « Commencer la lecture » vers le premier article s'ajoute sous l'introduction ;
  - les liens vers le chapitre précédent et le suivant restent en bas.
- **Sommaire.** Les sous-lignes (rubriques) du chapitre ouvert disparaissent, puisque la
  colonne de droite liste ces articles.
- **De 768 à 1 199 px.** Le sommaire reste à gauche (compact sous 1 024 px, comme
  aujourd'hui) et la colonne de lecture passe sous le contenu.
- **Mobile (< 768 px).** Le sommaire reste repliable en haut et la colonne de lecture vient
  après le contenu.

## Non-objectifs

- Aucun nouveau contenu : pas de texte d'article, et les durées restent provisoires.
- Pas de changement du catalogue, des autres collections, de l'en-tête ni du bas de page.

## Anti-objectifs

- Une colonne de droite qui clignote ou change de place à chaque clic.
- Un centre si large que les lignes deviennent pénibles à lire. Les paragraphes restent
  limités à environ 64–72 caractères, comme aujourd'hui.

## Approches

1. **Retenue : colonne permanente dans le squelette du gabarit.** Elle se met à jour à chaque
   changement de vue, comme le sommaire, et ne clignote pas.
2. **Écartée : liste intégrée à chaque vue et placée par le CSS.** Elle est recréée à chaque
   vue, d'où le clignotement et une placement fragile.

## Décisions de l'utilisateur

- Trois colonnes, sommaire à gauche et colonne de lecture à droite.
- Sur la présentation, la colonne affiche « Par où commencer ».
- Le libellé « Les articles » est remplacé par « Dans ce chapitre ».

## Laissé au constructeur (décisions de Claude)

- Largeurs exactes, écarts et seuils.
- Chaque entrée de la colonne affiche :
  - le titre ;
  - une description limitée à 2 lignes (vues chapitre et article) ;
  - la durée ;
  - le badge « démo » une seule fois, en tête de colonne.
- Libellé du bouton : « Commencer la lecture ».
