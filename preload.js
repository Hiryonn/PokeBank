// Pont vers le launcher Ednid Factory (compte, thème) : voir le README du launcher, « Relier un logiciel au launcher ».
'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ednid', {
  prefs: () => ipcRenderer.invoke('ednid:prefs'),
  account: () => ipcRenderer.invoke('ednid:account'),
  presence: (a) => ipcRenderer.invoke('ednid:presence', a || null),
  resume: (r) => ipcRenderer.invoke('ednid:resume', r || null),
  stat: (key, n, item) => ipcRenderer.invoke('ednid:stat', key, n, item || null),
  takeResume: () => ipcRenderer.invoke('ednid:take-resume'),
  takeJoin: () => ipcRenderer.invoke('ednid:take-join'),
  on: (ch, cb) => ['prefs', 'account', 'resume-open', 'join'].includes(ch) && ipcRenderer.on('ednid:' + ch, (_e, d) => cb(d)),
});
