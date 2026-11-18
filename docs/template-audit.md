# Template audit

Inspected 17 November 2026. The three ZIP archives are unpacked under `templates/` for reference only. The app does not import from these archives or ship their demo assets.

| Archive and source path | Observed interaction / pattern | Original implementation in this portfolio |
|---|---|---|
| `designer-portfolio-template-with-stickers-v1.zip` — `sticker-hello-portfolio/components/sticker-hello-portfolio/sticker-hello-portfolio.tsx` (`.sh-ch`, `.sh-row`, `.sh-art-in`, `.sh-cursor`; lines ~352–404, reduced-motion rule ~519) | Staggered large type; ruled editorial project rows; small scroll-relative artwork drift; image-bound hover cue; reduced-motion CSS. | Use clipped word/line reveals, quiet ruled labels, a small hover/tap affordance and low-distance image reveal. Omit sticker play, cartoon portrait, fake designer bio and cursor-only navigation. No code or media copied. README identifies the component as MIT licensed. |
| `designer-cv-portfolio-template-v1.zip` — `marginalia-portfolio-template/components/marginalia-portfolio-template/marginalia-portfolio-template.tsx` (GSAP setup ~982–987; match-media/ScrollTrigger and cover timelines ~2201 onward) | GSAP scoped setup; intro timeline; scroll-scrubbed cover exit; project staging; reduced-motion branch; responsive motion behavior. | Use one short GSAP hero entrance and a restrained project-scene reveal with cleanup, native scroll, and a reduced-motion static state. Avoid pinned CV sheets, the 3D phone pile, handwriting, fictional CV/metrics and MorphSVG dependency. README identifies the component as MIT licensed. No code or media copied. |
| `michael-portfolio-website-template-v1.zip` — `michael/src/components/Works.astro`, `michael/src/styles/global.css` (sticky intro around `.works__intro-sticky`, image/card styles around `.works__card`), and `michael/src/pages/works/[slug].astro` | Sticky work-section introduction; large project media; image clipping and carefully paced case-study composition. | Use an offset, generously sized flagship scene and a clipped media reveal in a native-scroll section. Avoid the demo's browser frame, project photos, testimonials, services, placeholder case-study copy, and source redistribution. The archive marks Michael as paid/Weblisy-terms software; its `LICENSE` separately warns about third-party image, font and icon terms. No source or media copied. |

## Reuse and rights

- The first two archives state MIT licensing in their READMEs. The original archives remain here only as development references.
- Michael's source is governed by Weblisy terms; its demo images, Albert Sans package and Remix icons have separate provider terms. None are used by this portfolio.
- The implementation is original Next.js/React/CSS/GSAP code. It takes high-level interaction ideas only.
- The prototype requests Instrument Serif, Manrope and IBM Plex Mono from Google Fonts, with local system fallbacks. Self-hosting can replace the stylesheet link before production if desired.

## Prototype motion decisions

- Headline words enter from a clipped mask once, with the content present without JavaScript.
- The UD Camera scene opens with a restrained mask and a small media offset; it remains a normal link/section on touch and keyboard.
- Theme changes use CSS token transitions and persisted light/dark choice, without a blocking overlay.
- `prefers-reduced-motion` removes entrance, parallax and smooth-scroll motion.
- There is no scroll hijacking, custom cursor, fabricated result, or template imagery.
