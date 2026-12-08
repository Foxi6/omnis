/**
 * OMNIS · Moto — gamme RT : les grandes routières à moteur boxer (voir ../modeles.js pour les champs).
 * Versions et années : liste validée docs/moto/bmw-versions.md.
 */
import { modelesBmw } from './communs.js';

const bmw = modelesBmw('rt', 'gt');

export const MODELES_RT = [
  bmw('bmw-r-1300-rt', 'BMW R 1300 RT', 'Boxer ShiftCam 1300 cm³', 2025, null, ['trois-quarts']),
  bmw('bmw-r-1250-rt', 'BMW R 1250 RT', 'Boxer ShiftCam 1254 cm³', 2018, 2024, ['profil-droit', 'avant']),
  bmw('bmw-r-1200-rt-k52', 'BMW R 1200 RT', 'K52 · refroidissement liquide', 2014, 2018, ['trois-quarts', 'profil-gauche', 'profil-droit']),
  bmw('bmw-r-1200-rt-k26', 'BMW R 1200 RT', 'K26 · air et huile', 2005, 2013, ['trois-quarts', 'profil-gauche']),
  bmw('bmw-r-1150-rt', 'BMW R 1150 RT', 'Boxer air et huile 1130 cm³', 2001, 2004, ['profil-gauche', 'trois-quarts']),
  bmw('bmw-r-1100-rt', 'BMW R 1100 RT', 'Boxer air et huile 1085 cm³', 1995, 2001, ['profil-gauche', 'trois-quarts']),
];
