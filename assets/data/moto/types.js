/**
 * OMNIS · Moto — types de motos, avec une description simple pour les débutants.
 * Ajouter un type ici le rend disponible dans les filtres du catalogue.
 * Champs : id (minuscules et tirets), nom, description.
 */
export const TYPES = [
  { id: 'sportive', nom: 'Sportive', description: 'Pensée pour la vitesse et le circuit : position penchée vers l’avant et carénage enveloppant.' },
  { id: 'roadster', nom: 'Roadster', description: 'Sans carénage et avec une position droite : une moto polyvalente, facile à vivre au quotidien.' },
  { id: 'trail', nom: 'Trail', description: 'Faite pour la route comme pour les chemins : grandes roues, suspensions longues et position haute.' },
  { id: 'gt', nom: 'GT', description: 'Grand tourisme : confort, protection contre le vent et bagages pour voyager loin, seul ou à deux.' },
  { id: 'custom', nom: 'Custom', description: 'Selle basse, guidon large et allure décontractée : la moto de balade par excellence.' },
  { id: 'supermotard', nom: 'Supermotard', description: 'Une moto tout-terrain chaussée de petites roues et de pneus routiers : légère et très agile.' },
  { id: 'routiere', nom: 'Routière', description: 'Faite pour avaler les kilomètres : position confortable et carénage qui protège du vent, sans le poids d’une GT.' },
  { id: 'enduro', nom: 'Enduro', description: 'Une moto légère aux longues suspensions, pensée d’abord pour le tout-terrain.' },
  { id: 'neo-retro', nom: 'Néo-rétro', description: "Des lignes inspirées des motos d'autrefois, avec la technique d'aujourd'hui." },
];
