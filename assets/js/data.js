/**
 * OMNIS — données des collections.
 *
 * Les quatre collections ci-dessous sont celles d'OMNIS. Les rubriques et contenus de
 * chaque collection sont encore des exemples (voir CONTENUS_EXEMPLES) : remplacez-les
 * au fur et à mesure. Pour modifier la bibliothèque, il suffit d'éditer ce tableau :
 * ajouter, retirer ou renommer une collection, changer sa couleur de cuir, son icône
 * ou sa place dans les rayonnages.
 *
 * Champs d'une catégorie :
 *  - slug        identifiant d'URL (minuscules, chiffres, tirets) → categorie.html?c=<slug>
 *  - titre       nom affiché sur la tranche du livre (passe à la ligne entre les mots)
 *  - sousTitre   accroche courte
 *  - description texte d'introduction de la page catégorie
 *  - couleur     couleur du cuir de la reliure (hexadécimal)
 *  - icone       nom d'une icône de assets/js/icones.js
 *  - etagere     numéro d'étagère dans la bibliothèque (1 = la plus haute)
 *  - ordre       position du livre sur son étagère (de gauche à droite)
 *  - theme       personnalisation de la page catégorie :
 *                  couleur / accent / encre / papier → variables CSS --cat-*
 *                  feuille (facultatif) → chemin d'une feuille CSS propre, ex. 'themes/moto.css'
 *  - sections    rubriques de la page, chacune avec ses contenus { id, titre, resume, type, duree }
 *  - gabarit     (facultatif) interface dédiée, parmi GABARITS ; ses données vivent dans assets/data/<slug>/
 *  - pied        (facultatif) { illustration } : image du bandeau bas propre à la collection
 *                  (chouette sur l'objet de la collection, assets/img/pieds/<slug>.webp)
 *  - rayonnage   (facultatif) false pour masquer « Autres collections » en bas de page
 *  - extraRecherche (facultatif) entrées de recherche supplémentaires { titre, contexte, ancre, texte }
 */

import { COLLECTION_MOTO } from '../data/moto/index.js';
import { sectionsDepuisCollection, entreesRechercheModeles } from './collection.js';

/** Gabarits de page disponibles (assets/js/gabarits/<nom>.js). */
export const GABARITS = ['encyclopedie'];

/** true tant que les rubriques et contenus des collections sont des exemples. */
export const CONTENUS_EXEMPLES = true;

const theme = couleur => ({ couleur, accent: '#C5A16B', encre: '#101923', papier: '#F2EBDD' });

