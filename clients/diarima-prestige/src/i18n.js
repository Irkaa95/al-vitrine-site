/* =========================================================
   Diarima Prestige : textes du site en 3 langues
   Pour modifier un texte : changez-le ici, dans la bonne langue.
   ========================================================= */
const SITE = {
  whatsapp: "212722697874",          // numéro WhatsApp sans + ni espaces
  whatsappDisplay: "+212 722 697 874",
  email: "diarima.prestige@gmail.com",
  instagram: "diarimaprestige"
};

const I18N = {
  fr: {
    "nav.villa": "Villas",
    "lut.kicker": "Notre sélection · Villas",
    "lut.title": "Résidence Lutecia",
    "lut.lead": "Une résidence privée de seulement 6 villas d'exception, entièrement sans vis-à-vis : le parfait équilibre entre calme absolu et proximité immédiate de Marrakech.",
    "lut.p": "Chaque villa compte 3 ou 4 suites et s'étend sur un terrain privé de 1 000 m², avec un jardin paysager et une piscine privée chauffée de 17 mètres.",
    "lut.s1": "villas seulement",
    "lut.s2": "suites par villa",
    "lut.s3": "de terrain privé",
    "lut.s4": "de piscine chauffée",
    "lut.loc": "Route d'Amizmiz, km 8",
    "lut.d1": "10 min de l'aéroport",
    "lut.d2": "15 min du Sofitel",
    "lut.d3": "5 min de Chrifia",
    "lut.from": "À partir de",
    "lut.cta": "Demander les disponibilités",
    "form.opt.lut": "Résidence Lutecia",
    "meta.title": "Diarima Prestige | Conciergerie privée de luxe à Marrakech",
    "nav.about": "La maison",
    "nav.services": "Prestations",
    "nav.experiences": "Expériences",
    "nav.gallery": "Galerie",
    "nav.contact": "Contact",
    "nav.cta": "Demander un devis",
    "hero.kicker": "Conciergerie privée · Marrakech",
    "hero.title": "Votre séjour à Marrakech, pensé dans les moindres détails",
    "hero.lead": "Villas, chauffeur privé, tables choisies et expériences exclusives : nous organisons tout, vous n'avez plus qu'à profiter.",
    "hero.cta1": "Écrire sur WhatsApp",
    "hero.cta2": "Découvrir nos prestations",
    "about.title": "Une expérience marocaine élégante, fluide et inoubliable",
    "about.p1": "Diarima Prestige est une conciergerie privée haut de gamme basée à Marrakech. Nous accompagnons les voyageurs dans l'organisation de séjours sur mesure, avec une sélection d'adresses et de prestataires de confiance.",
    "about.p2": "Un interlocuteur unique, un service personnalisé et une attention portée à chaque détail, de votre arrivée jusqu'à votre départ.",
    "about.f1": "Séjours sur mesure",
    "about.f2": "Partenaires sélectionnés",
    "about.f3": "Accompagnement personnalisé",
    "services.title": "Nos prestations",
    "services.lead": "Tout ce qu'il faut pour un séjour sans souci, réuni auprès d'un seul contact.",
    "s1.t": "Hébergements",
    "s1.d": "Villas, riads et appartements haut standing, choisis pour leur cadre et leur confort.",
    "s2.t": "Véhicules et chauffeur privé",
    "s2.d": "Location de véhicules, transferts aéroport et chauffeur à votre disposition.",
    "s3.t": "Restaurants et bonnes adresses",
    "s3.d": "Réservations dans les meilleures tables et adresses confidentielles de la ville.",
    "s4.t": "Activités et excursions",
    "s4.d": "Désert d'Agafay, montgolfière, quad et buggy, cascades… des moments à vivre.",
    "s5.t": "Bien-être",
    "s5.d": "Spas, hammams, massages, soins beauté et coiffure, à l'hôtel ou à domicile.",
    "s6.t": "Séjours sur mesure",
    "s6.d": "Organisation complète de votre programme, et locations longue durée.",
    "exp.title": "Expériences à Marrakech et ses environs",
    "exp.lead": "Une sélection d'activités pour composer votre séjour, à votre rythme.",
    "e1": "Désert d'Agafay",
    "e2": "Vol en montgolfière",
    "e3": "Quad et buggy",
    "e4": "Parapente",
    "e5": "Jet-ski et wakeboard",
    "e6": "Cascades et excursions",
    "gallery.title": "Galerie",
    "gallery.lead": "Un aperçu des lieux et des moments que nous vous réservons.",
    "steps.title": "Comment ça se passe",
    "st1.t": "Vous nous écrivez",
    "st1.d": "Dates, envies, nombre de personnes : quelques mots sur WhatsApp suffisent.",
    "st2.t": "Nous composons votre séjour",
    "st2.d": "Nous vous proposons une sélection sur mesure, avec un devis en privé.",
    "st3.t": "Vous profitez",
    "st3.d": "Nous restons joignables pendant tout votre séjour.",
    "form.title": "Demande de réservation ou de devis",
    "form.lead": "Remplissez ce formulaire : votre demande s'ouvre directement dans WhatsApp, prête à être envoyée. Les tarifs sont communiqués en privé.",
    "form.name": "Votre nom",
    "form.phone": "Téléphone ou WhatsApp",
    "form.arrival": "Date d'arrivée",
    "form.departure": "Date de départ",
    "form.guests": "Nombre de personnes",
    "form.service": "Prestation souhaitée",
    "form.opt.stay": "Séjour complet sur mesure",
    "form.opt.home": "Hébergement",
    "form.opt.car": "Véhicule / chauffeur",
    "form.opt.food": "Restaurants",
    "form.opt.act": "Activités et excursions",
    "form.opt.spa": "Bien-être",
    "form.opt.other": "Autre demande",
    "form.message": "Votre message",
    "form.placeholder": "Vos envies, vos questions…",
    "form.submit": "Envoyer ma demande sur WhatsApp",
    "form.note": "Vous pouvez aussi nous écrire par e-mail.",
    "form.intro": "Bonjour Diarima Prestige, je souhaite faire une demande :",
    "contact.title": "Contact",
    "contact.lead": "Conciergerie sur réservation et sur demande. Nos disponibilités s'adaptent à vos horaires et au programme de votre séjour.",
    "contact.wa": "WhatsApp",
    "contact.mail": "E-mail",
    "contact.ig": "Instagram",
    "contact.city": "Marrakech, Maroc",
    "footer.legal": "Mentions légales",
    "footer.rights": "Tous droits réservés.",
    "float.wa": "Nous écrire sur WhatsApp",
    "photo": "Photo à venir"
  },

  en: {
    "nav.villa": "Villas",
    "lut.kicker": "Our selection · Villas",
    "lut.title": "Résidence Lutecia",
    "lut.lead": "A private residence of only 6 exceptional villas, entirely free from overlooking neighbours: the perfect balance between absolute calm and immediate proximity to Marrakech.",
    "lut.p": "Each villa offers 3 or 4 suites on a 1,000 m² private plot, with a landscaped garden and a 17‑metre heated private pool.",
    "lut.s1": "villas only",
    "lut.s2": "suites per villa",
    "lut.s3": "private grounds",
    "lut.s4": "heated pool",
    "lut.loc": "Route d'Amizmiz, km 8",
    "lut.d1": "10 min from the airport",
    "lut.d2": "15 min from the Sofitel",
    "lut.d3": "5 min from Chrifia",
    "lut.from": "From",
    "lut.cta": "Check availability",
    "form.opt.lut": "Résidence Lutecia",
    "meta.title": "Diarima Prestige | Private luxury concierge in Marrakech",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.experiences": "Experiences",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",
    "nav.cta": "Request a quote",
    "hero.kicker": "Private concierge · Marrakech",
    "hero.title": "Your stay in Marrakech, thought through to the finest detail",
    "hero.lead": "Villas, private driver, hand-picked tables and exclusive experiences: we take care of everything, so you can simply enjoy.",
    "hero.cta1": "Message us on WhatsApp",
    "hero.cta2": "Discover our services",
    "about.title": "An elegant, seamless and unforgettable Moroccan experience",
    "about.p1": "Diarima Prestige is a high-end private concierge based in Marrakech. We help travellers plan tailor-made stays, with a curated selection of trusted venues and partners.",
    "about.p2": "One single contact, a personal service and attention to every detail, from your arrival to your departure.",
    "about.f1": "Tailor-made stays",
    "about.f2": "Hand-picked partners",
    "about.f3": "Personal assistance",
    "services.title": "Our services",
    "services.lead": "Everything you need for a carefree stay, through one single contact.",
    "s1.t": "Accommodation",
    "s1.d": "Luxury villas, riads and apartments, chosen for their setting and comfort.",
    "s2.t": "Cars and private driver",
    "s2.d": "Car rental, airport transfers and a driver at your disposal.",
    "s3.t": "Restaurants and fine addresses",
    "s3.d": "Bookings at the best tables and the city's best-kept secrets.",
    "s4.t": "Activities and excursions",
    "s4.d": "Agafay desert, hot-air balloon, quad and buggy, waterfalls… moments to remember.",
    "s5.t": "Wellness",
    "s5.d": "Spas, hammams, massages, beauty and hair care, at your hotel or villa.",
    "s6.t": "Tailor-made stays",
    "s6.d": "Full planning of your itinerary, and long-term rentals.",
    "exp.title": "Experiences in and around Marrakech",
    "exp.lead": "A selection of activities to shape your stay, at your own pace.",
    "e1": "Agafay desert",
    "e2": "Hot-air balloon flight",
    "e3": "Quad and buggy",
    "e4": "Paragliding",
    "e5": "Jet-ski and wakeboard",
    "e6": "Waterfalls and day trips",
    "gallery.title": "Gallery",
    "gallery.lead": "A glimpse of the places and moments awaiting you.",
    "steps.title": "How it works",
    "st1.t": "You message us",
    "st1.d": "Dates, wishes, number of guests: a few words on WhatsApp are enough.",
    "st2.t": "We design your stay",
    "st2.d": "We send you a tailor-made selection, with a private quote.",
    "st3.t": "You enjoy",
    "st3.d": "We remain available throughout your stay.",
    "form.title": "Booking or quote request",
    "form.lead": "Fill in this form: your request opens directly in WhatsApp, ready to send. Prices are shared privately.",
    "form.name": "Your name",
    "form.phone": "Phone or WhatsApp",
    "form.arrival": "Arrival date",
    "form.departure": "Departure date",
    "form.guests": "Number of guests",
    "form.service": "Service requested",
    "form.opt.stay": "Full tailor-made stay",
    "form.opt.home": "Accommodation",
    "form.opt.car": "Car / driver",
    "form.opt.food": "Restaurants",
    "form.opt.act": "Activities and excursions",
    "form.opt.spa": "Wellness",
    "form.opt.other": "Other request",
    "form.message": "Your message",
    "form.placeholder": "Your wishes, your questions…",
    "form.submit": "Send my request on WhatsApp",
    "form.note": "You can also write to us by e-mail.",
    "form.intro": "Hello Diarima Prestige, I would like to make a request:",
    "contact.title": "Contact",
    "contact.lead": "Concierge service by booking and on request. Our availability adapts to your schedule and your stay.",
    "contact.wa": "WhatsApp",
    "contact.mail": "E-mail",
    "contact.ig": "Instagram",
    "contact.city": "Marrakech, Morocco",
    "footer.legal": "Legal notice",
    "footer.rights": "All rights reserved.",
    "float.wa": "Message us on WhatsApp",
    "photo": "Photo coming soon"
  },

  ar: {
    "nav.villa": "الفيلات",
    "lut.kicker": "اختيارنا · الفيلات",
    "lut.title": "إقامة لوتيسيا",
    "lut.lead": "إقامة خاصة تضم 6 فيلات استثنائية فقط، بعيدة تمامًا عن أنظار الجيران: التوازن المثالي بين الهدوء التام والقرب المباشر من مراكش.",
    "lut.p": "تضم كل فيلا 3 أو 4 أجنحة على أرض خاصة مساحتها 1000 م²، مع حديقة منسّقة ومسبح خاص مُدفّأ بطول 17 مترًا.",
    "lut.s1": "فيلات فقط",
    "lut.s2": "أجنحة لكل فيلا",
    "lut.s3": "أرض خاصة",
    "lut.s4": "مسبح مُدفّأ",
    "lut.loc": "طريق أمزميز، الكيلومتر 8",
    "lut.d1": "10 دقائق من المطار",
    "lut.d2": "15 دقيقة من سوفيتيل",
    "lut.d3": "5 دقائق من الشريفية",
    "lut.from": "ابتداءً من",
    "lut.cta": "اطلبوا التوفّر",
    "form.opt.lut": "إقامة لوتيسيا",
    "meta.title": "ديريما بريستيج | خدمة كونسيرج خاصة فاخرة في مراكش",
    "nav.about": "من نحن",
    "nav.services": "خدماتنا",
    "nav.experiences": "التجارب",
    "nav.gallery": "معرض الصور",
    "nav.contact": "اتصل بنا",
    "nav.cta": "اطلب عرض سعر",
    "hero.kicker": "كونسيرج خاص · مراكش",
    "hero.title": "إقامتكم في مراكش، مُعدّة بعناية في أدق التفاصيل",
    "hero.lead": "فيلات، سائق خاص، مطاعم مختارة وتجارب حصرية: نتكفّل بكل شيء، وما عليكم إلا الاستمتاع.",
    "hero.cta1": "راسلونا عبر واتساب",
    "hero.cta2": "اكتشفوا خدماتنا",
    "about.title": "تجربة مغربية أنيقة، سلسة ولا تُنسى",
    "about.p1": "ديريما بريستيج خدمة كونسيرج خاصة راقية مقرّها مراكش. نرافق المسافرين في تنظيم إقامات حسب الطلب، مع مجموعة مختارة من العناوين والشركاء الموثوقين.",
    "about.p2": "محاور واحد، خدمة شخصية واهتمام بكل التفاصيل، من وصولكم حتى مغادرتكم.",
    "about.f1": "إقامات حسب الطلب",
    "about.f2": "شركاء مختارون بعناية",
    "about.f3": "مرافقة شخصية",
    "services.title": "خدماتنا",
    "services.lead": "كل ما تحتاجونه لإقامة مريحة، عبر جهة اتصال واحدة.",
    "s1.t": "الإقامة",
    "s1.d": "فيلات ورياضات وشقق راقية، مختارة لجمال موقعها وراحتها.",
    "s2.t": "السيارات والسائق الخاص",
    "s2.d": "كراء السيارات، التنقل من وإلى المطار، وسائق رهن إشارتكم.",
    "s3.t": "المطاعم والعناوين المميزة",
    "s3.d": "حجوزات في أفضل المطاعم والعناوين السرّية في المدينة.",
    "s4.t": "الأنشطة والرحلات",
    "s4.d": "صحراء أكافاي، المنطاد، الكواد والباگي، الشلالات… لحظات لا تُنسى.",
    "s5.t": "العافية",
    "s5.d": "سبا، حمّام، تدليك، عناية بالجمال وتصفيف الشعر، في الفندق أو في الفيلا.",
    "s6.t": "إقامات حسب الطلب",
    "s6.d": "تنظيم كامل لبرنامجكم، وكراء لمدة طويلة.",
    "exp.title": "تجارب في مراكش وضواحيها",
    "exp.lead": "مجموعة من الأنشطة لتصميم إقامتكم، على إيقاعكم.",
    "e1": "صحراء أكافاي",
    "e2": "رحلة بالمنطاد",
    "e3": "الكواد والباگي",
    "e4": "الطيران المظلي",
    "e5": "الجيت سكي والويكبورد",
    "e6": "الشلالات والرحلات",
    "gallery.title": "معرض الصور",
    "gallery.lead": "لمحة عن الأماكن واللحظات التي نعدّها لكم.",
    "steps.title": "كيف يتم ذلك",
    "st1.t": "تراسلوننا",
    "st1.d": "التواريخ، رغباتكم، عدد الأشخاص: بضع كلمات عبر واتساب تكفي.",
    "st2.t": "نصمّم إقامتكم",
    "st2.d": "نقترح عليكم اختيارًا حسب الطلب، مع عرض سعر خاص.",
    "st3.t": "تستمتعون",
    "st3.d": "نبقى رهن إشارتكم طوال إقامتكم.",
    "form.title": "طلب حجز أو عرض سعر",
    "form.lead": "املؤوا هذا النموذج: يُفتح طلبكم مباشرة في واتساب، جاهزًا للإرسال. تُرسل الأسعار بشكل خاص.",
    "form.name": "الاسم",
    "form.phone": "الهاتف أو واتساب",
    "form.arrival": "تاريخ الوصول",
    "form.departure": "تاريخ المغادرة",
    "form.guests": "عدد الأشخاص",
    "form.service": "الخدمة المطلوبة",
    "form.opt.stay": "إقامة كاملة حسب الطلب",
    "form.opt.home": "الإقامة",
    "form.opt.car": "سيارة / سائق",
    "form.opt.food": "المطاعم",
    "form.opt.act": "الأنشطة والرحلات",
    "form.opt.spa": "العافية",
    "form.opt.other": "طلب آخر",
    "form.message": "رسالتكم",
    "form.placeholder": "رغباتكم وأسئلتكم…",
    "form.submit": "أرسلوا طلبكم عبر واتساب",
    "form.note": "يمكنكم أيضًا مراسلتنا عبر البريد الإلكتروني.",
    "form.intro": "مرحبًا ديريما بريستيج، أودّ تقديم طلب:",
    "contact.title": "اتصل بنا",
    "contact.lead": "خدمة كونسيرج بالحجز وحسب الطلب. نتأقلم مع مواعيدكم وبرنامج إقامتكم.",
    "contact.wa": "واتساب",
    "contact.mail": "البريد الإلكتروني",
    "contact.ig": "إنستغرام",
    "contact.city": "مراكش، المغرب",
    "footer.legal": "الإشعارات القانونية",
    "footer.rights": "جميع الحقوق محفوظة.",
    "float.wa": "راسلونا عبر واتساب",
    "photo": "صورة قريبًا"
  }
};

