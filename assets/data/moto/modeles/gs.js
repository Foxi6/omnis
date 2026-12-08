/** OMNIS · Moto — gamme GS : modèles (voir ../modeles.js pour les champs). */

/** Modèle BMW de la gamme GS ; `vues` : vues photographiées (clés `<id>-<vue>` de photos/gs.js), la première sert de miniature. */
const bmw = (id, nom, generation, debut, fin, vues = [], type = 'trail') => ({
  id, nom, constructeur: 'bmw', type, gamme: 'gs', generation, annees: { debut, fin },
  ...(vues.length ? { miniature: `${id}-${vues[0]}`, vues: Object.fromEntries(vues.map(v => [v, `${id}-${v}`])) } : {}),
});

export const MODELES_GS = [
  bmw('bmw-r-1300-gs-adventure', 'BMW R 1300 GS Adventure', 'Boxer ShiftCam 1300 cm³', 2024, null, ['profil-droit', 'trois-quarts']),
  bmw('bmw-r-1300-gs', 'BMW R 1300 GS', 'Boxer ShiftCam 1300 cm³', 2023, null, ['profil-droit', 'trois-quarts', 'arriere']),
  bmw('bmw-r-1250-gs-adventure', 'BMW R 1250 GS Adventure', 'Boxer ShiftCam 1254 cm³', 2019, 2024),
  bmw('bmw-r-1250-gs', 'BMW R 1250 GS', 'K50 · boxer ShiftCam 1254 cm³', 2018, 2023, ['profil-droit', 'profil-gauche', 'trois-quarts']),
  bmw('bmw-r-1200-gs-adventure-k51', 'BMW R 1200 GS Adventure', 'K51 · refroidissement liquide', 2014, 2018, ['trois-quarts', 'arriere']),
  bmw('bmw-r-1200-gs-k50', 'BMW R 1200 GS', 'K50 · refroidissement liquide', 2013, 2018, ['profil-droit', 'trois-quarts']),
  bmw('bmw-r-1200-gs-adventure-k255', 'BMW R 1200 GS Adventure', 'K255 · air et huile', 2006, 2013, ['trois-quarts', 'profil-gauche']),
  bmw('bmw-r-1200-gs-k25', 'BMW R 1200 GS', 'K25 · air et huile', 2004, 2012, ['trois-quarts', 'profil-droit', 'profil-gauche']),
  bmw('bmw-hp2-enduro', 'BMW HP2 Enduro', 'Boxer 1170 cm³', 2005, 2008, ['profil-droit', 'trois-quarts'], 'enduro'),
  bmw('bmw-r-1150-gs-adventure', 'BMW R 1150 GS Adventure', 'Boxer air et huile 1130 cm³', 2002, 2005, ['profil-gauche', 'trois-quarts']),
  bmw('bmw-r-1150-gs', 'BMW R 1150 GS', 'Boxer air et huile 1130 cm³', 1999, 2004, ['profil-gauche', 'trois-quarts', 'avant']),
  bmw('bmw-r-850-gs', 'BMW R 850 GS', 'Boxer air et huile 848 cm³', 1998, 2000, ['profil-gauche']),
];
