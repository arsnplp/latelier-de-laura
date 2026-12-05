/* FAQ : accordéon animé, une seule réponse ouverte à la fois */
(function () {
  "use strict";
  var items = Array.prototype.slice.call(document.querySelectorAll(".acc__item"));
  if (!items.length) return;
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fermer(item) {
    var corps = item.querySelector(".acc__body");
    if (reduit || !corps.animate) { item.open = false; return; }
    item.classList.add("se-ferme");
    var anim = corps.animate([{ height: corps.offsetHeight + "px" }, { height: "0px" }], { duration: 450, easing: "cubic-bezier(0.65, 0, 0.2, 1)" });
    anim.onfinish = function () { item.open = false; item.classList.remove("se-ferme"); };
  }
  function ouvrir(item) {
    var corps = item.querySelector(".acc__body");
    item.open = true;
    if (reduit || !corps.animate) return;
    corps.animate([{ height: "0px" }, { height: corps.offsetHeight + "px" }], { duration: 550, easing: "cubic-bezier(0.22, 0.8, 0.2, 1)" });
    corps.firstElementChild.parentNode.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 80, fill: "backwards" });
  }

  items.forEach(function (item) {
    item.querySelector("summary").addEventListener("click", function (e) {
      e.preventDefault();
      if (item.open && !item.classList.contains("se-ferme")) return fermer(item);
      items.forEach(function (autre) { if (autre !== item && autre.open) fermer(autre); });
      ouvrir(item);
    });
  });
})();
