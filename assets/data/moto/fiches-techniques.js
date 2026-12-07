/**
 * OMNIS · Moto — fiches techniques des modèles (même id que modeles.js).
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
export const FICHES = {
  'bmw-r-1250-gs': {
    cylindree: { cm3: 1254 },
    architecture: 'Bicylindre à plat (boxer)',
    puissance: { ch: 136, kw: 100, tr: 7750 },
    couple: { nm: 143, tr: 6250 },
    poids: { kg: 249, mesure: 'tous pleins faits' },
    selle: { mm: 850, note: 'réglable de 850 à 870 mm' },
    reservoir: { l: 20 },
    transmission: 'Boîte 6 rapports, transmission par arbre (cardan)',
    aRetenir: [
      'Son moteur « boxer » a deux cylindres couchés à plat, de chaque côté de la moto.',
      'La technologie ShiftCam fait varier l’ouverture des soupapes : le moteur est souple à bas régime et plus puissant dans les tours.',
      'Elle remplace la R 1200 GS en 2019 et laisse sa place à la R 1300 GS après 2023.',
    ],
    sources: [
      { titre: 'BMW Group PressClub — The new BMW R 1250 GS and the new BMW R 1250 RT (2018)', url: 'https://www.press.bmwgroup.com/global/article/detail/T0284913EN/the-new-bmw-r-1250-gs-and-the-new-bmw-r-1250-rt' },
      { titre: 'Wikipédia (en) — BMW R1250GS (poids, selle, réservoir, transmission)', url: 'https://en.wikipedia.org/wiki/BMW_R1250GS' },
    ],
    releve: '2026-12-07',
  },
  'yamaha-yzf-r1': {
    cylindree: { cm3: 998 },
    architecture: 'Quatre cylindres en ligne, refroidi par liquide',
    puissance: { ch: 200, kw: 147.1, tr: 13500 },
    couple: { nm: 112.4, tr: 11500 },
    poids: { kg: 199, mesure: 'méthode non précisée' },
    selle: { mm: 855 },
    reservoir: { l: 17 },
    aRetenir: [
      'Yamaha la présente comme une proche parente de sa moto de MotoGP, la M1.',
      'Avec 200 ch pour 199 kg, elle dispose d’environ un cheval par kilo.',
      'Une version plus équipée, la YZF-R1M, est lancée en même temps.',
    ],
    sources: [
      { titre: 'Yamaha Motor — communiqué du 4 novembre 2014, caractéristiques du modèle européen 2015', url: 'https://global.yamaha-motor.com/news/2014/1104/yzf-r1.html' },
    ],
    releve: '2026-12-07',
  },
  'yamaha-tracer-9-gt': {
    cylindree: { cm3: 890 },
    architecture: 'Trois cylindres en ligne, refroidi par liquide',
    puissance: { ch: 119, kw: 87.5, tr: 10000 },
    couple: { nm: 93, tr: 7000 },
    poids: { kg: 231, mesure: 'tous pleins faits' },
    selle: { mm: 845, note: 'réglable de 845 à 860 mm' },
    reservoir: { l: 19 },
    transmission: 'Boîte 6 rapports, transmission par chaîne ; version Y-AMT à passages automatiques ou manuels',
    aRetenir: [
      'Son phare à LED matriciel adaptatif s’oriente selon la route : une première sur une moto, selon Yamaha.',
      'La boîte Y-AMT change les vitesses toute seule, ou au doigt avec des palettes, sans levier d’embrayage.',
      'Le poids indiqué est celui de la version Y-AMT.',
    ],
    sources: [
      { titre: 'Yamaha Motor Europe — Tracer 9 GT (2025), caractéristiques', url: 'https://www.yamaha-motor.eu/gb/en/motorcycles/sport-touring/pdp/tracer-9-gt-2025/' },
    ],
    releve: '2026-12-07',
  },
  'honda-cb650r': {
    cylindree: { cm3: 649 },
    architecture: 'Quatre cylindres en ligne, refroidi par liquide',
    puissance: { kw: 70, tr: 12000 },
    couple: { nm: 64, tr: 8500 },
    poids: { kg: 202, mesure: 'tous pleins faits' },
    selle: { mm: 810 },
    reservoir: { l: 15.4 },
    transmission: 'Boîte 6 rapports, embrayage anti-dribble',
    aRetenir: [
      'Son quatre-cylindres monte jusqu’à 12 000 tr/min, 1 000 tr/min de plus que la CB650F qu’elle remplace.',
      'Une version bridée à 35 kW permet de la conduire avec le permis A2.',
      'Elle reprend le style « Neo Sports Café » de la CB1000R : peu de carrosserie, le moteur bien visible.',
    ],
    sources: [
      { titre: 'Honda Motor Europe — dossier de presse 2019 Honda CB650R', url: 'https://hondanews.eu/eu/en/motorcycles/media/pressreleases/155725/2019-honda-cb650r' },
    ],
    releve: '2026-12-07',
  },
  'honda-rebel-500': {
    cylindree: { cm3: 471 },
    architecture: 'Bicylindre en ligne, refroidi par liquide',
    puissance: { ch: 46, kw: 33.5, tr: 8500 },
    couple: { nm: 44.6, tr: 6000 },
    poids: { kg: 190, mesure: 'tous pleins faits' },
    selle: { mm: 690 },
    reservoir: { l: 11.2 },
    transmission: 'Boîte 6 rapports, transmission par chaîne',
    aRetenir: [
      'Sa selle très basse (690 mm) permet de poser facilement les pieds au sol.',
      'Elle peut être conduite avec le permis A2.',
      'Son moteur vient de la sportive CBR500R, réglé pour être plus souple.',
    ],
    sources: [
      { titre: 'Honda Motor Europe (Suisse) — dossier de presse Honda CMX500 Rebel 2017', url: 'https://hondanews.eu/ch/de/motorcycles/media/pressreleases/101449/honda-cmx500-rebel-20171/' },
    ],
    releve: '2026-12-07',
  },
  'kawasaki-z900': {
    cylindree: { cm3: 948 },
    architecture: 'Quatre cylindres en ligne, refroidi par liquide',
    puissance: { kw: 92.2, tr: 9500 },
    couple: { nm: 98.6, tr: 7700 },
    selle: { mm: 795 },
    reservoir: { l: 17 },
    transmission: 'Boîte 6 rapports, transmission par chaîne',
    aRetenir: [
      'Elle remplace la Z800 dans la gamme Kawasaki en 2017.',
      'Une version bridée à 35 kW existe pour le permis A2.',
    ],
    sources: [
      { titre: 'Wikipédia (en) — Kawasaki Z900', url: 'https://en.wikipedia.org/wiki/Kawasaki_Z900' },
    ],
    releve: '2026-12-07',
  },
  'suzuki-gsx-r1000-k5': {
    cylindree: { cm3: 998.6 },
    architecture: 'Quatre cylindres en ligne, refroidi par liquide',
    poids: { kg: 166, mesure: 'à sec' },
    selle: { mm: 810 },
    reservoir: { l: 18 },
    transmission: 'Boîte 6 rapports, transmission par chaîne',
    aRetenir: [
      'Par rapport au modèle précédent, son moteur grossit et peut tourner 1 000 tr/min plus haut.',
      'C’est la seule GSX-R1000 à avoir remporté le championnat du monde Superbike.',
    ],
    sources: [
      { titre: 'Roadracing World — communiqué d’American Suzuki sur la GSX-R1000 2005', url: 'https://www.roadracingworld.com/news/suzuki-introduces-2005-model-gsx-r1000/' },
      { titre: 'Wikipédia (en) — Suzuki GSX-R1000 (palmarès)', url: 'https://en.wikipedia.org/wiki/Suzuki_GSX-R1000' },
    ],
    releve: '2026-12-07',
  },
  'ducati-scrambler-icon': {
    cylindree: { cm3: 803 },
    architecture: 'Bicylindre en L, refroidi par air et huile',
    puissance: { hp: 75, tr: 8250 },
    couple: { nm: 68, tr: 5750 },
    poids: { kg: 186, mesure: 'en ordre de marche' },
    selle: { mm: 790 },
    reservoir: { l: 13.5 },
    transmission: 'Boîte 6 rapports',
    aRetenir: [
      'Son moteur est une version assagie de celui de la Ducati Monster 796.',
      'Au lancement, elle existe en quatre versions : Icon, Urban Enduro, Full Throttle et Classic.',
      'Sa selle basse (790 mm) la rend accessible aux débutants.',
    ],
    sources: [
      { titre: 'Cycle World — 2015 Ducati Scrambler, first look (valeurs annoncées par Ducati)', url: 'https://www.cycleworld.com/2014/09/30/2015-ducati-scrambler-motorcycle-review-first-look-photos-specs-pricing-at-intermot-2014/' },
      { titre: 'Wikipédia (en) — Ducati Scrambler (2015) (selle, réservoir, boîte)', url: 'https://en.wikipedia.org/wiki/Ducati_Scrambler_(2015)' },
    ],
    releve: '2026-12-07',
  },
  'triumph-bonneville-t120': {
    cylindree: { cm3: 1200 },
    architecture: 'Bicylindre parallèle calé à 270°, refroidi par liquide',
    puissance: { ch: 80, kw: 58.8, tr: 6550 },
    couple: { nm: 105, tr: 3500 },
    poids: { kg: 236, mesure: 'tous pleins faits' },
    selle: { mm: 790 },
    reservoir: { l: 14.5 },
    transmission: 'Boîte 6 rapports, transmission par chaîne',
    aRetenir: [
      'Son couple maximal arrive dès 3 500 tr/min : elle pousse fort sans monter dans les tours.',
      'Elle reprend le nom de la Bonneville T120, produite de 1959 à 1975.',
      'Les valeurs sont celles de la version actuelle (norme Euro 5+).',
    ],
    sources: [
      { titre: 'Triumph Motorcycles — Bonneville T120, caractéristiques', url: 'https://www.triumphmotorcycles.co.uk/motorcycles/classic/bonneville-t120/specification' },
      { titre: 'Wikipédia (en) — Triumph Bonneville T120 (modèle historique)', url: 'https://en.wikipedia.org/wiki/Triumph_Bonneville_T120' },
    ],
    releve: '2026-12-07',
  },
  'aprilia-tuono-v4': {
    cylindree: { cm3: 1077 },
    architecture: 'V4 ouvert à 65°',
    puissance: { ch: 175, tr: 11350 },
    couple: { nm: 121, tr: 9000 },
    reservoir: { l: 18.5 },
    transmission: 'Boîte 6 rapports avec shifter électronique (AQS)',
    aRetenir: [
      'Aprilia la présente comme le seul roadster sportif animé par un moteur V4 à 65°.',
      'Son carénage intègre de petits ailerons, une idée venue de la sportive RSV4.',
    ],
    sources: [
      { titre: 'Piaggio Group — communiqué Aprilia Tuono V4 et Tuono V4 Factory (2021)', url: 'https://press.piaggiogroup.com/en_EN/post/show/207862/aprilia-tuono-v4-and-tuono-v4-.html' },
    ],
    releve: '2026-12-07',
  },
  'ktm-690-smc-r': {
    cylindree: { cm3: 690 },
    architecture: 'Monocylindre LC4, refroidi par liquide',
    puissance: { kw: 55, tr: 8000 },
    couple: { nm: 73.5, tr: 6500 },
    poids: { kg: 146, mesure: 'à sec' },
    selle: { mm: 890, note: 'abaissable de 40 mm avec un kit' },
    reservoir: { l: 13.5 },
    transmission: 'Boîte 6 rapports avec shifter (Quickshifter+)',
    aRetenir: [
      'Un seul gros cylindre de 690 cm³, de la famille des moteurs KTM « LC4 ».',
      'Le Quickshifter+ permet de monter et de descendre les vitesses sans embrayer.',
      'Sa selle haute (890 mm) est typique des supermotards.',
    ],
    sources: [
      { titre: 'MCNews — 2019 KTM 690 SMC R (caractéristiques annoncées par KTM)', url: 'https://www.mcnews.com.au/2019-ktm-690-smc-r/' },
    ],
    releve: '2026-12-07',
  },
};
