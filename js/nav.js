/* Navbar : état plein au scroll, masquage à la descente, menu mobile */
(function () {
  "use strict";
  var header = document.querySelector("[data-header]");
  var burger = document.querySelector("[data-burger]");
  var mmenu = document.querySelector("[data-mmenu]");
  var racine = document.documentElement;
  var dernierY = window.scrollY;

  function auScroll() {
    var y = window.scrollY;
    var ouvert = mmenu.classList.contains("is-open");
    header.classList.toggle("is-solid", y > 40);
    if (y > dernierY && y > 400 && !ouvert) header.classList.add("is-hidden");
    else if (y < dernierY || y <= 400) header.classList.remove("is-hidden");
    dernierY = y;
  }
  window.addEventListener("scroll", auScroll, { passive: true });
  auScroll();

  function fermerMenu() {
    if (!mmenu.classList.contains("is-open")) return;
    mmenu.classList.remove("is-open");
    racine.classList.remove("menu-ouvert");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Ouvrir le menu");
    document.body.style.overflow = "";
    setTimeout(function () { if (!mmenu.classList.contains("is-open")) mmenu.hidden = true; }, 800);
  }
  burger.addEventListener("click", function () {
    if (mmenu.classList.contains("is-open")) return fermerMenu();
    mmenu.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { mmenu.classList.add("is-open"); }); });
    racine.classList.add("menu-ouvert");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Fermer le menu");
    document.body.style.overflow = "hidden";
  });
  mmenu.addEventListener("click", function (e) { if (e.target.closest("a")) fermerMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { fermerMenu(); burger.focus(); } });

  /* Lien actif selon la section visible */
  var liens = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (!en.isIntersecting) return;
        liens.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { obs.observe(s); });
  }
})();
