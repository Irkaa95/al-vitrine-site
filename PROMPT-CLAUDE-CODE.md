Crée le site vitrine de ma micro-entreprise « AL Vitrine ». J'y crée des sites vitrines pour les petits commerces de proximité (boulangeries, coiffeurs, restaurants, artisans, instituts…). Le site sert à présenter ce que je sais faire et à convaincre les commerçants de me contacter. C'est ma propre vitrine : il doit être irréprochable, moderne et rassurant pour des gens peu à l'aise avec le numérique.

## Identité visuelle (à respecter strictement)
Mes logos sont en SVG dans le dossier ./logo/ : lis-les avant de commencer et utilise-les tels quels (header, footer, favicon, image de partage).
- Navy #1D3557 : couleur principale (titres, textes forts, fonds sombres)
- Terracotta #D95D39 : couleur d'accent (boutons, liens, éléments clés) — à doser, pas partout
- Crème #FFF6EC : fond chaleureux pour alterner avec le blanc #FFFFFF
- Tu peux créer des nuances de ces couleurs, mais aucune autre teinte dominante
- Police : Nunito (Google Fonts), 800 pour les gros titres, 700 pour les sous-titres, 400 pour le texte
- Style : moderne, aéré, coins arrondis (comme le logo), ombres douces, micro-animations discrètes au scroll et au survol. Chaleureux et artisanal plutôt que « startup tech ».

## Pages / sections (one-page avec ancres, + pages légales)
1. Hero : accroche claire (ex. « Votre commerce mérite une belle vitrine… en ligne aussi »), sous-titre sur le bénéfice (être trouvé sur Google, rassurer les clients), bouton « Demander mon site » et bouton secondaire « Voir des exemples »
2. Le problème : pourquoi un commerce sans site perd des clients (3 points courts avec icônes)
3. Ce que je propose : site vitrine clé en main, design sur mesure, adapté au mobile, visible sur Google (fiche Google Business), hébergement et mises à jour
4. Réalisations / démos : 3 à 4 maquettes de commerces FICTIFS (ex. « Boulangerie Le Fournil Doré », « Salon Coupe & Style », « Bistrot du Marché ») présentées dans un cadre d'ordinateur et de téléphone. Crée réellement chaque démo comme une mini-page HTML séparée dans /demos/, avec un style propre à chaque commerce, pour montrer que je sais varier les styles. Pas de vrais noms d'entreprises existantes.
5. Comment ça marche : 4 étapes (1. On échange / 2. Je vous propose 2 maquettes / 3. On ajuste ensemble / 4. Mise en ligne) avec un délai indicatif d'environ une semaine
6. Tarifs : 3 formules en cartes (ex. Essentiel / Vitrine / Vitrine+), prix « à partir de » laissés en variables faciles à modifier, + option hébergement & maintenance mensuelle. Mettre en avant la formule du milieu.
7. FAQ : 5-6 questions (Je n'y connais rien, c'est grave ? / Combien de temps ? / Est-ce que je pourrai modifier mon site ? / Que se passe-t-il après la mise en ligne ? / Faut-il payer tout d'un coup ?)
8. Contact : formulaire simple (nom, commerce, téléphone, e-mail, message) + e-mail contact@alvitrine.fr. Le formulaire doit fonctionner sans serveur (Formspree ou mailto en solution de repli) — laisse un commentaire clair là où je dois mettre mon identifiant.
9. Footer : logo, liens, e-mail, mentions légales

Pages séparées : mentions-legales.html et politique-de-confidentialite.html, avec des champs à compléter clairement signalés ([SIRET], [ADRESSE], [HÉBERGEUR]) et la mention « TVA non applicable, article 293 B du CGI ».

## Technique
- HTML/CSS/JavaScript simple, sans framework, pour un hébergement statique facile (OVH, Hostinger, Netlify…)
- 100 % responsive, pensé mobile d'abord (mes clients vont regarder sur leur téléphone)
- Rapide : images optimisées (WebP), lazy loading, pas de bibliothèques lourdes
- SEO : balises title/meta description, Open Graph avec le logo, données structurées JSON-LD (LocalBusiness / ProfessionalService), sitemap.xml et robots.txt
- Accessible : contrastes suffisants, textes alternatifs, navigation au clavier, respect de prefers-reduced-motion
- Textes en français, ton chaleureux et simple, vouvoiement, sans jargon technique

## Méthode
1. Propose-moi d'abord la structure et 2-3 accroches au choix pour le hero
2. Construis le site section par section
3. Lance un serveur local et vérifie le rendu sur ordinateur et sur mobile (captures d'écran), corrige ce qui ne va pas
4. Termine par un README expliquant comment modifier les textes, les prix et le formulaire, et comment mettre le site en ligne sur alvitrine.fr
