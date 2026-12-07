# Phase 0 Deliverable 2: Evidence, Metric & Screenshot Inventory

Every metric, technical claim, authorship line, and visual asset currently present in `sachintha-portfolio` was traced against its underlying source repository.

---

## 1. Metric & Claim Audit (File-and-Line Traceability)

### A. Touchline (`epl-match-outcome-predictor` @ `8f472cc`)

| Displayed Claim / Metric | Portfolio Location | Source Repository Citation | Verdict |
|---|---|---|---|
| `6,080` historical EPL matches (2010/11 through 24 May 2026) | `src/data/caseStudies.ts:149` | `epl-match-outcome-predictor/MODEL_REPORT.md:7`, `artifacts/research-v2/protocol.json:20` (`"matches": 6080`) | **Verified** |
| `66` fixture dates repaired; raw source bytes preserved | `src/data/caseStudies.ts:150` | `epl-match-outcome-predictor/MODEL_REPORT.md:8`, `artifacts/research-v2/protocol.json:17` (`"correction_count": 66`) | **Verified** |
| **`380` independent checks — `"2025/26 matches reconciled with Wyscout metadata"`** | **`src/data/caseStudies.ts:151`** | **`epl-match-outcome-predictor/MODEL_REPORT.md:58` states: *"Reproducible Wyscout comparison: all 380 2017/18 fixture identities, dates and full-time scores agree."*** (`2025/26` is the 380-match confirmation season at `MODEL_REPORT.md:10`, NOT the Wyscout season!) | **INACCURATE — MUST FIX IN PHASE 3** (conflates the 380-match `2017/18` Wyscout reconciliation with the 380-match `2025/26` confirmation split) |
| `47.63%` baseline confirmation accuracy vs `47.11%` challenger; `0%` draw recall; baseline retained | `src/data/projects.ts:51`, `src/data/caseStudies.ts:152` | `epl-match-outcome-predictor/MODEL_REPORT.md:33-39`, `README.md:108-111`, `VERIFICATION.md:19` | **Verified** |
| Additional verified metrics available in repo (not yet surfaced on card/stats) | — | Development: `2,660` out-of-time predictions across 7 seasons & 5 model families (`MODEL_REPORT.md:9,18-24`); Confirmation calibrated log loss: baseline `1.0489` vs challenger `1.0302`, Brier `0.6320` vs `0.6190`, ECE `0.0237` vs `0.0738`, paired 95% block accuracy CI `[-4.44, +3.58] pp` (`MODEL_REPORT.md:33-37`, `artifacts/research-v2/baseline-metrics.json:253,442`) | **Verified & available** |

### B. RetailPulse (`retailpulse` @ `64a501a`)

| Displayed Claim / Metric | Portfolio Location | Source Repository Citation | Verdict |
|---|---|---|---|
| `14` reusable PostgreSQL analytics views | `src/data/caseStudies.ts:191` | `retailpulse/README.md:11`, `docs/verification.md:25,83`, `sql/analytics.sql` (14 `CREATE OR REPLACE VIEW` definitions) | **Verified** |
| `3 + 1` forecast evaluation windows (3 expanding folds + 1 separate 14-day final holdout) | `src/data/caseStudies.ts:192` | `retailpulse/docs/forecasting.md:18-22`, `data/processed/forecast_metrics.json:4,67-69` | **Verified** |
| `1` shared cleaned transaction output feeding dashboard + warehouse | `src/data/caseStudies.ts:193` | `retailpulse/README.md:48-55`, `docs/verification.md:50` | **Verified** |
| Additional high-value verified metrics in repo (currently omitted from `caseStudies.ts`!) | — | **Synthetic pipeline:** `10,738` cleaned rows, `GBP 392,016.00` revenue, `5,378` orders (`docs/verification.md:9,79`).<br/>**Real UCI Online Retail verification (`docs/verification.md:36-64`, `docs/real-data-verification.json`):** `541,909` input rows → `522,504` retained lines (`19,405` excluded), `GBP 10,246,820.87` exact Decimal SQL reconciliation; 14-day holdout `weekday_mean` MAE `GBP 18,629.45/day` (`32.07%` WAPE) vs `seasonal_naive` MAE `GBP 20,412.04/day` (`35.13%` WAPE); `23/23` pytest + PostgreSQL 16 + Docker checks in GitHub Actions run `44109069269` (`docs/verification.md:83`). | **Verified & strongly recommended for Phase 3** |

