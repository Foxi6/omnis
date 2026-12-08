/**
 * OMNIS · Moto — gamme R : fiches techniques (voir ../fiches-techniques.js pour les champs).
 * Chiffres relevés sur Moto-Planète et Wikipédia (de, en) le 2026-12-08 ; quand les
 * sources se contredisent sans moyen de trancher, la valeur est omise ou sa méthode de
 * pesée marquée « non précisée ». Les « À retenir » sont rédigés pour OMNIS.
 */
import { mp, mpAnnee, de, en, BOXER_LIQUIDE, BOXER_HUILE, CARDAN_6, CARDAN_5 } from './communs.js';

const RELEVE = '2026-12-08';

export const FICHES_R = {
  'bmw-r-1300-r': {
    cylindree: { cm3: 1300 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 145, kw: 107, tr: 7750 },
    couple: { nm: 149, tr: 6500 },
    poids: { kg: 239, mesure: 'tous pleins faits' },
    selle: { mm: 810, note: 'selle standard ; 785 ou 840 mm en option' },
    reservoir: { l: 17 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est le roadster de la gamme : pas de carénage, une position droite et le même moteur de 145 ch que la R 1300 GS.',
      'Trois selles sont proposées, de 785 à 840 mm de haut, pour s’adapter à la taille du pilote.',
    ],
    sources: [mp('bmw/11262/R-1300-R-2025', 'BMW R 1300 R 2025'), de('BMW_R_1300_R')],
    releve: RELEVE,
  },
  'bmw-r-1250-r': {
    cylindree: { cm3: 1254 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 136, kw: 100, tr: 7750 },
    couple: { nm: 143, tr: 6250 },
    poids: { kg: 239, mesure: 'tous pleins faits' },
    reservoir: { l: 18 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est le roadster de la génération ShiftCam, avec le moteur de 136 ch de la R 1250 GS.',
      'Avec 239 kg tous pleins faits, elle pèse autant que la R 1300 R qui la remplace.',
    ],
    sources: [mp('bmw/7357/R-1250-R-2019', 'BMW R 1250 R 2019'), de('BMW_R_1250_R')],
    releve: RELEVE,
  },
  'bmw-r-1200-r-k53': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 125, kw: 92, tr: 7750 },
    couple: { nm: 125, tr: 6500 },
    poids: { kg: 231, mesure: 'tous pleins faits' },
    selle: { mm: 790, note: 'selle standard' },
    reservoir: { l: 18 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est le premier roadster R dont le boxer est refroidi en partie par liquide.',
      'Il gagne 16 ch sur la R 1200 R précédente : 125 ch contre 109.',
    ],
    sources: [mp('bmw/5933/R-1200-R-2015', 'BMW R 1200 R 2015'), de('BMW_R_1200_R_K53', 'BMW R 1200 R (K53)'), mp('bmw/11288/R-1200-R-2006', 'BMW R 1200 R 2006')],
    releve: RELEVE,
  },
  'bmw-r-1200-r-k27': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 109, kw: 80, tr: 7500 },
    poids: { kg: 223, mesure: 'tous pleins faits' },
    selle: { mm: 800 },
    reservoir: { l: 18 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est un roadster simple et plutôt léger pour une BMW à boxer : 198 kg à sec.',
      'Son moteur refroidi par air et huile passe de 109 à 110 ch en 2011.',
    ],
    sources: [mp('bmw/11288/R-1200-R-2006', 'BMW R 1200 R 2006'), de('BMW_R_1200_R', 'BMW R 1200 R (K27)')],
    releve: RELEVE,
  },
  'bmw-hp2-megamoto': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 113, kw: 83, tr: 7500 },
    couple: { nm: 115, tr: 6000 },
    poids: { kg: 178, mesure: 'à sec' },
    selle: { mm: 890 },
    reservoir: { l: 13 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est une HP2 Enduro transformée en supermotard : roues de 17 pouces, pneus routiers et suspensions plus courtes.',
      'Elle est très légère pour une moto à boxer : 178 kg à sec.',
      'Son réservoir de 13 litres limite l’autonomie.',
    ],
    sources: [de('BMW_HP2_Megamoto')],
    releve: RELEVE,
  },
  'bmw-r-1150-r-rockster': {
    cylindree: { cm3: 1130 },
    architecture: BOXER_HUILE,
    puissance: { ch: 86, kw: 64, tr: 6750 },
    couple: { nm: 98, tr: 5250 },
    poids: { kg: 238, mesure: 'tous pleins faits' },
    selle: { mm: 820 },
    reservoir: { l: 20.4 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est une variante de la R 1150 R au style plus musclé, avec le même boxer de 1130 cm³.',
      'Elle pèse 238 kg tous pleins faits, comme la R 1150 R.',
    ],
    sources: [de('BMW_R_1150_R_Rockster'), mp('bmw/1976/R-1150-R--Rockster-2003', 'BMW R 1150 R Rockster 2003')],
    releve: RELEVE,
  },
  'bmw-r-1150-r': {
    cylindree: { cm3: 1130 },
    architecture: BOXER_HUILE,
    puissance: { ch: 85, kw: 62.5, tr: 6750 },
    couple: { nm: 98, tr: 5250 },
    poids: { kg: 238, mesure: 'tous pleins faits' },
    selle: { mm: 800 },
    reservoir: { l: 20.4 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle succède à la R 1100 R avec un moteur plus gros et une boîte à 6 rapports au lieu de 5.',
      'Sa selle à 800 mm la rend facile à prendre en main.',
    ],
    sources: [mp('bmw/346/R-1150-R---2001', 'BMW R 1150 R 2001'), de('BMW_R_1150_R'), de('BMW_R_1100_R')],
    releve: RELEVE,
  },
  'bmw-r-850-r': {
    cylindree: { cm3: 848 },
    architecture: BOXER_HUILE,
    puissance: { ch: 70, tr: 7000 },
    couple: { nm: 77, tr: 5500 },
    poids: { kg: 238, mesure: 'tous pleins faits' },
    selle: { mm: 770, note: 'réglable jusqu’à 800 mm' },
    reservoir: { l: 20.5 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est la petite cylindrée du roadster R : la même base que la R 1150 R, avec un boxer de 848 cm³.',
      'Sa selle réglable descend à 770 mm.',
    ],
    sources: [mp('bmw/3595/R-850-R-2003', 'BMW R 850 R 2003'), mpAnnee(2003), mpAnnee(2006), de('BMW_R_1150_R')],
    releve: RELEVE,
  },
  'bmw-r-1100-r': {
    cylindree: { cm3: 1085 },
    architecture: BOXER_HUILE,
    puissance: { ch: 77.5, kw: 57, tr: 6500 },
    poids: { kg: 235, mesure: 'tous pleins faits' },
    selle: { mm: 760, note: 'réglable jusqu’à 800 mm' },
    reservoir: { l: 21 },
    transmission: CARDAN_5,
    aRetenir: [
      'Lancée en 1994, elle était encore vendue en 2000, année où la R 1150 R l’a remplacée.',
      'Sa boîte n’a que 5 rapports ; la R 1150 R qui la remplace en a 6.',
    ],
    sources: [mp('bmw/860/R-1100-R-1999', 'BMW R 1100 R 1999'), de('BMW_R_1100_R'), en('BMW_R1100R')],
    releve: RELEVE,
  },
};