export const CATEGORIES = [
  {
    slug: 'moto',
    titre: 'Moto',
    sousTitre: 'Deux roues et un moteur',
    description:
      "Découvrir la moto pas à pas : ce qu'elle est, son histoire, sa place au quotidien et en compétition, puis ses grandes familles, ses constructeurs et ses modèles.",
    couleur: '#6b1f26',
    icone: 'moto',
    etagere: 1,
    ordre: 1,
    // Page sombre : le papier (fond de page, voile d'arrivée, fin de l'ouverture du livre) est bleu nuit.
    theme: { ...theme('#6b1f26'), papier: '#0b0f14', feuille: 'themes/moto.css' },
    // Collection à interface dédiée : chapitres, articles et catalogue dans assets/data/moto/.
    gabarit: 'encyclopedie',
    pied: { illustration: 'assets/img/pieds/moto.webp' },
    rayonnage: false,
    sections: sectionsDepuisCollection(COLLECTION_MOTO),
    extraRecherche: entreesRechercheModeles(COLLECTION_MOTO, 'Moto'),
  },
  {
    slug: 'avion',
    titre: 'Avion',
    sousTitre: 'La conquête du ciel',
    description:
      "Des pionniers aux avions de ligne : découvrez comment l'homme a appris à voler, les principes du vol et les grandes familles d'appareils.",
    couleur: '#1d3354',
    icone: 'avion',
    etagere: 1,
    ordre: 2,
    theme: theme('#1d3354'),
    pied: { illustration: 'assets/img/pieds/avion.webp' },
    sections: [
      {
        id: 'histoire',
        titre: "Histoire de l'aviation",
        contenus: [
          { id: 'avion-pionniers', titre: 'Les pionniers', resume: "Des premiers vols motorisés du début du XXe siècle aux grandes traversées.", type: 'Article', duree: '10 min' },
          { id: 'avion-aviation-commerciale', titre: "L'essor de l'aviation commerciale", resume: "Comment l'avion est devenu un moyen de transport de masse.", type: 'Dossier', duree: '12 min' },
        ],
      },
      {
        id: 'principes',
        titre: 'Principes du vol',
        contenus: [
          { id: 'avion-portance', titre: 'La portance', resume: "Pourquoi une aile permet à un avion de voler.", type: 'Fiche', duree: '6 min' },
          { id: 'avion-propulsion', titre: 'Hélices et réacteurs', resume: 'Les grandes familles de propulsion aéronautique.', type: 'Fiche', duree: '8 min' },
        ],
      },
      {
        id: 'appareils',
        titre: "Types d'appareils",
        contenus: [
          { id: 'avion-familles', titre: "Les familles d'avions", resume: "Avions de ligne, d'affaires, de tourisme, hydravions…", type: 'Dossier', duree: '9 min' },
        ],
      },
    ],
  },
  {
    slug: 'militaire',
    titre: 'Équipement militaire et armes',
    sousTitre: 'Armes et équipements à travers les âges',
    description:
      "De l'hoplite grec au soldat moderne : l'histoire des armes, des protections et de l'équipement militaire, et ce qu'ils racontent de leur époque.",
    couleur: '#3a4530',
    icone: 'casque',
    etagere: 2,
    ordre: 1,
    theme: theme('#3a4530'),
    pied: { illustration: 'assets/img/pieds/militaire.webp' },
    sections: [
      {
        id: 'antiquite',
        titre: 'Équipement antique',
        contenus: [
          { id: 'militaire-hoplite', titre: "L'équipement de l'hoplite", resume: 'Casque, bouclier rond et lance du fantassin grec.', type: 'Article', duree: '9 min' },
          { id: 'militaire-legionnaire', titre: 'Le légionnaire romain', resume: 'Armement et protection du soldat de Rome.', type: 'Dossier', duree: '11 min' },
        ],
      },
      {
        id: 'armes',
        titre: 'Histoire des armes',
        contenus: [
          { id: 'militaire-armes-blanches', titre: 'Les armes blanches', resume: 'Épées, lances et haches à travers les âges.', type: 'Dossier', duree: '12 min' },
          { id: 'militaire-poudre', titre: "L'arrivée de la poudre", resume: 'Comment les armes à feu ont transformé les champs de bataille.', type: 'Article', duree: '10 min' },
        ],
      },
      {
        id: 'protections',
        titre: 'Protections',
        contenus: [
          { id: 'militaire-armures', titre: 'Armures et protections', resume: "De la cotte de mailles aux protections d'aujourd'hui.", type: 'Fiche', duree: '8 min' },
        ],
      },
    ],
  },
  {
    slug: 'musique',
    titre: 'Instruments de musique',
    sousTitre: 'Les voix de la musique',
    description:
      'Cordes, vents, percussions : explorez les familles d’instruments, leur fonctionnement et leur histoire, depuis la lyre antique.',
    couleur: '#3c2452',
    icone: 'lyre',
    etagere: 2,
    ordre: 2,
    theme: theme('#3c2452'),
    pied: { illustration: 'assets/img/pieds/musique.webp' },
    sections: [
      {
        id: 'familles',
        titre: "Familles d'instruments",
        contenus: [
          { id: 'musique-cordes', titre: 'Les cordes', resume: 'Frottées, pincées ou frappées : violon, guitare, harpe, piano.', type: 'Dossier', duree: '11 min' },
          { id: 'musique-vents', titre: 'Les vents', resume: 'Bois et cuivres : du souffle au son.', type: 'Dossier', duree: '10 min' },
          { id: 'musique-percussions', titre: 'Les percussions', resume: 'Tambours, timbales et instruments à lames.', type: 'Fiche', duree: '7 min' },
        ],
      },
      {
        id: 'antiquite',
        titre: 'Instruments antiques',
        contenus: [
          { id: 'musique-lyre', titre: 'La lyre et la cithare', resume: 'Les instruments à cordes de la Grèce antique.', type: 'Article', duree: '8 min' },
          { id: 'musique-aulos', titre: "L'aulos", resume: 'L’instrument à vent double des Grecs.', type: 'Fiche', duree: '6 min' },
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
const IDENTIFIANT = /^[a-z0-9-]+$/;
const COULEUR = /^#[0-9a-fA-F]{6}$/;

export function validerCategories(list, nomsIcones = null) {
  const erreurs = [];
  const slugs = new Set();
  const idsContenus = new Set();
  list.forEach((c, i) => {
    const ref = `catégorie #${i + 1} (${c.slug ?? '?'})`;
    if (!c.slug || !IDENTIFIANT.test(c.slug)) erreurs.push(`${ref} : slug invalide`);
    else if (slugs.has(c.slug)) erreurs.push(`${ref} : slug en double`);
    slugs.add(c.slug);
    if (!c.titre || !String(c.titre).trim()) erreurs.push(`${ref} : titre manquant`);
    if (!COULEUR.test(c.couleur ?? '')) erreurs.push(`${ref} : couleur invalide (format #rrggbb attendu)`);
    if (nomsIcones && !nomsIcones.includes(c.icone)) erreurs.push(`${ref} : icone inconnue « ${c.icone} »`);
    if (!Number.isInteger(c.etagere) || c.etagere < 1) erreurs.push(`${ref} : etagere doit être un entier ≥ 1`);
    if (!Number.isFinite(c.ordre)) erreurs.push(`${ref} : ordre manquant`);
    // Les identifiants deviennent des ancres (#id) et des attributs HTML, les couleurs
    // des valeurs CSS, la feuille un <link> : on n'accepte que des formes sûres.
    const t = c.theme ?? {};
    ['couleur', 'accent', 'encre', 'papier'].forEach(k => {
      if (t[k] !== undefined && !COULEUR.test(t[k])) erreurs.push(`${ref} : theme.${k} invalide (format #rrggbb attendu)`);
    });
    if (t.feuille !== undefined && !/^themes\/[a-z0-9-]+\.css$/.test(t.feuille)) erreurs.push(`${ref} : theme.feuille invalide (chemin themes/<nom>.css attendu)`);
    if (c.gabarit !== undefined && !GABARITS.includes(c.gabarit)) erreurs.push(`${ref} : gabarit inconnu « ${c.gabarit} »`);
    if (c.pied !== undefined && !/^assets\/img\/[a-z0-9/-]+\.(svg|webp|png)$/.test(c.pied?.illustration ?? '')) erreurs.push(`${ref} : pied.illustration invalide (image locale assets/img/… attendue)`);
    if (c.rayonnage !== undefined && typeof c.rayonnage !== 'boolean') erreurs.push(`${ref} : rayonnage doit valoir true ou false`);
    if (!Array.isArray(c.sections)) erreurs.push(`${ref} : sections doit être un tableau`);
    (c.sections ?? []).forEach(s => {
      if (!IDENTIFIANT.test(s.id ?? '')) erreurs.push(`${ref} : id de rubrique invalide « ${s.id} » (minuscules, chiffres, tirets)`);
      (s.contenus ?? []).forEach(ct => {
        if (!ct.id) erreurs.push(`${ref} : contenu sans id`);
        else if (!IDENTIFIANT.test(ct.id)) erreurs.push(`${ref} : id de contenu invalide « ${ct.id} » (minuscules, chiffres, tirets)`);
        else if (idsContenus.has(ct.id)) erreurs.push(`${ref} : id de contenu en double « ${ct.id} »`);
        idsContenus.add(ct.id);
      });
    });
  });
  return erreurs;
}
