# Banque Pokemon

La Banque Pokémon de **Pokémon Journey**, façon Pokémon Home, en logiciel Ednid Factory.

- **Boîtes** : 20 boîtes de 30 places. Glisser-déposer entre la Banque et le PC de tes parties : les transferts se font au prochain lancement de la partie.
- **Pokédex** global : espèces dans la Banque, déjà passées par la Banque, capturées dans tes parties.
- **Jeux officiels** : import depuis les sauvegardes de la 1re à la 9e génération, et de Colosseum / XD (Pokémon Obscurs). La sauvegarde officielle n'est jamais modifiée.
- **Cadeaux Mystère** : Pokémon reçus dans la Banque, objets récupérés dans le jeu (appli Cadeau Mystère), cadeaux à code et à durée limitée.

La Banque est le fichier `%APPDATA%\Banque Pokemon\banque.json`, partagé avec le jeu (plugin `banque` de Pokémon Journey).

## D'où vient le code

La source de la page est dans le dépôt **Pok-mon-Journey** (`tools/banque/`), avec les données du jeu.
Ce dépôt en garde une copie pour être autonome :

| Dossier / fichier | Contenu |
| --- | --- |
| `page/` | `Banque Pokemon.html`, `officiel.js`, `index_officiel.json` (copiés de Pok-mon-Journey) et `ednid-ui.js` (SDK d'Ednid Factory) |
| `donnees/` | données de Pokémon Journey lues par la page : Pokémon, attaques, objets, talents, natures, types, Pokédex national, textes, icônes, catalogue des Cadeaux Mystère |
| `serveur.js` | petit serveur local (127.0.0.1) : même rôle que `tools/banque/serveur.ps1` du jeu |
| `main.js`, `preload.js` | fenêtre Electron, lien avec le launcher (thème, présence, rapports de plantage) |
| `src/ednid-link.js`, `src/ednid-crash.js` | SDK d'Ednid Factory (ne pas modifier : `npm run sdk` dans ednid-factory) |

Après un changement de la Banque ou des données dans Pokémon Journey : double-clic sur **`copier-donnees.bat`**
(Pok-mon-Journey doit être à côté de ce dossier), puis publie une version.

## Lancer et publier

- `lancer.bat` : lance le logiciel depuis les sources (Node.js nécessaire).
- `publier-logiciel.bat` : publie une nouvelle version dans la boutique d'Ednid Factory (voir le README d'ednid-factory).
