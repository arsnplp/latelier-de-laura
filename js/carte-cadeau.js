/* Carte cadeau : choix du montant (aperçu visuel uniquement, aucun paiement) */
(function () {
  "use strict";
  var section = document.querySelector("[data-gc]");
  if (!section) return;
  var boutons = Array.prototype.slice.call(section.querySelectorAll("[data-gc-montant]"));
  var libre = section.querySelector("[data-gc-libre]");
  var valeur = section.querySelector("[data-gc-valeur]");
  var legende = section.querySelector("[data-gc-legende]");
  var carte = section.querySelector(".gc__carte");
  var minuterie;

  function afficher(montant) {
    var texte = montant + " €";
    legende.textContent = texte;
    valeur.classList.add("change");
    clearTimeout(minuterie);
    minuterie = setTimeout(function () { valeur.textContent = texte; valeur.classList.remove("change"); }, 220);
  }

  boutons.forEach(function (b) {
    b.addEventListener("click", function () {
      boutons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      libre.value = "";
      libre.parentNode.classList.remove("actif");
      afficher(b.dataset.gcMontant);
    });
  });

  libre.addEventListener("input", function () {
    var n = Math.round(Number(libre.value));
    if (!n || n < 1) return;
    n = Math.min(n, 999);
    boutons.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    libre.parentNode.classList.add("actif");
    afficher(n);
  });

  /* La carte suit légèrement la souris */
  var scene = section.querySelector(".gc__scene");
  if (window.matchMedia("(hover: hover)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    scene.addEventListener("pointermove", function (e) {
      var r = scene.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      carte.style.transform = "rotateY(" + (x * 18).toFixed(2) + "deg) rotateX(" + (-y * 14).toFixed(2) + "deg) rotate(-1deg)";
    });
    scene.addEventListener("pointerleave", function () { carte.style.transform = ""; });
  }
})();
