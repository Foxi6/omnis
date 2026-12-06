/**
 * OMNIS — données des collections.
 *
 * ⚠️ DONNÉES DE DÉMONSTRATION : ces six catégories (reprises de la planche d'intention)
 * ne sont pas les catégories définitives. Pour modifier la bibliothèque, il suffit
 * d'éditer ce tableau : ajouter, retirer ou renommer une catégorie, changer sa couleur
 * de cuir, son icône ou sa place dans les rayonnages.
 *
 * Champs d'une catégorie :
 *  - slug        identifiant d'URL (minuscules, chiffres, tirets) → categorie.html?c=<slug>
 *  - titre       nom affiché sur la tranche du livre
 *  - sousTitre   accroche courte
 *  - description texte d'introduction de la page catégorie
 *  - couleur     couleur du cuir de la reliure (hexadécimal)
 *  - icone       nom d'une icône de assets/js/icones.js
 *  - etagere     numéro d'étagère dans la bibliothèque (1 = la plus haute)
 *  - ordre       position du livre sur son étagère (de gauche à droite)
 *  - theme       personnalisation de la page catégorie :
 *                  couleur / accent / encre / papier → variables CSS --cat-*
 *                  feuille (facultatif) → chemin d'une feuille CSS propre, ex. 'themes/histoire.css'
 *  - sections    rubriques de la page, chacune avec ses contenus { id, titre, resume, type, duree }
 */

export const DEMONSTRATION = true;

