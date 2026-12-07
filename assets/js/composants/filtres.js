/**
 * OMNIS — filtres combinables d'un catalogue (logique pure, sans DOM).
 * Critères : constructeur, type, année ; ils se combinent en ET. Une année correspond
 * à un modèle si elle tombe dans sa période de production (fin absente = encore produit).
 */

const ANNEE_MIN = 2000;

function correspond(m, { constructeur, type, annee } = {}, anneeCourante) {
  if (constructeur && m.constructeur !== constructeur) return false;
  if (type && m.type !== type) return false;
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
 * Nombre de modèles pour chaque valeur de `cle` ('constructeur' ou 'type'), en appliquant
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
