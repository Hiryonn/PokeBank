'use strict';
// Banque Pokemon sur téléphone : onglets en bas, déplacement au doigt, banque.json à emporter, touche Retour d'Android.
(() => {
  const body = document.body.classList;
  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const make = (tag, props) => Object.assign(document.createElement(tag), props);

  const nav = document.querySelector('nav');
  const icons = {
    'nav-boites': '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 10h16M10 10v10"/>',
    'nav-dex': '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h5.500M15 12h5.500"/><circle cx="12" cy="12" r="3"/>',
    'nav-cadeaux': '<path d="M5 11h14v9H5zM4 7.500h16V11H4zM12 7.500V20M12 7.500c-5 0-5-4-2.500-4S12 7.500 12 7.500zM12 7.500c5 0 5-4 2.500-4S12 7.500 12 7.500z"/>',
    'nav-sac': '<path d="M6 9h12l1 11H5zM9 9V7a3 3 0 0 1 6 0v2"/>',
  };
  for (const b of nav.children) b.insertAdjacentHTML('afterbegin', svg(icons[b.id] || ''));
  document.body.append(nav);

  // En-tête : chercher, annuler, menu
  const header = document.querySelector('header');
  const tool = (d, title, action) => {
    const b = make('button', { className: 'm-outil', title, innerHTML: svg(d), onclick: action });
    header.append(b);
    return b;
  };
  const save = $('enregistrer');
  tool('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', 'Rechercher', () => {
    const on = body.toggle('m-cherche');
    const input = $('recherche');
    if (on) input.focus();
    else if (input.value) {
      input.value = '';
      input.oninput({ target: input });
    }
  });
  const undo = tool('<path d="M9 7L4.500 11.500 9 16M5 11.500h9a5 5 0 0 1 0 10h-3"/>', 'Annuler', () => $('annuler').click());
  new MutationObserver(() => { undo.disabled = $('annuler').disabled; }).observe($('annuler'), { attributes: true });
  undo.disabled = $('annuler').disabled;
  header.append(save);

  // Fiche d'un Pokémon du Pokédex, d'un cadeau, d'un objet : ouverte par un appui, fermée par la croix
  document.body.append(make('button', { className: 'm-fermer', innerHTML: '×', title: 'Fermer', onclick: () => body.remove('m-fiche') }));
  for (const id of ['dex-grille', 'cadeaux-liste', 'sac-grille']) $(id).addEventListener('click', (e) => { if (e.target.closest('.carte, .cadeau, .objet')) body.add('m-fiche'); });
  nav.addEventListener('click', () => {
    body.remove('m-fiche');
    fermerResume();
    fermerAccueil();
  }, true);

  // Déplacer : on choisit un Pokémon, « Déplacer », puis la case d'arrivée (glisser sur PC)
  let moving = null;
  const move = make('button', { className: 'btn m-seul', textContent: 'Déplacer', disabled: true });
  document.querySelector('#panneau-banque .entete').prepend(move);
  const stop = () => {
    moving = null;
    move.textContent = 'Déplacer';
    body.remove('m-deplace');
  };
  move.onclick = () => {
    if (moving) { stop(); return; }
    if (!etat.choix || !entreeChoisie()) return;
    moving = etat.choix.cote === 'banque' ? { cote: 'banque', boite: etat.boite, index: etat.choix.index } : { ...etat.choix };
    move.textContent = 'Annuler le déplacement';
    body.add('m-deplace');
    toast('Touche la case d’arrivée (tu peux changer de boîte)');
  };
  const drawPage = window.dessiner;
  window.dessiner = () => {
    drawPage();
    move.disabled = !moving && !(etat.banque && entreeChoisie()) || etat.verrou;
    body.toggle('m-aucun-jeu', !etat.jeux.length);
    for (const el of document.querySelectorAll('.case[draggable]')) el.draggable = false;
  };
  $('vue-boites').addEventListener('click', (e) => {
    if (!moving) return;
    const target = e.target.closest('.case, .file');
    if (!target || !target.ondrop) return;
    e.stopPropagation();
    e.preventDefault();
    glisse = moving;
    stop();
    target.ondrop({ preventDefault() {}, stopPropagation() {} });
  }, true);

  // Les parties de Pokémon Journey sont sur le PC : on emporte la Banque entière avec banque.json
  const file = make('input', { type: 'file', accept: '.json,application/json', hidden: true });
  document.body.append(file);
  file.onchange = async () => {
    const f = file.files[0];
    file.value = '';
    if (!f) return;
    let data;
    try {
      data = JSON.parse(await f.text());
    } catch {
      data = null;
    }
    if (!data || !Array.isArray(data.boxes)) { toast('Ce fichier n’est pas une Banque : choisis banque.json'); return; }
    if (total() && !(await confirmer(`Remplacer la Banque de ce téléphone (${total()} Pokémon) par celle du fichier ?`, 'Remplacer'))) return;
    if (!modifier(() => { etat.banque = normaliser(data); etat.choix = null; })) return;
    await enregistrer();
    fermerAccueil();
  };
  const row = document.querySelector('.import-accueil');
  row.append(
    make('button', { className: 'btn', textContent: 'Charger ma Banque de l’ordinateur…', onclick: () => file.click() }),
    make('button', {
      className: 'btn', textContent: 'Copier ma Banque dans un fichier…', onclick: () => {
        const a = make('a', { href: URL.createObjectURL(new Blob([JSON.stringify(etat.banque)], { type: 'application/json' })), download: 'banque.json' });
        a.click();
      },
    }),
    make('button', { className: 'btn', textContent: 'Thème clair / sombre', onclick: () => $('theme').click() }),
  );

  // Android peut fermer l'application à tout moment en arrière-plan
  document.addEventListener('visibilitychange', () => { if (document.hidden && etat.modifie) enregistrer(); });

  window.ednidRetour = () => {
    const box = document.querySelector('.voile.visible');
    if (box) {
      if (box.id === 'voile') $('dialogue-non').click();
      else box.classList.remove('visible');
      return true;
    }
    if (moving) { stop(); return true; }
    if ($('resume').classList.contains('visible')) { fermerResume(); return true; }
    if (body.contains('m-fiche')) { body.remove('m-fiche'); return true; }
    if (body.contains('m-cherche')) { document.querySelector('.m-outil').click(); return true; }
    if ($('accueil').classList.contains('visible')) { fermerAccueil(); return true; }
    if (etat.vue !== 'boites') { $('nav-boites').click(); return true; }
    return false;
  };
})();
