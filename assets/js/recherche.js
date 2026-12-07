/** OMNIS — recherche globale (logique pure, sans DOM). */

export function normaliser(s) {
  return String(s ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Construit l'index : une entrée par catégorie, par contenu et par entrée supplémentaire (ex. modèles). */
export function construireIndex(categories) {
  const index = [];
  for (const c of categories) {
    index.push({
      genre: 'categorie',
      titre: c.titre,
      contexte: c.sousTitre ?? '',
      href: `categorie.html?c=${c.slug}`,
      titreN: normaliser(c.titre),
      texte: normaliser([c.titre, c.sousTitre, c.description].join(' ')),
    });
    for (const s of c.sections ?? []) {
      for (const ct of s.contenus ?? []) {
        index.push({
          genre: 'contenu',
          titre: ct.titre,
          contexte: `${c.titre} · ${s.titre}`,
          href: `categorie.html?c=${c.slug}#${ct.id}`,
          titreN: normaliser(ct.titre),
          texte: normaliser([ct.titre, ct.resume, ct.type, s.titre, c.titre].join(' ')),
        });
      }
    }
    for (const x of c.extraRecherche ?? []) {
      index.push({
        genre: 'contenu',
        titre: x.titre,
        contexte: x.contexte,
        href: `categorie.html?c=${c.slug}#${x.ancre}`,
        titreN: normaliser(x.titre),
        texte: normaliser(x.texte),
      });
    }
  }
  return index;
}

/** Recherche : tous les mots doivent être présents ; catégories d'abord, puis pertinence. */
export function rechercher(index, requete, limite = 12) {
  const mots = normaliser(requete).split(' ').filter(Boolean);
  if (!mots.length) return [];
  const resultats = [];
  for (const e of index) {
    if (!mots.every(m => e.texte.includes(m))) continue;
    let score = 0;
    for (const m of mots) {
      if (e.titreN.startsWith(m)) score += 4;
      else if (e.titreN.includes(m)) score += 2;
      else score += 1;
    }
    resultats.push({ e, score });
  }
  resultats.sort((a, b) =>
    (a.e.genre === b.e.genre ? 0 : a.e.genre === 'categorie' ? -1 : 1) || b.score - a.score);
  return resultats.slice(0, limite).map(({ e }) => ({ genre: e.genre, titre: e.titre, contexte: e.contexte, href: e.href }));
}
