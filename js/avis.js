/* Avis Google : bande qui défile seule, se fait glisser, et repart dans le sens du dernier glissement */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     AVIS : repris tels quels de la fiche Google de L'atelier de Laura
     (relevés le 4 décembre 2026 : 4,7 sur 5, 17 avis).
     Texte exact des clientes, prénom + initiale du nom, note de chaque avis.
     "photo" pointe vers la photo de profil Google de la cliente ; si elle ne
     charge plus, l'initiale s'affiche à la place.
     ------------------------------------------------------------------ */
  var AVIS = [
    {"nom": "Emilie L.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocKX1h57DFiTkz8FJVwt7yVu4LwrUs__lDaA_dNvYTyeEbsiiw=w96-h96-p-rp-mo-ba12-br100", "texte": "Laura est superbe, trop sympas, drôle, précise, méticuleuse et surtout talentueuse. J’ai des œuvres d’art au bout des doigts grâce à elle et sa patience. Je suis ravie du résultat et je reviendrai évidemment la voir.\nMerci Laura ☺️"},
    {"nom": "Carla C.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocKfrjFjb8YOzD6klZo9LcDXuvr3hjOzhXBBjiCCrjl--SyMwA=w96-h96-p-rp-mo-br100", "texte": "Laura est très compétente, elle connaît son travail je suis cliente depuis un moment et je confirme qu’elle sait conseiller sa clientèle et nous rendre belles jusqu’aux ongles ! Je recommande les yeux fermés."},
    {"nom": "Clé C.", "note": 5, "photo": "https://lh3.googleusercontent.com/a-/ALV-UjWxp5Ygfs-hwg0QyW8Y1wArXeen4QrE8uEtmrPGHrMVGBP-aA3X=w96-h96-p-rp-mo-ba12-br100", "texte": "Je recommande +++ mes ongles sont magnifiques !\nUne pose incroyable sur des ongles rongés et abîmés. Bravo Laura !"},
    {"nom": "Mathilde V.", "note": 5, "photo": "https://lh3.googleusercontent.com/a-/ALV-UjUvuRbfwQ0QAH9djXYwyR_xYZtZWfmhjY_KLuxklo38IrxfVenBPA=w96-h96-p-rp-mo-br100", "texte": "Exceptionnelle. Laura est adorable et très appliquée dans son travail. Je n’ai jamais eu des ongles aussi bien fait. Je recommande !"},
    {"nom": "Géraldine L.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocIcPLUB3jaYZ3HyW4Mz5k7RjljvliPjKch-aBpsg2UkPjhlWw=w96-h96-p-rp-mo-br100", "texte": "Jeune fille très consciencieuse ! Recherche toujours la perfection et je n ai jamais été déçue de ses prestations ! Accueil chaleureux. Je recommande"},
    {"nom": "Laurine S.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocJurAI9Kkiag2bEYx8nAAA8CYv5NoJ1NP6VhyOR1UAtGFYCDw=w96-h96-p-rp-mo-br100", "texte": "Je recommande vivement Laura !\nUne prothésiste ongulaire très professionnelle, à l’écoute et minutieuse. Le résultat est impeccable et réalisé avec beaucoup de soin. Je suis plus que ravie.\nMerci pour ton excellent travail !"},
    {"nom": "Lyna-Inès H.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocL30b0NAbwRTjAuar1_PSHYmye7QmeIGeEniG3MZKBITzO0Vw=w96-h96-p-rp-mo-br100", "texte": "Laura est adorable et son travail est magnifique ! Elle est très à l’écoute, douce et ponctuelle, trop fan de mes ongles !"},
    {"nom": "Camille U.", "note": 5, "photo": "https://lh3.googleusercontent.com/a-/ALV-UjWZZ6i-XihfBW8GYshNcD0YrM-rQDybmZnZBJZkna_itcJSs9VI=w96-h96-p-rp-mo-br100", "texte": "Première fois chez l’atelier de Laura - très satisfaite de la manucure et pose Chablon baby boomer. Très bon travail soigné, Laura est vraiment très avenante je recommande ++"},
    {"nom": "Noemie L.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocLww8cQD099t_flUeS-P1JoqQ41yNgBUuNhp9_It9BR8M1Hug=w96-h96-p-rp-mo-br100", "texte": "Très satisfaite de mes rendez-vous chez Laura, c’est de loin la meilleure !\nFoncez les yeux fermés !\nProfessionnelle, douce, à l’écoute et de bons conseils ! Tout était parfait encore merci !"},
    {"nom": "Carla F.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocJFUjBLD3ATYDCvp-gcE7m16lCp-bbhum_sKLSb_vmv6CKigw=w96-h96-p-rp-mo-br100", "texte": "Je recommande a 100% !!! Laura est très professionnel et ponctuel, elle fait un travail au top, je suis fan de mes ongles 🤩"},
    {"nom": "Clara F.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocIPxspHLYgvnak_XN-P7cK5nm-UhbCWp3ojM_KvJqV3h0MdkA=w96-h96-p-rp-mo-br100", "texte": "Je recommande à 100% ! Laura est très douce et professionnelle c’est un plaisir à chaque pose, vous ne serez pas déçues !"},
    {"nom": "Olivia L.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocI249aN99Rf1w6Z5ZcBjw34E1igaPZxHGYFxDqkULN8Wf-hpg=w96-h96-p-rp-mo-br100", "texte": "Je vous la recommande vivement. Elle est, à chaque fois, très à l'écoute de mes différents souhaits. Je suis très satisfaite du résultat obtenu à chaque fois. L'essayer c'est l'adopter!"},
    {"nom": "Celine B.", "note": 5, "photo": "https://lh3.googleusercontent.com/a/ACg8ocIEvmw6oresRbR8bh_iAMfZ-QzIqfbqqbBG33lubYWRPoSX2A=w96-h96-p-rp-mo-br100", "texte": "Très bon accueil, une très grande expérience\nTrès à l’écoute\nÀ recommander"},
    {"nom": "Nayyar I.", "note": 5, "photo": "https://lh3.googleusercontent.com/a-/ALV-UjXkontPhBpZigIQyRGEQRIFHKbup31bz-U7ImKL9iMl5ewfNB6w=w96-h96-p-rp-mo-ba12-br100", "texte": "Excellente prothésiste compétente et disponible !\nEncore merci !"}
  ];

  var bande = document.querySelector("[data-avis]");
  var piste = document.querySelector("[data-avis-piste]");
  if (!bande || !piste) return;

  function carte(a, cache) {
    var el = document.createElement("article");
    el.className = "avis__carte";
    if (cache) el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<header class="avis__auteur"><span class="avis__avatar" aria-hidden="true"></span>' +
      '<span class="avis__qui"><strong></strong><small>Avis Google</small></span><span class="avis__g avis__g--petit" aria-hidden="true"><img src="assets/avis/google-g.png" alt="" width="18" height="18" draggable="false"></span></header>' +
      '<span class="etoiles" style="--note: ' + a.note + '" role="img" aria-label="' + a.note + ' sur 5"></span><p></p>';
    el.querySelector("strong").textContent = a.nom;
    var avatar = el.querySelector(".avis__avatar");
    avatar.textContent = a.nom.charAt(0).toUpperCase();
    if (a.photo) {
      /* La photo se pose par-dessus l'initiale ; si elle ne charge pas, on la retire */
      var img = document.createElement("img");
      img.alt = ""; img.decoding = "async"; img.referrerPolicy = "no-referrer"; img.draggable = false;
      img.onerror = function () { img.remove(); };
      img.src = a.photo;
      avatar.appendChild(img);
    }
    el.querySelector("p").textContent = a.texte;
    return el;
  }
  AVIS.forEach(function (a) { piste.appendChild(carte(a, false)); });

  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduit) { bande.classList.add("avis__bande--manuel"); return; }

  /* On double les cartes pour que la boucle soit sans couture */
  AVIS.forEach(function (a) { piste.appendChild(carte(a, true)); });

  var x = 0, sens = -1, vitesse = 45; /* pixels par seconde */
  var glisse = false, x0 = 0, p0 = 0, dernierX = 0, dernierSens = 0, visible = true, t0 = 0;

  function boucle() { return piste.scrollWidth / 2; }
  function poser() {
    var l = boucle();
    if (l > 0) { x = x % l; if (x > 0) x -= l; }
    piste.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
  }
  function image(t) {
    var dt = Math.min((t - (t0 || t)) / 1000, 0.05); t0 = t;
    if (!glisse && visible) { x += sens * vitesse * dt; poser(); }
    requestAnimationFrame(image);
  }
  requestAnimationFrame(image);

  bande.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    glisse = true; p0 = e.clientX; x0 = x; dernierX = e.clientX; dernierSens = 0;
    bande.classList.add("glisse");
    bande.setPointerCapture(e.pointerId);
  });
  bande.addEventListener("pointermove", function (e) {
    if (!glisse) return;
    if (e.clientX !== dernierX) dernierSens = e.clientX > dernierX ? 1 : -1;
    dernierX = e.clientX;
    x = x0 + (e.clientX - p0); poser();
  });
  function lacher(e) {
    if (!glisse) return;
    glisse = false; bande.classList.remove("glisse");
    /* le défilement repart dans le sens du glissement */
    if (Math.abs(e.clientX - p0) > 8 && dernierSens) sens = dernierSens;
  }
  bande.addEventListener("pointerup", lacher);
  bande.addEventListener("pointercancel", lacher);

  /* Clavier : flèches gauche / droite */
  bande.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    sens = e.key === "ArrowRight" ? -1 : 1; x += sens * 120; poser(); e.preventDefault();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(bande);
  }
})();
