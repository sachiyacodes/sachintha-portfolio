# Phase 0 Deliverable 5: Routes, SEO & Quality Baseline

**Evaluated revision:** `redesign` / `main` @ `6ed930e72d74c743e3a7c54816b81fd32e7ba8ed` (identical to live `https://sachinthawijekoon.vercel.app`).

---

## 1. Current Routes, Dynamic Params & Must-Preserve URLs

| Route / Endpoint | Source File | Rendering Mode | Canonical & Metadata Status | Must Keep Working? |
|---|---|---|---|---|
| `/` | `src/app/page.tsx` | Static (`○`) | Title: `Sachintha Wijekoon \| Software, Data & Analytics`<br/>Canonical: `https://sachinthawijekoon.vercel.app`<br/>`Person` JSON-LD (`src/app/page.tsx:18-41`) | **YES** (linked from GitHub profile README, repo homepages, sitemap) |
| `/work` | `src/app/work/page.tsx` | Static (`○`) | Title: `Selected Work \| Sachintha Wijekoon`<br/>Canonical: `https://sachinthawijekoon.vercel.app/work` | **YES** (linked from GitHub profile README & site nav) |
| `/work/ud-camera` | `src/app/work/[slug]/page.tsx` (`generateStaticParams` at line 9) | SSG (`●`) | Title: `UD Camera \| Sachintha Wijekoon`<br/>Canonical: `.../work/ud-camera` | **YES** (linked from GitHub profile README) |
| `/work/commercelab` | `src/app/work/[slug]/page.tsx` | SSG (`●`) | Canonical: `.../work/commercelab` | **YES** (set as `CommerceLab` GitHub repo `homepage`) |
| `/work/touchline` | `src/app/work/[slug]/page.tsx` | SSG (`●`) | Canonical: `.../work/touchline` | **YES** (set as `epl-match-outcome-predictor` GitHub repo `homepage`) |
| `/work/retailpulse` | `src/app/work/[slug]/page.tsx` | SSG (`●`) | Canonical: `.../work/retailpulse` | **YES** (set as `retailpulse` GitHub repo `homepage`) |
| `/work/landrop` | `src/app/work/[slug]/page.tsx` | SSG (`●`) | Canonical: `.../work/landrop` | **YES** (set as `LanDrop` GitHub repo `homepage`) |
| `/work/kdu-academic-advisor` | `src/app/work/[slug]/page.tsx` | SSG (`●`) | Canonical: `.../work/kdu-academic-advisor` | **YES** (linked from GitHub profile README & sitemap) |
| `/sitemap.xml` | `src/app/sitemap.ts` | Static (`○`) | Emits all 8 public URLs when `SITE_URL` is set (`src/app/sitemap.ts:4-15`); returns `[]` if `SITE_URL` unset | **YES** |
| `/robots.txt` | `src/app/robots.ts` | Static (`○`) | `Allow: /`, `Disallow: /dev/palette`, plus `Sitemap:` when `SITE_URL` set | **YES** |
| `/opengraph-image` | `src/app/opengraph-image.tsx` | Static (`○`) | Global `1200×630` PNG (`image/png`). **Gap:** still uses light `#fffafb` / serif styling (`src/app/opengraph-image.tsx:18-20`), and `/work/[slug]` pages do NOT yet have per-project OG images (required by Brief §7 in Phase 3). | **YES** (upgrade to dark + add `/work/[slug]/opengraph-image.tsx` in Phase 3) |
| `/icon.svg` | `src/app/icon.svg` | Static (`○`) | `64×64` dark monogram SVG with `<title>` | **YES** |
| `/_not-found` (`404`) | `src/app/not-found.tsx` | Static (`○`) | Returns HTTP `404` with `Page Not Found \| Sachintha Wijekoon` | **YES** (restyle in Phase 3) |
| `/dev/palette` | `src/app/dev/palette/page.tsx` | Static (`○`) | Calls `notFound()` when `NODE_ENV === "production"` | **Remove or keep dev-only** (obsolete once dark design tokens replace palette lab) |
|Homepage anchor hashes | `/#about`, `/#contact`, `/#selected-work`, `/#ud-camera-preview`, `/#commercelab`, `/#touchline` | In-page anchors | Used by `SiteHeader.tsx:10-11` (`/#about`, `/#contact`) | Keep `#about` and `#contact` IDs working on `/` |

**Redirects check (`next.config.ts:1-11`):** Zero `redirects()` or `rewrites()` are currently configured. Because all 8 public routes (`/`, `/work`, and the 6 `/work/[slug]` paths) remain identical in the redesign, no slug-change redirects are needed—only preserving those exact 6 slugs.

---

## 2. Existing Tests & CI Baseline

Executed in an isolated scratch copy against `sachintha-portfolio` (`HEAD` `6ed930e`):
- `npm run lint` (`@biomejs/biome@2.6.10`): **Passed** (28 files checked, 0 errors, 0 warnings).
- `npm run typecheck` (`typescript@7.0.2` `tsc --noEmit`): **Passed** (0 errors).
- `npm test` (`node --test tests/*.test.cjs`): **9/9 tests passed** (`tests/project-data.test.cjs`: 4 passed; `tests/case-studies.test.cjs`: 5 passed) in `115 ms`.
- `SITE_URL=https://sachinthawijekoon.vercel.app npm run build` (`next@16.4.6 --webpack`): **Passed** (15/15 static pages generated).
- GitHub Actions CI (`.github/workflows/ci.yml`, Node 22 on `ubuntu-latest`): **Green** (`run 47782750180` on `6ed930e`).

