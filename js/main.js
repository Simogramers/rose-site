/* ==========================================================
   ROSE WEBSITE — main.js (shared on every page)
   - language switch (EN / TR) and text injection from config.js
   - images from config.js (with clear placeholders if a file is missing)
   - header scroll, mobile menu, scroll reveal, page transitions
   - petals / sparks / confetti helpers (window.RoseSite.fx)
   HTML hooks:  data-i18n="home.title"   data-src="images.hero"
                data-alt="images.heroAlt"  data-config="displayName"
   ========================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  if (typeof SITE_CONFIG === "undefined") { console.error("js/config.js was not loaded."); return; }

  const CFG = SITE_CONFIG;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? undefined : a[k]), o);
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- Language ---------- */
  const KEY = "rose-lang";
  function readLang() {
    try { const v = localStorage.getItem(KEY); if (v && CFG.languages.indexOf(v) > -1) return v; } catch (e) {}
    return CFG.defaultLang;
  }
  let lang = readLang();

  function applyText() {
    const t = CFG.text[lang];
    $$("[data-i18n]").forEach(function (el) {
      const v = get(t, el.dataset.i18n);
      if (typeof v === "string") el.textContent = v;
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      const v = get(t, el.dataset.i18nAria);
      if (typeof v === "string") el.setAttribute("aria-label", v);
    });
    $$("[data-config]").forEach(function (el) {
      let v = CFG[el.dataset.config];
      if (typeof v !== "string") return;
      if (el.hasAttribute("data-upper")) v = v.toLocaleUpperCase("en");
      el.textContent = v;
    });
    document.documentElement.lang = lang;
    $$(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
  }

  function setLang(l) {
    if (CFG.languages.indexOf(l) < 0 || l === lang) return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    applyText();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: l } }));
  }

  document.addEventListener("click", function (e) {
    const b = e.target.closest(".lang-switch button[data-lang]");
    if (b) setLang(b.dataset.lang);
  });

  /* ---------- Images + clear placeholders ---------- */
  function labelFromSrc(src) { return String(src).split("/").pop().replace(/\.\w+$/, ""); }

  function placeholder(label, w, h) {
    w = w || 800; h = h || 1000;
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + h + "' viewBox='0 0 " + w + " " + h + "'>" +
      "<defs><radialGradient id='g' cx='50%' cy='35%' r='80%'><stop offset='0' stop-color='#76283D'/><stop offset='1' stop-color='#35121F'/></radialGradient></defs>" +
      "<rect width='100%' height='100%' fill='url(#g)'/>" +
      "<rect x='24' y='24' width='" + (w - 48) + "' height='" + (h - 48) + "' fill='none' stroke='#D5B477' stroke-opacity='.5'/>" +
      "<text x='50%' y='50%' fill='#D5B477' font-family='Georgia,serif' font-size='" + Math.round(w / 16) + "' font-style='italic' text-anchor='middle'>" + label + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function applyImages() {
    $$("[data-src]").forEach(function (img) {
      const v = get(CFG, img.dataset.src);
      if (!v) return;
      img.addEventListener("error", function () {
        if (!img.dataset.fb) { img.dataset.fb = "1"; img.src = placeholder(labelFromSrc(v)); }
      });
      img.src = v;
    });
    $$("[data-alt]").forEach(function (img) {
      const v = get(CFG, img.dataset.alt);
      if (typeof v === "string") img.alt = v;
    });
  }

  /* ---------- Header + mobile menu ---------- */
  const header = $(".site-header");
  if (header) {
    const onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 40); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const toggle = $(".menu-toggle", header);
    if (toggle) {
      const setOpen = function (open) {
        header.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
      };
      toggle.addEventListener("click", function () { setOpen(!header.classList.contains("nav-open")); });
      $$(".nav-links a", header).forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
      window.addEventListener("resize", function () { if (window.innerWidth >= 1000) setOpen(false); });
    }
  }

  /* ---------- Scroll reveal ---------- */
  let io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  }
  function observe(el) { if (io) io.observe(el); else el.classList.add("is-visible"); }

  /* ---------- Page transitions ---------- */
  document.addEventListener("click", function (e) {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self") return;
    let url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (url.origin !== location.origin || url.pathname === location.pathname || reduced) return;
    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(function () { location.href = a.href; }, 420);
  });
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) document.body.classList.remove("is-leaving");
  });

  /* ---------- Petals, sparks, confetti ---------- */
  function petals(container, count, opts) {
    if (!container || reduced) return;
    opts = opts || {};
    const n = window.innerWidth < 700 ? Math.ceil(count * 0.65) : count;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.setProperty("--x", rand(0, 100).toFixed(1) + "%");
      p.style.setProperty("--size", rand(10, 20).toFixed(1) + "px");
      p.style.setProperty("--dur", rand(11, 19).toFixed(1) + "s");
      p.style.setProperty("--delay", ((opts.delay || 0) + rand(0, opts.spread || 9)).toFixed(1) + "s");
      p.style.setProperty("--drift", rand(-140, 140).toFixed(0) + "px");
      container.appendChild(p);
    }
  }

  function sparks(container, count) {
    if (!container || reduced) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      s.style.left = rand(2, 98).toFixed(1) + "%";
      s.style.top = rand(2, 98).toFixed(1) + "%";
      container.appendChild(s);
    }
  }

  function confetti(container, count) {
    if (!container || reduced) return;
    const n = window.innerWidth < 700 ? Math.ceil(count * 0.7) : count;
    for (let i = 0; i < n; i++) {
      const c = document.createElement("span");
      c.className = "confetti";
      c.style.setProperty("--x", rand(0, 100).toFixed(1) + "%");
      c.style.setProperty("--drift", rand(-120, 120).toFixed(0) + "px");
      c.style.setProperty("--rot", rand(360, 1080).toFixed(0) + "deg");
      c.style.setProperty("--dur", rand(2.8, 5).toFixed(1) + "s");
      c.style.setProperty("--delay", rand(0, 1.2).toFixed(2) + "s");
      c.addEventListener("animationend", function () { c.remove(); });
      container.appendChild(c);
    }
  }

  /* ---------- Init ---------- */
  applyText();
  applyImages();
  $$("[data-petals]").forEach(function (c) { petals(c, parseInt(c.dataset.petals, 10) || 10); });
  $$("[data-sparks]").forEach(function (c) { sparks(c, parseInt(c.dataset.sparks, 10) || 20); });
  $$(".reveal").forEach(observe);

  window.RoseSite = {
    reduced: reduced,
    get lang() { return lang; },
    t: function (path) { return get(CFG.text[lang], path); },
    placeholder: placeholder,
    labelFromSrc: labelFromSrc,
    observe: observe,
    fx: { petals: petals, sparks: sparks, confetti: confetti }
  };
})();
