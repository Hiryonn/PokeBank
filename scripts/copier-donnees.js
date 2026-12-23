#!/usr/bin/env node
// Recopie dans ce logiciel la page de la Banque et les données de Pokémon Journey dont elle a besoin.
// La source reste le dépôt Pok-mon-Journey : on y modifie la Banque (tools/banque), puis on relance ce script.
//
//   copier-donnees.bat  ou  npm run donnees           Pok-mon-Journey à côté de ce dossier (comme dans GitHub Desktop)
//   npm run donnees -- "C:\chemin\du\jeu"             autre emplacement
'use strict';
const fs = require('fs');
const path = require('path');

const ICI = path.join(__dirname, '..');
// Cherche un dépôt voisin (même dossier GitHub), même si ce logiciel est rangé un niveau plus bas
const voisin = (nom, temoin) =>
  [path.join(ICI, '..', nom), path.join(ICI, '..', '..', nom), path.join(require('os').homedir(), 'Documents', 'GitHub', nom)].find((d) =>
    fs.existsSync(path.join(d, ...temoin.split('/')))
  ) || path.join(ICI, '..', nom);
const JEU = path.resolve(process.argv[2] || voisin('Pok-mon-Journey', 'tools/banque/Banque Pokemon.html'));
const PAGE = path.join(ICI, 'page');
const DONNEES = path.join(ICI, 'donnees');

if (!fs.existsSync(path.join(JEU, 'tools', 'banque', 'Banque Pokemon.html'))) {
  console.error(`Pokémon Journey introuvable : ${JEU}\nIndique son dossier : npm run donnees -- "C:\\...\\Pok-mon-Journey"`);
  process.exit(1);
}

// Page du logiciel (ednid-ui.js, la copie du SDK d'Ednid Factory, reste dans page/)
const FICHIERS_PAGE = ['Banque Pokemon.html', 'officiel.js', 'index_officiel.json'];
fs.mkdirSync(PAGE, { recursive: true });
for (const f of FICHIERS_PAGE) fs.copyFileSync(path.join(JEU, 'tools', 'banque', f), path.join(PAGE, f));

// Données du jeu lues par la page (voir AUTORISES dans serveur.js)
const DOSSIERS = [
  ['Data/Studio/pokemon', /\.json$/],
  ['Data/Studio/moves', /\.json$/],
  ['Data/Studio/items', /\.json$/],
  ['Data/Studio/abilities', /\.json$/],
  ['Data/Studio/natures', /\.json$/],
  ['Data/Studio/types', /\.json$/],
  ['Data/Studio/dex', /\.json$/],
  ['graphics/pokedex/pokeicon', /\.png$/i],
  ['graphics/pokedex/pokeicon/fusions', /\.png$/i],
  ['graphics/pokedex/pokefront', /\.png$/i],
  ['graphics/pokedex/pokefront/fusions', /\.png$/i],
  ['graphics/pokedex/pokefrontshiny', /\.png$/i],
  ['graphics/pokedex/pokefrontshiny/fusions', /\.png$/i],
  ['audio/se/cries', /\.(ogg|wav|mp3)$/i],
  ['graphics/icons', /\.png$/i],
];
const FICHIERS = [
  'Data/configs/plugins/cadeaux_mysteres.json',
  'Data/configs/plugins/fusions.json',
  'project_icon.png',
  ...['100000', '100001', '100002', '100003', '100063', '100004', '100006', '100008', '100012', '100013', '100067', '100068'].map((n) => `Data/Text/Dialogs/${n}.csv`),
];

fs.rmSync(DONNEES, { recursive: true, force: true });
let nombre = 0;
const copier = (relatif) => {
  const de = path.join(JEU, ...relatif.split('/'));
  const vers = path.join(DONNEES, ...relatif.split('/'));
  fs.mkdirSync(path.dirname(vers), { recursive: true });
  fs.copyFileSync(de, vers);
  nombre++;
};
for (const [dossier, filtre] of DOSSIERS) {
  const de = path.join(JEU, ...dossier.split('/'));
  if (!fs.existsSync(de)) {
    console.warn(`  absent : ${dossier}`);
    continue;
  }
  for (const nom of fs.readdirSync(de)) if (filtre.test(nom) && fs.statSync(path.join(de, nom)).isFile()) copier(`${dossier}/${nom}`);
}
for (const f of FICHIERS) {
  if (fs.existsSync(path.join(JEU, ...f.split('/')))) copier(f);
  else console.warn(`  absent : ${f}`);
}
console.log(`Page et ${nombre} fichiers de données copiés depuis ${JEU}`);

// Workflow commun de publication d'Ednid Factory (.github/workflows/release.yml), s'il manque
const WORKFLOW = path.join(ICI, '.github', 'workflows', 'release.yml');
const MODELE = path.join(voisin('ednid-factory', 'modeles/release.yml'), 'modeles', 'release.yml');
if (!fs.existsSync(WORKFLOW) && !fs.existsSync(MODELE)) console.warn(`Modèle de workflow introuvable : ${MODELE}`);
if (!fs.existsSync(WORKFLOW) && fs.existsSync(MODELE)) {
  fs.mkdirSync(path.dirname(WORKFLOW), { recursive: true });
  fs.copyFileSync(MODELE, WORKFLOW);
  console.log('Workflow de publication copié depuis ednid-factory/modeles/release.yml');
}
