/**
 * OMNIS · Moto — gamme RS · S · ST : les routières sportives à moteur boxer (voir ../modeles.js pour les champs).
 * Versions et années : liste validée docs/moto/bmw-versions.md.
 */
import { modelesBmw } from './communs.js';

const bmw = modelesBmw('rs', 'routiere');

export const MODELES_RS = [
  bmw('bmw-r-1300-rs', 'BMW R 1300 RS', 'Boxer ShiftCam 1300 cm³', 2025, null, ['trois-quarts']),
  bmw('bmw-r-1250-rs', 'BMW R 1250 RS', 'Boxer ShiftCam 1254 cm³', 2018, 2024, ['profil-droit']),
  bmw('bmw-r-1200-rs', 'BMW R 1200 RS', 'K54 · refroidissement liquide', 2015, 2018, ['trois-quarts', 'profil-droit', 'arriere']),
  bmw('bmw-hp2-sport', 'BMW HP2 Sport', 'Boxer double ACT 1170 cm³', 2008, 2010, ['trois-quarts'], 'sportive'),
  bmw('bmw-r-1200-s', 'BMW R 1200 S', 'Boxer air et huile 1170 cm³', 2006, 2008, ['trois-quarts', 'profil-droit'], 'sportive'),
  bmw('bmw-r-1200-st', 'BMW R 1200 ST', 'Boxer air et huile 1170 cm³', 2005, 2007, ['profil-droit', 'profil-gauche']),
  bmw('bmw-r-1150-rs', 'BMW R 1150 RS', 'Boxer air et huile 1130 cm³', 2001, 2005, ['trois-quarts', 'profil-gauche', 'profil-droit']),
  bmw('bmw-r-1100-s', 'BMW R 1100 S', 'Boxer air et huile 1085 cm³', 1998, 2005, ['trois-quarts', 'profil-gauche', 'arriere'], 'sportive'),
  bmw('bmw-r-1100-rs', 'BMW R 1100 RS', 'Boxer air et huile 1085 cm³', 1993, 2001, ['profil-droit', 'profil-gauche', 'trois-quarts']),
];
