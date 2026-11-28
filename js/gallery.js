/* ==========================================================
   ROSE WEBSITE — gallery.js (memories.html)
   Builds the gallery from SITE_CONFIG.gallery and runs the lightbox
   (keyboard: Esc, ← →  |  touch: swipe left / right)
   VIDEOS: play by themselves, muted, in a loop (only while visible).
   ========================================================== */
(function () {
  "use strict";
  const grid = document.getElementById("gallery-grid");
  if (!grid || typeof SITE_CONFIG === "undefined" || !window.RoseSite) return;

  /* In the big viewer, videos also start by themselves and loop.
     true  = start muted (the viewer has a speaker button to turn sound on)
     false = try to start with sound (the tap that opened it allows it)   */
  const START_MUTED = true;

  const R = window.RoseSite;
  const items = SITE_CONFIG.gallery || [];
  if (!items.length) return;

  function mk(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  const caption = function (i) { const c = items[i].caption; return (c && c[R.lang]) || ""; };
  const labelOf = function (it) { return R.labelFromSrc(it.poster || it.src); };
  const thumb = function (it) { return it.poster || R.placeholder(labelOf(it)); };

  function withFallback(img, it) {
    img.addEventListener("error", function () {
      if (!img.dataset.fb) { img.dataset.fb = "1"; img.src = R.placeholder(labelOf(it)); }
    });
  }

  /* ---------- Grid ---------- */
  const captions = [];
  const gridVideos = [];

  const videoWatcher = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      const v = en.target;
      if (en.isIntersecting) { const p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.25 }) : null;

  items.forEach(function (it, i) {
    const fig = mk("figure", "gallery-item g-" + (it.size || "tall") + " reveal");
    const btn = mk("button");
    btn.type = "button";
    btn.dataset.index = i;
    btn.style.position = "relative";

    /* the image is always there (poster or clear placeholder) */
    const img = mk("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = SITE_CONFIG.recipientName + " — " + (i + 1);
    withFallback(img, it);
    img.src = it.type === "video" ? thumb(it) : it.src;
    btn.appendChild(img);

    /* videos: a muted, looping video sits on top of the image */
    if (it.type === "video") {
      const v = mk("video");
      v.muted = true;
      v.setAttribute("muted", "");
      v.loop = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("aria-hidden", "true");
      v.tabIndex = -1;
      v.preload = "metadata";
      v.src = it.src;
      v.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none";
      btn.appendChild(v);
      gridVideos.push(v);
      if (videoWatcher && !R.reduced) videoWatcher.observe(v);
    }

    fig.appendChild(btn);
    const cap = mk("figcaption");
    fig.appendChild(cap);
    captions.push(cap);
    grid.appendChild(fig);
    R.observe(fig);
  });

  function updateCaptions() {
    captions.forEach(function (cap, i) {
      const text = caption(i);
      cap.textContent = text;
      cap.hidden = !text;
    });
  }
  updateCaptions();

  function pauseGridVideos() { gridVideos.forEach(function (v) { v.pause(); }); }
  function resumeVisibleGridVideos() {
    if (R.reduced) return;
    gridVideos.forEach(function (v) {
      const r = v.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) { const p = v.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }

  /* ---------- Lightbox ---------- */
  const lb = mk("div", "lightbox");
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  const closeBtn = mk("button", "lightbox-btn lightbox-close", "×");
  const prevBtn = mk("button", "lightbox-btn lightbox-prev", "‹");
  const nextBtn = mk("button", "lightbox-btn lightbox-next", "›");
  [closeBtn, prevBtn, nextBtn].forEach(function (b) { b.type = "button"; });
  const stage = mk("div", "lightbox-stage");
  const media = mk("div", "lightbox-media");
  const capEl = mk("p", "lightbox-caption");
  stage.appendChild(media);
  stage.appendChild(capEl);
  lb.appendChild(closeBtn);
  lb.appendChild(prevBtn);
  lb.appendChild(stage);
  lb.appendChild(nextBtn);
  document.body.appendChild(lb);

  function updateLabels() {
    closeBtn.setAttribute("aria-label", R.t("gallery.close"));
    prevBtn.setAttribute("aria-label", R.t("gallery.prev"));
    nextBtn.setAttribute("aria-label", R.t("gallery.next"));
  }
  updateLabels();

  let index = 0;
  let lastFocus = null;

  function stopVideo() {
    const v = media.querySelector("video");
    if (v) v.pause();
  }

  function show(i) {
    index = (i + items.length) % items.length;
    const it = items[index];
    stopVideo();
    media.textContent = "";
    let el;
    const isVideo = it.type === "video";
    if (isVideo) {
      el = mk("video");
      el.controls = true;
      el.loop = true;
      el.muted = START_MUTED;
      if (START_MUTED) el.setAttribute("muted", "");
      el.setAttribute("playsinline", "");
      el.preload = "auto";
      if (it.poster) el.poster = it.poster;
      el.src = it.src;
    } else {
      el = mk("img");
      el.alt = SITE_CONFIG.recipientName + " — " + (index + 1);
      withFallback(el, it);
      el.src = it.src;
    }
    el.classList.add("lb-fade");
    media.appendChild(el);
    capEl.textContent = caption(index);

    if (isVideo && !R.reduced) {
      const p = el.play();
      if (p && p.catch) p.catch(function () {
        el.muted = true;
        const q = el.play();
        if (q && q.catch) q.catch(function () {});
      });
    }

    [index + 1, index - 1].forEach(function (n) {
      const nb = items[(n + items.length) % items.length];
      if (nb.type !== "video") { const pre = new Image(); pre.src = nb.src; }
    });
  }

  function open(i, trigger) {
    lastFocus = trigger || null;
    pauseGridVideos();
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
    show(i);
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    lb.classList.remove("is-open");
    stopVideo();
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
    resumeVisibleGridVideos();
  }

  grid.addEventListener("click", function (e) {
    const b = e.target.closest("button[data-index]");
    if (b) open(parseInt(b.dataset.index, 10), b);
  });
  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function () { show(index - 1); });
  nextBtn.addEventListener("click", function () { show(index + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === stage) close(); });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(index - 1);
    else if (e.key === "ArrowRight") show(index + 1);
    else if (e.key === "Tab") {
      const f = Array.from(lb.querySelectorAll("button, video"));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  let sx = 0, sy = 0;
  lb.addEventListener("touchstart", function (e) { sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dy) < 60) show(dx < 0 ? index + 1 : index - 1);
  }, { passive: true });

  document.addEventListener("langchange", function () {
    updateCaptions();
    updateLabels();
    if (lb.classList.contains("is-open")) capEl.textContent = caption(index);
  });
})();
