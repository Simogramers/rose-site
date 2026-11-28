/* ==========================================================
   ROSE WEBSITE — proposal.js (proposal.html)
   YES  -> celebration (petals + gold confetti + brighter ring)
   THINK -> a gentle message, and a button to return to the question.
   Both buttons are real, honest choices: nothing moves or disappears.
   IDs used: petals, sparks, confetti, proposal-main, btn-yes, btn-think,
             result-yes, result-think, btn-back
   ========================================================== */
(function () {
  "use strict";
  const stage = document.querySelector(".proposal-stage");
  if (!stage || !window.RoseSite) return;

  const R = window.RoseSite;
  const byId = function (id) { return document.getElementById(id); };
  const main = byId("proposal-main");
  const yes = byId("btn-yes");
  const think = byId("btn-think");
  const resYes = byId("result-yes");
  const resThink = byId("result-think");
  const back = byId("btn-back");
  const petalLayer = byId("petals");
  const confettiLayer = byId("confetti");

  function swapTo(target) {
    yes.disabled = true;
    think.disabled = true;
    main.classList.add("is-leaving");
    setTimeout(function () {
      main.hidden = true;
      target.hidden = false;
      const h = target.querySelector("h2");
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    }, R.reduced ? 0 : 700);
  }

  yes.addEventListener("click", function () {
    stage.classList.add("is-celebrating");
    R.fx.petals(petalLayer, 14, { spread: 4 });
    R.fx.confetti(confettiLayer, 60);
    setTimeout(function () { R.fx.confetti(confettiLayer, 40); }, 1300);
    setTimeout(function () { R.fx.confetti(confettiLayer, 30); }, 2800);
    swapTo(resYes);
  });

  think.addEventListener("click", function () { swapTo(resThink); });

  back.addEventListener("click", function () {
    resThink.hidden = true;
    main.hidden = false;
    main.classList.remove("is-leaving");
    /* the intro animation must not replay with its long delays */
    main.querySelectorAll(".proposal-question, .proposal-sub, .proposal-actions").forEach(function (el) {
      el.style.animation = "none";
    });
    yes.disabled = false;
    think.disabled = false;
    yes.focus({ preventScroll: true });
  });
})();
