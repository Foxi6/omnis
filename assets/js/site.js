/**
 * OMNIS — comportements communs à toutes les pages :
 * navigation (transparente → opaque, menu mobile), recherche globale,
 * navigation garantie après une animation, nettoyage au retour arrière.
 */
import { icone } from './icones.js';

export const mouvementReduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Navigation garantie (une seule fois) ---------- */
let navigationEnCours = false;
export function naviguer(href) {
  if (navigationEnCours) return;
  const cible = new URL(href, location.href);
  const memePage = cible.origin === location.origin && cible.pathname === location.pathname && cible.search === location.search;
  if (memePage && cible.hash) {
    // Simple ancre dans la page courante : pas de rechargement.
    if (cible.hash === location.hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
    else location.hash = cible.hash;
    return;
  }
  navigationEnCours = true;
  window.location.assign(cible.href);
}
export function enNavigation() { return navigationEnCours; }

/* Nettoyages à exécuter si la page revient du cache (bouton Retour). */
const nettoyages = new Set();
export function auRetour(fn) { nettoyages.add(fn); }
window.addEventListener('pageshow', e => {
  if (!e.persisted) return;
  navigationEnCours = false;
  document.documentElement.className = document.documentElement.className.replace(/\barrivee-\S+/g, '');
  nettoyages.forEach(fn => { try { fn(); } catch { /* rien */ } });
});

/** Indique à la page suivante quelle arrivée jouer. */
export function preparerArrivee(type) {
  try { sessionStorage.setItem('omnis:arrivee', type); } catch { /* stockage indisponible */ }
}

/** Retire la classe d'arrivée une fois l'animation terminée. */
function terminerArrivee() {
  const html = document.documentElement;
  if (!/\barrivee-/.test(html.className)) return;
  setTimeout(() => { html.className = html.className.replace(/\barrivee-\S+/g, '').trim(); }, 2600);
}

/* ---------- Barre de navigation ---------- */
function initNav() {
  const nav = document.querySelector('[data-nav]');
  if (!nav) return;
  const majDefilement = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  majDefilement();
  window.addEventListener('scroll', majDefilement, { passive: true });

  const burger = nav.querySelector('.nav__burger');
  const menu = nav.querySelector('.nav__liens');
  if (!burger || !menu) return;
  const fermer = (rendreFocus = false) => {
    nav.classList.remove('is-ouvert');
    document.body.classList.remove('menu-ouvert');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
    burger.innerHTML = icone('menu');
    if (rendreFocus) burger.focus();
  };
  burger.addEventListener('click', () => {
    const ouvert = !nav.classList.contains('is-ouvert');
    if (!ouvert) return fermer();
    nav.classList.add('is-ouvert');
    document.body.classList.add('menu-ouvert');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Fermer le menu');
    burger.innerHTML = icone('fermer');
    menu.querySelector('a')?.focus();
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) fermer(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-ouvert')) fermer(true); });
  window.matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches) fermer(); });
  auRetour(() => fermer());
}

/* ---------- Recherche globale ---------- */
let dialogue = null;
let index = null;
let categoriesParSlug = null;

async function chargerIndex() {
  if (index) return index;
  const [{ CATEGORIES }, { construireIndex }] = await Promise.all([import('./data.js'), import('./recherche.js')]);
  categoriesParSlug = new Map(CATEGORIES.map(c => [c.slug, c]));
  index = construireIndex(CATEGORIES);
  return index;
}

