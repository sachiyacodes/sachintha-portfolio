# SACHINTHA WIJEKOON - PORTFOLIO BUILD MASTERPLAN

> **Historical design handoff.** The active implementation sequence, evidence rules, approval boundaries and current completion status are maintained in [docs/RECRUITER_REVIEW_IMPLEMENTATION_PLAN.md](docs/RECRUITER_REVIEW_IMPLEMENTATION_PLAN.md). Use this file as a design and motion reference; its original phase order and stop points have been superseded.

> **Historical Codex handoff (design reference only)**
> Version: 1.0 | Historical design and motion reference | Updated 18 November 2026
> Priority: **recruiter-impactful work → evidence → strong design & motion → polish**  
> Retained as visual-language and motion reference; do not treat its original first-task checkpoint as the current implementation instruction.

---

## 0. START HERE — EXACT INSTRUCTIONS TO CODEX

You are building a real, production-quality personal portfolio site for **Sachintha Wijekoon**, a Data Science & Business Analytics undergraduate at General Sir John Kotelawala Defence University who builds data/analytics products and practical software. This site is NOT a SaaS landing page, generic AI portfolio, sticker scrapbook, résumé wall, or fictional agency site.

**Primary objective:** Make an engineering or data/analytics recruiter see credible technical skill within 15–30 seconds through excellent **real project presentation**, elegant interaction design, and honest evidence.

**Non-negotiables**

1. **UD Camera POS & Inventory is a flagship case study** and appears prominently on the homepage, despite its private repository. Never hide or omit it because the code is private.
2. Work/projects are the most prominent content. Other interests, awards, extracurriculars and leadership are intentionally **low priority**.
3. Both **light and dark modes**, with an accessible theme control, system preference and saved preference. No first-render flash or hydration mismatch.
4. **Modern, editorial, personal, motion-led** design; restrained layout, excellent typography, generous space, expressive transitions. Nothing like a four-column SaaS feature grid.
5. **Scroll-driven storytelling**: less information on each viewport, details on case-study pages and deeper down. Motion must support content, not delay it.
6. Show actual project screenshots, UI footage, code and architecture produced by the author wherever permission allows. **No AI-fabricated screenshots, numbers, testimonials, awards, clients, production usage or product metrics.**
7. Respect proprietary/private project material. UD Camera must show only permission-cleared, anonymized assets and factual high-level descriptions; no source-code link unless approved.
8. Accessible keyboard interactions, touch-compatible alternatives, low-motion alternatives, mobile-first, SEO, fast loading.
9. Inspect the **three source templates in `templates/`** before implementing visual components; draw from their best patterns but create an original site. Don't ship their placeholder content or unauthorized third-party imagery.
10. Work in **small verified phases**, checking browser visuals, responsiveness, build, lint, and tests; leave no dead links or placeholder text visible in production.

**First Codex task:** Inspect the template archives and any locally available project repositories/assets, inventory what can be reused legally, create the application scaffolding and design tokens, then build a **working homepage visual prototype with functioning theme switch, hero, and ONE featured UD Camera project presentation**. Stop at this **visual approval checkpoint** before spending time building all pages. Provide screenshots of desktop light/dark and mobile. After approval continue through the phases below.

**Implementation order:** Phase 0 evidence/assets → Phase 1 design prototype → Phase 2 site skeleton and work index → Phase 3 case studies → Phase 4 advanced interactions → Phase 5 polish, tests & deployment. Avoid implementing everything in one blind pass.

---

## 1. THE ACTUAL DESIGN PROBLEM

The earlier concepts failed because they looked like product-landing-page templates: generic blue gradients, four matching dashboard cards, dense skills pills, excessive decorative elements, and too much content on one screen. The most promising direction was the **motion storyboard**: dramatic editorial type; projects that fill the viewport; dynamic staging; light-to-dark sweep.

**Final concept name: `FIELDNOTES / SW`** — a designerly, quietly technical *personal portfolio of built work*. It should feel like somebody carefully selected and explained a few serious things they built, with micro-details that reveal personality and engineering taste. Not a template gallery.

### Identity signals that make it a personal portfolio

- **Name is primary:** `Sachintha Wijekoon`, readable in the header and in the introductory copy. Use a restrained `SW.` mark, never corporate-brand it like an agency.
- Small personal framing labels: `Selected work / 2024–2026`, `Project 01`, `Notes on building`, `Built & documented by Sachintha`, `Data ↔ Software`.
- The work feels like **field notes and case studies** with project numbers, timelines, architectural diagrams, process details, and source evidence — not marketing cards.
- One quiet hand-drawn or technical annotation can be used to highlight *a real detail*, e.g., `data → decision → product`. Do not scatter stickers or random doodles.
- Delight comes from typography, deliberate asymmetry, object choreography and thoughtful hover/tap feedback, not glow, random orbiting spheres, fake terminal code, or irrelevant 3D.
- No fake headshot. If a real portrait is provided later, use it sparingly only on About; the work can carry the hero.

### Recruiter’s first 30 seconds

1. Recognize who the person is and the work domain.
2. See a clear **primary project** (UD Camera) with polished imagery and an authentic one-line problem statement.
3. See credible technical breadth through CommerceLab / RetailPulse / Touchline / LanDrop.
4. Find GitHub, résumé if available, and contact immediately.
5. Click a project and find *problem → solution → technical decisions → honest evidence*.

### Design filter (reject if any answer is NO)

- Would the section make sense **only** for Sachintha and his work?
- Can it be understood in 3–5 seconds without reading paragraphs?
- Is there a real artifact behind the claim?
- Does the motion clarify the story rather than call attention to itself?
- Is it as good in dark mode, mobile, and reduced motion?

---

## 2. REFERENCE SOURCE CODE — EXACT TEMPLATE MAPPING

