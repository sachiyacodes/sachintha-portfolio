# Phase 0 Deliverable 7: Recommended Project Hierarchy, Hero Copy Options & Revised Plan

---

## 1. Evidence-Ranked Project Hierarchy (Recommendation for Approval)

Comparing all six projects on **verifiable technical depth**, **direct relevance to Data Science / Analytics & ML/AI internships**, **clarity of evaluation methodology**, and **visual asset strength**:

| Rank | Project | Recommended Role | Why It Earns This Slot (Repo-Backed Evidence) | Visual & Template Treatment |
|---:|---|---|---|---|
| **1** | **Touchline**<br/>(`epl-match-outcome-predictor`) | **Primary ML & Evaluation Lead** | Deepest ML & statistical rigor in workspace: `6,080` real matches, `66` audited date repairs, `380` `2017/18` Wyscout cross-checks, 5 model families over `2,660` walk-forward predictions, frozen temperature calibration (`ECE`, `Brier`, `log loss`), pre-locked `2025/26` promotion gates (`47.63%` vs `47.11%`, baseline retained), plus two crisp real captures (`dashboard.png`, `evaluation.png`). | **Lead / equal-largest bento tile on `/`** + **Full ML Flagship Case Study** (Problem → Data & Audit → Walk-Forward Method → Confirmation & Calibration Table → Honest Boundaries). Accent: Emerald `#10B981`. |
| **2** | **RetailPulse**<br/>(`retailpulse`) | **Primary Analytics, Data Engineering & Forecasting Lead** | Outranks CommerceLab on every technical axis once its committed `docs/verification.md` + `docs/real-data-verification.json` evidence is surfaced: batch cleaning + hash manifest, transactional **PostgreSQL 16 star schema + 14 SQL views**, expanding-window baseline forecasting (`weekday_mean` vs `seasonal_naive`), **verified on real `541,909`-row UCI Online Retail data** (`GBP 10.25M` exact Decimal SQL reconciliation, `32.07%` holdout WAPE), `23/23` CI tests + Docker, and a sharp dark-sidebar UI screenshot. | **Co-lead / 2nd large bento tile on `/`** + **Full Analytics Flagship Case Study** (clearly distinguishing the `Synthetic data` UI capture from the `541,909`-row real UCI pipeline/SQL/holdout audit). Accent: Cyan `#06B6D4`. |
| **3** | **UD Camera**<br/>(`ud-camera`, private) | **Supporting Software Engineering Proof** | Proves you can ship serious transactional software (Next.js 16, Prisma 7, Supabase Auth/Postgres, deterministic `FOR UPDATE` deadlock prevention, FIFO/manual `StockBatch` cost depletion, PL/pgSQL immutability & append-only audit triggers). **Zero CV/ML/data-science components.** Only 1 heavily blurred screenshot is approved. | **3rd prominent bento tile on `/` (beside/below Touchline & RetailPulse)** + **Distinctive Software Engineering Case Study** capped strictly to the 1 approved redacted screenshot + transactional flow diagram + SQL trigger/architecture decisions. Badges: `Private`, `Software`. Accent: Amber `#F59E0B`. |
| **4** | **CommerceLab**<br/>(`CommerceLab`) | **Product Analytics Breadth** | Clean GA4-shaped event contract, schema validator, distinct-user shopping funnel (`sql/funnel.sql` excerpt), acquisition, cohorts, RFM, and Wilson/bootstrap 95% confidence intervals (`5,757` simulated rows, `585` users, `9` pytest checks). | **Medium bento tile on `/`** + **Consistent Breadth Case Study** (with Shiki-highlighted BigQuery funnel SQL & copy button). Badge: `Synthetic data`. Accent: Blue `#3B82F6`. |
| **5** | **LanDrop**<br/>(`LanDrop`) | **Systems / Desktop Software Breadth** | Native C# / WPF / .NET 10 local-network streaming (`UDP 55002` discovery, `TCP 55001` bounded `4 MiB` chunks, `ArrayPool`, LZ4 bypass, loopback safety checks). Zero real GUI screenshots in repo. | **Compact bento tile on `/` (typographic / protocol-spec card — no fake UI or unapproved SVG)** + **Consistent Breadth Case Study** with code-sourced protocol flow nodes. Badge: `Prerelease`. Accent: Violet `#8B5CF6`. |
| **6** | **KDU Academic Advisor**<br/>(`kdu-academic-advisor`) | **Collaborative AI / Decision-Support Breadth** | Explainable prerequisite rules + `70/30` weighted academic-fit & 13-dim cosine interest scorer + hosted Vercel demo (`HTTP 200`) and real dark-UI screenshot (`advisor/dashboard.png`). Educational group coursework with no open-source license selected. | **Compact bento tile on `/`** + **Consistent Breadth Case Study** with live demo button. Badges: `Group project`, `Prototype`. Accent: Indigo `#6366F1`. |

