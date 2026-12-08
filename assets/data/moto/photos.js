/**
 * OMNIS · Moto — photographies (Wikimedia Commons, licences libres), regroupées depuis un
 * fichier par gamme (photos/<gamme>.js).
 *
 * Chaque photo garde son auteur, sa licence et le lien vers sa page source : ces
 * informations sont affichées sur la page « Sources et crédits », comme l'exigent les
 * licences. Fichiers : `<fichier>-<largeur>.webp` pour chaque largeur listée.
 *
 * Champs : fichier (chemin sans largeur ni extension), largeurs, alt, auteur, licence,
 * licenceUrl, source (page Commons).
 * Clés : `<id-modele>-<vue>` pour les modèles, `ambiance-<nom>` pour les photos d'ambiance.
 * Photos converties en WebP (sans métadonnées), non retouchées.
 */
import { PHOTOS_GS } from './photos/gs.js';
import { PHOTOS_R } from './photos/r.js';
import { PHOTOS_RT } from './photos/rt.js';
import { PHOTOS_RS } from './photos/rs.js';
import { PHOTOS_K } from './photos/k.js';
import { PHOTOS_SM } from './photos/s-m.js';
import { PHOTOS_F } from './photos/f.js';
import { PHOTOS_G } from './photos/g.js';
import { PHOTOS_HERITAGE } from './photos/heritage.js';

export const PHOTOS = { ...PHOTOS_GS, ...PHOTOS_R, ...PHOTOS_RT, ...PHOTOS_RS, ...PHOTOS_K, ...PHOTOS_SM, ...PHOTOS_F, ...PHOTOS_G, ...PHOTOS_HERITAGE };
