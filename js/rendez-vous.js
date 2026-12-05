/* Section "De votre idée à vos ongles" : apparition à l'arrivée dans l'écran */
(function () {
  "use strict";
  var section = document.querySelector("[data-rdv]");
  if (!section) return;
  if (!("IntersectionObserver" in window)) { section.classList.add("est-visible"); return; }
  section.classList.add("en-attente");
  new IntersectionObserver(function (entrees, obs) {
    if (entrees[0].isIntersecting) { section.classList.add("est-visible"); obs.disconnect(); }
  }, { threshold: 0.25 }).observe(section);
})();
