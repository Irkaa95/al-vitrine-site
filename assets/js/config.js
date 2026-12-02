/* =====================================================================
   AL Vitrine — RÉGLAGES FACILES À MODIFIER
   ---------------------------------------------------------------------
   C'est le seul fichier à toucher pour changer les prix et le formulaire.
   Modifiez uniquement ce qui est entre guillemets ou les nombres,
   puis enregistrez le fichier : le site se met à jour tout seul.
   ===================================================================== */

window.AL_CONFIG = {

  /* ---- PRIX « à partir de » (en euros, sans le symbole €) ---- */
  prix: {
    essentiel:   390,   // Formule Essentiel
    vitrine:     690,   // Formule Vitrine (mise en avant)
    vitrinePlus: 990,   // Formule Vitrine+
    maintenance: 19     // Option hébergement & maintenance, par mois
  },

  /* ---- FORMULAIRE DE CONTACT ----
     1. Créez un compte gratuit sur https://formspree.io
     2. Créez un formulaire : Formspree vous donne une adresse du type
        https://formspree.io/f/abcdwxyz
     3. Copiez uniquement la fin (ici « abcdwxyz ») entre les guillemets ci-dessous.
     Tant que ce champ vaut "VOTRE_IDENTIFIANT_FORMSPREE", le formulaire
     ouvre simplement la messagerie du visiteur (solution de repli « mailto »). */
  formspreeId: "VOTRE_IDENTIFIANT_FORMSPREE",

  /* ---- ADRESSE E-MAIL DE CONTACT ---- */
  email: "contact@alvitrine.fr"
};