export const CATEGORIES = [
  {
    slug: 'histoire',
    titre: 'Histoire',
    sousTitre: 'Les âges et les civilisations',
    description:
      "Des premières cités aux sociétés contemporaines, parcourez les grandes périodes qui ont façonné le monde, leurs acteurs et leurs héritages.",
    couleur: '#1d2d4b',
    icone: 'sablier',
    etagere: 1,
    ordre: 1,
    theme: { couleur: '#1d2d4b', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' },
    sections: [
      {
        id: 'antiquite',
        titre: 'Antiquité',
        contenus: [
          { id: 'histoire-cites-grecques', titre: 'Les cités grecques', resume: "Athènes, Sparte et l'invention de la cité comme communauté politique.", type: 'Dossier', duree: '14 min' },
          { id: 'histoire-alexandrie', titre: "La bibliothèque d'Alexandrie", resume: 'Ambition, fonctionnement et légende du plus célèbre lieu de savoir antique.', type: 'Article', duree: '9 min' },
          { id: 'histoire-rome', titre: "Rome, de la République à l'Empire", resume: "Les étapes d'une transformation politique majeure.", type: 'Chronologie', duree: '11 min' },
        ],
      },
      {
        id: 'moyen-age',
        titre: 'Moyen Âge',
        contenus: [
          { id: 'histoire-scriptoria', titre: 'Les scriptoria monastiques', resume: 'Copier, enluminer et transmettre les textes.', type: 'Article', duree: '8 min' },
          { id: 'histoire-universites', titre: 'Naissance des universités', resume: 'Bologne, Paris, Oxford : un nouveau rapport au savoir.', type: 'Dossier', duree: '12 min' },
        ],
      },
      {
        id: 'epoque-moderne',
        titre: 'Époque moderne',
        contenus: [
          { id: 'histoire-imprimerie', titre: "L'imprimerie et la diffusion des idées", resume: 'Comment le livre imprimé a changé la circulation des connaissances.', type: 'Article', duree: '10 min' },
          { id: 'histoire-lumieres', titre: 'Le siècle des Lumières', resume: "Raison, critique et encyclopédisme au XVIIIe siècle.", type: 'Dossier', duree: '15 min' },
        ],
      },
    ],
  },
  {
    slug: 'sciences',
    titre: 'Sciences',
    sousTitre: 'Comprendre la nature',
    description:
      "Observer, mesurer, expérimenter : découvrez les grandes disciplines scientifiques, leurs méthodes et les questions qu'elles explorent encore.",
    couleur: '#6b1f26',
    icone: 'atome',
    etagere: 1,
    ordre: 2,
    theme: { couleur: '#6b1f26', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' },
    sections: [
      {
        id: 'physique',
        titre: 'Physique',
        contenus: [
          { id: 'sciences-lumiere', titre: 'La nature de la lumière', resume: 'Onde ou particule ? Histoire d’un débat fondateur.', type: 'Article', duree: '10 min' },
          { id: 'sciences-gravitation', titre: 'La gravitation', resume: 'De la chute des corps à la courbure de l’espace-temps.', type: 'Dossier', duree: '13 min' },
        ],
      },
      {
        id: 'vivant',
        titre: 'Sciences du vivant',
        contenus: [
          { id: 'sciences-cellule', titre: 'La cellule', resume: 'L’unité élémentaire de tout être vivant.', type: 'Fiche', duree: '6 min' },
          { id: 'sciences-evolution', titre: "L'évolution des espèces", resume: 'Sélection naturelle, adaptation et diversité du vivant.', type: 'Dossier', duree: '14 min' },
        ],
      },
    ],
  },
  {
    slug: 'philosophie',
    titre: 'Philosophie',
    sousTitre: "L'amour de la sagesse",
    description:
      "Penser le vrai, le juste et le beau : une introduction aux grands courants, aux auteurs et aux questions qui traversent l'histoire de la pensée.",
    couleur: '#1e3d31',
    icone: 'colonne',
    etagere: 1,
    ordre: 3,
    theme: { couleur: '#1e3d31', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' },
    sections: [
      {
        id: 'antiques',
        titre: 'Penseurs antiques',
        contenus: [
          { id: 'philosophie-socrate', titre: 'Socrate et la maïeutique', resume: "« Connais-toi toi-même » : l'art de questionner.", type: 'Article', duree: '8 min' },
          { id: 'philosophie-platon', titre: 'Platon et le monde des Idées', resume: "L'allégorie de la caverne et la théorie des Formes.", type: 'Dossier', duree: '12 min' },
          { id: 'philosophie-aristote', titre: 'Aristote, le savoir organisé', resume: 'Logique, éthique et classification des connaissances.', type: 'Dossier', duree: '13 min' },
        ],
      },
      {
        id: 'notions',
        titre: 'Grandes notions',
        contenus: [
          { id: 'philosophie-verite', titre: 'La vérité', resume: 'Peut-on atteindre une connaissance certaine ?', type: 'Fiche', duree: '7 min' },
          { id: 'philosophie-liberte', titre: 'La liberté', resume: 'Libre arbitre, déterminisme et responsabilité.', type: 'Fiche', duree: '7 min' },
        ],
      },
    ],
  },
  {
    slug: 'arts',
    titre: 'Arts',
    sousTitre: 'Formes, sons et récits',
    description:
      "Peinture, sculpture, musique, architecture, littérature : explorez les œuvres et les mouvements qui expriment la sensibilité humaine.",
    couleur: '#3c2452',
    icone: 'lyre',
    etagere: 2,
    ordre: 1,
    theme: { couleur: '#3c2452', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' },
    sections: [
      {
        id: 'beaux-arts',
        titre: 'Beaux-arts',
        contenus: [
          { id: 'arts-sculpture-grecque', titre: 'La sculpture grecque', resume: "Du style archaïque à l'idéal classique.", type: 'Dossier', duree: '11 min' },
          { id: 'arts-perspective', titre: 'La perspective à la Renaissance', resume: "Quand la peinture apprend à représenter l'espace.", type: 'Article', duree: '9 min' },
        ],
      },
      {
        id: 'musique',
        titre: 'Musique',
        contenus: [
          { id: 'arts-modes-grecs', titre: 'Les modes musicaux grecs', resume: 'Harmonie, gammes et éthos dans la musique antique.', type: 'Article', duree: '8 min' },
          { id: 'arts-orchestre', titre: "Naissance de l'orchestre", resume: 'Instruments, ensembles et grandes formes.', type: 'Fiche', duree: '6 min' },
        ],
      },
    ],
  },
  {
    slug: 'technologie',
    titre: 'Technologie',
    sousTitre: "L'art de concevoir",
    description:
      "Outils, machines, réseaux : comprenez comment les inventions naissent, fonctionnent et transforment nos façons de vivre et de connaître.",
    couleur: '#6e3d1c',
    icone: 'engrenage',
    etagere: 2,
    ordre: 2,
    theme: { couleur: '#6e3d1c', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' },
    sections: [
      {
        id: 'mecanique',
        titre: 'Mécanique',
        contenus: [
          { id: 'technologie-anticythere', titre: "La machine d'Anticythère", resume: 'Le plus ancien calculateur astronomique connu.', type: 'Article', duree: '9 min' },
          { id: 'technologie-vapeur', titre: 'La machine à vapeur', resume: "L'énergie qui a lancé la révolution industrielle.", type: 'Dossier', duree: '12 min' },
        ],
      },
      {
        id: 'information',
        titre: 'Information',
        contenus: [
          { id: 'technologie-ecriture', titre: "De l'écriture au code", resume: 'Une histoire des supports de l’information.', type: 'Dossier', duree: '14 min' },
          { id: 'technologie-reseaux', titre: 'Les réseaux', resume: 'Comment les machines communiquent entre elles.', type: 'Fiche', duree: '7 min' },
        ],
      },
    ],
  },
  {
    slug: 'geographie',
    titre: 'Géographie',
    sousTitre: 'Lire le monde',
    description:
      "Territoires, paysages, climats et sociétés : apprenez à lire les cartes et à comprendre l'organisation de l'espace terrestre.",
    couleur: '#1f4253',
    icone: 'globe',
    etagere: 2,
    ordre: 3,
    theme: { couleur: '#1f4253', accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' },
    sections: [
      {
        id: 'physique',
        titre: 'Géographie physique',
        contenus: [
          { id: 'geographie-climats', titre: 'Les climats du monde', resume: 'Zones climatiques, saisons et grands équilibres.', type: 'Carte', duree: '8 min' },
          { id: 'geographie-reliefs', titre: 'Reliefs et paysages', resume: "Comment se forment montagnes, vallées et littoraux.", type: 'Dossier', duree: '11 min' },
        ],
      },
      {
        id: 'cartographie',
        titre: 'Cartographie',
        contenus: [
          { id: 'geographie-ptolemee', titre: 'La carte de Ptolémée', resume: "Représenter le monde connu dans l'Antiquité.", type: 'Article', duree: '9 min' },
          { id: 'geographie-projections', titre: 'Les projections cartographiques', resume: 'Pourquoi aucune carte plane n’est parfaitement fidèle.', type: 'Fiche', duree: '6 min' },
        ],
      },
    ],
  },
];

/** Catégories triées dans l'ordre des rayonnages (étagère, puis ordre). */
export function categoriesOrdonnees(list = CATEGORIES) {
  return [...list].sort((a, b) => a.etagere - b.etagere || a.ordre - b.ordre);
}

export function getCategorie(slug) {
  if (!slug) return null;
  return CATEGORIES.find(c => c.slug === slug) ?? null;
}

/** Catégories précédente et suivante (en boucle) dans l'ordre des rayonnages. */
export function voisines(slug) {
  const liste = categoriesOrdonnees();
  const i = liste.findIndex(c => c.slug === slug);
  if (i === -1) return { precedente: null, suivante: null };
  return {
    precedente: liste[(i - 1 + liste.length) % liste.length],
    suivante: liste[(i + 1) % liste.length],
  };
}

/** Vérifie la cohérence des données ; renvoie la liste des erreurs (vide si tout va bien). */
export function validerCategories(list, nomsIcones = null) {
  const erreurs = [];
  const slugs = new Set();
  const idsContenus = new Set();
  list.forEach((c, i) => {
    const ref = `catégorie #${i + 1} (${c.slug ?? '?'})`;
    if (!c.slug || !/^[a-z0-9-]+$/.test(c.slug)) erreurs.push(`${ref} : slug invalide`);
    else if (slugs.has(c.slug)) erreurs.push(`${ref} : slug en double`);
    slugs.add(c.slug);
    if (!c.titre || !String(c.titre).trim()) erreurs.push(`${ref} : titre manquant`);
    if (!/^#[0-9a-fA-F]{6}$/.test(c.couleur ?? '')) erreurs.push(`${ref} : couleur invalide (format #rrggbb attendu)`);
    if (nomsIcones && !nomsIcones.includes(c.icone)) erreurs.push(`${ref} : icone inconnue « ${c.icone} »`);
    if (!Number.isInteger(c.etagere) || c.etagere < 1) erreurs.push(`${ref} : etagere doit être un entier ≥ 1`);
    if (!Number.isFinite(c.ordre)) erreurs.push(`${ref} : ordre manquant`);
    if (!Array.isArray(c.sections)) erreurs.push(`${ref} : sections doit être un tableau`);
    (c.sections ?? []).forEach(s => (s.contenus ?? []).forEach(ct => {
      if (!ct.id) erreurs.push(`${ref} : contenu sans id`);
      else if (idsContenus.has(ct.id)) erreurs.push(`${ref} : id de contenu en double « ${ct.id} »`);
      idsContenus.add(ct.id);
    }));
  });
  return erreurs;
}
