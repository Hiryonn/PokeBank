// Banque Pokémon (Ednid Factory) : fenêtre Electron autour de la page de la Banque de Pokémon Journey.
// La page et les données du jeu viennent du dépôt Pok-mon-Journey (npm run donnees, voir README.md).
'use strict';
require('./src/ednid-crash').install({ app: 'banque-pokemon', electron: require('electron') });
const path = require('path');
const { app, BrowserWindow, Menu, ipcMain, dialog, shell, nativeImage } = require('electron');
const ednidLink = require('./src/ednid-link');
const { demarrer } = require('./serveur');

let fenetre = null;
let serveur = null;

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  const ednid = ednidLink.bindElectron({ ipcMain, getWindow: () => fenetre, nativeImage, app: 'banque-pokemon' });
  app.on('second-instance', (_e, argv) => {
    ednid.handleArgv(argv);
    if (fenetre) {
      if (fenetre.isMinimized()) fenetre.restore();
      fenetre.focus();
    }
  });

  app.whenReady().then(async () => {
    const ressources = app.isPackaged ? process.resourcesPath : __dirname;
    serveur = await demarrer({ page: path.join(ressources, 'page'), donnees: path.join(ressources, 'donnees') });
    fenetre = new BrowserWindow({
      width: 1280,
      height: 800,
      minWidth: 1120,
      minHeight: 640,
      title: 'Banque Pokémon',
      icon: path.join(__dirname, 'build', 'icon.png'),
      backgroundColor: '#e4f6f2',
      autoHideMenuBar: true,
      webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true },
    });
    // Mac : la barre de menus porte ⌘C, ⌘V et ⌘Q
    if (process.platform === 'darwin') {
      Menu.setApplicationMenu(Menu.buildFromTemplate([
        { label: app.name, submenu: [{ role: 'hide', label: 'Masquer' }, { role: 'hideOthers', label: 'Masquer les autres' }, { role: 'unhide', label: 'Tout afficher' }, { type: 'separator' }, { role: 'quit', label: 'Quitter' }] },
        { label: 'Édition', submenu: [{ role: 'cut', label: 'Couper' }, { role: 'copy', label: 'Copier' }, { role: 'paste', label: 'Coller' }, { role: 'selectAll', label: 'Tout sélectionner' }] },
        { label: 'Fenêtre', submenu: [{ role: 'minimize', label: 'Réduire' }, { role: 'close', label: 'Fermer' }] },
      ]));
    } else {
      fenetre.removeMenu();
    }
    // Liens externes : navigateur par défaut ; la fenêtre ne quitte jamais la page de la Banque
    fenetre.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https:\/\//.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    fenetre.webContents.on('will-navigate', (ev, url) => {
      if (!url.startsWith(serveur.origine)) ev.preventDefault();
    });
    // Changements non enregistrés : la page bloque la fermeture, on demande
    fenetre.webContents.on('will-prevent-unload', (ev) => {
      const choix = dialog.showMessageBoxSync(fenetre, {
        type: 'question',
        buttons: ['Quitter sans enregistrer', 'Annuler'],
        defaultId: 1,
        cancelId: 1,
        title: 'Banque Pokémon',
        message: 'Des changements ne sont pas enregistrés.',
        detail: 'Quitter quand même ? Les changements seront perdus.',
      });
      if (choix === 0) ev.preventDefault();
    });
    fenetre.on('closed', () => {
      fenetre = null;
    });
    ednidLink.setActivity({ details: 'Range ses Pokémon', state: 'Banque Pokémon', startedAt: Date.now() }, { app: 'banque-pokemon' });
    await fenetre.loadURL(serveur.adresse);
  });

  app.on('window-all-closed', () => {
    ednidLink.clearActivity({ app: 'banque-pokemon' });
    if (serveur) serveur.fermer();
    app.quit();
  });
}
