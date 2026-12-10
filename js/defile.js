/* Défilé : une vidéo, quatre filles.
   La vidéo démarre sur un écran blanc. Quand la section arrive à l'écran, la première fille
   entre et s'arrête mains tendues. Le bouton « Style suivant » fait entrer la suivante.
   Après la quatrième, la vidéo ne repart pas brutalement : la fille se brouille dans un voile
   blanc, on revient au début (écran blanc, identique au voile) et la première revient.

   ARRETS : moments (en secondes) où chaque fille montre ses ongles, relevés sur la vidéo.
   Si la vidéo change, il suffit d'ajuster ces quatre valeurs. */
(function () {
  "use strict";
  var section = document.querySelector("[data-defile]");
  if (!section) return;
  var video = section.querySelector("video");
  var bouton = section.querySelector("[data-defile-suivante]");
  var numero = section.querySelector("[data-defile-numero]");

  var ARRETS = [2.35, 5.9, 9.2, null]; /* null : la dernière s'arrête à la fin de la vidéo */
  var DUREE_VOILE = 700; /* ms, comme la transition CSS du voile */
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var index = -1;      /* fille affichée (-1 : écran blanc du départ) */
  var occupe = false;  /* une fille est en train d'entrer, ou retour en cours */
  var lance = false;
  var suivi = null;

  function arret(i) {
    var t = ARRETS[i];
    return t === null ? Math.max(0, (video.duration || 13) - 0.06) : t;
  }
  function majInterface() {
    numero.textContent = "0" + (Math.max(index, 0) + 1);
    bouton.setAttribute("aria-disabled", occupe ? "true" : "false");
  }
  function attendre(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function chercher(t) {
    return new Promise(function (r) {
      if (Math.abs(video.currentTime - t) < 0.01) return r();
      video.addEventListener("seeked", function () { r(); }, { once: true });
      video.currentTime = t;
    });
  }

  /* Surveille la lecture image par image et met en pause pile sur l'arrêt */
  function surveiller(cible, fini) {
    var rvfc = "requestVideoFrameCallback" in video;
    function verifier(now, meta) {
      var t = meta && meta.mediaTime !== undefined ? meta.mediaTime : video.currentTime;
      if (t >= cible - 0.02 || video.ended) { video.pause(); suivi = null; fini(); return; }
      suivi = rvfc ? video.requestVideoFrameCallback(verifier) : requestAnimationFrame(verifier);
    }
    suivi = rvfc ? video.requestVideoFrameCallback(verifier) : requestAnimationFrame(verifier);
  }

  /* Fait entrer la fille i (lecture de la vidéo jusqu'à son arrêt) */
  function allerA(i) {
    occupe = true; majInterface();
    var cible = arret(i);
    var fait = false;
    function fin() { if (fait) return; fait = true; index = i; occupe = false; majInterface(); }
    if (reduit) { return chercher(cible).then(fin); }
    var lecture = video.play();
    if (lecture && lecture.catch) {
      /* Lecture refusée (économie d'énergie, etc.) : on saute directement à la pose */
      lecture.catch(function () { chercher(cible).then(fin); });
    }
    surveiller(cible, fin);
  }

  /* Après la dernière : voile blanc, retour au début, puis la première revient */
  function retour() {
    occupe = true; majInterface();
    section.classList.add("est-en-retour");
    attendre(reduit ? 0 : DUREE_VOILE)
      .then(function () { return chercher(0); })
      .then(function () { return attendre(reduit ? 0 : 120); })
      .then(function () {
        section.classList.remove("est-en-retour");
        index = -1;
        return attendre(reduit ? 0 : DUREE_VOILE * 0.6);
      })
      .then(function () { allerA(0); });
  }

  function suivante() {
    if (occupe || !lance) return;
    if (index >= ARRETS.length - 1) retour(); else allerA(index + 1);
  }
  bouton.addEventListener("click", suivante);

  function demarrer() {
    if (lance) return;
    lance = true;
    var go = function () { allerA(0); };
    if (video.readyState >= 1) go(); else video.addEventListener("loadedmetadata", go, { once: true });
  }

  /* La vidéo ne se charge vraiment qu'à l'approche de la section,
     et la première fille n'entre que quand la section est bien visible. */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en, obs) {
      if (en[0].isIntersecting) { video.preload = "auto"; obs.disconnect(); }
    }, { rootMargin: "800px 0px" }).observe(section);
    new IntersectionObserver(function (en, obs) {
      if (en[0].isIntersecting) { demarrer(); obs.disconnect(); }
    }, { threshold: 0.45 }).observe(section);
  } else { video.preload = "auto"; demarrer(); }

  majInterface();
})();
