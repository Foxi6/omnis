/**
 * OMNIS — gabarit de page catégorie.
 * Lit ?c=<slug>, applique le thème de la catégorie (variables --cat-*, feuille dédiée,
 * attribut data-category) et rend l'en-tête, le sommaire, les fiches et la navigation.
 * Une collection qui déclare un gabarit (data.js, champ « gabarit ») confie son contenu
 * central à assets/js/gabarits/<nom>.js ; les bandeaux haut et bas restent ceux de la page.
 */
import { initSite } from './site.js';
import { CATEGORIES, CONTENUS_EXEMPLES, getCategorie, voisines, categoriesOrdonnees } from './data.js';
import { icone } from './icones.js';
import { creerDos, brancherLivres, ajusterTitres } from './livre.js';

initSite();

/** Gabarits de collection, chargés à la demande (noms acceptés : GABARITS dans data.js). */
const CHARGEURS_GABARITS = {
  encyclopedie: () => import('./gabarits/encyclopedie.js'),
};

const $ = sel => document.querySelector(sel);
const texte = (sel, valeur) => { const el = $(sel); if (el) el.textContent = valeur; };
const slug = new URLSearchParams(location.search).get('c');
const cat = getCategorie(slug);

if (!cat) afficherIntrouvable();
else afficherCategorie(cat);

/* ---------- Thème de la catégorie ---------- */
function appliquerTheme(c) {
  const t = c.theme ?? {};
  const s = document.body.style;
  s.setProperty('--cat-couleur', t.couleur ?? c.couleur);
  s.setProperty('--cat-accent', t.accent ?? '#C5A16B');
  s.setProperty('--cat-encre', t.encre ?? '#101923');
  s.setProperty('--cat-papier', t.papier ?? '#F2EBDD');
  document.body.dataset.category = c.slug;
  if (t.feuille) {
    const lien = document.createElement('link');
    lien.rel = 'stylesheet';
    lien.href = t.feuille;
    document.head.append(lien);
  }
}

/* ---------- Rendu ---------- */
async function afficherCategorie(c) {
  appliquerTheme(c);
  document.title = `${c.titre} — OMNIS`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', `${c.titre} : ${c.sousTitre}. ${c.description}`);
  appliquerPied(c);

  const charger = CHARGEURS_GABARITS[c.gabarit];
  if (charger) {
    try {
      const { afficher } = await charger();
      await afficher(c, $('[data-categorie]'));
      return;
    } catch (e) {
      // Gabarit injoignable : la collection reste lisible avec la présentation commune.
      console.error(`Gabarit « ${c.gabarit} » indisponible`, e);
    }
  }
  afficherClassique(c);
}

/* Bandeau bas propre à la collection (illustration) et rayonnage « Autres collections ». */
function appliquerPied(c) {
  const illustration = $('[data-pied-illustration]');
  if (illustration && c.pied?.illustration) illustration.src = c.pied.illustration;
  const autres = $('[data-autres-section]');
  if (autres) autres.hidden = c.rayonnage === false;
}