> **Summary of hierarchy delta vs. Brief §3 provisional table:**
> 1. **Confirms** your hypothesis: **Touchline (#1 ML) → RetailPulse (#2 Analytics) → UD Camera (#3 Software) → CommerceLab (#4) → LanDrop (#5) → Academic Advisor (#6)**.
> 2. **Rejects** swapping CommerceLab ahead of RetailPulse (RetailPulse has real `541,909`-row UCI verification, a 14-view PostgreSQL star schema, time-series holdout evaluation, and 23 CI tests).
> 3. **Moves UD Camera down from its current `#01` homepage lead spot** on the live site so Data Science / ML is unmistakably your primary identity within the first 5 seconds, while keeping UD Camera prominently visible above/near the fold as proof you ship real full-stack software.

---

## 2. Three Hero Copy Options (For Your Selection Before Phase 2)

Each option is written in your direct, grounded voice, names real built artifacts/domains from the audit, and avoids generic filler:

### Option A — Evaluation & End-to-End Delivery *(Recommended)*
- **Eyebrow:** `SACHINTHA WIJEKOON · DATA SCIENCE & ML @ KDU`
- **Headline:** `I build models that survive out-of-time tests — and the software to use them.`
- **Subline:** `From walk-forward Premier League probability models across 6,080 matches to PostgreSQL retail forecasting pipelines and transactional Next.js systems.`

### Option B — Data-to-Product Builder
- **Eyebrow:** `DATA SCIENCE, ANALYTICS & SOFTWARE`
- **Headline:** `Audited data pipelines, honest forecasts, and shipping web applications.`
- **Subline:** `Data Science & Business Analytics undergraduate at KDU working in Python, SQL, scikit-learn, and TypeScript — turning messy records into evaluated models and usable tools.`

### Option C — Crisp & Concrete
- **Eyebrow:** `SACHINTHA WIJEKOON · PYTHON · SQL · TYPESCRIPT`
- **Headline:** `Data science and ML backed by reproducible pipelines and real software.`
- **Subline:** `I clean and validate datasets, test statistical and machine-learning baselines against temporal holdouts, and ship the interfaces and APIs around them.`

---

## 3. Revised Implementation Plan (Adjustments Required by Phase 0 Findings)

The Phase 0 audit requires **five concrete adjustments** to the execution plan in Brief §5–§10:

1. **Keep `typescript@7.0.2` and switch `npm run build` from `build --webpack` to Next 16's default `next build` (Turbopack) in Phase 1:**
   - All P0 packages (`tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`, `postcss@8.5.34`, `geist@1.9.2`, `motion@15.0.1`, `@radix-ui/react-dialog@1.3.3`, `@radix-ui/react-tabs@1.2.3`, `@radix-ui/react-collapsible@1.2.3`, `@radix-ui/react-tooltip@1.4.3`, `lucide-react@1.88.0`, `shiki@4.6.1`) passed `npm install`, `tsc --noEmit`, and `next build` cleanly with `typescript@7.0.2` and `skipLibCheck: true`. Dropping `--webpack` cuts build time from `7.1s` to `2.6s` and avoids Windows `.next` cache sensitivity.
2. **Fix the 3 content/asset issues uncovered in Phase 0 during Phases 2–3:**
   - **Touchline Wyscout season bug (`src/data/caseStudies.ts:151`):** Correct `"2025/26 matches reconciled with Wyscout metadata"` → `"2017/18 matches reconciled with Wyscout event metadata"` (separating it cleanly from the `2025/26` 380-match confirmation split).
   - **RetailPulse real-data evidence (`src/data/caseStudies.ts:161-199`):** Surface the verified `541,909`-row UCI Online Retail run (`522,504` cleaned lines, exact Decimal SQL reconciliation, `32.07%` vs `35.13%` 14-day holdout WAPE, 23-test PostgreSQL/Docker CI) alongside the `Synthetic data` badge on the dashboard screenshot.
   - **LanDrop unapproved SVG (`public/images/landrop/protocol-flow.svg`):** Remove the AI-created SVG file introduced in `6ed930e` (per Rule 6) and present LanDrop using a clean screenshotless protocol/architecture flow component built directly from its verified constants (`UDP 55002`, `TCP 55001`, `4 MiB` chunk cap, `64 KiB` control cap, `30s` timeout) unless you supply an approved real WPF app screenshot.
3. **Resolve personal contribution (`role`) strings with your explicit confirmation:**
   - Revert unconfirmed `"Solo author..."` assumptions unless you confirm them below, so every project's `role` line matches your exact words.
4. **Fix the pre-existing `axe-core` `label-content-name-mismatch` rule by construction in Phase 1–2:**
   - Never override a card link containing visible text with a mismatched `aria-label`; link the card heading cleanly (`aria-labelledby` or standard link text) so `axe-core` stays at **0 violations** across every route.
5. **Phase sequence & gates remain strictly as specified in Brief §8:**
   - **Phase 0 (Complete — STOP NOW)** → **Phase 1 (Foundation)** → **Phase 2 (Homepage Prototype — STOP for screenshot & viewport review at 320/360/390/768/1024/1280px)** → **Phase 3 (Work Index, Case Studies, Per-Project OG Images, 404, Contact/Résumé)** → **Phase 4 (Launch QA: Lighthouse Mobile ≥90 Perf / ≥95 A11y, LCP <2.5s, CLS <0.1, TBT <200ms, axe = 0 critical, keyboard/reduced-motion pass → Vercel Preview — STOP for final production approval)** → **Phases 5–6 (Post-launch P1/P2 interactive demos & optional items)**.
