/* Tomás Solutions — redesign concept */
(() => {
  "use strict";

  const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- nav state ---------- */
  const nav = document.getElementById("nav");
  const onScrollNav = () => nav.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  const setMenu = (open) => {
    burger.classList.toggle("is-open", open);
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- scroll reveals ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }),
    { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal, .reveal-lines").forEach((el) => io.observe(el));

  /* ---------- stat count-up ---------- */
  const fmt = new Intl.NumberFormat("es-ES");
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const el = e.target;
      const target = +el.dataset.count;
      if (prefersReduced) { el.textContent = fmt.format(target); return; }
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt.format(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll(".count").forEach((el) => countIO.observe(el));

  /* ---------- hero blueprint articulation on scroll ----------
     Backrest reclines, headrest tilts, footrest lifts, linkage flexes.
     Progress = how far the hero has been scrolled through.       */
  const backrest = document.getElementById("backrest");
  const headrest = document.getElementById("headrest");
  const footrest = document.getElementById("footrest");
  const bpAngle = document.getElementById("bpAngle");

  const setPivot = (el, deg, cx, cy) => {
    el.setAttribute("transform", `rotate(${deg} ${cx} ${cy})`);
  };

  let raf = null;
  const articulate = () => {
    raf = null;
    const p = Math.min(Math.max(scrollY / (innerHeight * 0.9), 0), 1);
    // ease the progress so the motion feels mechanical, not linear
    const e = p * p * (3 - 2 * p); // smoothstep
    setPivot(backrest, 24 * e, 410, 352);          // recline up to 24°
    setPivot(headrest, -16 * e, 438, 170);         // headrest tips forward
    setPivot(footrest, -58 * e, 140, 360);         // footrest swings up
    if (bpAngle) bpAngle.textContent = `θ ${(96 + 24 * e).toFixed(1)}°`;
  };
  if (!prefersReduced && backrest) {
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(articulate); }, { passive: true });
    articulate();
  }

  /* ---------- i18n ES / EN ---------- */
  const dict = {
    en: {
      nav_company: "Company",
      nav_products: "Products",
      nav_process: "How we work",
      nav_contact: "Contact",
      nav_catalog: "Catalogue",
      hero_kicker: "Yecla · Murcia · Spain — from the heart of furniture country",
      hero_t1: "Invisible",
      hero_t2: "engineering.",
      hero_t3: "Absolute",
      hero_t4: "comfort.",
      hero_sub: "Fittings, mechanisms and solutions for upholstered furniture and rest. Every sofa that reclines, every bed that lifts, hides parts that must work millions of times. We supply them.",
      hero_cta1: "See products",
      hero_cta2: "Talk to a technician",
      bp_caption: "Fig. 01 — Recliner mechanism · scroll to articulate",
      about_label: "01 — The company",
      about_s1: "From a neighbourhood hardware store",
      about_s2: "to the technical partner of",
      about_s3: "Spanish upholstered furniture.",
      about_p1: "What began as Ferretería Tomás — a small domestic hardware and DIY shop — grew through dedication, persistence and ingenuity into Tomás Solutions SL: a reference in solutions for upholstered furniture and home rest.",
      about_p2: "From Yecla (Murcia), the epicentre of furniture-making in Spain, we serve manufacturers, upholsterers and individuals with real stock, technical advice and an ever-evolving catalogue: mechanisms, fittings, legs and supplies selected piece by piece.",
      stat1: "of facilities in Yecla: warehouse, shop and offices",
      stat2: "product families for upholstery and rest",
      stat3: "obsession: every mechanism working, always",
      prod_label: "02 — Products",
      prod_title: "Eight families.<br>One single standard.",
      prod_intro: "Everything a sofa, an armchair or a bed needs on the inside to perform on the outside.",
      c1_t: "Recliner Mechanisms",
      c1_p: "Manual and electric. Smooth opening, safe closing and thousands of guaranteed cycles.",
      c2_t: "Headrest Mechanisms",
      c2_p: "Multi-position and ergonomic: the neck always supported, at the exact angle.",
      c3_t: "Sofa-Bed Systems",
      c3_p: "From sofa to bed in one gesture. Robust, silent folding structures.",
      c4_t: "Legs & Feet",
      c4_p: "Metal, wood and ABS. The detail that signs the design of every piece.",
      c5_t: "Furniture Fittings",
      c5_p: "Joints, anchors and connectors that stay unseen — which is why they can never fail.",
      c6_t: "Lift Tables",
      c6_p: "Lifting systems for coffee tables that become a desk or a dining table.",
      c7_t: "Upholstery Supplies",
      c7_p: "Staples, tools, adhesives and consumables for the upholsterer's workshop.",
      c8_t: "Rest & Bedding",
      c8_p: "Fittings and structures for bed bases and beds: the foundation of good sleep.",
      proc_label: "03 — How we work",
      proc_title: "From the drawing<br>to the production line.",
      s1_t: "We listen to the project",
      s1_p: "Manufacturer, upholsterer or individual: we understand what your furniture must do before proposing a part.",
      s2_t: "We propose the solution",
      s2_p: "Real technical advice: the right mechanism, fitting or leg, with samples and price alternatives.",
      s3_t: "We deliver from stock",
      s3_p: "Over 4,500 m² of warehouse in Yecla so your production line never stops.",
      s4_t: "We stay with you after",
      s4_p: "Assembly videos, spare parts and after-sales care. A mechanism is bought once; service, forever.",
      cta_t1: "The full catalogue,",
      cta_t2: "piece by piece.",
      cta_p: "Legs, mechanisms, fittings and solutions for sofas, armchairs and rest — with data sheets and videos for every system.",
      cta_btn: "Download catalogue",
      con_label: "04 — Contact",
      con_title: "Let's talk about<br>your next piece.",
      con_p: "Physical shop, serving professionals and individuals. Come see us or call — someone who knows the product will answer.",
      con_addr_k: "Address",
      con_tel_k: "Phone",
      con_mail_k: "Email",
      con_web_k: "Current site",
      foot_tag: "Fittings, mechanisms and solutions for upholstered furniture and rest.",
      foot_note: "Website redesign concept",
    },
    es: {}, // filled from the DOM on first run
  };

  const i18nEls = document.querySelectorAll("[data-i18n]");
  i18nEls.forEach((el) => { dict.es[el.dataset.i18n] = el.innerHTML; });

  let lang = "es";
  const applyLang = (next) => {
    lang = next;
    document.documentElement.lang = next;
    i18nEls.forEach((el) => {
      const val = dict[next][el.dataset.i18n];
      if (val != null) el.innerHTML = val;
    });
    document.querySelectorAll(".lang-toggle__opt").forEach((o) =>
      o.classList.toggle("is-active", o.dataset.lang === next)
    );
  };
  document.getElementById("langToggle").addEventListener("click", () =>
    applyLang(lang === "es" ? "en" : "es")
  );
})();
