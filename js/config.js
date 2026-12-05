/* ==========================================================================
   L'Atelier de Laura : coordonnées et liens à renseigner
   --------------------------------------------------------------------------
   Une valeur vide ("") = information manquante : l'élément correspondant
   reste masqué sur le site. Dès qu'une valeur est renseignée, il apparaît.
   Ne rien inventer : n'indiquer que les vrais comptes et la vraie adresse.
   ========================================================================== */
window.SITE = {
  instagram: "https://www.instagram.com/latelierdelaura.13/",
  tiktok: "",       // À RENSEIGNER : adresse du compte TikTok de Laura
  facebook: "",     // À RENSEIGNER : adresse de la page Facebook de Laura
  telephone: "+33631902796",
  email: ""         // À RENSEIGNER : adresse e-mail de Laura
};

(function () {
  "use strict";
  var S = window.SITE;
  Array.prototype.forEach.call(document.querySelectorAll("[data-lien]"), function (el) {
    var cle = el.getAttribute("data-lien"), valeur = S[cle], a = el.querySelector("a");
    if (!valeur || !a) { el.hidden = true; return; }
    if (cle === "telephone") a.href = "tel:" + valeur;
    else if (cle === "email") {
      a.href = "mailto:" + valeur;
      var t = el.querySelector("[data-email-texte]"); if (t) t.textContent = valeur;
    } else a.href = valeur;
    el.hidden = false;
  });
})();
