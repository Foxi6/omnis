/**
 * OMNIS — sources et crédits d'une collection (calcul pur, sans DOM), affichés sur la
 * page « Sources et crédits » (sources.html?c=<slug>) plutôt que sous chaque photo.
 *
 *  - photos : les photos réellement utilisées, groupées par modèle (titre = nom du
 *    modèle, suivi de sa génération si un autre modèle porte le même nom) puis
 *    « Collection » (en-tête, chapitres, articles) ; chacune une seule fois.
 *  - sites : les sites d'où viennent les informations des fiches, un par nom de domaine,
 *    triés par nom.
 */

/** Noms lisibles des sites cités ; à défaut, le nom de domaine sans « www. ». */
const NOMS_SITES = {
  'www.bmw-motorrad.fr': 'BMW Motorrad France',
  'www.bmw-motorrad.com': 'BMW Motorrad',
  'www.press.bmwgroup.com': 'BMW Group PressClub',
  'www.moto-journal.fr': 'Moto Journal',
  'www.motomag.com': 'Moto Magazine',
  'www.moto-planete.com': 'Moto-Planète',
  'www.motoplanete.com': 'Moto-Planète',
};
const LANGUES = { fr: 'français', en: 'anglais', de: 'allemand', it: 'italien', es: 'espagnol' };

function nomDuSite(hote) {
  if (NOMS_SITES[hote]) return NOMS_SITES[hote];
  const wiki = hote.match(/^([a-z-]+)\.wikipedia\.org$/);
  if (wiki) return `Wikipédia (${LANGUES[wiki[1]] ?? wiki[1]})`;
  return hote.replace(/^www\./, '');
}

export function creditsDeCollection(collection, { photos = {}, fiches = {} } = {}) {
  const dejaCitees = new Set();
  const garder = cles => [...new Set(cles)]
    .filter(k => k && photos[k] && !dejaCitees.has(k))
    .map(k => { dejaCitees.add(k); return photos[k]; });

  const modeles = collection.modeles ?? [];
  const homonyme = m => m.generation && modeles.some(n => n !== m && n.nom === m.nom);
  const groupes = modeles.map(m => ({
    titre: homonyme(m) ? `${m.nom} (${m.generation})` : (m.nom ?? m.id),
    photos: garder([m.miniature, ...Object.values(m.vues ?? {})]),
  }));
  const { entete, chapitres = [], articles = [] } = collection;
  groupes.push({ titre: 'Collection', photos: garder([entete?.photo, ...chapitres.map(c => c.photo), ...articles.map(a => a.photo)]) });

  const sites = new Map();
  for (const fiche of Object.values(fiches)) {
    for (const { url } of fiche?.sources ?? []) {
      let adresse;
      try { adresse = new URL(url); } catch { continue; }
      if (!/^https?:$/.test(adresse.protocol) || sites.has(adresse.hostname)) continue;
      sites.set(adresse.hostname, { nom: nomDuSite(adresse.hostname), url: `${adresse.origin}/` });
    }
  }

  return {
    photos: groupes.filter(g => g.photos.length),
    sites: [...sites.values()].sort((a, b) => a.nom.localeCompare(b.nom, 'fr')),
  };
}