The handoff bundle includes the **original archives**, not flattened screenshots. Unpack in a temporary reference folder; keep the production site independent.

| Source archive | Verified contents | Extract design/motion ideas | Avoid |
|---|---|---|---|
| `designer-portfolio-template-with-stickers-v1.zip` | React + TypeScript; main `sticker-hello-portfolio/components/sticker-hello-portfolio/sticker-hello-portfolio.tsx` (~2,181 lines); MIT | Large kinetic headline (`.sh-ch`), custom project-hover cursor (`.sh-cursor`), scroll-relative artwork parallax (`.sh-art-in`), editorial ruled project rows (`.sh-row`), case-study navigation, reduced-motion patterns | Literal stickers, toy-like sticker play area, cartoon portrait, prefilled designer biography |
| `designer-cv-portfolio-template-v1.zip` | React + TypeScript + GSAP; main `marginalia-portfolio-template/components/marginalia-portfolio-template/marginalia-portfolio-template.tsx`; MIT | ScrollTrigger timelines, carefully drawn underline on key words, entrance choreography, page/sheet reveals, layered project compositions, case-study visual pacing | Nine-page CV metaphor, too many annotations, huge animated phone piles, demo projects and photos |
| `michael-portfolio-website-template-v1.zip` | Astro 7; `michael/src/components/Works.astro`, `michael/src/styles/global.css`, `michael/src/pages/works/[slug].astro` | Sticky project-section intro, generous gallery scale, decisive typography, case-study route composition, image clipping, precise spacing and polish | Wholesale Astro source copy into Next.js; original demo images, placeholder cases, unnecessary reviews/services |

**IP / licensing:** The first two source archives describe their code as MIT-licensed. **Michael is a paid template** with Weblisy terms (see `michael/AGENTS.md`) and demo media/font/icon terms in `michael/LICENSE`; the archive's availability does NOT automatically authorize republishing those assets. Prefer original implementation inspired by motion/layout principles, not distribution of Michael source or its demo images. Preserve third-party notices if adapting any licensed code. Do not copy vendor-specific marketing copy. The concept GIF in `reference/` is inspiration only and includes fabricated UI elements; do not publish its fictional metrics.

### Concrete patterns to implement originally

- **Template 1:** attractive headline and project cover transformations without the sticker UI.
- **Template 2:** precise, scroll-synchronized timeline sequencing without turning everything into a scroll-jacked presentation.
- **Template 3:** beautifully spaced work gallery and dedicated case-study pages. Keep the native-browser-scroll experience.

**Implementation constraint:** The main site is Next.js (below). Re-create/re-factor patterns in native React + GSAP with isolated client components. Do not drop huge unmaintainable template files directly into the site.

---

## 3. BRAND / VISUAL SYSTEM — REFINED & EXPERIMENTAL, NOT COOKIE-CUTTER

### Visual personality

`calm` · `precise` · `curious` · `confident` · `human` · `technical`.

### Composition

- Editorial **display serif + clean technical sans + small mono captions**; let type create the drama.
- Large scale: desktop hero headline `clamp(3.5rem, 7.5vw, 8rem)` but carefully fit real text; high-impact negative space.
- On desktop, primary project scenes are **full-bleed or offset, not same-size cards**. Alternate asymmetry: title left/image right, then image left/title right, then an intentionally different third scene.
- Desktop 12-column layout, max-width ~1480 px, side margins ~5–7vw. Mobile 4-column layout, 20–24 px gutters.
- Subtle 1px rules and tiny chapter numbers. Avoid excessive rounded corners, drop shadows, glassmorphism and gradient blobs.
- The home screen has **only the hero headline, one sentence, two links and a subtle cue**; project details are introduced as the user scrolls.
- Screenshots must remain legible. No distorted dashboards, photographic scene mockups that obscure the real UI, or fake KPIs.
- The site’s visuals should not depend on generic icon collections or logo walls.

### Proposed typography (verify font licenses; use `next/font` or self-hosted licensed files)

- Display: **Instrument Serif**, regular/italic only where expressive.
- Body: **Manrope** or **Inter Tight**, 400/500/600.
- Labels/code: **IBM Plex Mono**, 400/500.
- Use at most 3 font families, ideally variable/subset to control weight. Keep code snippets as real text, never decorative illegible image text.

### Color — *starting tokens, subject to real visual review*

The user rejected generic black/white/blue, then rejected a dense olive/lavender/copper palette. Keep a **very limited, quiet base** and one expressive highlight. **Do not lock colors without the Phase 1 browser review.** Suggested first experiment:

| Token | Light | Dark | Usage |
|---|---|---|---|
| Background | `#F6F6F2` | `#121715` | Most of page; matte, no fake texture |
| Foreground | `#192320` | `#EDEEE9` | Typography; enforce accessible contrast |
| Surface | `#E8EBE6` | `#1C2420` | Image staging only |
| Muted | `#5C6962` | `#AEBBB1` | Supporting labels |
| Rule | `#CAD0C9` | `#364039` | Hairline separators |
| Accent | `#CD684F` | `#E9957E` | One expressive typographic word, arrow, cursor; not every button |
| Media tint | `#B9CECA` | `#6C8981` | Behind screenshot; not as a full-page gradient |

This palette is deliberately **provisional**. For first visual approval, build a tiny internal **theme-token comparison page** with two alternate accents: `#C58B41` (mineral ochre) and `#9C83B8` (smoky violet). Check both themes with actual browser screenshots, choose the strongest *based on composition and contrast*, then remove the palette playground from production. Do NOT produce three simultaneous competing color systems on the final site.

**Theme requirements:** CSS variables on `html[data-theme]` or `.dark`; `next-themes` with `system` default and local persistence; prevent flash; a keyboard-labeled control shows current/next state. Respect `prefers-reduced-motion`. A short masked/reveal sweep can animate theme change only when supported and appropriate; fallback is instant but graceful.

