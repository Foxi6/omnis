/**
 * OMNIS — jauges de la fiche technique (logique pure, sans DOM) : elles situent la valeur
 * d'un modèle parmi celles du catalogue, pour donner du contexte plutôt qu'un chiffre seul.
 */

const CH_PAR_KW = 1.35962;
const CH_PAR_HP = 1.01387;

/** Valeur numérique comparable d'une caractéristique (puissance en ch), ou null. */
export function valeurCaracteristique(fiche, cle) {
  const v = fiche?.[cle];
  if (v == null) return null;
  switch (cle) {
    case 'cylindree': return v.cm3 ?? null;
    case 'puissance':
      if (v.ch != null) return v.ch;
      if (v.kw != null) return Math.round(v.kw * CH_PAR_KW);
      if (v.hp != null) return Math.round(v.hp * CH_PAR_HP);
      return null;
    case 'couple': return v.nm ?? null;
    case 'poids': return v.kg ?? null;
    case 'selle': return v.mm ?? null;
    case 'reservoir': return v.l ?? null;
    default: return null;
  }
}

/**
 * Plus petite et plus grande valeur de `cle` parmi les fiches renseignées (null si aucune).
 * Pour le poids, `mesure` restreint la comparaison aux fiches pesées de la même façon.
 */
export function bornesCaracteristique(fiches, cle, { mesure } = {}) {
  const valeurs = Object.values(fiches ?? {})
    .filter(f => !mesure || f?.[cle]?.mesure === mesure)
    .map(f => valeurCaracteristique(f, cle))
    .filter(Number.isFinite);
  return valeurs.length ? { min: Math.min(...valeurs), max: Math.max(...valeurs) } : null;
}

/** Position de 0 à 1 d'une valeur entre les bornes ; null si inconnue ; 0,5 si bornes égales. */
export function positionJauge(valeur, bornes) {
  if (!Number.isFinite(valeur) || !bornes) return null;
  const { min, max } = bornes;
  if (max === min) return 0.5;
  return Math.min(1, Math.max(0, (valeur - min) / (max - min)));
}
