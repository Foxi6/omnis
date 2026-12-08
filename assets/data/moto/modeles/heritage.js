/**
 * OMNIS · Moto — gamme Heritage : customs et néo-rétro à moteur boxer (voir ../modeles.js pour les champs).
 * Versions et années : liste validée docs/moto/bmw-versions.md.
 */
import { modelesBmw } from './communs.js';

const bmw = modelesBmw('heritage', 'neo-retro');

export const MODELES_HERITAGE = [
  bmw('bmw-r-12-g-s', 'BMW R 12 G/S', 'Boxer air et huile 1170 cm³', 2025, null, ['profil-gauche', 'trois-quarts']),
  bmw('bmw-r-12-s', 'BMW R 12 S', 'Boxer air et huile 1170 cm³', 2024, null, ['trois-quarts']),
  bmw('bmw-r-12-ninet', 'BMW R 12 nineT', 'Boxer air et huile 1170 cm³', 2023, null, ['trois-quarts', 'profil-gauche', 'arriere']),
  bmw('bmw-r-12', 'BMW R 12', 'Boxer air et huile 1170 cm³', 2023, null, ['profil-droit'], 'custom'),
  bmw('bmw-r-18-roctane', 'BMW R 18 Roctane', 'Boxer air et huile 1802 cm³', 2023, null, [], 'custom'),
  bmw('bmw-r-18-transcontinental', 'BMW R 18 Transcontinental', 'K35 · boxer air et huile 1802 cm³', 2021, null, ['trois-quarts'], 'gt'),
  bmw('bmw-r-18-b', 'BMW R 18 B', 'K35 · boxer air et huile 1802 cm³', 2021, null, ['trois-quarts'], 'custom'),
  bmw('bmw-r-18-classic', 'BMW R 18 Classic', 'Boxer air et huile 1802 cm³', 2021, null, [], 'custom'),
  bmw('bmw-r-18', 'BMW R 18', 'Boxer air et huile 1802 cm³', 2020, null, ['trois-quarts', 'profil-gauche', 'profil-droit'], 'custom'),
  bmw('bmw-r-ninet-urban-gs', 'BMW R nineT Urban G/S', 'K33 · boxer air et huile 1170 cm³', 2017, 2023, ['trois-quarts', 'profil-gauche']),
  bmw('bmw-r-ninet-racer', 'BMW R nineT Racer', 'K32 · boxer air et huile 1170 cm³', 2017, 2020),
  bmw('bmw-r-ninet-pure', 'BMW R nineT Pure', 'K22 · boxer air et huile 1170 cm³', 2017, 2023),
  bmw('bmw-r-ninet-scrambler', 'BMW R nineT Scrambler', 'K23 · boxer air et huile 1170 cm³', 2016, 2023, ['profil-gauche']),
  bmw('bmw-r-ninet', 'BMW R nineT', 'K21 · boxer air et huile 1170 cm³', 2014, 2023, ['trois-quarts', 'profil-gauche', 'profil-droit', 'avant']),
  bmw('bmw-r-1200-cl', 'BMW R 1200 CL', 'Boxer air et huile 1170 cm³', 2002, 2005, ['trois-quarts', 'profil-droit'], 'custom'),
  bmw('bmw-r-1200-c', 'BMW R 1200 C', 'Boxer air et huile 1170 cm³', 1997, 2004, ['trois-quarts', 'profil-droit', 'profil-gauche'], 'custom'),
  bmw('bmw-r-850-c', 'BMW R 850 C', 'Boxer air et huile 848 cm³', 1999, 2000, [], 'custom'),
];