/* ---------- Moteur de langue (ne pas modifier) ---------- */
(function () {
  const LANGS = ["fr", "en", "ar"];
  function pick() {
    try { const s = localStorage.getItem("dp-lang"); if (LANGS.includes(s)) return s; } catch (e) {}
    const n = (navigator.language || "fr").slice(0, 2);
    return LANGS.includes(n) ? n : "fr";
  }
  function apply(lang) {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t["meta.title"];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n"); if (t[k]) el.textContent = t[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      const k = el.getAttribute("data-i18n-ph"); if (t[k]) el.setAttribute("placeholder", t[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const k = el.getAttribute("data-i18n-aria"); if (t[k]) el.setAttribute("aria-label", t[k]);
    });
    document.querySelectorAll("[data-lang]").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
    try { localStorage.setItem("dp-lang", lang); } catch (e) {}
    window.DP_LANG = lang;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lang]"); if (b) apply(b.dataset.lang);
    const pk = e.target.closest("[data-pick]");
    if (pk) { const o = document.querySelector('#service option[value="' + pk.dataset.pick + '"]'); if (o) o.selected = true; }
  });

  /* Liens de contact */
  function links() {
    const wa = "https://wa.me/" + SITE.whatsapp;
    document.querySelectorAll("[data-wa]").forEach(a => a.href = wa);
    document.querySelectorAll("[data-mail]").forEach(a => a.href = "mailto:" + SITE.email);
    document.querySelectorAll("[data-ig]").forEach(a => a.href = "https://www.instagram.com/" + SITE.instagram + "/");
  }

  /* Formulaire : ouvre WhatsApp avec le message rempli */
  function form() {
    const f = document.getElementById("demande"); if (!f) return;
    f.addEventListener("submit", e => {
      e.preventDefault();
      if (!f.reportValidity()) return;
      const t = I18N[window.DP_LANG || "fr"];
      const v = n => (f.elements[n].value || "").trim();
      const sel = f.elements.service;
      const lines = [t["form.intro"], "",
        t["form.name"] + " : " + v("nom"),
        t["form.phone"] + " : " + v("tel"),
        t["form.arrival"] + " : " + (v("arrivee") || "-"),
        t["form.departure"] + " : " + (v("depart") || "-"),
        t["form.guests"] + " : " + (v("personnes") || "-"),
        t["form.service"] + " : " + sel.options[sel.selectedIndex].text];
      if (v("message")) lines.push("", v("message"));
      const url = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
      let w = null; try { w = window.open(url, "_blank", "noopener"); } catch (err) {}
      if (!w) location.href = url;
    });
  }

  /* Menu mobile */
  function menu() {
    const btn = document.querySelector(".menu-toggle"), nav = document.querySelector(".site-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open)); nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", "false"); nav.classList.remove("open");
    }));
  }

  /* Apparition douce au défilement */
  function reveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(el => el.classList.add("in")); return;
    }
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    apply(pick()); links(); form(); menu(); reveal();
    const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  });
})();
