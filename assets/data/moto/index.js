/**
 * OMNIS · Moto — point d'entrée des données de la collection.
 * Les données légères (chapitres, articles, constructeurs, types, modèles) sont
 * chargées avec le site ; les fiches techniques et les photos à la demande.
 */
import { CHAPITRES } from './chapitres.js';
import { ARTICLES } from './articles.js';
import { CONSTRUCTEURS } from './constructeurs.js';
import { TYPES } from './types.js';
import { MODELES } from './modeles.js';

export const COLLECTION_MOTO = { chapitres: CHAPITRES, articles: ARTICLES, constructeurs: CONSTRUCTEURS, types: TYPES, modeles: MODELES };

export async function chargerDetails() {
  const [{ FICHES }, { PHOTOS }] = await Promise.all([import('./fiches-techniques.js'), import('./photos.js')]);
  return { fiches: FICHES, photos: PHOTOS };
}
