/**
 * OMNIS — gabarit « encyclopédie » : sommaire de chapitres, articles et catalogue de modèles,
 * le tout dans la page de la collection (routage par ancre, voir routage.js).
 * Point d'entrée appelé par categorie.js : afficher(cat, main).
 */

/** Rend la collection `cat` dans `main` (remplace le contenu commun de la page catégorie). */
export async function afficher(cat, main) {
  const section = document.createElement('section');
  section.className = 'enc conteneur';
  const titre = document.createElement('h1');
  titre.textContent = cat.titre;
  const note = document.createElement('p');
  note.textContent = 'Collection en cours de mise en page.';
  section.append(titre, note);
  main.replaceChildren(section);
}