### C. CommerceLab (`CommerceLab` @ `68d70a3`)

| Displayed Claim / Metric | Portfolio Location | Source Repository Citation | Verdict |
|---|---|---|---|
| `5,757` filtered demo event rows (simulated) | `src/data/caseStudies.ts:107` | `commerce-lab/docs/verification.md:9`, visible in `screenshots/dashboard.png` | **Verified** |
| `585` distinct simulated visitors | `src/data/caseStudies.ts:108` | `commerce-lab/docs/verification.md:9`, visible in `screenshots/dashboard.png` (`585` visitors, `145` purchasing users, `24.8%` conversion) | **Verified** |
| `Offline` default local run mode; BigQuery optional | `src/data/caseStudies.ts:109` | `commerce-lab/README.md:26-37`, `docs/architecture.md:16` | **Verified** |
| SQL funnel excerpt (`COUNT(DISTINCT user_pseudo_id)`) | `src/data/caseStudies.ts:100-104` | `commerce-lab/sql/funnel.sql` @ `68d70a3` | **Verified** |
| `9` pytest unit tests + Ruff + 7 Streamlit tabs verified | Not shown in stats | `commerce-lab/docs/verification.md:7-11` | **Verified & available** |

### D. UD Camera (Private `ud-camera` @ `9007d96`)

| Displayed Claim / Metric | Portfolio Location | Source Repository Citation | Verdict |
|---|---|---|---|
| `FIFO` + manual stock-batch cost allocation on invoices | `src/app/page.tsx:128`, `src/data/caseStudies.ts:58` | `ud-camera/src/services/sales.service.ts:87-165` | **Verified** |
| `Atomic` transactional invoice + stock + movement + audit writes (with deterministic `productId` lock ordering) | `src/app/page.tsx:127`, `src/data/caseStudies.ts:59` | `ud-camera/src/services/sales.service.ts:28-38`, `docs/SALES_ARCHITECTURE.md:14-24,70-90`, `docs/STOCK_ARCHITECTURE.md:35-69` | **Verified** |
| `Append-only` audit history & immutable invoice triggers in PostgreSQL | `src/app/page.tsx:129`, `src/data/caseStudies.ts:60` | `ud-camera/prisma/sql/06_invoice_immutability.sql:24-77`, `prisma/sql/07_append_only_audit_log.sql:8-21` | **Verified** |
| Multi-branch stock (`Panadura` and `Chilaw` locations) | `src/data/caseStudies.ts:44,47` ("location-aware stock") | `ud-camera` commit `8db4aaa`, `prisma/migrations/20261010105500_add_locations_and_location_stock/migration.sql`, `src/services/sales.service.ts:12-24` *(keep store branch names generic in public copy unless approved)* | **Verified** |

### E. LanDrop (`LanDrop` @ `3ab0a35`)

| Displayed Claim / Metric | Portfolio Location | Source Repository Citation | Verdict |
|---|---|---|---|
| `TCP 55001` transfer channel & `UDP 55002` discovery channel | `src/data/caseStudies.ts:229-230` | `landrop/README.md:112-113` | **Verified** |
| `4 MiB` raw/decompressed chunk cap; `64 KiB` control payload cap | `src/data/caseStudies.ts:231` | `landrop/LanDrop/Networking/StreamExtensions.cs:19-20`, `README.md:50` | **Verified** |
| `30 sec` handshake and payload read timeout; no idle timeout between frames | `src/data/caseStudies.ts:232` | `landrop/LanDrop/Networking/FileReceiver.cs:36`, `README.md:50` | **Verified** |
| Checksum wording mismatch in `AI_HANDOFF.md:61` ("SHA-256 check") vs `caseStudies.ts:226` ("streaming checksum") | `AI_HANDOFF.md:61` (doc only, not public UI) | `landrop/README.md:12,25` — streaming transfer checksum is a **64-bit SIMD `FastHash`**, whereas `SHA-256` is the release ZIP checksum (`TransferSession.cs:38` has an XML doc comment mentioning SHA-256, while `README.md:12` specifies 64-bit streaming checksum). Public `caseStudies.ts:226` ("streaming checksum") is accurate; **note:** `public/images/landrop/protocol-flow.svg:41` says "64-bit stream checksum" (matches `README.md:12`), but is an agent-authored diagram (see Section 3 below). | **Flagged (see Asset Audit)** |

### F. KDU Academic Advisor (`kdu-academic-advisor` @ `56ccf41`)

