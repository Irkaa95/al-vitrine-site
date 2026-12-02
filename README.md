# Site AL Vitrine — mode d'emploi

Site vitrine statique (HTML, CSS, JavaScript sans framework) pour **alvitrine.fr**.
Aucune installation n'est nécessaire : ce sont de simples fichiers à déposer chez un hébergeur.

## Contenu du dossier

```
index.html                         Page principale (toutes les sections)
mentions-legales.html              Mentions légales (champs à compléter)
politique-de-confidentialite.html  Politique de confidentialité (champs à compléter)
demos/                             Les 4 sites d'exemple (commerces fictifs)
assets/css/style.css               Mise en forme (couleurs, tailles, animations)
assets/js/config.js                ⭐ RÉGLAGES : prix + formulaire + e-mail
assets/js/main.js                  Fonctionnement (menu mobile, formulaire, animations)
assets/img/demos/                  Captures des exemples (format WebP)
assets/img/og-image.png            Image affichée quand on partage le site (Facebook, WhatsApp…)
assets/img/apple-touch-icon.png    Icône quand on ajoute le site à l'écran d'accueil d'un iPhone
logo/                              Vos logos d'origine (favicon = al-vitrine-icone.svg)
sitemap.xml, robots.txt            Pour Google
```

Pour modifier un fichier : clic droit → « Ouvrir avec » → Bloc-notes (ou mieux, [Visual Studio Code](https://code.visualstudio.com), gratuit).
Enregistrez toujours en **UTF-8**.

---

## 1. Avant la mise en ligne : à compléter obligatoirement

1. **Mentions légales** (`mentions-legales.html`) et **politique de confidentialité** (`politique-de-confidentialite.html`) :
   cherchez les crochets `[` et remplacez `[SIRET]`, `[ADRESSE]`, `[HÉBERGEUR]`, `[PRÉNOM NOM]`, `[TÉLÉPHONE]`, `[DATE]`…
   Ces éléments sont surlignés en jaune sur la page. Une fois rempli, supprimez aussi la balise autour, par exemple :
   `<span class="todo">[SIRET]</span>` → `123 456 789 00012`
2. **Formulaire de contact** : voir la section 3.
3. **Relisez les textes et les engagements** (délai de rappel sous 48 h, acompte, nombre de rubriques par formule,
   « 1 mois de retouches offert », « 3 mois d'accompagnement »…) et adaptez-les à votre façon de travailler.

## 2. Modifier les prix

Ouvrez `assets/js/config.js` et changez simplement les nombres :

```js
prix: {
  essentiel:   390,
  vitrine:     690,
  vitrinePlus: 990,
  maintenance: 19
},
```

C'est tout : la page affiche automatiquement les nouveaux prix.
(Les nombres écrits dans `index.html` ne servent que de secours si JavaScript est désactivé ; vous pouvez les mettre à jour aussi
en cherchant `data-prix=` dans le fichier.)

Le contenu de chaque formule (les lignes avec une coche) se modifie dans `index.html`, section `6. TARIFS`.

## 3. Brancher le formulaire de contact (Formspree)

Le site n'a pas de serveur : les messages passent par **Formspree** (gratuit jusqu'à 50 messages/mois).

1. Créez un compte sur <https://formspree.io> avec l'adresse contact@alvitrine.fr.
2. Cliquez sur **New Form**. Formspree vous donne une adresse du type `https://formspree.io/f/abcdwxyz`.
3. Dans `assets/js/config.js`, remplacez `VOTRE_IDENTIFIANT_FORMSPREE` par la fin de l'adresse (`abcdwxyz`).
4. (Conseillé) Dans `index.html`, cherchez aussi `VOTRE_IDENTIFIANT_FORMSPREE` dans la balise `<form …>` et remplacez-le :
   le formulaire fonctionnera même si JavaScript est bloqué.
5. Une fois le site en ligne, envoyez-vous un message de test : Formspree vous demandera de confirmer votre adresse la première fois.

**Tant que l'identifiant n'est pas renseigné**, le bouton « Envoyer ma demande » ouvre la messagerie du visiteur
avec le message déjà rempli (solution de repli « mailto »). Rien n'est perdu, mais c'est moins confortable : pensez à brancher Formspree.

Pour changer l'adresse e-mail affichée : `config.js` (champ `email`) **et** cherchez `contact@alvitrine.fr` dans les fichiers HTML.

## 4. Modifier les textes

Tous les textes sont dans `index.html`, découpé en blocs bien repérés :

```
<!-- ===================== 1. HERO ===================== -->
<!-- ===================== 2. LE PROBLÈME ===================== -->
… jusqu'à 9. FOOTER
```

Modifiez uniquement le texte **entre** les balises (`<p>ici</p>`, `<h3>ici</h3>`). Ne supprimez pas les `<` `>`.
`&nbsp;` est une espace insécable (elle évite qu'un « ? » ou un « : » se retrouve seul en début de ligne) : vous pouvez la garder.

**Titre et description Google** : en haut de `index.html`, balises `<title>` et `<meta name="description">`.
**FAQ** : chaque question est un bloc `<details>…</details>` ; copiez-collez un bloc pour en ajouter une.

## 5. Les exemples (démos)

Les 4 démos (`demos/*.html`) sont des pages autonomes de **commerces fictifs**, marquées comme telles (bandeau en haut et pied de page)
et exclues de Google (`noindex`). Quand vous aurez de vrais clients, vous pourrez remplacer une carte par une vraie réalisation
(avec leur accord) dans la section `4. RÉALISATIONS` d'`index.html`.

Si vous modifiez une démo, refaites ses deux captures (ordinateur 1280×800 et téléphone 390×844), convertissez-les en WebP
(par exemple avec <https://squoosh.app>, qualité 75-80) et remplacez les fichiers dans `assets/img/demos/` en gardant les mêmes noms.

## 6. Couleurs et style

Toutes les couleurs sont regroupées en haut de `assets/css/style.css` (bloc `:root`). Les boutons utilisent une nuance légèrement
plus foncée du terracotta (`--terra-strong: #C2502E`) pour que le texte blanc reste lisible par tous (norme d'accessibilité) ;
le terracotta exact `#D95D39` est utilisé pour le logo et les éléments décoratifs.

Les animations au défilement sont automatiquement désactivées pour les personnes qui ont demandé à réduire les animations sur leur appareil.

## 7. Voir le site sur votre ordinateur

Double-cliquez sur `index.html` : le site s'ouvre dans votre navigateur. (Le formulaire et quelques détails ne fonctionnent
pleinement qu'une fois le site en ligne.)

## 8. Mettre le site en ligne sur alvitrine.fr

### Option A — Netlify (le plus simple, gratuit)

1. Créez un compte sur <https://app.netlify.com>.
2. **Add new site → Deploy manually**, puis glissez-déposez **le dossier du site entier** dans la fenêtre.
   (Retirez avant `PROMPT-CLAUDE-CODE.md`, `README.md` et les dossiers `dogfood-output/` et `.hallmark/` (rapports de test et d'audit) : ils ne servent pas au site.)
3. Le site est en ligne en quelques secondes sur une adresse provisoire `xxx.netlify.app`.
4. **Domain management → Add a domain** → `alvitrine.fr`. Netlify vous indique les réglages DNS à faire chez votre bureau
   d'enregistrement (là où vous avez acheté le nom de domaine : OVH, Gandi, IONOS…). Le certificat HTTPS (cadenas) est automatique.
5. Pour une mise à jour : **Deploys** → glissez-déposez à nouveau le dossier.

Hébergeur à indiquer dans les mentions légales : *Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis* (à vérifier sur leur site).

### Option B — OVH, Hostinger, o2switch… (hébergement mutualisé)

1. Souscrivez un hébergement web et rattachez-y le domaine `alvitrine.fr` (souvent proposé ensemble).
2. Récupérez les accès **FTP** dans l'espace client.
3. Installez [FileZilla](https://filezilla-project.org) (gratuit), connectez-vous avec ces accès.
4. Envoyez **le contenu** du dossier (pas le dossier lui-même) dans le répertoire `www` ou `public_html`.
5. Activez le certificat **SSL / HTTPS** (gratuit, Let's Encrypt) dans l'espace client.

Indiquez ensuite le nom et l'adresse de l'hébergeur dans les deux pages légales.

### Après la mise en ligne

- Ajoutez le site à **Google Search Console** (<https://search.google.com/search-console>) et déclarez `https://alvitrine.fr/sitemap.xml`.
- Testez le partage : <https://www.opengraph.xyz> (l'image `og-image.png` doit apparaître).
- Testez les données structurées : <https://search.google.com/test/rich-results>.
- Créez votre propre **fiche Google Business** : vous serez le premier exemple de ce que vous vendez !
- Si vous changez des pages, mettez à jour la date `<lastmod>` dans `sitemap.xml`.

## 9. Pour aller plus loin (facultatif)

- **Police hébergée chez vous** : la police Nunito est chargée depuis Google Fonts. Pour ne plus rien transmettre à Google,
  téléchargez-la via <https://gwfh.mranftl.com/fonts/nunito> (poids 400, 700, 800, format woff2), placez les fichiers dans
  `assets/fonts/`, remplacez la ligne `fonts.googleapis.com` par les `@font-face` fournis, puis retirez le paragraphe correspondant
  de la politique de confidentialité.
- **Adresse dans Google** : si vous recevez des clients dans un local, ajoutez votre ville dans le bloc `application/ld+json`
  en haut d'`index.html` (`"addressLocality": "Votre ville"`).
- **Téléphone** : si vous souhaitez afficher un numéro, ajoutez un lien `<a href="tel:+33600000000">06 00 00 00 00</a>`
  dans la section Contact et `"telephone": "+33600000000"` dans le bloc `application/ld+json`.
