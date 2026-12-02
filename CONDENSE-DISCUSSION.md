# AL Vitrine : condensé de la discussion de création du site

Résumé de la session de travail avec Claude Code (2 décembre 2026) qui a produit le site **alvitrine.fr**.
À utiliser comme point de départ pour toute nouvelle conversation sur le site.

---

## 1. Le projet en bref

- **AL Vitrine** : micro-entreprise qui crée des sites vitrines pour les commerces de proximité (boulangeries, coiffeurs, restaurants, artisans, instituts).
- **Rôle du site** : présenter le savoir-faire et convaincre des commerçants peu à l'aise avec le numérique de prendre contact. Il doit être irréprochable, moderne et rassurant.
- **Contrainte personnelle** : l'activité est menée à côté d'un emploi principal (du lundi au vendredi). Pas de rendez-vous en personne ni de visio : les échanges se font **par téléphone ou par e-mail**.
- **Contact** : contact@alvitrine.fr.
- **Ton** : chaleureux, simple, vouvoiement, sans jargon technique.

## 2. Charte graphique (à respecter strictement)

| Élément | Valeur |
|---|---|
| Couleur principale | Navy `#1D3557` (titres, textes forts, fonds sombres) |
| Accent | Terracotta `#D95D39` (boutons, liens, éléments clés), à doser |
| Fonds | Crème `#FFF6EC` en alternance avec le blanc `#FFFFFF` |
| Police | Nunito : 800 gros titres, 700 sous-titres, 400 texte |
| Style | Aéré, coins arrondis, ombres douces, chaleureux et artisanal |
| Logos | `logo/` : horizontal, icône (favicon), symbole, monochrome blanc et noir |

Nuance ajoutée : les boutons utilisent `#C2502E` (terracotta légèrement plus foncé) pour que le texte blanc reste lisible (contraste ≥ 4,5:1). Le `#D95D39` exact reste sur le logo et les éléments décoratifs.

## 3. Ce qui a été construit

**Technique** : HTML, CSS et JavaScript simples, sans framework, pour un hébergement statique (Netlify, OVH, Hostinger…). Pensé mobile d'abord, images WebP, chargement différé, respect de `prefers-reduced-motion`.

