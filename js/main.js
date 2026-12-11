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

  /* ---------- Quiz interactif « ce qu'il vous faut » ---------- */
  const quiz = document.getElementById("quiz");
  if (quiz) {
    const steps = Array.from(quiz.querySelectorAll(".quiz__step"));
    const progress = document.getElementById("quiz-progress");
    const answers = {};
    let reco = "mensuel";
    let current = 0;

    const RECOS = {
      oneshot: { name: "Shooting One Shot — 250 €", note: "Parfait pour un premier coup d'éclat : on capte, vous brillez." },
      mensuel: { name: "Contenu Mensuel — 490 €/mois", note: "Le bon rythme pour exister sur les réseaux sans y penser." },
      clemain: { name: "Clé en Main — 690 €/mois", note: "Vous vous concentrez sur votre métier, on s'occupe de tout le reste." },
    };

    const show = (i) => {
      steps.forEach((s, idx) => {
        s.hidden = idx !== i;
        s.classList.toggle("is-active", idx === i);
      });
      current = i;
      if (progress) progress.style.width = Math.round(((i + 1) / steps.length) * 100) + "%";
      const focusTarget = steps[i].querySelector(".quiz__opt, input, .quiz__q, legend");
      if (focusTarget && i > 0) { try { focusTarget.focus({ preventScroll: true }); } catch (e) {} }
      if (i === steps.length - 1) fillResult();
    };

    const fillResult = () => {
      const r = RECOS[reco] || RECOS.mensuel;
      const resEl = document.getElementById("quiz-result");
      const noteEl = document.getElementById("quiz-note");
      if (resEl) resEl.textContent = r.name;
      if (noteEl) noteEl.textContent = r.note;
    };

    quiz.querySelectorAll(".quiz__opt").forEach((opt) => {
      opt.addEventListener("click", () => {
        const step = opt.closest(".quiz__step");
        const key = step.getAttribute("data-key");
        if (key) answers[key] = opt.getAttribute("data-value");
        if (opt.hasAttribute("data-reco")) reco = opt.getAttribute("data-reco");
        if (current < steps.length - 1) show(current + 1);
      });
    });

    quiz.querySelectorAll("[data-back]").forEach((b) =>
      b.addEventListener("click", () => show(Math.max(0, current - 1)))
    );
    quiz.querySelectorAll("[data-restart]").forEach((b) =>
      b.addEventListener("click", () => { Object.keys(answers).forEach((k) => delete answers[k]); reco = "mensuel"; show(0); })
    );

    const quizForm = document.getElementById("quiz-form");
    const quizStatus = document.getElementById("quiz-status");
    if (quizForm) {
      quizForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = quizForm.elements["name"].value.trim();
        const contact = quizForm.elements["contact"].value.trim();
        if (!name || !contact) {
          if (quizStatus) quizStatus.textContent = "Un prénom et un contact, et c'est parti !";
          return;
        }
        const r = RECOS[reco] || RECOS.mensuel;
        const lines = [
          "Demande de devis via le quiz Sunny Studio",
          "",
          "Secteur : " + (answers["Secteur"] || "—"),
          "Objectif : " + (answers["Objectif"] || "—"),
          "Envie : " + (answers["Envie"] || "—"),
          "Formule suggérée : " + r.name,
          "",
          "Prénom : " + name,
          "Contact : " + contact,
        ];
        const subject = encodeURIComponent("Devis Sunny Studio — " + name);
        const body = encodeURIComponent(lines.join("\n"));
        window.location.href = "mailto:emilie.chanetz@outlook.fr?subject=" + subject + "&body=" + body;
        if (quizStatus) quizStatus.textContent = "Votre messagerie s'ouvre pour envoyer la demande… à très vite ! 🌞";
      });
    }

    show(0);
  }
})();
