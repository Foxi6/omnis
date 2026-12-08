/**
 * OMNIS · Moto — point d'entrée des données de la collection.
 * Les données légères (chapitres, articles, constructeurs, types, gammes, modèles) sont
 * chargées avec le site ; les fiches techniques et les photos à la demande.
 */
import { CHAPITRES } from './chapitres.js';
import { ARTICLES } from './articles.js';
import { CONSTRUCTEURS } from './constructeurs.js';
import { TYPES } from './types.js';
import { GAMMES } from './gammes.js';
import { MODELES } from './modeles.js';

/** En-tête de la collection : grande photo facultative (clé de photos.js). Titre et présentation : data.js. */
const ENTETE = {};

export const COLLECTION_MOTO = { entete: ENTETE, chapitres: CHAPITRES, articles: ARTICLES, constructeurs: CONSTRUCTEURS, types: TYPES, gammes: GAMMES, modeles: MODELES };

/** Nom générique lu par le gabarit « encyclopédie » (assets/data/<slug>/index.js). */
export const COLLECTION = COLLECTION_MOTO;

export async function chargerDetails() {
  const [{ FICHES }, { PHOTOS }] = await Promise.all([import('./fiches-techniques.js'), import('./photos.js')]);
  return { fiches: FICHES, photos: PHOTOS };
}
