/** OMNIS · Moto — brique commune aux fichiers de modèles par gamme. */

/**
 * Fabrique de modèles BMW d'une gamme : `modele(id, nom, generation, debut, fin, vues, type)`.
 * `vues` : vues photographiées (clés `<id>-<vue>` du fichier photos de la gamme), la première
 * sert de miniature ; sans vue, une silhouette « Photo à venir » s'affiche.
 */
export const modelesBmw = (gamme, typeParDefaut) => (id, nom, generation, debut, fin, vues = [], type = typeParDefaut) => ({
  id, nom, constructeur: 'bmw', type, gamme, generation, annees: { debut, fin },
  ...(vues.length ? { miniature: `${id}-${vues[0]}`, vues: Object.fromEntries(vues.map(v => [v, `${id}-${v}`])) } : {}),
});
