/* Albums de réalisations : éventail à trois positions (gauche, centre, droite).
   Repris du fonctionnement de l'éventail des boissons de Chacha Pilates. */
(function () {
  "use strict";
  var fan = document.querySelector("[data-fan]");
  if (!fan) return;
  var section = fan.closest(".matcha-gallery");
  var items = Array.prototype.slice.call(fan.children);
  var ordre = ["pos-l", "pos-c", "pos-r"];
  var etat = items.map(function (it) { return ordre.filter(function (p) { return it.classList.contains(p); })[0]; });
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var minuterie, visible = false;
  var nom = section.querySelector("[data-fan-nom]"), minuterieNom;

  function appliquer() {
    items.forEach(function (it, k) {
      it.classList.remove("pos-l", "pos-c", "pos-r");
      it.classList.add(etat[k]);
      it.setAttribute("aria-current", etat[k] === "pos-c" ? "true" : "false");
    });
    /* Nom de l'album au centre, affiché sous l'éventail */
    var centre = items[etat.indexOf("pos-c")];
    if (nom && centre && nom.textContent !== centre.dataset.nom) {
      if (reduit) { nom.textContent = centre.dataset.nom; return; }
      nom.classList.add("fondu");
      clearTimeout(minuterieNom);
      minuterieNom = setTimeout(function () { nom.textContent = centre.dataset.nom; nom.classList.remove("fondu"); }, 350);
    }
  }
  /* sens = 1 : l'album de droite passe au centre ; sens = -1 : celui de gauche.
     L'album qui change de côté fait le tour par le fond. Un seul mouvement à la fois. */
  var occupe = false;
  function tourner(sens) {
    if (occupe) return;
    var avant = etat.slice();
    etat = etat.map(function (p) { return ordre[((ordre.indexOf(p) - sens) % 3 + 3) % 3]; });
    items.forEach(function (it, k) {
      it.classList.remove("tour-fond", "vers-l", "vers-r");
      if (reduit) return;
      if (avant[k] === "pos-l" && etat[k] === "pos-r") it.classList.add("tour-fond", "vers-r");
      if (avant[k] === "pos-r" && etat[k] === "pos-l") it.classList.add("tour-fond", "vers-l");
    });
    appliquer(); relancer();
    if (reduit) return;
    occupe = true;
    setTimeout(function () {
      occupe = false;
      items.forEach(function (it) { it.classList.remove("tour-fond", "vers-l", "vers-r"); });
    }, 850);
  }
  function relancer() {
    clearInterval(minuterie);
    if (!reduit && visible) minuterie = setInterval(function () { tourner(1); }, 4500);
  }
  function centrer(k) {
    if (etat[k] === "pos-r") tourner(1); else if (etat[k] === "pos-l") tourner(-1);
  }

  items.forEach(function (it, k) { it.addEventListener("click", function () { centrer(k); }); });
  section.querySelector("[data-fnext]").addEventListener("click", function () { tourner(1); });
  section.querySelector("[data-fprev]").addEventListener("click", function () { tourner(-1); });

  /* Glissement au doigt */
  var x0 = null;
  fan.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  fan.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) tourner(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* Une carte de prestation amène son album au centre */
  Array.prototype.forEach.call(document.querySelectorAll("a[data-album]"), function (carte) {
    carte.addEventListener("click", function () {
      var k = items.map(function (it) { return it.dataset.album; }).indexOf(carte.dataset.album);
      if (k > -1) centrer(k);
    });
  });

  /* La rotation automatique ne tourne que lorsque la section est à l'écran */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; relancer(); }, { threshold: 0.3 }).observe(section);
  } else { visible = true; relancer(); }
  appliquer();
})();