function creerDialogue() {
  const d = document.createElement('dialog');
  d.className = 'recherche';
  d.setAttribute('aria-label', 'Rechercher dans OMNIS');
  d.innerHTML = `
    <div class="recherche__champ">
      ${icone('loupe')}
      <input type="search" id="recherche-saisie" placeholder="Rechercher une collection, un sujet…" autocomplete="off" spellcheck="false"
        role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="recherche-resultats" aria-label="Rechercher dans OMNIS">
      <button type="button" class="recherche__fermer" aria-label="Fermer la recherche">Échap</button>
    </div>
    <ul class="recherche__resultats" id="recherche-resultats" role="listbox" aria-label="Résultats"></ul>
    <p class="recherche__aide" aria-live="polite">Tapez pour chercher parmi les collections et leurs contenus. <kbd>↑</kbd> <kbd>↓</kbd> pour choisir, <kbd>Entrée</kbd> pour ouvrir.</p>`;
  document.body.append(d);

  const saisie = d.querySelector('input');
  const liste = d.querySelector('ul');
  const aide = d.querySelector('.recherche__aide');
  let options = [];
  let actif = -1;

  const activer = i => {
    options.forEach((o, k) => o.setAttribute('aria-selected', String(k === i)));
    actif = i;
    if (i >= 0) { saisie.setAttribute('aria-activedescendant', options[i].id); options[i].scrollIntoView({ block: 'nearest' }); }
    else saisie.removeAttribute('aria-activedescendant');
  };
  const ouvrir = i => { const o = options[i]; if (o) { d.close(); naviguer(o.dataset.href); } };

  const afficher = async () => {
    const q = saisie.value;
    const { rechercher } = await import('./recherche.js');
    const res = rechercher(await chargerIndex(), q, 14);
    liste.innerHTML = '';
    options = [];
    let groupe = '';
    res.forEach((r, i) => {
      if (r.genre !== groupe) {
        groupe = r.genre;
        const li = document.createElement('li');
        li.className = 'recherche__groupe'; li.setAttribute('role', 'presentation');
        li.textContent = groupe === 'categorie' ? 'Collections' : 'Contenus';
        liste.append(li);
      }
      const li = document.createElement('li');
      li.className = 'recherche__option'; li.id = `res-${i}`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      li.dataset.href = r.href;
      const slug = new URL(r.href, location.href).searchParams.get('c');
      const cat = categoriesParSlug.get(slug);
      const visuel = r.genre === 'categorie' ? icone(cat?.icone ?? 'livre') : `<span class="pastille" style="background:${cat?.couleur ?? '#273747'}"></span>`;
      li.innerHTML = `${visuel}<span><strong></strong><small></small></span>`;
      li.querySelector('strong').textContent = r.titre;
      li.querySelector('small').textContent = r.contexte;
      li.addEventListener('click', () => ouvrir(options.indexOf(li)));
      li.addEventListener('mousemove', () => activer(options.indexOf(li)));
      liste.append(li);
      options.push(li);
    });
    saisie.setAttribute('aria-expanded', String(options.length > 0));
    activer(options.length ? 0 : -1);
    aide.textContent = !q.trim()
      ? 'Tapez pour chercher parmi les collections et leurs contenus.'
      : options.length ? `${options.length} résultat${options.length > 1 ? 's' : ''}.` : 'Aucun résultat dans les rayonnages pour cette recherche.';
  };

  saisie.addEventListener('input', afficher);
  saisie.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (options.length) activer((actif + 1) % options.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (options.length) activer((actif - 1 + options.length) % options.length); }
    else if (e.key === 'Enter') { e.preventDefault(); ouvrir(actif); }
  });
  d.querySelector('.recherche__fermer').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { saisie.value = ''; liste.innerHTML = ''; options = []; saisie.setAttribute('aria-expanded', 'false'); });
  return d;
}

export function ouvrirRecherche() {
  if (!dialogue) dialogue = creerDialogue();
  if (dialogue.open) return;
  dialogue.showModal();
  dialogue.querySelector('input').focus();
  chargerIndex();
}

function initRecherche() {
  document.querySelectorAll('[data-ouvrir-recherche]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); ouvrirRecherche(); }));
  document.addEventListener('keydown', e => {
    const champ = e.target.closest?.('input, textarea, select, [contenteditable="true"]');
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ouvrirRecherche(); }
    else if (e.key === '/' && !champ && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); ouvrirRecherche(); }
  });
}

/* ---------- Démarrage ---------- */
export function initSite() {
  initNav();
  initRecherche();
  terminerArrivee();
  document.querySelectorAll('[data-annee]').forEach(el => { el.textContent = String(new Date().getFullYear()); });
}
