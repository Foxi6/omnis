/**
 * OMNIS · Moto — modèles du catalogue « Famille des motos ».
 *
 * DONNÉES DE DÉMONSTRATION : une dizaine de modèles pour illustrer le catalogue.
 * Ajouter un modèle = ajouter un objet ici, ses photos dans photos.js et sa fiche dans
 * fiches-techniques.js (même id). Aucun modèle n'est écrit dans le HTML.
 *
 * Champs : id (minuscules et tirets, ancre #famille/<id>), nom, constructeur (id de
 * constructeurs.js), type (id de types.js), generation (texte court), annees { debut,
 * fin } (fin : null si toujours produite), miniature (clé de photos.js), vues (clés de
 * photos.js pour 'profil-gauche', 'profil-droit', 'avant', 'arriere', 'trois-quarts' ;
 * seules les vues disponibles sont indiquées).
 */
export const MODELES = [
  { id: 'bmw-r-1250-gs', nom: 'BMW R 1250 GS', constructeur: 'bmw', type: 'trail', generation: 'R 1250 GS', annees: { debut: 2019, fin: 2023 }, miniature: null, vues: {} },
  { id: 'yamaha-yzf-r1', nom: 'Yamaha YZF-R1', constructeur: 'yamaha', type: 'sportive', generation: 'Génération 2015', annees: { debut: 2015, fin: 2019 }, miniature: null, vues: {} },
  { id: 'yamaha-tracer-9-gt', nom: 'Yamaha Tracer 9 GT', constructeur: 'yamaha', type: 'gt', generation: 'Tracer 9 GT', annees: { debut: 2021, fin: null }, miniature: null, vues: {} },
  { id: 'honda-cb650r', nom: 'Honda CB650R', constructeur: 'honda', type: 'roadster', generation: 'CB650R', annees: { debut: 2019, fin: null }, miniature: null, vues: {} },
  { id: 'honda-rebel-500', nom: 'Honda Rebel 500', constructeur: 'honda', type: 'custom', generation: 'CMX500', annees: { debut: 2017, fin: null }, miniature: null, vues: {} },
  { id: 'kawasaki-z900', nom: 'Kawasaki Z900', constructeur: 'kawasaki', type: 'roadster', generation: 'Z900', annees: { debut: 2017, fin: null }, miniature: null, vues: {} },
  { id: 'suzuki-gsx-r1000-k5', nom: 'Suzuki GSX-R1000 K5', constructeur: 'suzuki', type: 'sportive', generation: 'K5 / K6', annees: { debut: 2005, fin: 2006 }, miniature: null, vues: {} },
  { id: 'ducati-scrambler-icon', nom: 'Ducati Scrambler Icon', constructeur: 'ducati', type: 'neo-retro', generation: 'Première génération', annees: { debut: 2015, fin: 2022 }, miniature: null, vues: {} },
  { id: 'triumph-bonneville-t120', nom: 'Triumph Bonneville T120', constructeur: 'triumph', type: 'neo-retro', generation: 'T120', annees: { debut: 2016, fin: null }, miniature: null, vues: {} },
  { id: 'aprilia-tuono-v4', nom: 'Aprilia Tuono V4', constructeur: 'aprilia', type: 'roadster', generation: 'Tuono V4 (2021)', annees: { debut: 2021, fin: null }, miniature: null, vues: {} },
  { id: 'ktm-690-smc-r', nom: 'KTM 690 SMC R', constructeur: 'ktm', type: 'supermotard', generation: '690 SMC R', annees: { debut: 2019, fin: null }, miniature: null, vues: {} },
];
