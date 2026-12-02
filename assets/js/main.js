/* AL Vitrine — scripts du site (aucune bibliothèque externe) */
(function () {
  "use strict";
  var config = window.AL_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Prix : lus dans assets/js/config.js ---------- */
  function formatPrix(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); // 1 290 (espace fine)
  }
  if (config.prix) {
    document.querySelectorAll("[data-prix]").forEach(function (el) {
      var valeur = config.prix[el.getAttribute("data-prix")];
      if (valeur !== undefined && valeur !== null && valeur !== "") el.textContent = formatPrix(valeur);
    });
  }

  /* ---------- Année du pied de page ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- En-tête : ombre au défilement ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var closeMenu = function (focusToggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector(".nav-toggle__label").textContent = "Menu";
      nav.classList.remove("is-open");
      if (focusToggle) toggle.focus();
    };
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) { closeMenu(false); return; }
      toggle.setAttribute("aria-expanded", "true");
      toggle.querySelector(".nav-toggle__label").textContent = "Fermer";
      nav.classList.add("is-open");
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) closeMenu(true);
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) closeMenu(false);
    });
  }

  /* ---------- Apparition douce au défilement ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Lien actif dans le menu ---------- */
  var navLinks = document.querySelectorAll('.site-nav a[href^="#"]:not(.btn)');
  if (navLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
        var link = byId[entry.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main > section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Formulaire de contact ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var submit = form.querySelector('button[type="submit"]');
  var emailContact = config.email || "contact@alvitrine.fr";
  var formspreeId = (config.formspreeId || "").trim();
  var formspreeActif = formspreeId && formspreeId.indexOf("VOTRE_") !== 0;
  if (formspreeActif) form.action = "https://formspree.io/f/" + encodeURIComponent(formspreeId);

  function showStatus(type, html) {
    status.className = "form-status is-visible form-status--" + type;
    status.innerHTML = html;
    status.setAttribute("tabindex", "-1");
    status.focus({ preventScroll: true });
    status.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  }

  function setError(field, message) {
    var input = form.elements[field];
    var error = document.getElementById(field + "-error");
    if (!input || !error) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      error.textContent = message;
      error.classList.add("is-visible");
    } else {
      input.removeAttribute("aria-invalid");
      error.textContent = "";
      error.classList.remove("is-visible");
    }
  }

  function validate() {
    var data = {
      nom: form.elements.nom.value.trim(),
      commerce: form.elements.commerce.value.trim(),
      telephone: form.elements.telephone.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim()
    };
    var errors = {};
    if (!data.nom) errors.nom = "Merci d'indiquer votre nom.";
    if (!data.commerce) errors.commerce = "Merci d'indiquer le nom de votre commerce.";
    if (!data.telephone && !data.email) {
      errors.telephone = "Indiquez au moins un téléphone ou un e-mail pour que je puisse vous répondre.";
    }
    if (data.telephone && data.telephone.replace(/[^\d+]/g, "").length < 10) {
      errors.telephone = "Ce numéro semble incomplet (10 chiffres attendus).";
    }
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
      errors.email = "Cette adresse e-mail semble incorrecte (exemple : nom@exemple.fr).";
    }
    if (!data.message) errors.message = "Dites-moi en quelques mots ce dont vous avez besoin.";

    ["nom", "commerce", "telephone", "email", "message"].forEach(function (f) { setError(f, errors[f]); });
    var first = Object.keys(errors)[0];
    if (first) form.elements[first].focus();
    return first ? null : data;
  }

  function mailtoFallback(data) {
    var sujet = "Demande de site – " + data.commerce;
    var corps = "Nom : " + data.nom + "\nCommerce : " + data.commerce +
      "\nTéléphone : " + (data.telephone || "–") + "\nE-mail : " + (data.email || "–") +
      "\n\n" + data.message;
    return "mailto:" + emailContact + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = validate();
    if (!data) return;
    if (form.elements._gotcha && form.elements._gotcha.value) return; // robot détecté

    // Solution de repli : pas encore d'identifiant Formspree → ouverture de la messagerie
    if (!formspreeActif) {
      window.location.href = mailtoFallback(data);
      showStatus("ok", "Votre messagerie s'ouvre avec votre message déjà rempli : il ne vous reste qu'à cliquer sur « Envoyer ». " +
        "Rien ne s'ouvre ? Écrivez-moi directement à <a href=\"mailto:" + emailContact + "\">" + emailContact + "</a>.");
      return;
    }

    submit.setAttribute("aria-busy", "true");
    submit.querySelector("span").textContent = "Envoi en cours…";
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        showStatus("ok", "Merci " + data.nom.split(" ")[0].replace(/[<>&"]/g, "") + " ! Votre message est bien arrivé. Je vous recontacte très vite, sous 48 h ouvrées.");
      })
      .catch(function () {
        showStatus("error", "Oups, le message n'a pas pu partir. Vous pouvez <a href=\"" + mailtoFallback(data).replace(/"/g, "&quot;") +
          "\">l'envoyer depuis votre messagerie</a> ou m'écrire à <a href=\"mailto:" + emailContact + "\">" + emailContact + "</a>.");
      })
      .then(function () {
        submit.removeAttribute("aria-busy");
        submit.querySelector("span").textContent = "Envoyer ma demande";
      });
  });

  form.querySelectorAll("input, textarea").forEach(function (el) {
    el.addEventListener("input", function () { if (el.getAttribute("aria-invalid")) setError(el.name, ""); });
  });
})();