| Displayed Claim / Metric | Portfolio Location | Source Repository Citation | Verdict |
|---|---|---|---|
| `70 / 30` default academic-fit / interest-alignment hybrid split | `src/data/caseStudies.ts:270` | `kdu-academic-advisor/docs/ai_methodology.md:150-154`, `docs/architecture.md:23,75` | **Verified** |
| `13` canonical subject-area interest dimensions | `src/data/caseStudies.ts:271` | `kdu-academic-advisor/docs/ai_methodology.md:117,132,171` | **Verified** |
| `Group 22` attribution (`IT3182 Essentials of AI`) | `src/data/projects.ts:90`, `src/data/caseStudies.ts:272` | `kdu-academic-advisor/README.md:3,176`, `src/config/settings.py:321` | **Verified** |

---

## 2. Personal Contribution / Authorship Statements Flagged

> [!WARNING]
> **Self-audit disclosure from previous commit `6ed930e`:** Earlier today, before your v2 Master Brief, I rewrote the `role` strings in `src/data/caseStudies.ts:42,75,121,164,205,246` from cautious repository-history statements (e.g. `"Personal portfolio project; repository history is under sachiyacodes."`) into specific `"Solo author... designed and built..."` / `"Contributor & repository maintainer"` claims.
>
> Checking `git shortlog -sne HEAD` across the local repositories shows:
> - `CommerceLab` (4 commits), `Touchline` (4 commits), `RetailPulse` (3 commits): all commits are authored under `sachiyacodes` / `Sachintha Wijekoon`, which reflects clean publication history, **not** granular proof against prior `AI_HANDOFF.md:58,90` notes stating feature-level personal vs AI-assisted division awaited your confirmation.
> - `LanDrop` (15 commits): 13 commits under `Sachintha Wijekoon` / `sachiyacodes` and 2 commits under `copilot-swe-agent[bot]`.
> - `KDU Academic Advisor` (38 commits): all 38 git commits are authored by `sachiyacodes`, **but** `README.md:3` credits `Group 22` without listing individual member roles, so `"Contributor & repository maintainer"` is plausible from git history yet unconfirmed by you.
> - `UD Camera` (21 commits): all 21 commits authored by `sachiyacodes`, while `docs/PORTFOLIO_EVIDENCE.md:36` explicitly noted that exact personal contribution wording awaited your confirmation.
>
> **Action required before Phase 3 ships:** You confirm your exact contribution wording (and any AI-assistance note you want or don't want) for these six projects; until confirmed, we treat feature-level split as **unverified** per Rule 5 & Rule 7.

---

## 3. Screenshot & Visual Asset Inventory (`public/images/`)

All 10 files currently in `sachintha-portfolio/public/images/` were visually inspected and SHA-256 hashed against the sibling project repositories:

| Asset Path (`public/images/...`) | Dimensions & Size | Source Provenance & SHA-256 Match | What It Actually Shows | Public Approval Status |
|---|---|---|---|---|
| `ud-camera-dashboard-sanitized.png` | `1818 × 865` · `955.7 KB` | Losslessly recompressed in `6ed930e` from user-supplied sanitized capture (`sha256:226E1A3066C10AF2`) | Dark-mode UD Camera web UI: left navigation (`Dashboard`, `Billing`, `Quotations`, `Products`, `Purchases`, `Categories`, `Brands`, `Customers`, `Reports`, `Audit Log`, `Settings`, `Backup & Restore`), 4 KPI cards (`Total Revenue`, `Total Invoices`, `Active Products`, `Customers`) with **all numeric values blurred**, top-right user identity **blurred**, empty/redacted `Revenue (Last 30 Days)` chart grid, and `Top Selling Products` / `Low Stock Alerts` headers cropped above data rows. | **Approved** (`docs/PORTFOLIO_EVIDENCE.md:19`, `docs/content-facts.md:7`). Only approved UD Camera image. |
| `touchline/dashboard.png` | `1440 × 1040` · `71.7 KB` | **Exact SHA-256 match** (`2E997F76E30AECCA`) with `epl-match-outcome-predictor/docs/images/dashboard-desktop.png` | Touchline light UI: fixture picker (`Arsenal FC` vs `Chelsea FC`, `08/01/2026`), predicted probabilities (`Home win 58.0%`, `Draw 23.0%`, `Away win 19.0%`), red historical-cutoff notice (`Results available through 2026-05-24`), and top of `03 Measured on the past`. | **Approved & verified** |
| `touchline/evaluation.png` | `1160 × 710` · `45.0 KB` | **Exact SHA-256 match** (`AEE38E0F895817AD`) with `epl-match-outcome-predictor/docs/images/evaluation.png` | Touchline model decision card: `Baseline retained`, `audited-v2`, training through `2026-05-24`, confirmation table (`Baseline 47.63% / 1.0489 / 0.00%` vs `Challenger 47.11% / 1.0302 / 0.00%`), paired 95% weekly-block intervals (`-0.53 pp [-4.44, +3.58]`, `-0.0186 [-0.0434, 0.0034]`). | **Approved & verified** |
| `touchline/dashboard-mobile.png` | `390 × 1500` · `57.9 KB` | **Exact SHA-256 match** (`551CFA12B28611ED`) with `epl-match-outcome-predictor/docs/images/dashboard-mobile.png` | Responsive mobile viewport of the same hypothetical Arsenal–Chelsea Touchline view. *(Note: `epl-match-outcome-predictor/docs/images/dashboard.png` [`189.9 KB`, `sha256:5680652038852BCA`] also exists in the source repo as a full-page desktop view.)* | **Approved & verified** |
| `retailpulse/dashboard.png` | `1440 × 1050` · `163.9 KB` | **Exact SHA-256 match** (`D35E813BACE94E72`) with `retailpulse/docs/dashboard-desktop.png` | Redesigned dark-sidebar + crisp-card RetailPulse Streamlit app: green `Synthetic demo` badge, `£392,016.00` total revenue, `5,378` orders, `£72.89` AOV, `400` known customers, weekly revenue area chart, UK/France/Germany market donut (`80.2% / 12.1% / 7.7%`), and top-products table. | **Approved & verified** |
| `retailpulse/dashboard-mobile.png` | `390 × 844` · `51.4 KB` | **Exact SHA-256 match** (`06454E8F87519E6B`) with `retailpulse/docs/dashboard-mobile.png` | Mobile viewport of RetailPulse synthetic sales overview. | **Approved & verified** |
| `commercelab/dashboard.png` | `1440 × 1000` · `184.8 KB` | **Exact SHA-256 match** (`9DB05570CEE203DF`) with `commerce-lab/screenshots/dashboard.png` | CommerceLab Streamlit app: dark navy sidebar with green `Bundled synthetic demo data` callout, `5,757 filtered event rows`, KPI cards (`585` Visitors, `145` Purchasing users, `24.8%` Visitor conversion, `USD 5,33...`), 7 module tabs, and `Shopping funnel` bar chart + conversion table. | **Approved & verified** |
| `commercelab/dashboard-mobile.png` | `390 × 844` · `55.9 KB` | **Exact SHA-256 match** (`74253003483AE1CE`) with `commerce-lab/screenshots/dashboard-mobile.png` | Mobile viewport of CommerceLab dashboard (exists in `public/images/commercelab/` though not currently listed in `caseStudies.ts:84`). | **Approved & verified** |
| `advisor/dashboard.png` | `1023 × 966` · `118.1 KB` | **Exact SHA-256 match** (`C9DB101956ADA99C`) with `kdu-academic-advisor/docs/screenshots/advisor.png` | Dark-theme React UI for KDU Academic Advisor (`Step 1 Profile`, `Information Technology`, `Year 2, Semester 2`, `Student archetypes A–F`, `IT3182 Essentials of AI · Group 22` footer). | **Approved & verified** |
| **`landrop/protocol-flow.svg`** | `1440 × 900` · `7.7 KB` | **Agent-generated SVG added in commit `6ed930e`** (`sha256:08E8DCD518CCDACF`); **NOT** from `LanDrop` repository (which contains zero `.png`/`.jpg`/`.webp`/`.svg` screenshots). | Coded architecture diagram illustrating UDP `55002` discovery and TCP `55001` 4 MiB chunk streaming. | **UNAPPROVED under Rule 6** — created by AI earlier today, not an original project artifact. Recommend **removing** this static SVG file in the redesign and instead rendering `LanDrop` with a screenshotless code/flow card (or native HTML/CSS flow nodes generated from `study.flow`) unless you capture a real Windows WPF screenshot or explicitly approve a diagram. |

**Excluded directories confirmed:** `docs/screenshots/*.png`, `docs/phase*.png`, and `templates/` exist locally (gitignored) as historical build review captures and reference templates. Per Rule 6, **zero** files from `docs/` or `templates/` are eligible for portfolio UI use.
