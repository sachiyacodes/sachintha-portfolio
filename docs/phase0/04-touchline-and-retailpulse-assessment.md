# Phase 0 Deliverable 4: Touchline, RetailPulse & CommerceLab Evidence Assessment

This report evaluates the real modeling, forecasting, and analytics depth across your three data/ML projects to establish an honest, defensible hierarchy for **data science / analytics and ML/AI internship** recruiters.

---

## 1. Touchline (`epl-match-outcome-predictor` @ `8f472cc`) — Primary ML Proof

### What is genuinely built and verified
- **Dataset & data auditing (`MODEL_REPORT.md:7-8`, `DATA_SOURCES.md`, `backend/epl/audit.py`):**
  - `6,080` real English Premier League matches across 16 seasons (`2010/11`–`2025/26`, cutoff `2026-05-24`).
  - SHA-256 byte-pinned raw data check + explicit reconciliation of `66` historical fixture-date errors in `football-data.co.uk` / source files without mutating raw bytes.
  - Separate reproducible cross-check of all `380` `2017/18` fixtures against Wyscout's CC BY 4.0 event dataset (`643,150` events) with zero date/score discrepancies (`MODEL_REPORT.md:58-59`).
- **Feature engineering & leakage prevention (`MODEL_REPORT.md:11-12`):**
  - Strictly chronological state updates: every matchday's features (exponentially decayed team attack/defence/form ratings, Elo/goal/points histories, promoted-team indicators) are computed **before** any result from that date enters state.
  - Monthly walk-forward model refitting + post-hoc temperature scaling frozen from the preceding season's out-of-time predictions.
- **Model families & experimental rigor (`MODEL_REPORT.md:9-41`, `artifacts/research-v2/`):**
  - Evaluated **5 model families** across `2,660` out-of-time development predictions (`2018/19`–`2024/25`):
    1. Corrected monthly logistic baseline (`53.01%` acc / `0.9975` log loss)
    2. Elo / rich logistic (`54.55%` / `0.9719`)
    3. Shallow gradient boosting (`53.05%` / `0.9939`)
    4. Independent Poisson (`54.59%` / `0.9660`)
    5. Dixon–Coles low-score correlation goal model (`54.36%` / `0.9665`)
  - Locked `2025/26` confirmation (`380` unseen matches) with pre-registered promotion gates (protocol SHA-256 `975dad87...`):
    - Baseline: **`47.63%` accuracy**, **`1.0489` calibrated log loss**, **`0.6320` Brier**, **`0.0237` ECE**, `0.00%` draw recall.
    - Selected challenger: **`47.11%` accuracy** (`-0.53 pp`, 95% block CI `[-4.44, +3.58]`), **`1.0302` calibrated log loss** (`-0.0186`), **`0.6190` Brier**, `0.0738` ECE, `0.00%` draw recall.
  - **Negative-result discipline:** Because the challenger improved log loss and Brier score but did **not** beat accuracy or clear all pre-locked gates (and its ECE degraded from `0.0237` to `0.0738`), the pipeline **retained the baseline** for serving (`MODEL_REPORT.md:39-41`).
  - **Secondary event-level xG experiment (`MODEL_REPORT.md:59-62`, `artifacts/shot-quality/`):** Built an out-of-time logistic shot-quality model over `6,427` non-penalty shots (`2017/18`) and tested lagged xG features on `130` Feb–May 2018 fixtures (`43.85% → 45.38%`, +2 matches—explicitly reported as inconclusive rather than hyped).
- **Shipping layer:** FastAPI serving layer + Next.js 16 TypeScript UI exposing predicted probabilities *alongside* calibration metrics, snapshot cutoff warnings, and the promotion-gate table (`touchline/dashboard.png`, `touchline/evaluation.png`).

### Verdict for ML/DS Hiring
**Exceptional ML internship proof.** Recruiters and hiring managers routinely see inflated 80%+ sports-prediction accuracy caused by lookahead leakage or cherry-picked random splits. Touchline proves you understand **temporal leakage, proper scoring rules (log loss, Brier, ECE), block bootstrap uncertainty, pre-registered promotion gates, and refusing to ship a challenger when gates fail**—plus full-stack delivery.
- *Bug to fix in Phase 3:* Fix `caseStudies.ts:151` so the `380`-match Wyscout check is accurately labeled **`2017/18`**, distinct from the `380`-match **`2025/26`** confirmation set.
- *Static data ready for Phase 5 interactive demo:* `artifacts/research-v2/` already stores committed JSON/CSV outputs.

