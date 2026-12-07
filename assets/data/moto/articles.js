/**
 * OMNIS · Moto — fiches d'articles des chapitres.
 *
 * DONNÉES DE DÉMONSTRATION : titres et descriptions provisoires, durées de lecture
 * indicatives ; le contenu définitif sera rédigé plus tard. Remplacer une fiche ici
 * suffit : la page, le livre 3D et la recherche se mettent à jour.
 *
 * Champs : id (unique, minuscules et tirets), chapitre (id de chapitres.js), titre,
 * description, duree, photo (facultatif : clé de photos.js), demo (true tant que
 * l'article n'est pas rédigé).
 */
export const ARTICLES = [
  // 01 — C'est quoi la moto ?
  { id: 'quoi-definition', chapitre: 'quoi', titre: "Qu'est-ce qu'une moto ?", description: "Un véhicule à deux roues mû par un moteur : ce qui la distingue d'un vélo, d'un scooter ou d'un cyclomoteur.", duree: '4 min', demo: true },
  { id: 'quoi-principes', chapitre: 'quoi', titre: 'Comment avance une moto ?', description: 'Moteur, transmission, freins et équilibre : les grands principes expliqués simplement, sans entrer dans la mécanique.', duree: '5 min', demo: true },
  { id: 'quoi-univers', chapitre: 'quoi', titre: "L'univers motocycliste", description: "Passion, liberté, entraide entre motards : ce qui fait de la moto bien plus qu'un moyen de transport.", duree: '5 min', demo: true },
  // 02 — L'histoire de la moto
  { id: 'histoire-origines', chapitre: 'histoire', titre: 'Les origines de la moto', description: "À la fin du XIXe siècle, les premiers inventeurs installent un moteur sur un cadre à deux roues.", duree: '6 min', demo: true },
  { id: 'histoire-periodes', chapitre: 'histoire', titre: 'Les grandes périodes', description: 'Des pionniers aux motos modernes : les étapes qui ont façonné la moto au fil du XXe siècle.', duree: '8 min', demo: true },
  { id: 'histoire-evolution', chapitre: 'histoire', titre: "L'évolution des motocyclettes", description: "Confort, sécurité, performances : comment les motos ont changé de forme et d'usage au fil des décennies.", duree: '7 min', demo: true },
  // 03 — La moto au quotidien
  { id: 'quotidien-usage', chapitre: 'quotidien', titre: 'La moto au quotidien', description: 'Aller au travail, se promener, voyager : les différentes façons d’utiliser une moto chaque jour.', duree: '4 min', demo: true },
  { id: 'quotidien-deplacements', chapitre: 'quotidien', titre: 'Se déplacer à moto', description: 'Circulation, stationnement, trajets en ville et sur la route : ce que la moto change dans les déplacements.', duree: '5 min', demo: true },
  { id: 'quotidien-avantages', chapitre: 'quotidien', titre: 'Avantages et inconvénients', description: "Agilité, plaisir et gain de temps d'un côté ; météo, vulnérabilité et équipement de l'autre.", duree: '5 min', demo: true },
  { id: 'quotidien-cout', chapitre: 'quotidien', titre: 'Coût et aspects pratiques', description: 'Permis, équipement, assurance, entretien : les postes de dépense et les démarches à connaître.', duree: '6 min', demo: true },
  // 04 — La moto en compétition
  { id: 'competition-disciplines', chapitre: 'competition', titre: 'Les grandes disciplines', description: 'Vitesse sur circuit, endurance, motocross, trial, rallye-raid : les grandes familles de la course à moto.', duree: '6 min', demo: true },
  { id: 'competition-internationales', chapitre: 'competition', titre: 'Les compétitions internationales', description: 'Championnats du monde et courses légendaires : les rendez-vous qui font vibrer les passionnés.', duree: '6 min', demo: true },
  { id: 'competition-categories', chapitre: 'competition', titre: 'Les catégories de course', description: 'Cylindrées, motos dérivées de la série ou prototypes : comment les courses classent les machines.', duree: '5 min', demo: true },
  { id: 'competition-machines', chapitre: 'competition', titre: 'Les grandes machines de compétition', description: "Les motos qui ont marqué l'histoire de la course, et ce qui les rend si particulières.", duree: '7 min', demo: true },
];
