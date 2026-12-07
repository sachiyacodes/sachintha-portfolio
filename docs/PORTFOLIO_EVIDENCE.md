# Portfolio Evidence Inventory

**Review date:** 18 November 2026  
**Purpose:** Milestone 0 source review for the recruiter-focused portfolio update.  
**Scope:** Read-only review of portfolio source/assets and current project repository sources/docs. This is not a fresh run of every project's tests, an independent security audit, or a live deployment check.

## Source-of-truth policy applied

Current project default-branch source and configuration take precedence over older local checkouts, older portfolio copy and planning notes. Repository verification reports are recorded as reported checks; they were not freshly rerun in this review.

## Site structure and assets

- The homepage features UD Camera, CommerceLab and Touchline; supporting projects include RetailPulse, LanDrop and KDU Academic Advisor.
- The Work index already has Analytics, Software, Research and Group work filters. Reuse this infrastructure for role discovery.
- The site already exports a page title, description, conditional canonical URL, sitemap and Open Graph image. Check deployed output after the SITE_URL redeployment instead of adding duplicate SEO infrastructure.
- No résumé PDF was found in the portfolio repository. Do not add a download link until an approved file is provided.
- No LanDrop app screenshot is present. Do not fabricate one.
- SHA-256 hashes of CommerceLab desktop, Touchline dashboard/evaluation and RetailPulse dashboard captures match corresponding local project image files. These are authentic project captures.
- UD Camera has one sanitized dashboard screenshot. Existing approval covers this redacted image; additional private project information or imagery still needs publication approval.

## Project evidence

### UD Camera

**Source reviewed:** Private GitHub repository, current main commit 9007d9676d526c59a1fffb76e098e5b274471e67.

**Verified from source:**
- Next.js App Router, TypeScript, Prisma client and PostgreSQL schema.
- Supabase Auth is used for staff sessions: the Supabase server client and auth guard call Supabase auth; middleware checks Supabase auth cookies. Current source does not show NextAuth in these auth paths.
- Current source has product, stock, purchase-order, invoice, audit and reporting routes/services.
- SQL triggers protect invoice records and enforce append-only audit logs. Sales and stock service test files exist.

**Caveats:**
- Repository README status text is stale: it still describes modules as placeholders. Do not use that statement to characterize current implementation.
- Source review does not establish a live database, production deployment, current store usage, or successful test run in this review.
- Repo-level commit authorship is under sachiyacodes, but precise personal contribution wording and any AI-assistance disclosure need Sachintha's confirmation before the case study claims sole implementation of particular subsystems.
- Do not publicly expose source links, credentials, customer data or exact business figures.

**Safe case-study direction:** Explain a verified invoice/stock workflow and its transaction/immutability design at a high level, after confirming the planned detail is approved for public disclosure. Keep deployment/live database status unverified unless directly checked.

### CommerceLab

**Source reviewed:** Public GitHub main commit 68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c.

**Verified from current project docs/code:**
- Local-first Python, Pandas, Streamlit and SQL analytics; optional BigQuery ingestion.
- The bundled CSV is deterministic simulated data, not Google's GA4 public sample.
- Validation checks required schema, dates/timestamps, price and quantity values, duplicate rows and user IDs; invalid input fails visibly.
- SQL funnel stages use distinct-user counts per event. The query explicitly warns that counts are descriptive and do not prove users followed the ordered path.
- The repository verification record reports 9 tests passed, Ruff passed, demo validation passed with 5,757 rows and 585 generated users, and the dashboard checked in seven tabs. These are the repo's recorded results, not freshly rerun here.
- The README states the A/B module uses seeded synthetic assignment and is educational only.

**Caveats:**
- A local checkout at commit 1a60688 has no configured remote and does not match the portfolio's reviewed commit. Do not use it to update claims until reconciled.
- Any new behavioral finding must be recomputed from the exact reviewed dataset and labeled synthetic.

**Safe case-study direction:** Show the validation boundary, representative funnel query and non-sequential event-count limitation. Do not label sample data as Google's or invent a business outcome.

### Touchline

**Source reviewed:** Public GitHub main commit 8f472cc6cc114b0a4b70121323d67a897d7a299c.

