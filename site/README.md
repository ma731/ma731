# Tomás Solutions — Website Redesign Concept

A ground-up visual redesign concept for [tomas-solutions.com](https://www.tomas-solutions.com) — supplier of fittings, mechanisms and solutions for upholstered furniture and rest, based in Yecla (Murcia), Spain.

## Design direction

**"Invisible engineering"** — the mechanisms inside a sofa are precision machinery nobody sees. The design celebrates that: an editorial, premium industrial aesthetic built on:

- **Ink + bone + brass** palette (dark charcoal, warm off-white, brass accent — the material language of hardware itself)
- **Fraunces** display serif for editorial headlines, **Space Mono** for technical/engineering labels, **Inter** for body text
- **Signature hero moment:** an animated technical blueprint of a recliner mechanism, drawn in on load, that *articulates as you scroll* (backrest reclines, headrest tilts, footrest lifts, live angle readout)
- Film-grain texture, blueprint grids, staggered line reveals, count-up stats, product-category marquee
- Full **ES / EN** language toggle (no reload, no dependencies)
- Fully responsive, `prefers-reduced-motion` respected, zero frameworks — one HTML, one CSS, one JS file

## Run it

Just open `index.html` in a browser — no build step, no dependencies.
To publish: enable GitHub Pages on this folder, or drop the three files on any static host.

## Structure

```
site/
├── index.html   — markup + inline SVG blueprint & icons
├── styles.css   — design system + responsive + reduced-motion
└── script.js    — scroll articulation, reveals, count-ups, ES/EN i18n
```

---
*Unofficial redesign concept. Content (company history, product families, contact details) is based on public information from the current site; brand belongs to Tomás Solutions SL.*
