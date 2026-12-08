/**
 * OMNIS · Moto — modèles du catalogue « Famille des motos », regroupés depuis un fichier
 * par gamme (modeles/<gamme>.js). Ajouter un modèle = l'ajouter dans le fichier de sa
 * gamme, avec sa fiche dans fiches/<gamme>.js et ses photos dans photos/<gamme>.js (même id).
 *
 * Champs : id (minuscules et tirets, ancre #famille/<id>), nom, constructeur (id de
 * constructeurs.js), type (id de types.js), gamme (id de gammes.js), generation (texte
 * court), annees { debut, fin } (fin : null si toujours produite), miniature et vues
 * (facultatifs : clés de photos.js pour 'profil-gauche', 'profil-droit', 'avant',
 * 'arriere', 'trois-quarts' ; sans photo libre, une silhouette « Photo à venir » s'affiche).
 */
import { MODELES_GS } from './modeles/gs.js';
import { MODELES_R } from './modeles/r.js';
import { MODELES_RT } from './modeles/rt.js';
import { MODELES_RS } from './modeles/rs.js';
import { MODELES_K } from './modeles/k.js';
import { MODELES_SM } from './modeles/s-m.js';
import { MODELES_F } from './modeles/f.js';
import { MODELES_G } from './modeles/g.js';
import { MODELES_HERITAGE } from './modeles/heritage.js';

export const MODELES = [...MODELES_GS, ...MODELES_R, ...MODELES_RT, ...MODELES_RS, ...MODELES_K, ...MODELES_SM, ...MODELES_F, ...MODELES_G, ...MODELES_HERITAGE];
