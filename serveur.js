// Banque Pokémon : petit serveur local de la fenêtre (127.0.0.1 seulement).
// Même rôle que tools/banque/serveur.ps1 dans Pokémon Journey :
//   /                  la page (page/Banque Pokemon.html)
//   /outils/<fichier>  fichiers de la page (tables des jeux officiels, index du projet, ednid-ui.js)
//   /jeu/<chemin>      données de Pokémon Journey copiées dans donnees/ (lecture seule, dossiers autorisés)
//   /api/...           la Banque (%APPDATA%\Banque Pokemon\banque.json, le même fichier que le jeu), avec le jeton X-Banque
// Le fichier n'est jamais écrit si un jeu a la Banque ouverte (banque.lock) ou s'il a changé depuis sa lecture.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const crypto = require('crypto');

const AUTORISES = ['graphics/pokedex/pokeicon/', 'graphics/pokedex/pokefront/', 'graphics/pokedex/pokefrontshiny/', 'audio/se/cries/', 'graphics/icons/', 'Data/Studio/', 'Data/Text/Dialogs/', 'Data/configs/plugins/cadeaux_mysteres.json', 'Data/configs/plugins/fusions.json', 'project_icon.png'];
const TYPES = { '.png': 'image/png', '.json': 'application/json; charset=utf-8', '.csv': 'text/csv; charset=utf-8', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.ogg': 'audio/ogg' };
const VERROU_PERIME = 6 * 3600 * 1000;
const TAILLE_MAX = 64 * 1024 * 1024;

function dossierBanque() {
  const appData = process.env.APPDATA || path.join(os.homedir(), ...(process.platform === 'darwin' ? ['Library', 'Application Support'] : ['AppData', 'Roaming']));
  return path.join(appData, 'Banque Pokemon');
}

/**
 * @param {{ page: string, donnees: string }} dossiers
 * @returns {Promise<{ adresse: string, fermer: () => void }>}
 */
function demarrer({ page, donnees }) {
  const dossier = dossierBanque();
  const fichier = path.join(dossier, 'banque.json');
  const verrou = path.join(dossier, 'banque.lock');
  const jeton = crypto.randomBytes(16).toString('hex');

  const dateFichier = () => {
    try {
      return String(Math.floor(fs.statSync(fichier).mtimeMs));
    } catch {
      return '0';
    }
  };
  const verrouActif = () => {
    try {
      return Date.now() - fs.statSync(verrou).mtimeMs < VERROU_PERIME;
    } catch {
      return false;
    }
  };
  const repondre = (res, code, corps, type, entetes) => {
    const octets = corps == null ? Buffer.alloc(0) : Buffer.isBuffer(corps) ? corps : Buffer.from(String(corps), 'utf8');
    res.writeHead(code, { 'Cache-Control': 'no-store', 'Content-Type': type || 'text/plain; charset=utf-8', 'Content-Length': octets.length, ...(entetes || {}) });
    res.end(octets);
  };
  const envoyerFichier = (res, chemin) => {
    fs.readFile(chemin, (err, octets) => {
      if (err) return repondre(res, 404);
      repondre(res, 200, octets, TYPES[path.extname(chemin).toLowerCase()] || 'application/octet-stream');
    });
  };
  const lireCorps = (req) =>
    new Promise((ok, ko) => {
      const morceaux = [];
      let taille = 0;
      req.on('data', (m) => {
        taille += m.length;
        if (taille > TAILLE_MAX) {
          ko(new Error('taille'));
          req.destroy();
        } else morceaux.push(m);
      });
      req.on('end', () => ok(Buffer.concat(morceaux)));
      req.on('error', ko);
    });

  async function ecrireBanque(req, res) {
    const attendu = String(req.headers['x-mtime-attendu'] || '');
    let octets;
    try {
      octets = await lireCorps(req);
    } catch {
      return repondre(res, 400, 'taille');
    }
    if (octets.length < 2) return repondre(res, 400, 'taille');
    if (verrouActif()) return repondre(res, 409, 'verrou');
    if (attendu !== dateFichier()) return repondre(res, 409, 'modifie');
    fs.mkdirSync(dossier, { recursive: true });
    // verrou pendant l'écriture (le jeu ne peut pas ouvrir la Banque à ce moment-là)
    try {
      fs.writeFileSync(verrou, 'logiciel_banque', { flag: 'wx' });
    } catch {
      return repondre(res, 409, 'verrou');
    }
    try {
      const temp = fichier + '.tmp';
      fs.writeFileSync(temp, octets);
      if (fs.existsSync(fichier)) fs.copyFileSync(fichier, fichier + '.bak');
      fs.renameSync(temp, fichier);
      repondre(res, 200, null, null, { 'X-Mtime': dateFichier() });
    } finally {
      try {
        fs.unlinkSync(verrou);
      } catch {
        /* déjà retiré */
      }
    }
  }

  async function traiter(req, res) {
    const url = new URL(req.url, 'http://127.0.0.1');
    const chemin = decodeURIComponent(url.pathname);
    if (chemin === '/' || chemin === '/index.html') return envoyerFichier(res, path.join(page, 'Banque Pokemon.html'));
    let m = /^\/outils\/([a-z_-]+\.(js|json))$/.exec(chemin);
    if (m) return envoyerFichier(res, path.join(page, m[1]));
    if (chemin === '/dex') {
      // liste des Pokédex du projet (Data/Studio/dex)
      let noms = [];
      try {
        noms = fs.readdirSync(path.join(donnees, 'Data', 'Studio', 'dex')).filter((n) => /^[A-Za-z0-9_-]+\.json$/.test(n));
      } catch {
        noms = [];
      }
      return repondre(res, 200, noms.join('\n'));
    }
    if (chemin.startsWith('/jeu/')) {
      const relatif = chemin.slice(5);
      if (relatif.includes('..') || relatif.includes(':') || relatif.includes('\\')) return repondre(res, 403);
      if (!AUTORISES.some((a) => relatif.toLowerCase().startsWith(a.toLowerCase()))) return repondre(res, 403);
      return envoyerFichier(res, path.join(donnees, ...relatif.split('/')));
    }
    if (!chemin.startsWith('/api/')) return repondre(res, 404);
    if (req.headers['x-banque'] !== jeton) return repondre(res, 403, 'jeton');
    const route = `${req.method} ${chemin}`;
    if (route === 'GET /api/banque') {
      const entetes = { 'X-Mtime': dateFichier(), 'X-Verrou': verrouActif() ? '1' : '0', 'X-Chemin': encodeURIComponent(fichier) };
      let octets = null;
      try {
        octets = fs.readFileSync(fichier);
      } catch {
        octets = null;
      }
      return repondre(res, 200, octets, 'application/json; charset=utf-8', entetes);
    }
    if (route === 'POST /api/banque') return ecrireBanque(req, res);
    if (route === 'GET /api/jeux') {
      let noms = [];
      try {
        noms = fs.readdirSync(path.join(dossier, 'jeux')).filter((n) => /^[A-Za-z0-9_-]+\.json$/.test(n));
      } catch {
        noms = [];
      }
      return repondre(res, 200, noms.join('\n'));
    }
    if (route === 'GET /api/jeu') {
      const nom = url.searchParams.get('nom') || '';
      if (!/^[A-Za-z0-9_-]+\.json$/.test(nom)) return repondre(res, 404);
      return envoyerFichier(res, path.join(dossier, 'jeux', nom));
    }
    if (route === 'POST /api/ping') return repondre(res, 200, null, null, { 'X-Mtime': dateFichier(), 'X-Verrou': verrouActif() ? '1' : '0' });
    if (route === 'POST /api/quitter') return repondre(res, 200);
    return repondre(res, 404);
  }

  const serveur = http.createServer((req, res) => {
    traiter(req, res).catch((e) => {
      try {
        repondre(res, 500, e.message);
      } catch {
        /* réponse déjà partie */
      }
    });
  });

  // Port fixe si possible (le thème choisi dans la page reste enregistré d'une fois sur l'autre)
  return new Promise((ok, ko) => {
    let port = 47840;
    const essayer = () => {
      serveur.once('error', (e) => {
        if (e.code === 'EADDRINUSE' && port < 47860) {
          port++;
          essayer();
        } else if (e.code === 'EADDRINUSE') {
          port = 0;
          essayer();
        } else ko(e);
      });
      serveur.listen(port, '127.0.0.1', () => {
        const p = serveur.address().port;
        ok({ adresse: `http://127.0.0.1:${p}/#${jeton}`, origine: `http://127.0.0.1:${p}`, fermer: () => serveur.close() });
      });
    };
    essayer();
  });
}

module.exports = { demarrer, dossierBanque };
