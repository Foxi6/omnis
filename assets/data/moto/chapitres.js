/**
 * OMNIS · Moto — chapitres de la collection, dans l'ordre du parcours (du plus simple
 * au plus riche). Pour modifier un chapitre, changer ses textes ici ; ses articles sont
 * dans articles.js, sa photo dans photos.js (clé `photo`), son icône dans icones.js.
 *
 * Champs : id (ancre d'URL : #chapitre-<id>), numero, titre, icone, photo, resume
 * (carte), introduction (en tête du chapitre), rubriques (sommaire), vue (facultatif :
 * 'catalogue' ouvre l'interface « Famille des motos »).
 */
export const CHAPITRES = [
  {
    id: 'quoi',
    numero: 1,
    titre: "C'est quoi la moto ?",
    icone: 'moto-question',
    photo: 'ambiance-quoi',
    resume: "Ce qu'est une moto, comment elle avance et ce qui rend son univers si particulier.",
    introduction: "Avant de parler de modèles ou de courses, posons les bases : ce qu'est une moto, les grands principes qui la font avancer, et ce qui fait de la moto tout un univers.",
    rubriques: ['Définition', 'Principes de base', "Comprendre l'univers motocycliste"],
  },
  {
    id: 'histoire',
    numero: 2,
    titre: "L'histoire de la moto",
    icone: 'sablier',
    photo: 'ambiance-histoire',
    resume: "Des premiers deux-roues à moteur de la fin du XIXe siècle aux motos d'aujourd'hui.",
    introduction: "La moto est née il y a plus d'un siècle, quand des inventeurs ont eu l'idée d'installer un moteur sur un cadre à deux roues. Voici les grandes étapes de son histoire.",
    rubriques: ['Les origines', 'Les grandes périodes', "L'évolution des motocyclettes"],
  },
  {
    id: 'quotidien',
    numero: 3,
    titre: 'La moto au quotidien',
    icone: 'route',
    photo: 'ambiance-quotidien',
    resume: 'Se déplacer à moto : usages, avantages, contraintes et budget.',
    introduction: "Aller travailler, se promener, partir en voyage : la moto se vit aussi au quotidien. Ce chapitre fait le point sur ses usages, ses atouts, ses contraintes et son coût.",
    rubriques: ['Utilisation quotidienne', 'Transport et déplacements', 'Avantages et inconvénients', 'Coût et aspects pratiques'],
  },
  {
    id: 'competition',
    numero: 4,
    titre: 'La moto en compétition',
    icone: 'drapeau',
    photo: 'ambiance-competition',
    resume: 'Vitesse, endurance, tout-terrain : les grandes disciplines et leurs machines.',
    introduction: "Sur circuit, sur la terre ou dans le désert, la moto se mesure aussi en course. Découvrez les grandes disciplines, les compétitions qui les font vivre et les machines qui les ont marquées.",
    rubriques: ['Les grandes disciplines', 'Les compétitions internationales', 'Les catégories de course', 'Les grandes machines de compétition'],
  },
  {
    id: 'famille',
    numero: 5,
    titre: 'La famille des motos',
    icone: 'motos',
    photo: 'ambiance-famille',
    resume: 'Explorer les types de motos, les constructeurs et leurs modèles dans un catalogue visuel.',
    introduction: 'Sportives, roadsters, trails, customs… Parcourez les grandes familles de motos, leurs constructeurs et leurs modèles.',
    rubriques: ['Présentation des différents types de motos', 'Découverte des constructeurs', 'Exploration des modèles'],
    vue: 'catalogue',
  },
];