### Example visual grammar

- Header: `Sachintha Wijekoon` small at left; `Work / About / Contact` at right; theme switch clearly accessible. No unnecessary sticky CTA in the nav; résumé becomes a link when a valid PDF is available.
- Hero: e.g. **“I build systems that make data useful.”** + `Sachintha Wijekoon — data science, analytics & software.` Avoid claims like “award-winning”, “expert”, “senior”, “available for hire” unless accurate.
- A small animated line/arrow reveals a project preview from the edge of the hero, not a laptop floating in space.
- Work index: tiny `01 — SELECTED WORK`; big project-title editorial type; media becomes a cover with own restrained color/world.
- At contact: simple **“Have something worth building?”** and actionable email, not a fake form.

---

## 4. INFORMATION ARCHITECTURE — STORY FIRST

### Routes

```text
/                          — Home: kinetic intro → 3 standout project scenes → more work → brief about → contact
/work                      — All projects, scannable editorial index; optional All / Data / Engineering filter
/work/ud-camera            — flagship retail operations/full-stack case study
/work/commercelab          — analytics, ecommerce funnels, reproducibility
/work/touchline            — prediction research, chronological modeling, evaluation
/work/retailpulse          — retail data pipeline, warehouse, reporting
/work/landrop              — native Windows networking software
/work/kdu-academic-advisor — academic AI recommendation prototype; group attribution
/about                     — 1–2-screen personal story + capabilities + education, optional genuine photo
/contact                   — email + GitHub + LinkedIn; no form required
/404                       — clear, branded fallback
```

`Appointment Insight`: optional `/work/appointment-insight` **only after real repository or permitted project screenshots and authorship are confirmed**. Do not invent a demo URL. Add other repos later only if they improve the story.

### Home sequence / information density

| Scroll section | Visible content | Design role |
|---|---|---|
| 0. Header + hero | Name, 1 impactful headline, 1 sentence, `Explore work`, `GitHub`, theme control | Immediate identity, space, charm |
| 1. Work opening | `SELECTED WORK` + micro-description, then UD Camera large feature | Establish practical engineering first |
| 2. CommerceLab scene | One takeaway + full-width authentic data UI/diagram | Demonstrate analytics depth |
| 3. Touchline or RetailPulse scene | One takeaway + distinct technical visual | Show statistical/warehouse rigor |
| 4. More work | LanDrop, remaining projects as small editorial links with meaningful thumbnails | Reveal breadth without clutter |
| 5. About in 2–3 sentences | Education at KDU, data & software scope, 1 personal detail if genuine | Human context only after proof |
| 6. Contact | Email, LinkedIn, GitHub; resume if supplied | Conversion, simple and direct |

**There is no generic 20-item skills grid above the fold, no leadership carousel, no awards wall, no quote/testimonial section without real provenance.** Skills come naturally from case studies, with a compact index lower on `/about`.

### Project hierarchy

- **Flagship:** `UD Camera` — engineering/real-world operations, **private-source case study**.
- **Flagship:** `CommerceLab` — customer and product analytics; event funnels, cohorts, A/B demo.
- **Featured:** `Touchline` — model evaluation, uncertainty and reproducibility.
- **Featured:** `RetailPulse` — data pipelines, PostgreSQL warehouse and forecasts.
- **Supporting:** `LanDrop` — native Windows software, networking and reliability.
- **Additional:** `KDU Academic Advisor` — academic/group AI recommendation project, with collaborator attribution and caveats.
- **Conditional:** `Appointment Insight` — only after evidence review.

**Curate, don't dump.** All work may appear on `/work`, but homepage shows only a handful of carefully staged examples.

---

## 5. VERIFIED PROJECT EVIDENCE / CONTENT RULES

Research notes below were checked against the **connected GitHub repository READMEs** on 17 Nov 2026. Read current source/commits before final publication; README can be stale and repository content may change.

| Project | Source | Solid current pitch | Evidence and restrictions |
|---|---|---|---|
| **UD Camera POS & Inventory** | Private `sachiyacodes/ud-camera` | Inventory, billing, purchasing, customer and retail operations for a camera store, built in Next.js/TypeScript/PostgreSQL/Prisma | **No public GitHub link**. The private README still describes an earlier Phase-2 scaffold, while later local user work reports broader feature completion. **Audit current actual code first**; use approved screenshots with synthetic/anonymized data. No fabricated deployment/product metrics. |
| **CommerceLab** | https://github.com/sachiyacodes/CommerceLab | GA4-shaped ecommerce analytics with funnel, acquisition, retention, segmentation and statistical summaries in Streamlit/Python/SQL | README states bundled data **simulated**, not Google's public dataset. Optional BigQuery data requires credentials/billing. Synthetic A/B tab is educational, not a real causal experiment. Real project screenshot path `screenshots/dashboard.png` |
| **Touchline** | https://github.com/sachiyacodes/epl-match-outcome-predictor | Audited EPL historical prediction research with Next.js, FastAPI and scikit-learn; careful temporal evaluation | Historical probabilities, **not live betting advice**. README reports confirmation accuracy baseline 47.63%, challenger 47.11%; preserve methodology & caveats. Screenshot `docs/images/dashboard-desktop.png` |
| **RetailPulse** | https://github.com/sachiyacodes/retailpulse | Retail data pipeline, optional PostgreSQL star schema and analytical views, dashboard + time-aware forecasts | Default screenshots use **synthetic** data. README reports 14 analytics views and first published commit's hosted CI passing; verify current state. No real Power BI `.pbix` is confirmed. Screenshot `docs/dashboard-desktop.png` |
| **LanDrop** | https://github.com/sachiyacodes/LanDrop | Windows LAN transfer app with C#/WPF, socket streaming, discovery, folder transfer, compression, checksum and resumable flows | Current README calls v2.0.1-rc.1 a **prerelease**; hardware checks remain. Transfers are not end-to-end encrypted; **never claim cryptographic security**. Need actual UI capture from project or verified release screenshots |
| **KDU Academic Advisor** | https://github.com/sachiyacodes/kdu-academic-advisor | Group academic-recommendation prototype using rules, weighted scoring, interest matching, and optional decision-tree cross-check | README says educational prototype with illustrative curriculum/grading; **credit collaborators** and do not claim sole ownership. Live demo documented: https://magical-carson-gamma.vercel.app (verify working before publishing) |
| **Appointment Insight** | Local coursework / prior project materials; repo not identified in connected accessible list | No-show predictive modeling, clustering and association-rule analysis | Keep as draft unless actual code/screenshot/collaborator attribution is provided. |

