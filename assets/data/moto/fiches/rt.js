/**
 * OMNIS · Moto — gamme RT : fiches techniques (voir ../fiches-techniques.js pour les champs).
 * Chiffres relevés sur Moto-Planète et Wikipédia (de, en) le 2026-12-08 ; quand les
 * sources se contredisent sans moyen de trancher, la valeur est omise ou sa méthode de
 * pesée marquée « non précisée ». Les « À retenir » sont rédigés pour OMNIS.
 */
import { mp, de, en, BOXER_LIQUIDE, BOXER_HUILE, CARDAN_6, CARDAN_5 } from './communs.js';

const RELEVE = '2026-12-08';

export const FICHES_RT = {
  'bmw-r-1300-rt': {
    cylindree: { cm3: 1300 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 145, kw: 107, tr: 7750 },
    couple: { nm: 149, tr: 6500 },
    poids: { kg: 281, mesure: 'tous pleins faits' },
    selle: { mm: 780, note: 'selle réglable, en position basse' },
    reservoir: { l: 24 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est la grande routière de la gamme, avec le même moteur de 145 ch que la R 1300 GS.',
      'Des déflecteurs qui se déplient sur les flancs du réservoir protègent mieux le pilote du vent.',
    ],
    sources: [mp('bmw/11285/R-1300-RT-2025', 'BMW R 1300 RT 2025'), de('BMW_R_1300_RT')],
    releve: RELEVE,
  },
  'bmw-r-1250-rt': {
    cylindree: { cm3: 1254 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 136, kw: 100, tr: 7750 },
    couple: { nm: 143, tr: 6250 },
    poids: { kg: 279, mesure: 'tous pleins faits' },
    reservoir: { l: 25 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle reçoit le boxer ShiftCam de 136 ch, soit 11 ch de plus que la R 1200 RT qu’elle remplace.',
      'Ses deux valises latérales offrent ensemble 70 litres de rangement.',
    ],
    sources: [mp('bmw/7294/R-1250-RT-2019', 'BMW R 1250 RT 2019'), de('BMW_R_1250_RT')],
    releve: RELEVE,
  },
  'bmw-r-1200-rt-k52': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 125, kw: 92, tr: 7750 },
    couple: { nm: 125, tr: 6500 },
    poids: { kg: 274, mesure: 'méthode non précisée' },
    reservoir: { l: 25 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est la première RT dont le boxer est refroidi en partie par liquide.',
      'Elle passe à 125 ch, contre 110 pour la R 1200 RT précédente.',
      'Chacune de ses deux valises latérales contient 37 litres.',
    ],
    sources: [mp('bmw/5105/R-1200-RT-2014', 'BMW R 1200 RT 2014'), de('BMW_R_1200_RT_K52', 'BMW R 1200 RT (K52)')],
    releve: RELEVE,
  },
  'bmw-r-1200-rt-k26': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 110, kw: 81, tr: 7500 },
    couple: { nm: 115, tr: 6000 },
    poids: { kg: 259, mesure: 'tous pleins faits' },
    selle: { mm: 820, note: 'réglable jusqu’à 840 mm' },
    reservoir: { l: 25 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle remplace la R 1150 RT avec un moteur plus gros et 15 ch de plus : 110 contre 95.',
      'Elle pèse 259 kg tous pleins faits sans ses valises, et 282 kg avec.',
      'À partir de 2010, son couple passe de 115 à 120 Nm.',
    ],
    sources: [mp('bmw/708/R-1200-RT-2005', 'BMW R 1200 RT 2005'), de('BMW_R_1200_RT', 'BMW R 1200 RT (K26)'), en('BMW_R1200RT')],
    releve: RELEVE,
  },
  'bmw-r-1150-rt': {
    cylindree: { cm3: 1130 },
    architecture: BOXER_HUILE,
    puissance: { ch: 95, kw: 70, tr: 7250 },
    couple: { nm: 100, tr: 5500 },
    poids: { kg: 279, mesure: 'tous pleins faits' },
    reservoir: { l: 25.2 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle succède à la R 1100 RT en 2001, avec un moteur de 1130 cm³ et une boîte à 6 rapports au lieu de 5.',
      'Avec 25,2 litres d’essence et environ 5,5 litres aux 100 km à 120 km/h, elle dépasse 400 km d’autonomie.',
    ],
    sources: [mp('bmw/348/R-1150-RT-2001', 'BMW R 1150 RT 2001'), de('BMW_R_1150_RT'), en('BMW_R1150RT')],
    releve: RELEVE,
  },
  'bmw-r-1100-rt': {
    cylindree: { cm3: 1085 },
    architecture: BOXER_HUILE,
    puissance: { ch: 90, kw: 66, tr: 7250 },
    couple: { nm: 95, tr: 5500 },
    poids: { kg: 275, mesure: 'méthode non précisée' },
    selle: { mm: 810 },
    reservoir: { l: 25.2 },
    transmission: CARDAN_5,
    aRetenir: [
      'Lancée en 1995, elle était encore vendue en 2001, année où la R 1150 RT l’a remplacée.',
      'Sa boîte n’a que 5 rapports ; la R 1150 RT qui la remplace en a 6.',
    ],
    sources: [de('BMW_R_1100_RT'), en('BMW_R1100RT')],
    releve: RELEVE,
  },
};
