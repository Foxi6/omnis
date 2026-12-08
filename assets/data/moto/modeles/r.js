/** OMNIS · Moto — gamme R : modèles (voir ../modeles.js pour les champs). */
import { modelesBmw } from './communs.js';

const bmw = modelesBmw('r', 'roadster');

export const MODELES_R = [
  bmw('bmw-r-1300-r', 'BMW R 1300 R', 'Boxer ShiftCam 1300 cm³', 2025, null, ['profil-droit', 'trois-quarts']),
  bmw('bmw-r-1250-r', 'BMW R 1250 R', 'Boxer ShiftCam 1254 cm³', 2018, 2024, ['profil-gauche']),
  bmw('bmw-r-1200-r-k53', 'BMW R 1200 R', 'K53 · refroidissement liquide', 2014, 2018, ['profil-droit', 'profil-gauche']),
  bmw('bmw-r-1200-r-k27', 'BMW R 1200 R', 'K27 · air et huile', 2006, 2014, ['trois-quarts', 'profil-droit', 'profil-gauche']),
  bmw('bmw-hp2-megamoto', 'BMW HP2 Megamoto', 'Boxer 1170 cm³', 2006, 2008, ['profil-droit'], 'supermotard'),
  bmw('bmw-r-1150-r-rockster', 'BMW R 1150 R Rockster', 'Boxer air et huile 1130 cm³', 2003, 2005, ['trois-quarts', 'avant', 'arriere']),
  bmw('bmw-r-1150-r', 'BMW R 1150 R', 'R28 · boxer air et huile 1130 cm³', 2000, 2006, ['profil-droit', 'profil-gauche', 'trois-quarts']),
  bmw('bmw-r-850-r', 'BMW R 850 R', 'R28 · boxer air et huile 848 cm³', 2003, 2006, ['trois-quarts']),
  bmw('bmw-r-1100-r', 'BMW R 1100 R', 'Boxer air et huile 1085 cm³', 1994, 2000, ['profil-droit', 'trois-quarts']),
];
