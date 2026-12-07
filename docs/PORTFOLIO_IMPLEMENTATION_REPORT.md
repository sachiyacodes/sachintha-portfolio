# Portfolio Implementation Report

**Date:** 18 November 2026  
**Scope:** Local portfolio changes only. No push, deployment, production-setting changes or new externally accessible demo.

## What changed

- Rewrote the homepage hero to identify the Data Science & Business Analytics degree, software/data focus and verified core tools. Added Work, GitHub and Email actions; no résumé download is shown because no approved résumé PDF exists in the repository.
- Added direct homepage links to Software systems, Data analytics and ML research sections, reusing existing project anchors and case-study routes.
- Replaced the decorative mock preview with the existing privacy-redacted UD Camera dashboard capture. Added a concise, source-reviewed invoice/stock workflow and proof points.
- Added compact CommerceLab and Touchline evidence to their homepage previews. The copy identifies simulated data and accurately states that the Touchline baseline remained active after the challenger missed promotion gates.
- Added a commit-pinned CommerceLab SQL funnel excerpt, an explanation of distinct-user reach, and the full-query source link. Replaced broad proof claims with documented sample-run counts, clearly labeled as synthetic demo data.
- Reduced oversized hero/section spacing, fixed the mobile ordering of the Touchline heading and image, and changed project screenshots to preserve the full frame on phones. The SQL code panel wraps long lines on narrow screens without widening the page.
- Updated homepage metadata and the Open Graph graphic wording to match the new positioning. Existing canonical, sitemap and Open Graph infrastructure was retained.
- Removed the initial-load delay that obscured the featured project preview.

## Files changed

- `AI_HANDOFF.md` (portable guide for another AI)
- `PORTFOLIO_IMPLEMENTATION_PLAN.md` (marked as a historical design reference; current sequence is linked below)
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/opengraph-image.tsx`
- `src/app/work/[slug]/page.tsx`
- `src/components/HeroScrollEffects.tsx`
- `src/components/ProjectSpotlight.tsx`
- `src/data/projects.ts`
- `src/data/caseStudies.ts`
- `docs/PORTFOLIO_EVIDENCE.md`
- `docs/RECRUITER_REVIEW_IMPLEMENTATION_PLAN.md`
- `docs/PORTFOLIO_IMPLEMENTATION_REPORT.md`
- `docs/screenshots/home-desktop-light.png`
- `docs/screenshots/home-desktop-dark.png`
- `docs/screenshots/home-mobile-light.png`
- `docs/screenshots/home-mobile-dark.png`
- `docs/screenshots/case-study-ud-camera-desktop-light.png`
- `docs/screenshots/case-study-commercelab-sql-mobile-light.png`
- `docs/screenshots/touchline-home-mobile.png`
- `docs/screenshots/final-home-desktop-light.png`
- `docs/screenshots/final-home-desktop-dark.png`
- `docs/screenshots/final-home-mobile-dark.png`

## Verification performed

- `npm run typecheck` - passed.
- `npm test` - passed, 4 of 4 existing tests.
- `npm run build` - passed for the final application source using the isolated `.next-final-verify` output directory. Next.js compiled the app, typechecked it, generated all 15 static pages, and completed route optimization. The local build emitted the expected `metadataBase` warning because `SITE_URL` was not present in that shell; Vercel has the confirmed `SITE_URL` environment variable for Production and Preview. The generated `next-env.d.ts` and `tsconfig.json` changes from the isolated output directory were restored after the build.
- `git diff --check` - passed; Git printed only line-ending conversion notices.
- Local browser rendering - homepage and all six case-study routes returned successfully.
- Horizontal-overflow check - homepage passed at 390px, 768px and 1440px. UD Camera, CommerceLab and Touchline content passed at 390px; project imagery preserves its full frame and the SQL panel wraps code to the available width.
- Keyboard focus - the first Tab focused the home link and displayed a visible outline.
- Reduced motion - browser emulation confirmed the hero animation duration dropped to `0.00001s` and its transform became `none`.
- Theme contrast - computed token contrast was 17.73:1 for primary text in both themes. Against the page background, muted text measured 9.19:1 light / 12.39:1 dark and accent 4.83:1 light / 11.93:1 dark. Accent also measured 4.57:1 light and 9.15:1 dark against the theme surface.
- Mobile targets - sampled navigation links measured at least 29×32px and the theme control 27×43px, above the WCAG 2.2 AA 24×24px minimum target size. This is a spot check, not a full-site target audit.
- Metadata - the generated homepage canonical URL included `https://sachinthawijekoon.vercel.app` when built with the configured `SITE_URL`.
- Visual captures - saved desktop and mobile homepage screenshots in both themes, plus a UD Camera case-study view and the CommerceLab SQL excerpt on mobile. Final production-build captures were also reviewed at desktop light/dark and mobile dark sizes; the prior mobile-light capture remains in `docs/screenshots/home-mobile-light.png`.

## Verified claims and boundaries

The source inventory is in [PORTFOLIO_EVIDENCE.md](PORTFOLIO_EVIDENCE.md). Project-specific code and claims are tied there to reviewed repository references. Case-study contribution fields describe repository credit and mark feature-level ownership as undocumented where evidence was insufficient. The CommerceLab SQL excerpt links to its exact reviewed commit. No claim of a live UD Camera database, live store usage, production deployment or completed end-to-end operational test was added.

## Critical review

- **Design review:** The serif display type, warm light theme, onyx dark theme and restrained teal remain distinctive. The homepage now shows a real sanitized product capture and reaches selected work sooner. Some supporting labels remain deliberately small; review the screenshots at full size before publication.
- **Software engineering recruiter:** UD Camera surfaces transactional invoice/stock writes, FIFO/manual allocation and append-only audit history. The private source stays unlinked. The strongest remaining gap is a confirmed, specific account of Sachintha's own implementation and test work.
- **Data/analytics recruiter:** CommerceLab exposes an actual funnel query and explains its grain and limits; Touchline's baseline/challenger result is stated without claiming improvement. Synthetic data is identified. The portfolio still lacks a verified, reproducible business finding from a real dataset.
- **Technical hiring manager:** Architecture, evidence and limitations are inspectable, and model claims are calibrated. Live deployments, production usage, a detailed personal contribution breakdown and measured performance are not established by this local review.

The current portfolio copy still does not specify exactly which features Sachintha personally designed, implemented, tested or documented, or how coding assistance was used. The public group-work attribution also lacks individual task allocation. These statements need Sachintha's confirmation before they can be made more specific.

## Remaining work before external release

- Confirm personal contribution boundaries and AI-assistance disclosure for UD Camera, CommerceLab, Touchline, RetailPulse and LanDrop; confirm the Group 22 task allocation if individual credit is desired.
- Confirm that the newly drafted UD Camera technical details are approved for public disclosure. They remain local and have not been published.
- Add a résumé link only after an approved PDF is supplied.
- Consider adding a genuine LanDrop screenshot after capturing and approving one.
- Perform a human 15-second recruiter test and broader per-control touch-target review.
- Rebuild on Vercel after approval and inspect the deployed site and social preview. The final local production build passed; the Vercel deployment itself has not been triggered or inspected.
- Measure production LCP, INP and CLS using a documented method before making performance claims.
- Inspect the deployed site and social preview after approval and redeployment.
- Obtain explicit approval before pushing or deploying these local changes.
