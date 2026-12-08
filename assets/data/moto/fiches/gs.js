/**
 * OMNIS · Moto — gamme GS : fiches techniques (voir ../fiches-techniques.js pour les champs).
 * Chiffres relevés sur Moto-Planète et Wikipédia (de) le 2026-12-08 ; quand les deux
 * sources se contredisent sans moyen de trancher, la valeur est omise ou sa méthode de
 * pesée marquée « non précisée ». Les « À retenir » sont rédigés pour OMNIS.
 */
const MP = 'https://www.motoplanete.com/bmw/';
const DE = 'https://de.wikipedia.org/wiki/';
const mp = (chemin, titre) => ({ titre: `Moto-Planète — ${titre} : fiche technique`, url: `${MP}${chemin}/contact.html` });
const de = (page, titre = page.replaceAll('_', ' ')) => ({ titre: `Wikipédia (de) — ${titre}`, url: `${DE}${page}` });

const BOXER_LIQUIDE = 'Bicylindre à plat (boxer), refroidi par air et liquide';
const BOXER_HUILE = 'Bicylindre à plat (boxer), refroidi par air et huile';
const CARDAN_6 = 'Boîte à 6 rapports, transmission par cardan';
const RELEVE = '2026-12-08';

export const FICHES_GS = {
  'bmw-r-1300-gs-adventure': {
    cylindree: { cm3: 1300 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 145, kw: 107, tr: 7750 },
    couple: { nm: 149, tr: 6500 },
    poids: { kg: 269, mesure: 'tous pleins faits' },
    selle: { mm: 870, note: 'réglable jusqu’à 890 mm' },
    reservoir: { l: 30 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est la version grand voyage de la R 1300 GS : son réservoir de 30 litres permet de longues étapes sans s’arrêter faire le plein.',
      'Elle pèse 269 kg tous pleins faits, soit 32 kg de plus que la R 1300 GS.',
      'Sa selle est haute (870 à 890 mm) : mieux vaut l’essayer avant de l’acheter si l’on n’est pas grand.',
    ],
    sources: [mp('10678/R-1300-GS-Adventure-2025', 'BMW R 1300 GS Adventure 2025'), de('BMW_R_1300_GS')],
    releve: RELEVE,
  },
  'bmw-r-1300-gs': {
    cylindree: { cm3: 1300 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 145, kw: 107, tr: 7750 },
    couple: { nm: 149, tr: 6500 },
    poids: { kg: 237, mesure: 'tous pleins faits' },
    selle: { mm: 850 },
    reservoir: { l: 19 },
    transmission: CARDAN_6,
    aRetenir: [
      'Le moteur boxer, avec ses deux cylindres couchés de chaque côté, est la signature des GS depuis leurs débuts.',
      'Cette génération est plus légère que la R 1250 GS : 237 kg tous pleins faits, contre 249 kg.',
      'La transmission par cardan évite l’entretien d’une chaîne.',
    ],
    sources: [mp('10049/R-1300-GS-2024', 'BMW R 1300 GS 2024'), de('BMW_R_1300_GS')],
    releve: RELEVE,
  },
  'bmw-r-1250-gs-adventure': {
    cylindree: { cm3: 1254 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 136, kw: 100, tr: 7750 },
    couple: { nm: 143, tr: 6250 },
    poids: { kg: 268, mesure: 'tous pleins faits' },
    selle: { mm: 890, note: 'réglable jusqu’à 910 mm' },
    reservoir: { l: 30 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est la version grand voyage de la R 1250 GS, avec un réservoir de 30 litres au lieu de 20.',
      'Selle haute et 268 kg tous pleins faits : c’est une moto pour les pilotes à l’aise avec un grand gabarit.',
    ],
    sources: [mp('7356/R-1250-GS-Adventure-2019', 'BMW R 1250 GS Adventure 2019'), de('BMW_R_1250_GS')],
    releve: RELEVE,
  },
  'bmw-r-1250-gs': {
    cylindree: { cm3: 1254 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 136, kw: 100, tr: 7750 },
    couple: { nm: 143, tr: 6250 },
    poids: { kg: 249, mesure: 'tous pleins faits' },
    selle: { mm: 850, note: 'réglable jusqu’à 870 mm' },
    reservoir: { l: 20 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle reprend la R 1200 GS refroidie par liquide en portant la cylindrée à 1254 cm³.',
      'Son système ShiftCam change l’ouverture des soupapes d’admission selon le régime, pour plus de force à bas régime et plus de puissance en haut.',
    ],
    sources: [mp('7293/R-1250-GS-2019', 'BMW R 1250 GS 2019'), de('BMW_R_1250_GS')],
    releve: RELEVE,
  },
  'bmw-r-1200-gs-adventure-k51': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 125, kw: 92, tr: 7750 },
    couple: { nm: 125, tr: 6500 },
    poids: { kg: 260, mesure: 'tous pleins faits' },
    selle: { mm: 890, note: 'réglable jusqu’à 910 mm' },
    reservoir: { l: 30 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est la version Adventure de la R 1200 GS refroidie par liquide : réservoir de 30 litres et suspensions qui débattent davantage.',
      'Avec 260 kg tous pleins faits, c’est une moto lourde, pensée pour voyager loin et chargée.',
    ],
    sources: [mp('4726/R-1200-GS-ADVENTURE-2014', 'BMW R 1200 GS Adventure 2014'), de('BMW_R_1200_GS_Adventure_K51', 'BMW R 1200 GS Adventure (K51)')],
    releve: RELEVE,
  },
  'bmw-r-1200-gs-k50': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_LIQUIDE,
    puissance: { ch: 125, kw: 92, tr: 7750 },
    couple: { nm: 125, tr: 6500 },
    poids: { kg: 238, mesure: 'tous pleins faits' },
    selle: { mm: 850, note: 'réglable jusqu’à 870 mm' },
    reservoir: { l: 20 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est le premier boxer BMW refroidi en partie par liquide : le moteur chauffe moins et gagne en puissance.',
      'Sa boîte de vitesses est intégrée au carter du moteur.',
    ],
    sources: [mp('4404/R-1200-GS-2013', 'BMW R 1200 GS 2013'), de('BMW_R_1200_GS_K50', 'BMW R 1200 GS (K50)')],
    releve: RELEVE,
  },
  'bmw-r-1200-gs-adventure-k255': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 100, tr: 7000 },
    couple: { nm: 115, tr: 5500 },
    poids: { kg: 256, mesure: 'tous pleins faits' },
    selle: { mm: 890, note: 'réglable jusqu’à 910 mm' },
    reservoir: { l: 33 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est la version Adventure de la première R 1200 GS, avec un très grand réservoir de 33 litres.',
      'Les chiffres sont ceux du lancement en 2006 ; les derniers modèles atteignent 110 ch.',
    ],
    sources: [mp('544/R-1200-GS-ADVENTURE-2006', 'BMW R 1200 GS Adventure 2006'), de('BMW_R_1200_GS_Adventure_K255', 'BMW R 1200 GS Adventure (K255)')],
    releve: RELEVE,
  },
  'bmw-r-1200-gs-k25': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 98, kw: 72, tr: 7000 },
    couple: { nm: 115, tr: 5500 },
    poids: { kg: 199, mesure: 'à sec' },
    selle: { mm: 850, note: 'réglable jusqu’à 870 mm' },
    reservoir: { l: 20 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle remplace la R 1150 GS en étant bien plus légère : 199 kg à sec, contre 228 kg.',
      'Sa puissance a augmenté deux fois : 105 ch en 2008, puis 110 ch en 2010.',
    ],
    sources: [mp('646/R-1200-GS-2004', 'BMW R 1200 GS 2004'), de('BMW_R_1200_GS_K25', 'BMW R 1200 GS (K25)'), mp('2228/R-1150-GS-1999', 'BMW R 1150 GS 1999')],
    releve: RELEVE,
  },
  'bmw-hp2-enduro': {
    cylindree: { cm3: 1170 },
    architecture: BOXER_HUILE,
    puissance: { ch: 105, kw: 77, tr: 7000 },
    couple: { nm: 115, tr: 5500 },
    poids: { kg: 175, mesure: 'à sec' },
    selle: { mm: 920 },
    reservoir: { l: 13 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est une GS allégée et pensée pour le tout-terrain : roue avant de 21 pouces et suspensions à très grand débattement.',
      'Sa selle très haute (920 mm) la réserve à des pilotes expérimentés.',
      'Son petit réservoir de 13 litres montre qu’elle est faite pour les pistes plus que pour les longs voyages.',
    ],
    sources: [mp('1551/HP2-1200-Enduro-2005', 'BMW HP2 Enduro 2005'), de('BMW_HP2_Enduro')],
    releve: RELEVE,
  },
  'bmw-r-1150-gs-adventure': {
    cylindree: { cm3: 1130 },
    architecture: BOXER_HUILE,
    puissance: { ch: 85, kw: 62.5, tr: 6750 },
    couple: { nm: 98, tr: 5250 },
    poids: { kg: 253, mesure: 'méthode non précisée' },
    selle: { mm: 900 },
    reservoir: { l: 22 },
    transmission: CARDAN_6,
    aRetenir: [
      'C’est la version grand voyage de la R 1150 GS, plus haute et mieux équipée pour les longues distances.',
      'Son réservoir de 22 litres pouvait être remplacé en option par un réservoir de 30 litres.',
    ],
    sources: [mp('1141/R-1150-GS-ADVENTURE-2002', 'BMW R 1150 GS Adventure 2002'), de('BMW_R_1150_GS_Adventure')],
    releve: RELEVE,
  },
  'bmw-r-1150-gs': {
    cylindree: { cm3: 1130 },
    architecture: BOXER_HUILE,
    puissance: { ch: 85, kw: 62.5, tr: 6750 },
    couple: { nm: 98, tr: 5250 },
    poids: { kg: 249, mesure: 'tous pleins faits' },
    selle: { mm: 840, note: 'réglable jusqu’à 860 mm' },
    reservoir: { l: 22 },
    transmission: CARDAN_6,
    aRetenir: [
      'Elle associe un boxer de 1130 cm³ refroidi par air et huile à une boîte à 6 rapports.',
      'Sa selle réglable, de 840 à 860 mm, la rend un peu plus accessible que les versions Adventure.',
    ],
    sources: [mp('2228/R-1150-GS-1999', 'BMW R 1150 GS 1999'), de('BMW_R_1150_GS')],
    releve: RELEVE,
  },
  'bmw-r-850-gs': {
    cylindree: { cm3: 848 },
    architecture: BOXER_HUILE,
    puissance: { ch: 70, tr: 7500 },
    poids: { kg: 243, mesure: 'tous pleins faits' },
    selle: { mm: 840, note: 'réglable jusqu’à 860 mm' },
    reservoir: { l: 24 },
    transmission: 'Boîte à 5 rapports, transmission par cardan',
    aRetenir: [
      'C’est la petite cylindrée de la famille GS de l’époque, avec un boxer de 848 cm³.',
      'Son réservoir de 24 litres lui donne une bonne autonomie.',
    ],
    sources: [mp('3533/R-850-GS-1999', 'BMW R 850 GS 1999'), de('BMW_GS')],
    releve: RELEVE,
  },
};
