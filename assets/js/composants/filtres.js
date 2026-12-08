/**
 * OMNIS — filtres combinables d'un catalogue (logique pure, sans DOM).
 * Critères : constructeur, gamme, type, année et texte recherché ; ils se combinent en ET.
 * Une année correspond à un modèle si elle tombe dans sa période de production (fin
 * absente = encore produit). La recherche ignore majuscules, accents et espaces.
 */
import { normaliser } from '../recherche.js';

const ANNEE_MIN = 2000;

const compact = s => normaliser(s).replace(/[^a-z0-9]/g, '');

/** Vrai si chaque mot de `requete` se retrouve dans `nom` (« r1300gs », « 1300 gs »…). */
export function correspondTexte(nom, requete) {
  const cible = compact(nom);
  return normaliser(requete).split(' ').map(compact).filter(Boolean).every(mot => cible.includes(mot));
}

function correspond(m, { constructeur, gamme, type, annee, texte } = {}, anneeCourante) {
  if (constructeur && m.constructeur !== constructeur) return false;
  if (gamme && m.gamme !== gamme) return false;
  if (type && m.type !== type) return false;
  if (texte && !correspondTexte(m.nom, texte)) return false;
  if (annee) {
    const { debut, fin } = m.annees ?? {};
    if (!(debut <= annee && annee <= (fin ?? anneeCourante))) return false;
  }
  return true;
}

/** Modèles qui répondent à tous les critères, dans l'ordre des données. */
export function filtrerModeles(modeles, criteres = {}, anneeCourante = new Date().getFullYear()) {
  return modeles.filter(m => correspond(m, criteres, anneeCourante));
}

/**
 * Nombre de modèles pour chaque valeur de `cle` ('constructeur', 'gamme' ou 'type'), en appliquant
 * les autres critères mais pas celui de `cle` : le compteur dit combien de modèles on
 * verrait en choisissant cette option.
 */
export function compterParOption(modeles, criteres = {}, cle, anneeCourante = new Date().getFullYear()) {
  const autres = { ...criteres, [cle]: undefined };
  const n = new Map(modeles.map(m => [m[cle], 0]));
  modeles.forEach(m => { if (correspond(m, autres, anneeCourante)) n.set(m[cle], n.get(m[cle]) + 1); });
  return n;
}

/** Années du filtre, de l'année en cours à 2000. */
export function anneesProposees(anneeCourante = new Date().getFullYear()) {
  return Array.from({ length: anneeCourante - ANNEE_MIN + 1 }, (_, i) => anneeCourante - i);
}

/**
 * Modèles regroupés par gamme, dans l'ordre de `gammes` (gammes sans modèle omises) ;
 * dans chaque gamme, du plus récent au plus ancien, puis par nom.
 */
export function grouperParGamme(modeles, gammes) {
  const tri = (a, b) => (b.annees?.debut ?? 0) - (a.annees?.debut ?? 0) || String(a.nom ?? a.id).localeCompare(String(b.nom ?? b.id), 'fr');
  return gammes
    .map(gamme => ({ gamme, modeles: modeles.filter(m => m.gamme === gamme.id).sort(tri) }))
    .filter(g => g.modeles.length);
}
