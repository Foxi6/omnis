/* OMNIS — marque l'arrivée par une transition (portes du temple ou livre ouvert) avant
   le premier rendu, pour que la page s'ouvre directement dans le bon état.
   Script classique et bloquant, chargé dans <head> (la politique de sécurité du site
   interdit les scripts en ligne). Seules les deux valeurs connues sont acceptées. */
try {
  var arrivee = sessionStorage.getItem('omnis:arrivee');
  if (arrivee) {
    sessionStorage.removeItem('omnis:arrivee');
    if (arrivee === 'portes' || arrivee === 'livre') document.documentElement.classList.add('arrivee-' + arrivee);
  }
} catch (e) { /* stockage indisponible : pas de transition d'arrivée */ }
