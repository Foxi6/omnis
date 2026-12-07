/**
 * OMNIS — routage par ancre des collections « encyclopédie » (logique pure, sans DOM).
 *
 *   (vide)                  accueil de la collection
 *   #chapitre-<id>          chapitre documentaire
 *   #<id-article>           article (ouvre son chapitre ; liens de la recherche)
 *   #<id-catalogue>         catalogue (chapitre dont vue = 'catalogue', ex. #famille)
 *   #<id-catalogue>/<id>    catalogue, modèle sélectionné
 *
 * Toute ancre inconnue ou mal encodée ramène à l'accueil, sans exception.
 */

const ACCUEIL = Object.freeze({ vue: 'accueil' });

function decoder(hash) {
  try { return decodeURIComponent(String(hash ?? '').replace(/^#/, '')); }
  catch { return null; }
}

export function lireRoute(hash, { chapitres = [], articles = [], modeles = [] } = {}) {
  const ancre = decoder(hash);
  if (!ancre) return { ...ACCUEIL };
  const catalogue = chapitres.find(c => c.vue === 'catalogue');
  const versCatalogue = modele => ({ vue: 'catalogue', chapitre: catalogue.id, ...(modele ? { modele } : {}) });

  if (ancre.startsWith('chapitre-')) {
    const c = chapitres.find(x => x.id === ancre.slice('chapitre-'.length));
    if (!c) return { ...ACCUEIL };
    return c.vue === 'catalogue' ? versCatalogue() : { vue: 'chapitre', chapitre: c.id };
  }
  if (catalogue && (ancre === catalogue.id || ancre.startsWith(catalogue.id + '/'))) {
    const id = ancre.slice(catalogue.id.length + 1);
    return versCatalogue(modeles.some(m => m.id === id) ? id : undefined);
  }
  const a = articles.find(x => x.id === ancre);
  if (a) return { vue: 'article', chapitre: a.chapitre, article: a.id };
  return { ...ACCUEIL };
}

/** Ancre (avec #) d'une route ; chaîne vide pour l'accueil. */
export function ancreDe(route = ACCUEIL) {
  switch (route.vue) {
    case 'chapitre': return `#chapitre-${route.chapitre}`;
    case 'article': return `#${route.article}`;
    case 'catalogue': return `#${route.chapitre}${route.modele ? `/${route.modele}` : ''}`;
    default: return '';
  }
}