/* Présentation commune : en-tête, sommaire, fiches, voisines, autres collections. */
function afficherClassique(c) {
  texte('[data-cat-fil]', c.titre);
  texte('[data-cat-titre]', c.titre);
  texte('[data-cat-sous-titre]', c.sousTitre ?? '');
  texte('[data-cat-description]', c.description ?? '');
  $('[data-cat-icone]').innerHTML = icone(c.icone);
  $('[data-cat-demo]').hidden = !CONTENUS_EXEMPLES;

  const nbContenus = c.sections.reduce((n, s) => n + s.contenus.length, 0);
  $('[data-cat-stats]').innerHTML =
    `<li><b>${c.sections.length}</b> rubrique${c.sections.length > 1 ? 's' : ''}</li><li><b>${nbContenus}</b> contenu${nbContenus > 1 ? 's' : ''}</li>`;

  // Sommaire + sections
  const sommaire = $('[data-sommaire]');
  const sections = $('[data-sections]');
  sections.innerHTML = '';
  c.sections.forEach((s, i) => {
    const idSection = `section-${s.id}`;
    const li = document.createElement('li');
    li.innerHTML = `<a href="#${idSection}"><span>${String(i + 1).padStart(2, '0')}</span></a>`;
    li.querySelector('a').append(document.createTextNode(s.titre));
    sommaire.append(li);

    const sec = document.createElement('section');
    sec.className = 'cat-section';
    sec.id = idSection;
    sec.setAttribute('aria-labelledby', `${idSection}-titre`);
    sec.innerHTML = `<h2 id="${idSection}-titre"><span class="cat-section__num">${String(i + 1).padStart(2, '0')}</span></h2><div class="fiches"></div>`;
    sec.querySelector('h2').append(document.createTextNode(s.titre));
    const grille = sec.querySelector('.fiches');
    for (const ct of s.contenus) {
      const art = document.createElement('article');
      art.className = 'fiche';
      art.id = ct.id;
      art.tabIndex = -1;
      art.innerHTML = `<p class="fiche__type"></p><h3 class="fiche__titre"></h3><p class="fiche__resume"></p>
        <p class="fiche__meta"><span class="fiche__duree"></span><span class="fiche__statut">À venir</span></p>`;
      art.querySelector('.fiche__type').textContent = ct.type ?? 'Contenu';
      art.querySelector('.fiche__titre').textContent = ct.titre;
      art.querySelector('.fiche__resume').textContent = ct.resume ?? '';
      art.querySelector('.fiche__duree').textContent = ct.duree ? `${ct.duree} de lecture` : '';
      grille.append(art);
    }
    sections.append(sec);
  });

  // Précédente / suivante
  const { precedente, suivante } = voisines(c.slug);
  const lienVoisin = (v, sens) => v ? `
    <a class="cat-voisine cat-voisine--${sens}" href="categorie.html?c=${encodeURIComponent(v.slug)}" style="--cuir:${v.couleur}">
      <span class="cat-voisine__cuir">${icone(v.icone)}</span>
      <span><small>${sens === 'prec' ? 'Collection précédente' : 'Collection suivante'}</small><strong></strong></span>
    </a>` : '';
  const nav = $('[data-voisines]');
  nav.innerHTML = lienVoisin(precedente, 'prec') + lienVoisin(suivante, 'suiv');
  nav.querySelectorAll('.cat-voisine strong').forEach((el, i) => { el.textContent = [precedente, suivante][i].titre; });

  // Autres collections (mini-livres)
  const autres = $('[data-autres]');
  for (const o of c.rayonnage === false ? [] : categoriesOrdonnees(CATEGORIES)) {
    if (o.slug === c.slug) continue;
    autres.append(creerDos(o, { taille: 'mini' }));
  }
  brancherLivres(autres);
  ajusterTitres(autres);
  document.fonts?.ready.then(() => ajusterTitres(autres));

  suivreSommaire();
  mettreEnLumiere();
  window.addEventListener('hashchange', mettreEnLumiere);
}

function afficherIntrouvable() {
  document.title = 'Collection introuvable — OMNIS';
  const main = $('[data-categorie]');
  main.innerHTML = `
    <section class="cat-introuvable">
      <div class="conteneur">
        <nav class="fil-ariane" aria-label="Fil d'Ariane"><ol><li><a href="index.html">Accueil</a></li><li><a href="bibliotheque.html">Bibliothèque</a></li><li><span aria-current="page">Collection introuvable</span></li></ol></nav>
        <div class="cat-introuvable__boite">
          ${icone('livre')}
          <p class="surtitre">Rayon vide</p>
          <h1>Cet ouvrage n'est pas dans nos rayonnages.</h1>
          <p>La collection demandée n'existe pas, ou pas encore. Retournez à la bibliothèque pour choisir un autre livre.</p>
          <a class="btn-or" href="bibliotheque.html">Retour à la bibliothèque</a>
        </div>
      </div>
    </section>`;
}

/* ---------- Sommaire actif au défilement ---------- */
function suivreSommaire() {
  const liens = [...document.querySelectorAll('[data-sommaire] a')];
  if (!('IntersectionObserver' in window) || !liens.length) return;
  const parId = new Map(liens.map(a => [a.hash.slice(1), a]));
  const obs = new IntersectionObserver(entrees => {
    entrees.forEach(e => {
      if (!e.isIntersecting) return;
      liens.forEach(a => a.removeAttribute('aria-current'));
      parId.get(e.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('.cat-section').forEach(s => obs.observe(s));
}

/* ---------- Fiche ciblée par l'ancre (#id) : défilement + mise en lumière ---------- */
function mettreEnLumiere() {
  // Une ancre mal encodée (#%E0…) ferait échouer decodeURIComponent : on l'ignore.
  let id = '';
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  requestAnimationFrame(() => {
    el.scrollIntoView({ block: el.classList.contains('fiche') ? 'center' : 'start' });
    if (el.classList.contains('fiche')) {
      el.classList.remove('fiche--en-lumiere');
      void el.offsetWidth;
      el.classList.add('fiche--en-lumiere');
      el.focus({ preventScroll: true });
    }
  });
}
