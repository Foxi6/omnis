/**
 * OMNIS · Moto — gammes BMW Motorrad, dans l'ordre d'affichage du catalogue.
 * Chaque modèle appartient à une gamme (champ `gamme` de modeles/<gamme>.js) ; le filtre
 * « Gamme » ne propose que les gammes qui ont au moins une version.
 * Champs : id (minuscules et tirets), nom, description (pour un débutant).
 */
export const GAMMES = [
  { id: 'gs', nom: 'GS', description: 'Les grands trails à moteur boxer, faits pour voyager sur la route comme sur les chemins.' },
  { id: 'r', nom: 'R', description: 'Les roadsters à moteur boxer : sans carénage, polyvalents et faciles à vivre.' },
  { id: 'rs', nom: 'RS · S · ST', description: 'Les routières sportives à moteur boxer : un carénage pour rouler vite et loin.' },
  { id: 'rt', nom: 'RT', description: 'Les grandes routières à moteur boxer, pensées pour voyager à deux avec des bagages.' },
  { id: 'k', nom: 'K', description: 'Les motos à quatre ou six cylindres : puissance et confort pour les longs trajets.' },
  { id: 's-m', nom: 'S · M', description: 'Les sportives à quatre cylindres issues de la compétition, et leurs versions M plus radicales.' },
  { id: 'f', nom: 'F', description: 'Les motos de cylindrée moyenne : trails, roadsters et routières, surtout à moteur bicylindre.' },
  { id: 'g', nom: 'G', description: 'Les monocylindres : des motos légères et accessibles, pour débuter ou pour le tout-terrain.' },
  { id: 'heritage', nom: 'Heritage', description: 'Les motos au style classique : customs et néo-rétro à moteur boxer.' },
];