**Verified from current project code/report:**
- Historical EPL data and time-aware features. Feature code computes same-day fixture features before adding same-day outcomes to history.
- The model report describes 6,080 matches through 24 May 2026, 66 fixture-date corrections and a 380-match 2025/26 confirmation set.
- Confirmation: baseline accuracy 47.63%; challenger accuracy 47.11%. Challenger log loss is lower, but locked promotion conditions were not all met; the corrected baseline remains active.
- Model report warns against comparing some older scores with the new protocol and notes uncertainty/coverage limits.
- Portfolio dashboard and evaluation images hash-match the available local Touchline image files.

**Caveats:**
- A local checkout at commit 346ad56 is not the reviewed current main revision. Use the pinned GitHub source/report for current claims.
- Exact individual implementation scope should be confirmed before writing a detailed personal-contribution claim.

**Safe case-study direction:** Show time-based evaluation, baseline-versus-challenger evidence and the decision to retain the baseline. Never claim the model improved overall or is a live forecast.

### RetailPulse

**Source reviewed:** Public GitHub main commit 64a501a21cdd3b2d3db0f210f4eac6c2767f0079.

**Verified from current project README/report/code:**
- Python pipeline, optional PostgreSQL star-schema warehouse, Streamlit dashboard and time-aware aggregate revenue forecasts.
- Default data is synthetic. The pipeline supports explicit external CSV/XLSX input.
- README documents 14 analytics views, chronological development folds and a separate final holdout.
- Current verification report records 22 tests passed and one live PostgreSQL test skipped for the dashboard redesign. The original delivery report has separate database test results; do not merge those statuses into one blanket claim.
- Portfolio dashboard image hash-matches the available local RetailPulse screenshot.

**Caveats:**
- The local RetailPulse folder is not a Git checkout, so it cannot establish current source revision. Use the linked GitHub commit.
- Do not claim a native Power BI report or production deployment; project documentation says neither is verified.
- Forecast scope is daily aggregate positive merchandise revenue, not SKU demand or profit.

### LanDrop

**Source reviewed:** Public GitHub main commit 3ab0a35b6822a7b08a72f6d7374f7f211044d47e.

**Verified from current project docs/code:**
- C#/WPF Windows application using local-network discovery and TCP streaming, with file/folder flows, pause/resume/cancel, bounded chunks and transfer history.
- README describes a streaming 64-bit checksum for accidental corruption detection; it does not provide cryptographic authenticity or encryption.
- Current release is v2.0.1-rc.1 prerelease. Physical two-PC, WiFi Direct and mixed-version checks remain.
- Performance depends on hardware/network; no reproducible benchmark is committed.
- Current commit history includes both Sachintha and Copilot authors.

**Caveats:**
- No app capture is in portfolio assets. Obtain and review a genuine screenshot before adding visual media.
- Commit history does not specify which components Sachintha personally implemented versus Copilot contributions. Confirm before making a detailed contribution claim.
- Never claim end-to-end encryption, verified peer identity or benchmarked multi-gigabyte performance.

### KDU Academic Advisor

**Source reviewed:** Public GitHub main commit 56ccf41ac97b3cc192760d9c3a0200eb5a72f707.

**Verified from current project README:**
- KDU IT3182 Essentials of Artificial Intelligence, Group 22 academic decision-support prototype.
- README states curriculum/grading details are illustrative and recommendations do not replace official academic advice.
- The repo documents a demo URL; live behavior was not checked in this review.
- Portfolio repository includes an advisor dashboard image.

**Caveats:**
- README does not identify individual task allocation. Do not claim sole authorship or attribute a specific subsystem to Sachintha without confirmation.
- Treat the demo as unverified until opened and checked.

## Pending confirmations before final copy

1. Sachintha's precise contribution to each featured project, including whether/how to disclose AI coding assistance and group task allocation.
2. Approval for additional public UD Camera architectural details or screenshots beyond the already redacted capture.
3. An approved résumé PDF, if a download link is desired.
4. A genuine LanDrop UI capture, if image evidence is desired.
5. Whether to include/verify the Academic Advisor live demo link.

## Checks not performed in this inventory

- No project test suites were run during this source-reading pass.
- No fresh project build or browser audit was performed.
- No live database, store account, production project, LAN hardware transfer or Academic Advisor demo was tested.
- No portfolio changes were pushed or deployed.

