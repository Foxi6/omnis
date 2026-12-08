/**
 * OMNIS · Moto — fiches techniques des modèles (même id que modeles.js), regroupées
 * depuis un fichier par gamme (fiches/<gamme>.js).
 *
 * Règle : aucune valeur inventée. Chaque valeur provient des sources listées ; une
 * valeur introuvable est simplement omise et s'affiche « Non renseigné ». Les valeurs
 * sont celles annoncées par le constructeur pour la génération indiquée dans modeles.js
 * (fiche ou communiqué du constructeur en priorité ; à défaut, article qui les reprend).
 * Unités impériales converties et arrondies (1 lb = 0,4536 kg, 1 lb-ft = 1,356 Nm).
 *
 * Champs (tous facultatifs sauf aRetenir, sources, releve) :
 *   cylindree { cm3 } · architecture (texte) · puissance { ch?, kw?, hp?, tr } (unités de la
 *   source : ch = chevaux métriques, hp = horsepower) · couple { nm, tr } ·
 *   poids { kg, mesure } (mesure : 'tous pleins faits', 'en ordre de marche', 'à sec' ou
 *   'méthode non précisée') · selle { mm, note? } · reservoir { l } · transmission (texte) ·
 *   aRetenir [texte] · sources [{ titre, url }] · releve 'AAAA-MM-JJ'
 */
import { FICHES_GS } from './fiches/gs.js';
import { FICHES_R } from './fiches/r.js';
import { FICHES_RT } from './fiches/rt.js';
import { FICHES_RS } from './fiches/rs.js';
import { FICHES_K } from './fiches/k.js';
import { FICHES_SM } from './fiches/s-m.js';
import { FICHES_F } from './fiches/f.js';
import { FICHES_G } from './fiches/g.js';
import { FICHES_HERITAGE } from './fiches/heritage.js';

export const FICHES = { ...FICHES_GS, ...FICHES_R, ...FICHES_RT, ...FICHES_RS, ...FICHES_K, ...FICHES_SM, ...FICHES_F, ...FICHES_G, ...FICHES_HERITAGE };
