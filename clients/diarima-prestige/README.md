# Diarima Prestige : maquettes du site (cliente AL Vitrine)

Conciergerie privée à Marrakech. Deux maquettes au choix, en français, anglais et arabe.

- `maquette-1.html` : « Riad » (crème, arches, lignes dorées)
- `maquette-2.html` : « Nuit dorée » (noir et or, mise en page éditoriale)
- `img/` : photos de la Résidence Lutecia au format WebP (800 et 1600 px)
- `src/` : sources. Les textes des 3 langues sont dans `src/i18n.js`, les pages dans `src/maquette-*.html`.

Après une modification dans `src/`, regénérer les pages : `python build.py` (le script recopie `i18n.js` dans chaque page).

Les pages portent une balise `noindex` : elles ne seront pas référencées par Google.