---

## 3. Production Lighthouse Mobile Baseline

**Methodology (recorded for apples-to-apples phase comparisons per Brief §9):**
- **Tool:** Lighthouse CLI `13.7.0` via headless Google Chrome on Windows.
- **Target:** Live production build at `https://sachinthawijekoon.vercel.app` (commit `6ed930e`).
- **Device profile:** Mobile (`412 × 823`, `deviceScaleFactor: 1.75`, `mobile: true`).
- **Throttling:** Simulated mobile 4G + 4× CPU slowdown (`rttMs: 150`, `throughputKbps: 1638.4`, `requestLatencyMs: 562.5`, `downloadThroughputKbps: 1474.56`, `uploadThroughputKbps: 675`, `cpuSlowdownMultiplier: 4`).

| Route | Perf | A11y | Best Practices | SEO | FCP | LCP | TBT (lab) | CLS | Speed Index | TTI |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` (Home) | **98** | **100*** | **100** | **100** | `1.0 s` (`1041 ms`) | **`1.6 s`** (`1641 ms`) | **`130 ms`** (`129 ms`) | **`0`** | `2.0 s` | `2.2 s` |
| `/work` | **97** | **100** | **100** | **100** | `0.9 s` (`930 ms`) | **`0.9 s`** (`930 ms`) | **`170 ms`** (`166 ms`) | **`0`** | `2.9 s` | `2.2 s` |
| `/work/touchline` | **100** | **100** | **100** | **100** | `1.1 s` (`1132 ms`) | **`1.1 s`** (`1132 ms`) | **`80 ms`** (`79 ms`) | **`0`** | `2.1 s` | `2.3 s` |

*\*Note on `/` Accessibility score:* Lighthouse scored `100` because `label-content-name-mismatch` has weight `0` in Lighthouse's category scoring, even though Lighthouse's underlying audit (`label-content-name-mismatch: 0`) and `axe-core` both flagged it as a **serious** violation (recorded in Section 4 below).
*Note on INP:* Not reported in lab navigation runs (no real-user CrUX sample exists for this domain yet); per Brief §9, lab comparisons use **TBT (`79–166 ms`, well under the `200 ms` target)** and INP will be instrumented/measured via `web-vitals` + Playwright interaction traces without claiming real-user field sufficiency prematurely.

---

## 4. Pre-Existing Issues Inventory (Isolated from Redesign)

Per Execution Rule 4, all pre-existing defects discovered during Phase 0 are recorded separately here and left untouched until approved phases:

1. **[Accessibility — Serious `axe-core` violation on `/` (light & dark)]: `label-content-name-mismatch`**
   - **Location:** `src/app/page.tsx:96` (`<Link className="hero__project-peek" href="/work/ud-camera" aria-label="Read the UD Camera case study; preview image is privacy-redacted">`).
   - **Cause:** The anchor's visible text includes `"FLAGSHIP / PRIVATE SOURCE 01 UD Camera RETAIL OPERATIONS Read the case study"`, which does not match/contain the overriding `aria-label` string in the order required by WCAG 2.5.3 Label in Name. (All other 8 routes—`/work`, all 6 `/work/[slug]` pages, and `404`—returned **0 axe violations** in both light and dark themes.)
2. **[Content Accuracy — Wrong season on Wyscout check]:**
   - **Location:** `src/data/caseStudies.ts:151` (`"2025/26 matches reconciled with Wyscout metadata"`).
   - **Cause:** Source `epl-match-outcome-predictor/MODEL_REPORT.md:58` states the 380-match Wyscout reconciliation covers **`2017/18`**, whereas `2025/26` is the 380-match confirmation season (`MODEL_REPORT.md:10`).
3. **[Rule 5 & 6 Regressions from Commit `6ed930e`]:**
   - **Unconfirmed `role` rewrites (`src/data/caseStudies.ts:42,75,121,164,205,246`):** Replaced cautious repo-authorship wording with `"Solo author..."` / `"Contributor & repository maintainer"` without your explicit confirmation.
   - **Agent-authored `public/images/landrop/protocol-flow.svg` (`src/data/projects.ts:75`, `src/data/caseStudies.ts:215`):** Created by AI rather than sourced from `LanDrop` repository artifacts.
4. **[Build / Environment Quirks]:**
   - **`package.json` lacks `"type": "module"`:** Running `npm test` prints Node 24's `[MODULE_TYPELESS_PACKAGE_JSON]` warning when `tests/case-studies.test.cjs` dynamically imports `.ts` modules (`package.json:1-26`).
   - **Windows drive-letter casing sensitivity in Next.js 16 Webpack:** Launching `node scripts/next-runner.cjs` from a path whose drive letter casing (`c:\` vs `C:\`) mismatches symlinked `node_modules` triggers Webpack duplicate-module casing warnings and an App Router flight-loader runtime error (`#__next_error__`). Running inside the actual repo directory with consistent `C:\` casing builds and serves cleanly.
   - **Local `SITE_URL` build fallback:** Building locally without `SITE_URL` set emits empty `sitemap.xml` (`src/app/sitemap.ts:6`) and omits `<link rel="canonical">` (`src/app/page.tsx:15`).
   - **Publicly tracked internal note in `docs/content-facts.md:7`:** Mentions a private-repo helper script (`scripts/create-user.mjs`) inside the public portfolio repository.
