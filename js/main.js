/* =========================================================
   SUNNY STUDIO — interactions (vanilla JS)
   ========================================================= */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Année du footer ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Nav : réduction au scroll ---------- */
  const nav = document.querySelector("[data-nav]");
  const onScrollNav = () => {
    if (!nav) return;
    if (window.scrollY > 24) nav.setAttribute("data-shrink", "");
    else nav.removeAttribute("data-shrink");
  };
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ---------- Menu mobile plein écran ---------- */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const setMenu = (open) => {
    if (!burger || !menu) return;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  if (burger && menu) {
    burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  }

  /* ---------- Révélations au scroll (Intersection Observer) ---------- */
  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("reveals-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Parallaxe multi-couche du hero ---------- */
  const gears = Array.from(document.querySelectorAll(".gear[data-parallax]"));
  if (gears.length && !reduceMotion && window.matchMedia("(min-width: 768px)").matches) {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      gears.forEach((g) => {
        const speed = parseFloat(g.getAttribute("data-parallax")) || 0;
        const rot = speed * 10;
        g.style.transform = `translate3d(0, ${y * speed}px, 0) rotate(${y * speed * 0.05 + rot * 0}deg)`;
      });
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => { if (!ticking) { window.requestAnimationFrame(update); ticking = true; } },
      { passive: true }
    );
    update();
  }

  /* ---------- Formulaire de contact (mailto, hébergement statique) ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if (!name || !email || !message) {
        if (status) status.textContent = "Merci de remplir tous les champs.";
        return;
      }
      const subject = encodeURIComponent(`Demande de devis — ${name}`);
      const body = encodeURIComponent(`Nom : ${name}\nEmail : ${email}\n\n${message}`);
      window.location.href = `mailto:emilie.chanetz@outlook.fr?subject=${subject}&body=${body}`;
      if (status) status.textContent = "Votre messagerie s'ouvre pour envoyer le message…";
    });
  }
})();
