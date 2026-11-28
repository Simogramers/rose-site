/* ==========================================================
   ROSE WEBSITE — letter.js (letter.html)
   Fills the letter from config.js and opens the envelope.
   IDs used: envelope, open-letter, letter-hint, letter-sheet,
             letter-greeting, letter-paragraphs, letter-close,
             letter-signature, letter-continue
   ========================================================== */
(function () {
  "use strict";
  const env = document.getElementById("envelope");
  const sheet = document.getElementById("letter-sheet");
  if (!env || !sheet || !window.RoseSite) return;

  const R = window.RoseSite;
  const byId = function (id) { return document.getElementById(id); };
  const openBtn = byId("open-letter");
  const hint = byId("letter-hint");
  const cont = byId("letter-continue");

  function render() {
    const L = R.t("letter");
    if (!L) return;
    byId("letter-greeting").textContent = L.greeting;
    const box = byId("letter-paragraphs");
    box.textContent = "";
    L.paragraphs.forEach(function (txt) {
      const p = document.createElement("p");
      p.textContent = txt;
      box.appendChild(p);
    });
    byId("letter-close").textContent = L.closingWord;
    byId("letter-signature").textContent = L.signature;
  }
  render();
  document.addEventListener("langchange", render);

  let opened = false;
  function openLetter() {
    if (opened) return;
    opened = true;
    env.classList.add("is-open");
    env.setAttribute("aria-expanded", "true");
    if (hint) hint.hidden = true;
    if (openBtn) openBtn.hidden = true;
    setTimeout(function () {
      sheet.classList.add("is-visible");
      if (cont) cont.hidden = false;
      sheet.style.scrollMarginTop = "90px";
      sheet.scrollIntoView({ behavior: R.reduced ? "auto" : "smooth", block: "start" });
    }, R.reduced ? 0 : 1500);
  }

  env.addEventListener("click", openLetter);
  if (openBtn) openBtn.addEventListener("click", openLetter);
})();
