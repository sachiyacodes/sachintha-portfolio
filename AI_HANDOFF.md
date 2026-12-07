# AI Handoff — Sachintha Wijekoon Portfolio

## What this archive contains

A portable copy of the existing Next.js portfolio, its public assets, tests, implementation/evidence documents, and screenshots of the current local site. This is an existing project with work already applied; do not recreate it from scratch.

## Current state

- Framework: Next.js 16.4.6, React 19, TypeScript 7.
- The current local implementation includes a recruiter-focused homepage, six case-study routes, work index, light/dark theme, reduced-motion behavior, and responsive layouts.
- Local portfolio changes are present in the source. They have not been pushed to GitHub or deployed.
- The production build completed using the isolated output directory `.next-final-verify` and generated all 15 static routes. The local build emitted a metadataBase warning because `SITE_URL` was absent from that shell. Vercel's confirmed `SITE_URL` is configured for Production and Preview.
- `npm run typecheck` passed; `npm test` passed (4/4 existing tests); `git diff --check` passed.
- The evidence inventory and implementation report document the verification boundaries and outstanding items.

## Start locally on Windows

From PowerShell in the project directory:

```powershell
npm ci
npm run dev -- --port 3015
```

Wait for Next.js to report Ready, then open **http://127.0.0.1:3015**. Keep that PowerShell window open while using the preview. The dev script binds to 127.0.0.1; use that address if localhost fails.

Other available checks:

```powershell
npm run typecheck
npm test
$env:NEXT_BUILD_DIR = ".next-release"
$env:SITE_URL = "https://sachinthawijekoon.vercel.app"
npm run build
Remove-Item Env:NEXT_BUILD_DIR
Remove-Item Env:SITE_URL
```

A build without `SITE_URL` can show a metadataBase warning. Use the configured deployment URL for a production build.

## Project and content

Featured work:

1. **UD Camera** — private retail inventory, purchasing and billing system. The public capture is privacy-redacted.
2. **CommerceLab** — local-first ecommerce-event analytics using deterministic simulated data by default.
3. **Touchline** — historical football model-evaluation project; the documented challenger did not replace the baseline.
4. **RetailPulse** — retail data pipeline and analytics project.
5. **LanDrop** — Windows LAN file-transfer application; current release is a prerelease.
6. **KDU Academic Advisor** — group educational prototype.

The project-specific evidence, reviewed commits, caveats and publication-safety notes are in `docs/PORTFOLIO_EVIDENCE.md`. Read it before changing project claims.

## Source-of-truth and writing rules

- Prefer current source code and configuration, then reproducible checks and reports tied to the reviewed commit, then current project documentation. Treat older plans and marketing copy as lower-priority.
- Never invent metrics, capabilities, architecture, outcomes, screenshots, personal contribution or deployment status.
- Feature-level personal contributions are not verified for several projects. Keep them explicitly unverified until Sachintha confirms them. For group work, preserve collaborator credit and do not claim sole authorship.
- CommerceLab's bundled dataset is simulated; do not call it Google's GA4 public dataset. Funnel stage counts represent distinct-user reach, not proven ordered journeys. Its A/B module is educational/synthetic, not causal evidence.
- Touchline's challenger did not pass its documented promotion gates. Do not claim it improved overall or is a live forecasting service.
- LanDrop's documented SHA-256 check is for accidental-corruption detection; do not claim encryption or peer authenticity. Keep its prerelease status visible.
- Do not claim UD Camera has a verified production deployment or live database.

## Privacy and approval boundaries

- UD Camera source is private. Do not publish its source, customer information, business figures, credentials, additional screenshots, or newly drafted architectural detail without Sachintha's explicit approval.
- The existing redacted dashboard image is included and was previously approved for the portfolio.
- Do not push changes, deploy the public site, expose a new external demo, add analytics, or purchase services without explicit approval.
- No approved résumé PDF was found, so the site has no résumé-download action. Do not create a fake or placeholder résumé link.

## Design constraints

- Preserve the portfolio's existing editorial identity: warm off-white and onyx themes, graphite neutrals, restrained teal, display serif with readable sans-serif and mono accents.
- Keep both themes and reduced-motion support.
- Keep project work prominent and the homepage concise; put detailed technical evidence in case studies.
- Reuse existing components and CSS. Do not add UI libraries, animation frameworks, or analytics infrastructure without a clear need.
- Use authentic project screenshots only. Do not replace product evidence with generated UI mockups.
- Keep mobile layouts readable and free of horizontal overflow.

## Documents to read first

1. `docs/RECRUITER_REVIEW_IMPLEMENTATION_PLAN.md` — current implementation sequence and status.
2. `docs/PORTFOLIO_EVIDENCE.md` — source-backed project facts and unverified items.
3. `docs/PORTFOLIO_IMPLEMENTATION_REPORT.md` — changed files, checks, visual review and remaining gaps.
4. `PORTFOLIO_IMPLEMENTATION_PLAN.md` — historical design/motion reference only; its original phase order is superseded.
5. `README.md` and `AGENTS.md` — repository overview and local project instructions.

## Remaining items

- Ask Sachintha to confirm personal contributions and AI-assistance disclosure before making those claims more specific.
- Confirm that any new UD Camera details are safe to publish.
- Add a résumé download only if an approved PDF is provided.
- Obtain a genuine LanDrop screenshot if one is wanted.
- Production performance metrics and a timed human recruiter test have not been measured.
- Inspect the public deployment/social preview after approval and deployment.