---

## 2. RetailPulse (`retailpulse` @ `64a501a`) vs. CommerceLab (`CommerceLab` @ `68d70a3`) — Analytics Proof Comparison

Both are well-engineered Python + SQL + Streamlit projects, so Brief §3 asked whether **RetailPulse** should remain #2 (Analytics proof) or swap with **CommerceLab**:

| Dimension | RetailPulse (`retailpulse` @ `64a501a`) | CommerceLab (`CommerceLab` @ `68d70a3`) |
|---|---|---|
| **Data engineering & SQL depth** | **Higher:** Python batch cleaner with hash manifest & row-exclusion reconciliation + transactional **PostgreSQL 16 star-schema loader** + **14 analytical SQL views** (`sql/analytics.sql`) + Docker Compose (`docs/verification.md:25,83`). | Parameterized **BigQuery SQL** extraction/funnel/RFM scripts (`sql/*.sql`) + local CSV schema validator (`validation.py`); no relational warehouse loader. |
| **Statistical / forecasting modeling** | **Time-series baseline forecasting:** `seasonal_naive` vs 56-day `weekday_mean`, evaluated across **3 expanding-window folds + 1 untouched 14-day holdout** using MAE, RMSE, and null-safe WAPE (`docs/forecasting.md:9-35`). | **Inferential summaries:** Wilson 95% conversion intervals, seeded 2,000-draw percentile bootstrap for mean customer spend, rule-based RFM, and an educational synthetic two-sided proportion z-test (`docs/architecture.md:19-21`). |
| **Real-world dataset verification** | **YES — Verified on real UCI Online Retail (`541,909` raw → `522,504` cleaned rows, `GBP 10,246,820.87` exact Decimal SQL match, real holdout MAE/WAPE recorded in `docs/real-data-verification.json` & `docs/verification.md:34-65`)**, while keeping default UI screenshots synthetic (`GBP 392,016` / `10,738` rows). | **No real-data run committed** — bundled dataset is 100% deterministic simulated (`5,757` rows, `585` users); optional BigQuery public sample path is code-verified by unit tests (`9 passed`) without a committed BigQuery run report. |
| **Test & CI evidence** | **23 pytest tests** (including live PostgreSQL 16 integration, rollback check, and container HTTP health) verified in hosted GitHub Actions run `44109069269` (`docs/verification.md:83`). | **9 pytest tests** + Ruff + demo validation script (`docs/verification.md:7-12`). |
| **Visual quality of screenshot** | Very crisp dark-sidebar + emerald KPI dashboard (`public/images/retailpulse/dashboard.png`) with visible `Synthetic demo` pill. | Clean Streamlit funnel view (`public/images/commercelab/dashboard.png`), slightly more standard Streamlit layout (`USD 5,33...` truncated in 4th KPI card). |

### Comparison Verdict
**Keep RetailPulse as Primary Analytics & Data Pipeline Proof (do NOT swap with CommerceLab), AND surface RetailPulse's real-data UCI verification in its case study.**
- In the current portfolio (`caseStudies.ts:189-198`), RetailPulse looks weaker than it actually is because `caseStudies.ts` omitted `docs/real-data-verification.json` (`541,909` UCI rows, exact Decimal SQL reconciliation, `32.07%` vs `35.13%` holdout WAPE, and 23-test PostgreSQL/Docker CI). Once those verified facts are surfaced (with clear separation between the **synthetic UI screenshot** and the **verified UCI pipeline/SQL/holdout audit**), RetailPulse is decisively stronger than CommerceLab for Data Science / Data Engineering / Analytics roles.
- **CommerceLab** remains a strong #4 breadth project showcasing **product analytics (funnels, cohorts, RFM, Wilson/bootstrap CIs, BigQuery SQL)**—and its committed `sql/funnel.sql` excerpt works cleanly in the consistent template.
