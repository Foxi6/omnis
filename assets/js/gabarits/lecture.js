/**
 * OMNIS — colonne de lecture des collections « encyclopédie » (logique pure, sans DOM).
 * Décrit ce que la colonne de droite propose selon la vue :
 *   accueil   « Par où commencer » : premier article de chaque chapitre, puis le catalogue
 *   chapitre  « Dans ce chapitre » : ses articles
 *   article   « Dans ce chapitre » : les articles de son chapitre, l'article ouvert marqué
 *   catalogue aucune colonne (le catalogue a sa propre disposition)
 */
import { ancreDe } from './routage.js';

const num = n => String(n).padStart(2, '0');

/**
 * Contenu de la colonne pour `route`, ou null s'il n'y a rien à proposer.
 * Renvoie { titre, demo, entrees: [{ href, surtitre, titre, description, duree, courant }] }.
 */
export function colonneLecture({ chapitres = [], articles = [] }, route) {
  const articlesDe = id => articles.filter(a => a.chapitre === id);

  if (route?.vue === 'accueil') {
    const choisis = [];
    const entrees = chapitres.flatMap(c => {
      const surtitre = `Chapitre ${num(c.numero)}`;
      if (c.vue === 'catalogue') {
        return [{ href: ancreDe({ vue: 'chapitre', chapitre: c.id }), surtitre, titre: 'Explorer le catalogue', description: null, duree: null, courant: false }];
      }
      const premier = articlesDe(c.id)[0];
      if (!premier) return [];
      choisis.push(premier);
      return [{ href: `#${premier.id}`, surtitre, titre: premier.titre, description: null, duree: premier.duree ?? null, courant: false }];
    });
    return entrees.length ? { titre: 'Par où commencer', demo: choisis.some(a => a.demo), entrees } : null;
  }

  if (route?.vue === 'chapitre' || route?.vue === 'article') {
    const siens = articlesDe(route.chapitre);
    if (!siens.length) return null;
    return {
      titre: 'Dans ce chapitre',
      demo: siens.some(a => a.demo),
      entrees: siens.map(a => ({
        href: `#${a.id}`, surtitre: null, titre: a.titre, description: a.description ?? null,
        duree: a.duree ?? null, courant: route.vue === 'article' && a.id === route.article,
      })),
    };
  }

  return null;
}