**Repo owner:** https://github.com/sachiyacodes  
**Personal links:** https://www.linkedin.com/in/sachinthawijekoon/ · https://www.instagram.com/sa.chi.ya/ · `sachiyaonyt@gmail.com`  
**Education from provided LinkedIn export:** BSc Data Science & Business Analytics, KDU (started Nov 2024); St. Sylvester's College. Avoid inventing graduation year, grades, employment, age, verified internship, or awards.

### Ud Camera: dedicated case study composition

1. **Full viewport hero:** `UD Camera` + `A retail operations system built around real workflows.` Large **permission-cleared actual UI** preview, not stock camera photography alone.
2. **Context:** Retail operations: catalog, SKU/barcode, inventory, POS billing, purchasing; label company relationship accurately (confirm actual production use before saying “deployed” or “used daily”).
3. **What I built:** Explain audited modules: product creation/stock, invoice numbering, invoice-item snapshots, purchasing and supplier handling, reports, access control, audit history, FIFO/stock batches **only if current code proves them**. Avoid lengthy feature list on home.
4. **Architecture diagram:** Browser → Next.js app/API → Prisma → PostgreSQL/Supabase, authentication and document generation as actually implemented. Be rigorous about actual auth provider/version; early README mentions Supabase Auth, later planning notes mention NextAuth—**Codex must confirm**.
5. **Decisions/trade-offs:** e.g., stable invoice snapshots, SKU uniqueness, inventory adjustment integrity, audit logs, transactional writes, cost tracking **if demonstrable**.
6. **Screens:** 3–5 sanitized captures: inventory, POS/invoice, purchasing, reporting, and optional schema diagram; blur/redact private details, use seeded fake merchant/customer records.
7. **Evidence:** small list with what can be verified publicly (screenshots/demo/technical description), plus “Source private”. If permission permits a public demo, show it; otherwise no dummy `Demo` button.
8. **Role:** document exactly what Sachintha personally built; disclose collaborators if relevant. Do not use confidential client names/prices unless approved.
9. **Lessons/next steps:** 2–4 short honest insights; mention any unfinished module such as returns/credit notes only if current status confirms.

### CommerceLab case-study proof

- Problem: ecommerce event streams are difficult to convert into decision-ready insights.
- Build: validation → normalized GA4-shaped events → funnel, acquisition, retention, RFM and product analyses → Streamlit UI.
- Show real funnel visualization and one SQL query; explain the query and limitations in natural language.
- Highlight synthetic demo data and optional real-data BigQuery ingestion, correctly labeled.
- Test/CI and reproducibility evidence. Don't show fictional improvements.

### Touchline case-study proof

- Story: predicting a match is less important than evaluating the forecast honestly.
- Show time-split protocol, baseline-vs-challenger comparison, calibration, data provenance and what **didn't** improve.
- Use the verified model report if showcasing metrics; label historical study. No gambling framing.

### RetailPulse case-study proof

- Story: raw retail transactions → trusted warehouse → analysis → cautious forecasts.
- Pipeline lineage diagram; star schema; actual dashboard; data quality checks; backtesting and holdout.
- Clearly say synthetic demo, optional external/UCI data, and no verified native `.pbix` if relevant.

### LanDrop case-study proof

- Story: transfer between devices over a local network, without cloud.
- Show Windows app screenshots; architecture of discovery/streaming/chunking, constrained receive handling, pause/resume and testing.
- Honest security label: trusted LAN, plaintext traffic, prerelease hardware-test status.

### All case-study pages use this information architecture

```text
[Project number + title + one-line purpose + year/status + Role]
[Large authentic screenshot, video loop or diagram]
[01 Problem: who/what/why, 2-3 sentences]
[02 My contribution: what I actually did, with teammates credited]
[03 System: 1 clean diagram or short technical narrative]
[04 Key decisions: 2-4 concise decisions, expandable details optional]
[05 Evidence: screenshots, actual code snippets, methods, tests, documented results]
[06 Limitations / lessons / what I'd improve]
[Links: repo, live demo or release *only if real*]
[Next / previous project navigation]
```

Keep body text width ~65–75 characters. Max ~2–3 primary insights per screen. Long technical details may expand on demand; never hide essential content behind hover only. Avoid fake testimonial boxes and arbitrary percentage counters.

---

## 6. MOTION DESIGN — DEFINE WHAT MOVES, WHEN, AND WHY

