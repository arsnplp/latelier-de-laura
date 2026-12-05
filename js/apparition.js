/* Apparition douce des sections marquées data-apparition quand elles entrent dans l'écran */
(function () {
  "use strict";
  var blocs = document.querySelectorAll("[data-apparition]");
  if (!blocs.length || !("IntersectionObserver" in window)) return;
  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("est-visible"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.18 });
  blocs.forEach(function (b) { b.classList.add("en-attente"); obs.observe(b); });
})();
