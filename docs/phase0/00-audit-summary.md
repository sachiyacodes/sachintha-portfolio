# Phase 0 Audit Executive Summary

**Branch:** `redesign` (created from `main` @ `6ed930e`; zero existing files modified).  
**Status:** Complete. All reports written under `docs/phase0/`. **Stopped at Phase 0 gate awaiting your approval.**

---

## Report Index (`docs/phase0/`)

1. [`01-project-inventory.md`](./01-project-inventory.md) — Complete 6-project matrix, stack/field inconsistencies, and badge flags.
2. [`02-evidence-and-assets.md`](./02-evidence-and-assets.md) — Line-by-line metric citations across all 6 sibling repos, authorship audit, and SHA-256 verification of all 10 files in `public/images/`.
3. [`03-ud-camera-assessment.md`](./03-ud-camera-assessment.md) — Read-only source audit of private `ud-camera` (`@ 9007d96`), confirming **zero CV/ML/data-science components** (pure Software Engineering) and verifying privacy redaction.
4. [`04-touchline-and-retailpulse-assessment.md`](./04-touchline-and-retailpulse-assessment.md) — Deep assessment of Touchline's 5-family walk-forward ML evaluation and head-to-head comparison of RetailPulse vs. CommerceLab.
5. [`05-routes-seo-and-baseline.md`](./05-routes-seo-and-baseline.md) — Route/canonical preservation map, test/CI baseline (`9/9` tests passing), Lighthouse mobile production baseline (`Perf 97–100`, `LCP 0.9–1.6s`, `TBT 79–166ms`, `CLS 0`), and isolated pre-existing defects.
6. [`06-dependency-compatibility.md`](./06-dependency-compatibility.md) — Empirical scratch-project verification of Tailwind CSS v4.3.5, Motion 15.0.1, Radix UI, Geist 1.9.2, Lucide 1.88.0, Shiki 4.6.1, and cmdk 1.1.1 against **TypeScript 7.0.2 + Next.js 16.4.6 + React 19.3.1** with zero `--force` flags.
7. [`07-recommended-hierarchy-and-plan.md`](./07-recommended-hierarchy-and-plan.md) — Evidence-ranked project hierarchy, three hero copy options in your voice, and five concrete plan adjustments from Phase 0 findings.

---

## Key Findings at a Glance

- **Project Ranking Confirmed by Repo Evidence:**
  1. **Touchline** (*Primary ML Lead* — 6,080 real matches, 5 model families, frozen calibration, locked 2025/26 promotion gates where baseline was honestly retained).
  2. **RetailPulse** (*Primary Analytics & Data Pipeline Lead* — beats CommerceLab because `docs/verification.md` + `docs/real-data-verification.json` prove a 14-view PostgreSQL star schema, expanding-window forecasting, 23 Docker/Postgres CI tests, AND a verified `541,909`-row real UCI Online Retail run that the current portfolio forgot to mention).
  3. **UD Camera** (*Supporting Software Engineering Proof* — zero ML/CV code; strong deadlock-free `FOR UPDATE` transactions, FIFO stock batches, and PL/pgSQL immutability triggers; capped to its 1 approved redacted screenshot).
  4. **CommerceLab** (*Product Analytics Breadth* — GA4-shaped event validation, BigQuery funnel SQL, RFM, Wilson/bootstrap CIs on synthetic data).
  5. **LanDrop** (*Desktop/Systems Software Breadth* — C# / WPF / .NET 10 bounded TCP/UDP streaming prerelease; no real GUI screenshot in repo).
  6. **KDU Academic Advisor** (*Collaborative Group 22 AI Prototype Breadth* — rules + 70/30 hybrid scorer + live Vercel demo).
- **Bugs & Rule Violations Caught by Phase 0:**
  - **Factual bug (`src/data/caseStudies.ts:151`):** Labels Touchline's 380-match Wyscout cross-check as `2025/26`, when `MODEL_REPORT.md:58` proves Wyscout covers `2017/18` (`2025/26` is the confirmation split).
  - **Pre-existing `axe-core` serious violation on `/` (`src/app/page.tsx:96`):** `label-content-name-mismatch` on `.hero__project-peek` in both light and dark modes.
  - **Self-audit flags from commit `6ed930e`:** (a) `public/images/landrop/protocol-flow.svg` was agent-generated rather than a real repo screenshot (flagged for removal per Rule 6); (b) `caseStudies.ts` `role` strings were rewritten to `"Solo author..."` without your confirmation (flagged for your confirmation per Rule 5).
- **Dependencies:** All P0 packages install, typecheck (`typescript@7.0.2`), and build (`next@16.4.6`) cleanly with **no `--force`** and no TypeScript downgrade required.
