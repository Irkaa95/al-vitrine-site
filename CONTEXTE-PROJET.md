# AL Vitrine : contexte du projet de site

Document de passation : tout ce qui a été décidé, construit et vérifié pour le site **alvitrine.fr**.
À déposer dans le projet Claude « AL Vitrine » avec les fichiers du site.

## L'entreprise

- **AL Vitrine**, micro-entreprise : création de sites vitrines pour les commerces de proximité (boulangeries, coiffeurs, restaurants, artisans, instituts).
- L'activité est menée **à côté d'un emploi principal, du lundi au vendredi**. Le site ne doit donc promettre ni rendez-vous en personne (« autour d'un café ») ni visio : les échanges se font **par téléphone ou par e-mail**.
- Contact affiché : contact@alvitrine.fr.
- Cible : commerçants peu à l'aise avec le numérique. Ton chaleureux, vouvoiement, sans jargon.

## Charte graphique (à respecter strictement)

- Navy `#1D3557` (couleur principale), terracotta `#D95D39` (accent, à doser), crème `#FFF6EC` en alternance avec le blanc `#FFFFFF`.
- Police **Nunito** : 800 pour les gros titres, 700 pour les sous-titres, 400 pour le texte.
- Style : moderne, aéré, coins arrondis, ombres douces, chaleureux et artisanal plutôt que « startup ».
- Logos SVG dans `logo/` : horizontal, icône (favicon), symbole, monochrome blanc et noir.
- Nuance ajoutée pour l'accessibilité : les boutons utilisent `#C2502E` (terracotta un peu plus foncé), sinon le texte blanc n'atteint pas le contraste minimum. Le `#D95D39` exact reste sur le logo et les décors.

## Structure du site

- `index.html` : une seule page avec ancres.
  1. **Hero** : accroche choisie, « Votre commerce mérite une belle vitrine… en ligne aussi », boutons « Demander mon site » et « Voir des exemples ».
  2. **Le constat** : 3 raisons pour lesquelles un commerce sans site perd des clients.
  3. **Ce que je propose** : 6 points (clé en main, design sur mesure, mobile, Google Business, hébergement, interlocuteur unique).
  4. **Exemples** : 4 démos de commerces fictifs présentées dans des cadres ordinateur et téléphone (captures WebP).
  5. **Comment ça marche** : 4 étapes, environ une semaine.
  6. **Tarifs** : Essentiel / Vitrine (mise en avant) / Vitrine+, et l'option hébergement et maintenance.
  7. **FAQ** : 6 questions.
  8. **Contact** : formulaire (Formspree, avec repli par e-mail).
  9. **Pied de page**.
- `demos/` : `boulangerie.html` (Le Fournil Doré), `coiffeur.html` (Coupe & Style), `bistrot.html` (Bistrot du Marché), `artisan.html` (Atelier Copeaux & Cie). Chacune a son propre style, un bandeau « Exemple fictif » et une balise `noindex`.
- `mentions-legales.html` et `politique-de-confidentialite.html` : champs à compléter surlignés en jaune.
- `assets/css/style.css`, `assets/js/main.js`, `assets/js/config.js` (réglages), `assets/img/` (captures WebP, image de partage, icône Apple).
- SEO : `sitemap.xml`, `robots.txt`, balises Open Graph, données structurées JSON-LD (ProfessionalService et WebSite).
- `README.md` : mode d'emploi (textes, prix, formulaire, mise en ligne sur Netlify ou OVH/Hostinger).

## Réglages faciles

Tout est dans `assets/js/config.js` :
- **Prix** (provisoires, à valider) : Essentiel 390 €, Vitrine 690 €, Vitrine+ 990 €, maintenance 19 €/mois.
- **Formspree** : l'identifiant reste à remplacer (`VOTRE_IDENTIFIANT_FORMSPREE`). Tant qu'il ne l'est pas, le formulaire ouvre la messagerie du visiteur.
- **E-mail** de contact.

## Reste à faire avant la mise en ligne

1. Remplir les pages légales : `[SIRET]`, `[ADRESSE]`, `[HÉBERGEUR]`, `[PRÉNOM NOM]`, `[TÉLÉPHONE]`, `[DATE]`, immatriculation.
2. Créer le compte Formspree et renseigner l'identifiant.
3. Valider les prix et les engagements écrits : rappel sous 48 h ouvrées (sans doute à assouplir, vu l'emploi en semaine), acompte puis solde, « 1 mois de retouches offert », « 3 mois d'accompagnement ».
4. Mettre en ligne sans les dossiers `dogfood-output/` et `.hallmark/`, ni `README.md`, `PROMPT-CLAUDE-CODE.md` et ce fichier.

## Améliorations recommandées (non faites, en attente de vos informations)

- **Zone d'intervention** (ville ou secteur) dans les textes et les données structurées : c'est le plus gros levier SEO pour une activité de proximité.
- **Section « Qui suis-je »** (prénom, éventuellement une photo, quelques lignes) pour rassurer les commerçants.
- Après la mise en ligne : Google Search Console et sitemap, fiche Google Business d'AL Vitrine, vrais exemples clients à la place des démos (avec leur accord).
- Facultatif : héberger la police Nunito sur le site plutôt que chez Google Fonts.

## Vérifications déjà faites

- **Test utilisateur (agent-browser)** : liens, console, accessibilité (axe : 0 violation), clavier, menu mobile, validation du formulaire, largeurs de 375 à 1366 px. 3 défauts mineurs trouvés et corrigés. L'envoi réel du formulaire n'a pas été testé. Rapport : `dogfood-output/report.md`.
- **SEO de la page d'accueil** : 83/100. Titre et description raccourcis (53 et 149 caractères).
- **Audit Hallmark puis corrections légères (polish)**, en gardant la charte et la mise en page : petits titres en capitales retirés, plus de mot coloré dans le titre, plus de halo ni d'en-tête flouté, un seul effet de survol, plus de tirets ni de points médians, répétitions réduites, apostrophes typographiques, couleurs passées par des variables. Résultat : 0 règle de base enfreinte. Restent des points de structure qui relèveraient d'une refonte complète (rangées de cartes à icône, enchaînement classique des sections, menu classique, cinq paires d'appareils, quantité de texte). Le détail est en tête de `style.css`.
- **Plan d'accès de la démo boulangerie** redessiné pour être lisible (rues nommées, place, épingle, parking, adresse).

## Décisions prises en cours de route

- Accroche n° 1 retenue parmi trois propositions.
- Étape 1 du parcours : « Par téléphone ou par e-mail » (sans café ni visio).
- Démo coiffeur : le bouton « Réserver en ligne », qui ne menait nulle part, est remplacé par un bouton « Appeler ».
- Sur mobile, l'encart « Visible sur Google Maps » passe sous les appareils au lieu de les recouvrir.
