/* ==========================================================
   ROSE WEBSITE — gallery.js (memories.html)
   Builds the gallery from SITE_CONFIG.gallery and runs the lightbox
   (keyboard: Esc, ← →  |  touch: swipe left / right)
   ========================================================== */
(function () {
  "use strict";
  const grid = document.getElementById("gallery-grid");
  if (!grid || typeof SITE_CONFIG === "undefined" || !window.RoseSite) return;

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

  function thumb(it) { return it.poster || R.placeholder(labelOf(it)); }

  function withFallback(img, it) {
    img.addEventListener("error", function () {
      if (!img.dataset.fb) { img.dataset.fb = "1"; img.src = R.placeholder(labelOf(it)); }
    });
  }

  /* ---------- Grid ---------- */
  const captions = [];
  items.forEach(function (it, i) {
    const fig = mk("figure", "gallery-item g-" + (it.size || "tall") + (it.type === "video" ? " is-video" : "") + " reveal");
    const btn = mk("button");
    btn.type = "button";
    btn.dataset.index = i;
    const img = mk("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = SITE_CONFIG.recipientName + " — " + (i + 1);
    withFallback(img, it);
    img.src = it.type === "video" ? thumb(it) : it.src;
    btn.appendChild(img);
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
    if (it.type === "video") {
      el = mk("video");
      el.controls = true;
      el.setAttribute("playsinline", "");
      el.preload = "metadata";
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
    [index + 1, index - 1].forEach(function (n) {
      const nb = items[(n + items.length) % items.length];
      if (nb.type !== "video") { const pre = new Image(); pre.src = nb.src; }
    });
  }

  function open(i, trigger) {
    lastFocus = trigger || null;
    show(i);
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    lb.classList.remove("is-open");
    stopVideo();
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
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