**Signature motions (build these well; don't animate every element):**

### M01 — kinetic hero headline

- Load: top navigation fades in gently; headline **line reveals** with a clipped mask and staggered words; single expressive italic word gets a fine animated underline.
- Timing: ~0.75–1.2 seconds total. Initial text remains accessible in DOM and visible when JS fails.
- Scroll: hero headline lifts/scales modestly, an authentic **UD Camera interface crop** emerges from below/side, then the Work chapter takes over; no huge fake laptop floating over gradients.
- Reduced motion: instant text + static artwork; no movement needed to read.

### M02 — flagship project scene / scroll choreography

- Desktop: project number and headline form a **sticky editorial rail** while real screenshot/case image enters the frame; image masks open and the caption is revealed. Each project feels like a page in a visual story.
- When scrolling from UD Camera to CommerceLab, **media and typography trade places** with a restrained overlap/parallax; no full-screen blank transitions.
- Use ScrollTrigger with real document scrolling. Pin **only one short flagship segment** at most (~100–180vh scene), and then release; do not make the entire portfolio hijack scroll. Mobile defaults to unpinned vertical sections.
- No large zoom that makes actual UI illegible. Pause/reverse cleanly on navigation and route change.

### M03 — theme switching

- Theme icon is a clear focusable button with `aria-label` and system default.
- On supported devices and when reduced-motion is **off**, a 350–550ms masked/radial reveal can sweep from the toggle; ensure both page and images don't flash or misrender; use CSS transitions as fallback.
- On reduced motion or unsupported APIs, instantly apply tokens with no blocking overlay.

### M04 — project hover/tap affordance

- Hover-capable fine pointer: project screenshot translates 4–10px/rotates **≤2 degrees**, under 250ms; restrained custom circular `View case ↗` cursor follows pointer within image bounds only.
- On touch: never depend on cursor/hover to indicate links; show a visible text `Open case study ↗` button. Respect keyboard `:focus-visible`.
- Project title and index remain readable independent of media animation.

### M05 — section transitions and navigation

- A single SVG line annotation may draw across a meaningful system diagram.
- Section reveals use opacity + 12–24px translation; stagger 80–120ms, not dramatic bounce.
- Internal route transitions may share a project image with GSAP Flip or browser View Transitions **only if reliable**; ordinary navigation must work first.
- Back/forward buttons must return quickly with correct scroll and no retained pinned spacer artifacts.

### M06 — useful tiny details

- Text-link underline slides from left-to-right; arrow moves 3–5px.
- Header becomes a light border-backed bar when scrolling, but never covers meaningful screen real estate.
- Progress indicator may show chapter `01 / 06` (project count), but remove if redundant.
- Optional easter egg: one little motion response in personal signature (e.g. dot or slash rotates on hover), not a toy app.

### Technical motion implementation

- Use `gsap` + `@gsap/react` `useGSAP()` with scoped selectors and cleanup; register `ScrollTrigger` **client-side**. Use `SplitText` only if it enhances readable headings and is licensed/available through the installed package; revert on unmount and layout changes. GSAP docs: https://gsap.com/docs/v3/Plugins/ScrollTrigger/ and https://gsap.com/docs/v3/Plugins/SplitText/.
- Avoid ScrollTrigger initialization on the server, memory leaks, and duplicate triggers in React strict mode. Clear scope on route/unmount; refresh after media load when necessary.
- Prefer CSS transforms/opacity to layout-triggering animations; limit `will-change` to actively animating elements.
- Avoid default smooth-scroll wrappers; use native scrolling at MVP. Add Lenis later **only** if it measurably improves feel and keyboard/touch/history work stays correct.
- No autoplay with sound; no CPU-intensive WebGL dependency unless justified by actual evidence. Provide pause/reduced-motion for decorative loops.

### Motion acceptance tests

- Reduced motion visibly disables large transitions without hiding content.
- Keyboard-only navigation never requires hovering to reveal a project link.
- Theme can switch mid-scroll without glitching pin positions.
- Mobile Safari/Chrome scroll does not jump, lock, or jitter; anchored links land below the header.
- No layout shifts when project images load; animation cleanup passes route-change test.
- Scroll fast down/up several times; visual state should remain deterministic.

---

## 7. ENGINEERING STACK & ARCHITECTURE

Recommended because the user already builds Next.js/TypeScript projects and will work in **Codex desktop on Windows**.

| Layer | Choice | Rationale |
|---|---|---|
| App | **Next.js 16 App Router** + React + TypeScript (strict) | Familiar, deployable, SEO-friendly; validate versions supported on build machine |
| Styling | **Tailwind CSS v4** + a disciplined `globals.css` token system | Fast composition; avoid utility soup for complex motion |
| Motion | **GSAP + `@gsap/react` + ScrollTrigger** | Existing template motion patterns; fine-grained sequences |
| Theme | **next-themes** + CSS tokens | System/light/dark, persisted preference; guard hydration |
| Content | Typed `src/data/projects.ts` and small MDX (optional) | Fast local content; no CMS, database or API required |
| Media | Next `Image` / optimized static WebP/AVIF, selectively video | Excellent rendering + real project proof |
| Icons | Tiny inline SVG set or Lucide selectively | Minimize noise and bundle |
| Testing | Vitest + Testing Library; Playwright e2e | Component logic, navigation, themes, screenshots, reduced-motion checks |
| Quality | ESLint, TypeScript, Lighthouse, axe/Playwright a11y checks | Professional production gates |
| Hosting | Vercel (or comparable Next-compatible host) | Simple preview deployments and release workflow |

**Do not create** a backend, user accounts, database, contact-form API, paid SaaS analytics, or content-management system for a simple portfolio. Core content should ship as static/SSR pages. Bundle motion only into interactive components to keep pages lightweight.

### Suggested directory tree

```text
portfolio/
├── PORTFOLIO_IMPLEMENTATION_PLAN.md
├── README.md
├── AGENTS.md                       # concise project rules derived from this plan
├── public/
│   ├── images/
│   │   ├── ud-camera/              # APPROVED and anonymized only
│   │   ├── commercelab/
│   │   ├── touchline/
│   │   ├── retailpulse/
│   │   ├── landrop/
│   │   └── academic-advisor/
│   ├── resume/                     # populate ONLY once actual CV is available
│   └── og/                         # real OpenGraph asset
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx
│   │   ├── work/page.tsx
│   │   ├── work/[slug]/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/ (SiteHeader, Footer, ThemeToggle)
│   │   ├── motion/ (KineticHeadline, Reveal, PinnedProjectScene, MotionProvider)
│   │   ├── work/ (ProjectScene, WorkIndex, CaseStudyLayout, EvidenceBlock)
│   │   └── ui/ (TextLink, SectionLabel, Container)
│   ├── data/
│   │   ├── profile.ts
│   │   └── projects.ts
│   ├── lib/ (motion, theme, links, metadata)
│   └── types/
├── tests/ (components, data contract, SEO links)
├── e2e/ (navigation, theme, mobile, accessibility, reduced-motion)
├── docs/ (screenshots, project-evidence, design-decisions, deployment)
└── .github/workflows/ci.yml
```

### Type-safe project model

```ts
export type Project = {
  slug: string;
  order: number;
  title: string;
  category: 'Full-stack' | 'Analytics' | 'Machine learning' | 'Desktop software';
  subtitle: string;             // honest one-line value statement
  yearLabel?: string;           // omit if unknown
  roleLabel?: string;           // exact authorship, especially group projects
  technologies: string[];
  cover: { src: string; alt: string; approved: boolean } | null;
  gallery: { src: string; alt: string; caption: string; approved: boolean }[];
  repositoryUrl?: string;       // OMIT for private UD Camera
  liveUrl?: string;             // OMIT until verified
  downloadUrl?: string;         // OMIT until verified
  repositoryVisibility: 'public' | 'private' | 'unavailable';
  dataProvenance?: string;      // synthetic / public / private, etc.
  limitations: string[];
  featured: boolean;
};
```

**Data validation**: unique slugs/order, working whitelisted `https` links, alt text on approved media, and no empty/unverified CTAs. Store detailed case-study text as typed sections or MDX; avoid embedding content strings throughout components.

### SEO / sharing / analytics

- Unique metadata, OpenGraph images, canonical URLs, sitemap and robots. JSON-LD `Person` / `CreativeWork` only if factual.
- Correct social preview: `Sachintha Wijekoon — Data, Analytics & Software` with real screenshot montage; avoid made-up scores.
- Link destinations must be checked. `mailto:sachiyaonyt@gmail.com`. LinkedIn and GitHub as provided; Instagram optional in footer, not prominent.
- Domain: do not assume `sachinthawijekoon.dev` is registered; use environment `NEXT_PUBLIC_SITE_URL` or confirmed deployment URL.
- Privacy-conscious analytics optional only after deployment; avoid cookie complexity and unnecessary scripts.

---

## 8. REAL MEDIA / CONTENT PIPELINE (CRITICAL)

**Treat actual artifacts as the portfolio's design material.** The next major improvement over the concept mockup is authentic crisp screenshots.

### Asset checklist

- [ ] `UD Camera`: inspect private repo/local app; produce screenshot/video using **fake/anonymized data**, get permission to show. Inventory, POS, invoice/report and purchasing shots; ensure no customer info/prices/credentials.
- [ ] `CommerceLab`: copy authorized images from `screenshots/dashboard.png` and mobile capture; verify UI still looks like current branch. Attribute synthetic source if applicable.
- [ ] `Touchline`: `docs/images/dashboard-desktop.png`, `evaluation.png`, optional verified animation of fixture interactions.
- [ ] `RetailPulse`: `docs/dashboard-desktop.png`; optionally render lineage & star schema as *coded SVG*.
- [ ] `LanDrop`: official current screenshot or create one from the running Windows app; never fabricate. Source is WPF/C#, not Python as earlier visual mockups suggested.
- [ ] `KDU Academic Advisor`: `docs/screenshots/advisor.png` and confirmed group-project attribution.
- [ ] Real résumé/CV PDF **not provided**. The uploaded LinkedIn export is a profile export, **not automatically a production résumé**. Hide résumé download until genuine approved file exists.
- [ ] Personal headshot optional; no generative portrait if none supplied.

### Media policies

- Screenshots 1600–2200px wide at correct aspect ratio, WebP/AVIF quality balanced, legible and actual.
- Original screenshots may be staged within simple **CSS frame wrappers**; don't photoshop invented product states.
- Optional loop video ≤10s, muted, no autoplay on mobile if detrimental, poster frame fallback.
- Every cover has appropriate alt text. Decorative frames marked `aria-hidden`.
- Large media must not load eagerly below the fold; set dimensions to prevent CLS.
- Keep `/docs/project-evidence.md` listing origin URL/commit, screenshot date, rights, synthetic-data note, and publication permission for each media asset.

---

## 9. DETAILED IMPLEMENTATION PHASES & EXIT CRITERIA

### Phase 0 — Preflight, evidence and visual audit

- [ ] Create fresh repository/folder; move this plan to root.
- [ ] Extract three template archives in `references/` (exclude from production bundle and published Git repo unless licenses permit).
- [ ] Inspect key template source and existing project assets; write `docs/template-audit.md` with **exact source path → interaction → reimplementation approach**.
- [ ] Read latest GitHub READMEs and inspect source when accessible; inventory correct links, current project statuses and contribution claims.
- [ ] Create real screenshot list + permission matrix for UD Camera; if no approved shots yet, use an **explicitly labeled development placeholder** in local preview; do NOT deploy placeholders.
- [ ] Create `docs/content-facts.md` listing verified and disputed facts. Resolving conflicting UD Camera README/current-code status is mandatory before publishing production status.
- [ ] Inspect licensing of fonts/icons/assets; copy third-party notices as required.

**Exit:** source-of-truth data, licenses and real-media plan completed. No fabricated claims.

### Phase 1 — Visual system and recruiter-worthy hero (HARD GATE)

- [ ] Scaffold Next.js with App Router, TS strict, Tailwind and linting.
- [ ] Configure fonts; implement responsive layout primitives and design tokens for both themes.
- [ ] Build two modes; no flash, persistent preference and system detection.
- [ ] Implement personal header, editorial kinetic headline, intro and minimal nav.
- [ ] Build **ONE flagship UD Camera project scene**, with authentic approved asset if available.
- [ ] Build a small palette experiment in internal dev route (not production) and compare desktop/mobile/light/dark.
- [ ] Add reduced-motion fallback and keyboard-accessible controls.
- [ ] Inspect actual browser screenshots at desktop 1440x900 and mobile 390x844 **before continuing**; refine layout until it no longer resembles a SaaS homepage.

**Exit:** beautiful first screen + UD Camera transition in **both themes**; no unusable mobile scroll or fake content. Get visual approval here.

### Phase 2 — Home, work index and routing

- [ ] Build `Selected work` chapter and alternate project scenes for CommerceLab and Touchline/RetailPulse.
- [ ] Add editorial supporting-work index for rest; avoid 4 identical cards.
- [ ] Add minimal About and Contact; correct links and `mailto`.
- [ ] Create `/work` with optional filters, strong work cover imagery and graceful empty states.
- [ ] Add reusable route/page shell, footer, nav focus/active state.
- [ ] Add route metadata; data-driven projects.

**Exit:** every real public project can be reached from the site without dead buttons.

### Phase 3 — In-depth case studies (most valuable work)

- [ ] Build reusable case-study layout with media gallery, diagrams, evidence, limitations and prev/next.
- [ ] Implement **UD Camera first** with privacy gates and actual implementation audit.
- [ ] Implement CommerceLab, Touchline, RetailPulse, LanDrop, KDU Academic Advisor.
- [ ] Link exact READMEs/release/demo sources; no public source link for private work.
- [ ] Add screenshots, diagrams and relevant actual source excerpt *only where allowed*.
- [ ] Confirm status, contributors, role, data provenance and limitations for every published case study.

**Exit:** recruiter can read 1–2 technically satisfying case studies in under 3 minutes each.

### Phase 4 - Motion craft and polish

- [x] Refine masked headline reveal and project scene handoff.
- [ ] Implement pinned (short) feature chapter if smooth and justified. The current editorial sections already hand off through native scrolling and reveal; pinning would add scroll friction without improving this work sequence.
- [x] Implement desktop hover cursor and 2D micro-parallax with touch/keyboard fallback.
- [x] Keep a smooth light/dark color transition with a reduced-motion-safe fallback.
- [x] Keep case-study navigation native. A shared-image transition was removed after the browser reported an aborted transition.
- [x] Test interactions while reverse-scrolling, resizing between portrait and landscape, keyboard focusing project links, and toggling reduced motion.

Implementation note: project links use ordinary Next.js navigation. Reduced-motion overrides are kept last in the stylesheet so project-specific reveal rules cannot hide content.

**Exit:** motion **feels deliberate**, not busy; no jank/hydration problems.

### Phase 5 — Production audit, deployment and handover

- [x] `npm ci`, `npm run typecheck`, `npm test` (4 passed), and production build pass on the user's Windows PowerShell 5.1 terminal. ESLint is not configured; see `docs/phase-5-audit.md`.
- [x] Check responsive widths 360, 390, 768, 1024, 1440 and 1920 px; no horizontal overflow observed. Theme, keyboard focus and reduced-motion behavior were also checked.
- [x] Production routes, project data, local image responses, metadata image, `robots.txt` and `sitemap.xml` return successfully; manual browser checks are recorded in `docs/phase-5-audit.md`.
- [x] Contrast, image alt text and visible focus were reviewed; a full automated accessibility audit has not been run.
- [ ] Measure production performance (LCP, CLS and INP); no performance scores are claimed.
- [ ] Set the confirmed public `SITE_URL` so canonical URLs and absolute sitemap entries are emitted.
- [ ] Push to GitHub and confirm the prepared GitHub Actions workflow; lockfile and typecheck/test/build workflow are present. ESLint remains unconfigured.
- [ ] Connect the project to its GitHub remote and configure a Vercel preview; deployment requires the user's signed-in GitHub/Vercel screens.
- [x] Visually inspect the final sanitized UD Camera capture; identity and dashboard values are obscured. Group attribution and project caveats remain documented.
- [x] Save final browser screenshots; a motion recording has not been captured.

**Exit:** genuinely deployable, accessible, fast, evidenced portfolio with working navigation and **no undeclared limitations**.

---

## 10. CODEX EXECUTION ON WINDOWS (COPY-PASTE WORKFLOW)

### Prerequisites

- Windows with PowerShell, VS Code/Codex desktop, Git and **supported Node.js LTS** (Node 24 LTS is a reasonable 2026 baseline; check Next.js 16 engine requirements against package on scaffold). Use `node -v`, `npm -v`, `git --version`.
- Use real lockfiles; don't assume `npm install` or internet is available unless execution confirms.
- Avoid exposing any `ud-camera` `.env`, customer database, Supabase secrets or private screenshots to a public repo.

### Suggested scaffold (in empty parent folder)

```powershell
npx create-next-app@latest sachintha-portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd sachintha-portfolio
npm install gsap @gsap/react next-themes lucide-react
npm run dev
```

The exact scaffold CLI flags/options may change; follow the installed CLI if prompts differ. Add testing packages during Phase 2/5 after the core design works:

```powershell
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @playwright/test
npx playwright install chromium
```

Do not install dependency stacks only to satisfy a checklist. Prefer fewer well-integrated dependencies.

### Recommended Codex task progression

**Task A (one new Codex chat):** Read this plan, inspect template code and sources, confirm critical design decisions and implement Phase 0 + Phase 1. Run build, test theme/hero/UD Camera on desktop/mobile, output screenshot paths and exact status. **Do not begin all case-study pages yet.**

**Task B:** Implement the remaining home work sequence + `/work`, routes and content model. Review screenshots and link function.

**Task C:** Implement all **evidenced** project case studies, starting UD Camera; use actual repo data and approved sanitized UI screenshots.

**Task D:** Implement motion enhancement and quality/performance/a11y regression testing.

**Task E:** Prepare deployment, project evidence records, metadata and repo documentation, with final go/no-go summary.

For each task require Codex to output:

```text
Files changed
What is actually working
Evidence (screenshots/tests/build)
What is incomplete or blocked
Any claim/data/permission uncertainty
How to run it on Windows
Next task (one clear unit of work)
```

### Build verification commands

```powershell
npm run lint
npx tsc --noEmit
npm run build
npm run dev
# After test scripts exist:
npm test
npx playwright test
```

**Important:** Never claim a passing browser inspection, responsive check or production deployment without actually running it. If a tool isn't available, document the limitation and keep moving with achievable tasks.

---

## 11. EXACT FIRST PROMPT TO SEND IN CODEX

Copy everything in this block into a **new Codex conversation** with this folder attached/open, then let Codex implement Phase 0 and Phase 1:

```text
Build my personal portfolio site. First read PORTFOLIO_IMPLEMENTATION_PLAN.md completely and follow it as the source of truth, including all restrictions, project facts, page priorities, template references, motion specification, and acceptance tests.

I want a highly distinctive, editorial, modern-tech, scroll-led portfolio that looks PERSONAL and demonstrates serious data/engineering skills. NOT a generic dashboard-card SaaS landing page. Provide light and dark mode. Projects dominate the site and UD Camera POS & Inventory must be a flagship. Other featured work includes CommerceLab, Touchline, RetailPulse and LanDrop.

Start with Phase 0 + Phase 1 ONLY. Inspect the original archives under templates/ and the motion concept under reference/. Analyze code in the templates, not just images. Use those interactions as inspiration while writing an original Next.js / TypeScript / GSAP implementation. Verify actual project README facts before drafting copy. Do not expose private UD Camera source/business data and don't invent screenshots, statistics or achievements. If approved UD Camera screenshots aren't available, use an explicitly marked local-development mock image and note it blocks public launch.

Build a REAL running browser prototype with responsive hero, kinetic typography, clean header, theme switching and ONE cinematic UD Camera case-study preview. Make it look and feel like a thoughtful premium portfolio. Include reduced-motion and mobile fallbacks. Take real desktop screenshots in BOTH themes plus mobile, run the build/lint/typecheck, fix any issues, then report exactly what's complete and what isn't. Don't build the whole site before the visual review.
```

---

## 12. DEFINITION OF DONE — FINAL RECRUITER CHECK

A project is **not done** until all are true:

- [ ] On first view: actual name, thoughtful single-line positioning, immediately apparent quality.
- [ ] Within one scroll: **UD Camera** shown prominently with genuine approved project media.
- [ ] The work itself dominates; no repetitive generic cards or giant skills badges.
- [ ] All six evidenced projects have real images, correct tech stacks, honest context, clear role, and working case study pages.
- [ ] At least one project explains architecture/engineering decisions, and one explains analytical methods and verification.
- [ ] Light/dark mode both polished, readable, saved across reloads, and accessible.
- [ ] At least two distinctive motion moments exist and genuinely improve the experience; no inaccessible scroll hijacking.
- [ ] Recruiter can get GitHub/LinkedIn/email within 1 click; résumé only if actual PDF available.
- [ ] No false statistics or AI-illustrated *pretend* product UI; synthetic source data always labeled.
- [ ] No private business information or privileged repository links leaked.
- [ ] Laptop/mobile screenshots of REAL running site reviewed.
- [ ] CI/tests/build pass and performance/a11y results documented honestly.
- [ ] Clean README and correct deployed domain metadata; no placeholder links.

### Open decisions Codex can resolve pragmatically before Phase 1 review

1. Whether flagship sequence is **UD Camera → CommerceLab → Touchline** or **UD Camera → CommerceLab → RetailPulse**; prioritize the best actual assets.
2. Which single display serif pairs best with the clean sans at actual viewport widths.
3. Exact accent hue among initial **one-accent** alternatives; compare browser screenshots before selecting.
4. Whether sticky intro + masked images feels sufficiently engaging without a long pinned scroll section.

### Inputs still needed for a perfect final product (do NOT block initial prototype)

- Approved sanitized screenshots/video of the **current actual UD Camera** app.
- A polished current résumé/CV PDF if the site should offer one.
- Confirmation of individual versus group contribution where applicable.
- Any private demo URL, if publication is permitted.
- Final domain choice and contact preference.

---

## 13. REFERENCE LINKS / TECHNICAL DOCUMENTS

- Connected GitHub profile: https://github.com/sachiyacodes
- LinkedIn: https://www.linkedin.com/in/sachinthawijekoon/
- Instagram: https://www.instagram.com/sa.chi.ya/
- Email: sachiyaonyt@gmail.com
- Next.js App Router: https://nextjs.org/docs/app
- Next.js hydration guidance: https://nextjs.org/docs/messages/react-hydration-error
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- GSAP SplitText: https://gsap.com/docs/v3/Plugins/SplitText/
- GSAP React: https://github.com/greensock/react
- next-themes: https://github.com/pacocoursey/next-themes
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Web Vitals: https://web.dev/articles/vitals

---

**Final instruction:** Build for the person, not for the tool or animation demo. Make the real engineering work the star. Preserve authenticity, design restraint and polish. Ship a working experience, then enhance it.