**Page principale (`index.html`, une seule page avec ancres)**
1. **Hero** : accroche choisie parmi 3 propositions, « Votre commerce mérite une belle vitrine… en ligne aussi ». Sous-titre : « Des sites vitrines pour commerces de proximité, faciles à trouver sur Google. Je m'occupe de tout. » Boutons « Demander mon site » et « Voir des exemples ». Visuel : démo boulangerie dans un ordinateur et un téléphone dessinés.
2. **Le constat** : introuvable sur Google, questions sans réponse, moins de confiance.
3. **Ce que je propose** : clé en main, design à votre image, parfait sur téléphone, visible sur Google (fiche Google Business), hébergement et mises à jour, une vraie personne.
4. **Exemples** : 4 démos de commerces **fictifs**, chacune dans son propre style.
5. **Comment ça marche** : 1. On échange (par téléphone ou par e-mail) · 2. Je vous propose 2 maquettes · 3. On ajuste ensemble · 4. Mise en ligne, en une semaine environ.
6. **Tarifs** : Essentiel / Vitrine (mise en avant, « Recommandé ») / Vitrine+, et l'option hébergement et maintenance. Mention « TVA non applicable, article 293 B du CGI ».
7. **FAQ** : 6 questions (je n'y connais rien, délai, modifier mon site, après la mise en ligne, payer en plusieurs fois, pas de belles photos).
8. **Contact** : formulaire (nom, commerce, téléphone, e-mail, message) avec Formspree et repli par e-mail.
9. **Pied de page** : logo, liens, e-mail, pages légales.

**Démos (`demos/`)** : chacune porte un bandeau « Exemple fictif » et une balise `noindex`.
- `boulangerie.html` : **Le Fournil Doré** (tons blé et caramel, police Fraunces, plan d'accès illustré).
- `coiffeur.html` : **Coupe & Style** (noir, blanc, rose poudré, police DM Serif).
- `bistrot.html` : **Bistrot du Marché** (ardoise, nappe à carreaux, police Caveat).
- `artisan.html` : **Atelier Copeaux & Cie**, menuisier (vert forêt et bois, police Archivo).

**Autres fichiers**
- `mentions-legales.html` et `politique-de-confidentialite.html` : champs à compléter surlignés en jaune.
- `assets/js/config.js` : **le seul fichier à modifier** pour les prix, l'identifiant Formspree et l'e-mail.
- `sitemap.xml`, `robots.txt`, balises Open Graph (image de partage `assets/img/og-image.png`, 1200×630), données structurées JSON-LD (ProfessionalService et WebSite).
- `README.md` : mode d'emploi (textes, prix, formulaire, mise en ligne).
- `CONTEXTE-PROJET.md` : fiche de contexte du projet.

## 4. Réglages actuels (provisoires, à valider)

| Réglage | Valeur |
|---|---|
| Essentiel | à partir de 390 € |
| Vitrine | à partir de 690 € |
| Vitrine+ | à partir de 990 € |
| Hébergement & maintenance | à partir de 19 €/mois |
| Formspree | `VOTRE_IDENTIFIANT_FORMSPREE` (à remplacer) |

Tant que Formspree n'est pas configuré, le formulaire ouvre la messagerie du visiteur avec le message déjà rempli.

## 5. Décisions et corrections demandées pendant la session

- Accroche n° 1 retenue : « Votre commerce mérite une belle vitrine… en ligne aussi ».
- Étape 1 : « autour d'un café » retiré, puis la visio aussi. Formulation finale : « Par téléphone ou par e-mail ».
- Plan d'accès de la démo boulangerie redessiné, car l'ancien n'était pas clair : fond clair, rues nommées (rue des Lilas, Grande Rue, rue du Moulin), place de l'Église en vert, épingle avec le nom de la boutique, parking et adresse en légende.
- Mise sur GitHub en dépôt **privé**.

## 6. Vérifications et audits réalisés

**Test utilisateur (agent-browser)** sur ordinateur, tablette et iPhone 14
- Résultats positifs : aucun lien cassé, aucune erreur console, accessibilité axe 0 violation, navigation au clavier, menu mobile et validation du formulaire corrects.
- 3 défauts mineurs trouvés et corrigés :
  - bouton « Réserver en ligne » mort dans la démo coiffeur, remplacé par « Appeler » ;
  - encoche du téléphone dessiné qui masquait le nom du commerce ;
  - encart « Visible sur Google Maps » qui recouvrait le téléphone sur mobile.
- Non testé : l'envoi réel du formulaire.

**Analyse SEO de la page d'accueil** : 83/100.
- Corrigé : titre raccourci à 53 caractères (« Site vitrine pour commerces de proximité | AL Vitrine ») et description à 149 caractères.
- Leviers restants : zone géographique (priorité haute), section « Qui suis-je » (priorité haute), configuration de Formspree, données structurées à compléter (ville, téléphone, fiche Google Business).

**Audit Hallmark puis corrections légères (polish)**, en gardant la charte et la mise en page
- Corrigé :
  - petits titres en capitales retirés au-dessus des sections ;
  - mot coloré et souligné retiré du grand titre ;
  - halo flou et en-tête translucide supprimés ;
  - un seul effet de survol, seulement sur ce qui est cliquable ;
  - tirets et points médians remplacés, « une semaine » répété 3 fois au lieu de 5 ;
  - apostrophes typographiques, couleurs passées par des variables, espacements alignés sur une grille de 4 px.
- Résultat : 0 règle de base enfreinte (42 avant).
- Restent des points de **structure**, qui relèveraient d'une refonte complète : rangées de cartes à icône, enchaînement classique des sections, menu classique, 5 paires d'appareils, quantité de texte (environ 1 150 mots).

## 7. Reste à faire

**Avant la mise en ligne**
1. Remplir les pages légales : `[SIRET]`, `[ADRESSE]`, `[HÉBERGEUR]`, `[PRÉNOM NOM]`, `[TÉLÉPHONE]`, `[DATE]`, immatriculation.
2. Créer le compte Formspree et renseigner l'identifiant dans `assets/js/config.js` (et dans la balise `<form>` d'`index.html`).
3. Valider les prix et les engagements écrits : rappel « sous 48 h ouvrées » (sans doute à assouplir vu l'emploi en semaine), acompte puis solde, « 1 mois de retouches offert », « 3 mois d'accompagnement ».
4. Ne pas mettre en ligne `README.md`, `PROMPT-CLAUDE-CODE.md`, `CONTEXTE-PROJET.md`, ce fichier, ni les dossiers `dogfood-output/` et `.hallmark/`.

**Améliorations conseillées (en attente d'informations)**
- Ajouter la **zone d'intervention** (ville ou secteur) dans les textes et les données structurées.
- Ajouter une section **« Qui suis-je »** (prénom, éventuellement une photo, quelques lignes).
- Après la mise en ligne : Google Search Console avec le sitemap, fiche Google Business d'AL Vitrine, vrais exemples clients à la place des démos (avec leur accord).
- Facultatif : héberger la police Nunito sur le site plutôt que chez Google Fonts.

## 8. Où se trouve quoi

| Quoi | Où |
|---|---|
| Dossier du site | `Bureau\AL-Vitrine-site\AL-Vitrine-site` |
| Dépôt GitHub (privé) | https://github.com/Irkaa95/al-vitrine-site (branche `main`) |
| Réglages (prix, formulaire) | `assets/js/config.js` |
| Mode d'emploi | `README.md` |
| Rapport du test utilisateur | `dogfood-output/report.md` (local, non envoyé sur GitHub) |
| Bilan Hallmark | en tête de `assets/css/style.css` |

**Mettre à jour GitHub après une modification** (depuis le dossier du site) :

```
git add -A
git commit -m "Description de la modification"
git push
```

**Mettre le site en ligne** : Netlify (glisser-déposer le dossier, ou relier le dépôt GitHub) ou un hébergement mutualisé (OVH, Hostinger…) par FTP, puis brancher le domaine alvitrine.fr. Les étapes détaillées sont dans le `README.md`.
