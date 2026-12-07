import type { ProjectBadge } from "@/data/projects";

export type CaseMedia = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  number: string;
  title: string;
  titleAccent: string;
  fullTitle: string;
  category: string;
  templateTier: "data-ml-flagship" | "software-flagship" | "breadth";
  accentHex: string;
  badges: ProjectBadge[];
  summary: string;
  status: string;
  role: string;
  stack: string[];
  sourceCommit?: string;
  repo?: string;
  demo?: string;
  releaseUrl?: string;
  releaseLabel?: string;
  sourceDocs: { label: string; href: string }[];
  sourceNote?: string;
  media: CaseMedia[];
  flow: string[];
  problem: string;
  dataAndAudit?: string;
  approach: string[];
  decisions: { title: string; detail: string }[];
  querySample?: { title: string; lang: "sql" | "python" | "typescript"; sql: string; explanation: string; sourceHref: string };
  evidence: { value: string; label: string; detail: string; sourceRef: string }[];
  limits: string[];
  note?: string;
};

const commitUrl = (repo: string, commit: string) => `${repo}/tree/${commit}`;

const commerceRepo = "https://github.com/sachiyacodes/CommerceLab";
const touchlineRepo = "https://github.com/sachiyacodes/epl-match-outcome-predictor";
const retailRepo = "https://github.com/sachiyacodes/retailpulse";
const landropRepo = "https://github.com/sachiyacodes/LanDrop";
const advisorRepo = "https://github.com/sachiyacodes/kdu-academic-advisor";

export const caseStudies: CaseStudy[] = [
  {
    slug: "touchline",
    number: "01",
    title: "Touch",
    titleAccent: "line",
    fullTitle: "Touchline",
    category: "Machine Learning · Probabilistic Forecasting",
    templateTier: "data-ml-flagship",
    accentHex: "#10B981",
    badges: [
      { label: "Real data", tone: "success" },
      { label: "Audited", tone: "neutral" },
    ],
    summary: "A historical Premier League probability research application that pairs walk-forward match predictions with calibration metrics, source checksum audits, and pre-registered model promotion gates.",
    status: "v0.1.0 local research preview · audited commit 8f472cc",
    role: "Personal research project; repository commit history is under Sachintha Wijekoon / sachiyacodes.",
    stack: ["Python", "scikit-learn", "NumPy / SciPy", "FastAPI", "Next.js 16", "TypeScript"],
    sourceCommit: "8f472cc6cc114b0a4b70121323d67a897d7a299c",
    repo: touchlineRepo,
    releaseUrl: `${touchlineRepo}/releases/tag/v0.1.0`,
    releaseLabel: "v0.1.0 research preview",
    sourceDocs: [
      { label: "Model comparison report", href: `${touchlineRepo}/blob/8f472cc6cc114b0a4b70121323d67a897d7a299c/MODEL_REPORT.md` },
      { label: "Reproducibility guide", href: `${touchlineRepo}/blob/8f472cc6cc114b0a4b70121323d67a897d7a299c/docs/REPRODUCIBILITY.md` },
      { label: "Data sources & Wyscout audit", href: `${touchlineRepo}/blob/8f472cc6cc114b0a4b70121323d67a897d7a299c/DATA_SOURCES.md` },
    ],
    media: [
      {
        src: "/images/touchline/dashboard.png",
        alt: "Touchline hypothetical Arsenal versus Chelsea probability view with historical-data warnings",
        caption: "Fixture probability view · historical data cutoff 24 May 2026",
        width: 1440,
        height: 1040,
      },
      {
        src: "/images/touchline/evaluation.png",
        alt: "Touchline confirmation report showing the baseline-retained decision and model metrics",
        caption: "Locked 2025/26 confirmation report · baseline retained over challenger",
        width: 1160,
        height: 710,
      },
      {
        src: "/images/touchline/dashboard-mobile.png",
        alt: "Touchline responsive mobile dashboard with historical-results and uncertainty caveats",
        caption: "Mobile viewport (390×1500) · hypothetical post-cutoff fixture",
        width: 390,
        height: 1500,
      },
    ],
    flow: [
      "SHA-256 raw source audit & 66 date repairs",
      "Strictly earlier-date feature state updates",
      "7-season walk-forward model comparison (5 families)",
      "Preceding-season frozen temperature calibration",
      "Locked 2025/26 confirmation & promotion gate",
      "FastAPI serving + Next.js diagnostics UI",
    ],
    problem: "Sports prediction demos routinely report inflated accuracy from random splits, same-day score leakage, or post-hoc threshold tuning. Touchline was built to test whether richer football rating and goal models actually beat a clean baseline under strict chronological rules — and to display the evaluation evidence beside every probability.",
    dataAndAudit: "6,080 real English Premier League fixtures (2010/11 through 24 May 2026). Raw source bytes remain immutable while an audit pass applies 66 documented fixture-date repairs. All 380 fixtures from the 2017/18 season (6.25% of the dataset) were independently cross-checked against Wyscout's CC BY 4.0 event release (643,150 events) with zero date or score conflicts.",
    approach: [
      "For every matchday, team features update only after all fixtures on that date receive their pre-match feature vectors, preventing same-day leakage. Models refit monthly moving forward through time.",
      "Across seven development seasons (2018/19–2024/25; 2,660 out-of-time predictions per family), five families were benchmarked: corrected monthly logistic baseline (53.01% acc / 0.9975 log loss), Elo / rich logistic (54.55% / 0.9719), shallow boosting (53.05% / 0.9939), independent Poisson (54.59% / 0.9660), and Dixon–Coles (54.36% / 0.9665).",
      "Before touching the unseen 2025/26 confirmation season (380 matches), promotion criteria were locked (protocol SHA-256 975dad87...): positive confirmation accuracy gain, a 95% weekly-block bootstrap accuracy interval strictly above zero, and calibrated log loss no more than 0.01 worse.",
    ],
    decisions: [
      {
        title: "Chronological walk-forward splits only",
        detail: "Random k-fold splits leak later-season team strength backward in time. Monthly walk-forward refitting with frozen preceding-season temperature scaling mirrors real out-of-time forecasting.",
      },
      {
        title: "Retain the baseline when promotion gates fail",
        detail: "On the 2025/26 confirmation set, the selected challenger improved calibrated log loss (1.0302 vs 1.0489) and Brier score (0.6190 vs 0.6320) but scored 47.11% accuracy vs the baseline's 47.63% (-0.53 pp, 95% CI [-4.44, +3.58]) with higher ECE (0.0738 vs 0.0237). Criteria were not relaxed; the baseline stayed active.",
      },
      {
        title: "Keep secondary xG experiments separate from serving",
        detail: "An out-of-time logistic shot-quality model over 6,427 non-penalty 2017/18 shots yielded +2 correct outcomes across 130 fixtures (43.85% to 45.38%) — documented honestly as inconclusive rather than promoted.",
      },
    ],
    evidence: [
      { value: "6,080", label: "Audited EPL fixtures", detail: "2010/11–2025/26 real results; 66 source date errors repaired without altering raw files.", sourceRef: "MODEL_REPORT.md:7-8" },
      { value: "2,660", label: "Walk-forward dev preds", detail: "Out-of-time predictions per configuration across 5 model families (2018/19–2024/25).", sourceRef: "MODEL_REPORT.md:9,18-24" },
      { value: "47.63%", label: "Baseline confirmation acc.", detail: "380 unseen 2025/26 matches (log loss 1.0489, ECE 0.0237) vs challenger 47.11% (log loss 1.0302).", sourceRef: "MODEL_REPORT.md:33-34" },
      { value: "380", label: "2017/18 Wyscout checks", detail: "100% identity, date, and full-time score agreement against Wyscout event metadata.", sourceRef: "MODEL_REPORT.md:58" },
    ],
    limits: [
      "Historical research MVP — not a live match feed, not betting advice, and no betting-profitability simulation was run.",
      "Neither the baseline nor the challenger predicted Draw as the top argmax class on 2025/26 confirmation (0.00% draw recall).",
      "Only the 380 matches in 2017/18 have independent Wyscout reconciliation; the remaining 5,700 fixtures rely on structural audit checks.",
      "2025/26 confirmation is now inspected; any further model iteration requires a fresh future holdout season.",
    ],
    note: "Screenshots display a hypothetical Arsenal vs Chelsea query dated 1 August 2026, past the 24 May 2026 training cutoff.",
  },
  {
    slug: "retailpulse",
    number: "02",
    title: "Retail",
    titleAccent: "Pulse",
    fullTitle: "RetailPulse",
    category: "Data Engineering · Analytics & Time-Series Forecasting",
    templateTier: "data-ml-flagship",
    accentHex: "#06B6D4",
    badges: [
      { label: "Synthetic data", tone: "warn" },
      { label: "Audited", tone: "neutral" },
    ],
    summary: "A reproducible Python batch pipeline that cleans retail transactions, loads an atomic PostgreSQL star schema with 14 analytical SQL views, serves a Streamlit dashboard, and validates daily revenue baselines on an untouched temporal holdout.",
    status: "v1.0.0 source release · hosted PostgreSQL & Docker CI verified",
    role: "Personal portfolio project; repository commit history is under Sachintha Wijekoon / sachiyacodes.",
    stack: ["Python", "Pandas", "PostgreSQL 16", "SQL", "Streamlit", "Docker"],
    sourceCommit: "64a501a21cdd3b2d3db0f210f4eac6c2767f0079",
    repo: retailRepo,
    releaseUrl: `${retailRepo}/releases/tag/v1.0.0`,
    releaseLabel: "v1.0.0 source",
    sourceDocs: [
      { label: "Delivery & real-UCI verification", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/docs/verification.md` },
      { label: "Forecasting methodology", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/docs/forecasting.md` },
      { label: "Architecture & SQL guide", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/docs/architecture.md` },
    ],
    media: [
      {
        src: "/images/retailpulse/dashboard.png",
        alt: "RetailPulse sales overview showing synthetic demo data, sales KPIs and product analysis",
        caption: "Streamlit sales overview · seeded synthetic demo (£392,016.00 · 10,738 lines)",
        width: 1440,
        height: 1050,
      },
      {
        src: "/images/retailpulse/dashboard-mobile.png",
        alt: "RetailPulse responsive dashboard on a mobile viewport",
        caption: "Mobile viewport (390×844) · synthetic demonstration dataset",
        width: 390,
        height: 844,
      },
    ],
    flow: [
      "Seeded demo generator or UCI XLSX/CSV input",
      "Clean, reconcile exclusions & write SHA-256 manifest",
      "Shared transactions.csv batch contract",
      "Atomic PostgreSQL star schema + 14 SQL views",
      "3 expanding folds + separate 14-day holdout forecast",
    ],
    problem: "Retail reporting often drifts when a dashboard, a SQL warehouse, and a forecasting script clean raw invoice lines differently. RetailPulse ties all three consumers to a single audited batch output with reconciled row exclusions and exact Decimal revenue checks.",
    dataAndAudit: "Default repo execution uses a deterministic synthetic generator (10,738 cleaned rows, £392,016.00 revenue) so the project runs offline without database credentials. Independently, the pipeline and PostgreSQL warehouse were verified end-to-end on the public UCI Online Retail workbook (541,909 raw rows → 522,504 retained purchase lines, 19,405 excluded rows, £10,246,820.87 exact Decimal SQL reconciliation).",
    approach: [
      "The ingestion pipeline validates invoice lines, logs sequential exclusion counts in quality_report.json, records input/output SHA-256 hashes in manifest.json, and writes a canonically ordered transactions.csv.",
      "An optional PostgreSQL loader replaces warehouse snapshots atomically inside a transaction and exposes 14 analytical views covering KPIs, daily/monthly growth, cohorts, market share, and product rankings.",
      "Daily aggregate GBP revenue is evaluated across three non-overlapping expanding-window development folds (minimum 28 training days, 14-day horizon) comparing seasonal_naive (last 7 days) against weekday_mean (56-day weekday average) before scoring once on an untouched 14-day holdout.",
    ],
    decisions: [
      {
        title: "Single cleaned batch contract across Python and SQL",
        detail: "Both Streamlit and the PostgreSQL star-schema loader consume the same cleaned transactions.csv, guaranteeing orders, customers, units, and Decimal revenue match identically.",
      },
      {
        title: "Separate model selection from the final holdout",
        detail: "Mean development-fold MAE selects weekday_mean; automated tests assert that mutating final holdout values cannot alter development scores or model choice.",
      },
      {
        title: "Report null-safe WAPE instead of unstable MAPE",
        detail: "Zero-sales calendar days make MAPE undefined; RetailPulse reports MAE, RMSE, and WAPE (returning JSON null only if all actuals are zero) with no fabricated confidence bands.",
      },
    ],
    evidence: [
      { value: "522,504", label: "Real UCI lines reconciled", detail: "Cleaned from 541,909 UCI rows; £10,246,820.87 matched exactly between CSV and PostgreSQL.", sourceRef: "docs/verification.md:40-50" },
      { value: "32.07%", label: "UCI 14-day holdout WAPE", detail: "weekday_mean (£18,629/day MAE) vs seasonal_naive 35.13% WAPE (£20,412/day MAE).", sourceRef: "docs/verification.md:60-63" },
      { value: "14", label: "PostgreSQL SQL views", detail: "Star schema, foreign keys, snapshot reload, and rollback verified on PostgreSQL 16/18.", sourceRef: "docs/verification.md:25,83" },
      { value: "23 / 23", label: "CI tests + Docker health", detail: "Passed in GitHub Actions run 44109069269 with disposable PostgreSQL 16 and container checks.", sourceRef: "docs/verification.md:17,83" },
    ],
    limits: [
      "All committed dashboard screenshots show seeded synthetic demo data (£392,016.00), not the UCI Online Retail run.",
      "Forecasts cover aggregate daily positive GBP merchandise revenue only — not SKU demand, returns, profit, or calibrated prediction intervals.",
      "Zero-filling missing calendar dates assumes extract completeness; the final day in UCI Online Retail ends at 12:50 and may be partial.",
      "No native Power BI .pbix file or hosted cloud Streamlit deployment is supplied.",
    ],
    note: "Hosted CI verification is recorded at GitHub Actions run 44109069269; raw UCI customer data is not redistributed in the repo.",
  },
  {
    slug: "ud-camera",
    number: "03",
    title: "UD",
    titleAccent: "Camera",
    fullTitle: "UD Camera",
    category: "Software Engineering · Retail POS & Inventory (Private)",
    templateTier: "software-flagship",
    accentHex: "#F59E0B",
    badges: [
      { label: "Private", tone: "warn" },
    ],
    summary: "A private full-stack retail operations system connecting multi-branch camera-store inventory, supplier purchase orders, FIFO cost-batch tracking, POS invoicing, and database-enforced audit history.",
    status: "Private source reviewed at commit 9007d96 · live deployment unverified",
    role: "Private project owned under sachiyacodes; reviewed repository commits are authored by Sachintha Wijekoon.",
    stack: ["Next.js 16", "TypeScript", "React 19", "Tailwind CSS v4", "Prisma 7", "Supabase Auth / PostgreSQL"],
    sourceDocs: [],
    sourceNote: "Private repository reviewed read-only at commit 9007d96. Public repository links, branch specifics, and store figures are intentionally omitted.",
    media: [
      {
        src: "/images/ud-camera-dashboard-sanitized.png",
        alt: "UD Camera dashboard screenshot with account identity, KPI values, and chart data obscured",
        caption: "Approved dark-mode dashboard capture · identity and business metrics obscured",
        width: 1818,
        height: 865,
      },
    ],
    flow: [
      "Supabase Auth session & server role guard",
      "Multi-location catalog & purchase-order stock batches",
      "Sorted productId FOR UPDATE row locking",
      "FIFO / manual cost-batch invoice depletion & snapshots",
      "PL/pgSQL immutable invoices & append-only audit log",
    ],
    problem: "A retail store needs stock counts, supplier purchase costs, and checkout invoices to stay consistent under concurrent staff usage — where products change price over time, yet historical invoices and audit logs must never be silently altered.",
    approach: [
      "Classified strictly as full-stack software engineering (zero computer-vision or ML components). All database writes stay behind Next.js server routes/actions, service modules, and Prisma repositories with Zod validation and Decimal arithmetic.",
      "Checkout runs inside a single database transaction: it generates an atomic invoice number, sorts line items by productId ascending to prevent deadlocks, locks product and branch-stock rows via SELECT ... FOR UPDATE, enforces minimum selling price floors, depletes StockBatch cost records (FIFO or manual selection), and snapshots item/warranty details.",
      "Custom PostgreSQL triggers enforce financial record integrity below the application layer: invoice headers (except internal notes), invoice line items, and audit_logs reject UPDATE and DELETE statements at the database engine level.",
    ],
    decisions: [
      {
        title: "Deterministic FOR UPDATE lock ordering across stock and sales",
        detail: "Sorting multi-item invoices by productId before acquiring row locks prevents concurrent checkouts from deadlocking, while uniform FOR UPDATE locking handles Stock In, Stock Out, and exact Stock Adjustments consistently.",
      },
      {
        title: "Database-level invoice immutability & append-only audit triggers",
        detail: "PL/pgSQL triggers (06_invoice_immutability.sql, 07_append_only_audit_log.sql) ensure neither an application bug nor direct SQL access can mutate finalized financial lines or erase audit history.",
      },
      {
        title: "Batch-level cost traceability (FIFO + manual override)",
        detail: "Purchase receipts create unit-cost batches; invoice allocation records exact batch consumption so cost history survives catalog edits.",
      },
      {
        title: "Strict public privacy boundary",
        detail: "Only one sanitized dashboard capture is published, with account identity, KPI figures, chart values, and dates blurred.",
      },
    ],
    evidence: [
      { value: "FIFO", label: "Batch cost allocation", detail: "Purchase batches depleted per invoice line with manual batch override validation.", sourceRef: "src/services/sales.service.ts:88-165" },
      { value: "Atomic", label: "Deadlock-safe checkout", detail: "Single Prisma transaction with sorted productId FOR UPDATE locks and atomic counters.", sourceRef: "docs/SALES_ARCHITECTURE.md:14-24,70-90" },
      { value: "Append-only", label: "PostgreSQL SQL triggers", detail: "Database triggers block updates/deletes on invoice_items and audit_logs.", sourceRef: "prisma/sql/06 & 07" },
      { value: "Redacted", label: "Privacy-cleared capture", detail: "Real UI chrome shown with all store numbers and user identity obscured.", sourceRef: "public/images/ud-camera-dashboard-sanitized.png" },
    ],
    limits: [
      "This portfolio audit inspected source code and SQL migrations at commit 9007d96 only; live store deployment and production database state are not verified here.",
      "The private repository's older README still lists early placeholder milestones and lags behind the implemented services.",
      "Application connections use a privileged server-side Postgres role without table-level Row Level Security, relying on server-only secrets and service-layer role guards.",
    ],
    note: "Private source repository is intentionally unlinked. No customer, supplier, or financial figures are disclosed.",
  },
  {
    slug: "commercelab",
    number: "04",
    title: "Commerce",
    titleAccent: "Lab",
    fullTitle: "CommerceLab",
    category: "Product Analytics · GA4 Event Streams",
    templateTier: "breadth",
    accentHex: "#60A5FA",
    badges: [
      { label: "Synthetic data", tone: "warn" },
    ],
    summary: "A reproducible ecommerce event analytics workspace validating GA4-shaped exports and exploring distinct-user shopping funnels, acquisition channels, retention cohorts, RFM segments, and statistical intervals.",
    status: "v1.0.0 runnable local project · audited commit 68d70a3",
    role: "Personal portfolio project; repository commit history is under Sachintha Wijekoon / sachiyacodes.",
    stack: ["Python", "Pandas", "BigQuery SQL", "Streamlit", "pytest"],
    sourceCommit: "68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c",
    repo: commerceRepo,
    releaseUrl: `${commerceRepo}/releases/tag/v1.0.0`,
    releaseLabel: "v1.0.0 source",
    sourceDocs: [
      { label: "Architecture", href: `${commerceRepo}/blob/68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c/docs/architecture.md` },
      { label: "Data dictionary", href: `${commerceRepo}/blob/68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c/docs/data_dictionary.md` },
      { label: "GA4 SQL normalizer", href: `${commerceRepo}/blob/68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c/sql/normalize_ga4_events.sql` },
    ],
    media: [
      {
        src: "/images/commercelab/dashboard.png",
        alt: "CommerceLab desktop dashboard showing funnel analysis and a synthetic-data disclosure",
        caption: "Streamlit funnel view · deterministic simulated dataset (5,757 rows · 585 users)",
        width: 1440,
        height: 1000,
      },
      {
        src: "/images/commercelab/dashboard-mobile.png",
        alt: "CommerceLab mobile viewport showing responsive KPI and funnel layout",
        caption: "Mobile viewport (390×844) · bundled simulated events",
        width: 390,
        height: 844,
      },
    ],
    flow: [
      "Bundled simulated CSV or optional GA4 BigQuery loader",
      "Schema, timestamp, duplicate & null-ID validation gate",
      "Event-item grain handling & currency filtering",
      "Funnels, cohorts, RFM + Wilson/bootstrap 95% CIs",
      "7-tab Streamlit analytics workspace",
    ],
    problem: "Raw event-item exports inflate counts when multi-item events, mixed currencies, or missing user IDs aren't validated before computing conversion funnels and spend metrics.",
    approach: [
      "Ingestion enforces a normalized event-item CSV contract and blocks dashboard rendering visibly if schema, numeric, duplicate, or user-ID checks fail.",
      "Includes parameterized BigQuery SQL queries (@currency required on monetary aggregations) alongside Python analytics modules for funnels, acquisition, monthly cohorts, RFM segmentation, Wilson 95% conversion intervals, and a 2,000-draw seeded bootstrap for mean customer spend.",
    ],
    decisions: [
      {
        title: "Offline deterministic demo first, BigQuery opt-in",
        detail: "Seed 20261115 generates 5,757 reproducible rows locally with zero cloud billing; Google's public GA4 BigQuery dataset remains an explicit opt-in loader.",
      },
      {
        title: "Explicit event-item grain & distinct-user funnel counts",
        detail: "One multi-item purchase creates multiple rows, so stage reach counts distinct user_pseudo_id values rather than row totals.",
      },
      {
        title: "Quarantine synthetic A/B simulation",
        detail: "The A/B tab labels its seeded randomized assignment and two-sided z-test strictly as an educational module, never real experiment evidence.",
      },
    ],
    querySample: {
      title: "Distinct-user reach per shopping funnel stage",
      lang: "sql",
      sql: "WITH counts AS (\n  SELECT event_name, COUNT(DISTINCT user_pseudo_id) AS users\n  FROM `project.dataset.commercelab_events`\n  WHERE event_name IN ('session_start','view_item','add_to_cart','begin_checkout','purchase')\n  GROUP BY event_name\n)\nSELECT event_name, users\nFROM counts;",
      explanation: "Counting DISTINCT user_pseudo_id prevents repeated item views from inflating stage reach. The full SQL file adds fixed stage ordering and LAG() step conversion.",
      sourceHref: `${commerceRepo}/blob/68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c/sql/funnel.sql`,
    },
    evidence: [
      { value: "5,757", label: "Simulated event-item rows", detail: "Deterministic seed 20261115 local sample validated by scripts/validate_demo.py.", sourceRef: "docs/verification.md:9" },
      { value: "585", label: "Distinct demo visitors", detail: "145 purchasing users (24.8% visitor conversion with Wilson 95% bounds).", sourceRef: "docs/verification.md:9" },
      { value: "9 / 9", label: "pytest checks + Ruff", detail: "Covers schema validation, currency filtering, and statistical intervals across 7 UI tabs.", sourceRef: "docs/verification.md:7-11" },
    ],
    limits: [
      "Bundled CSV is deterministic simulated data, not Google's GA4 public sample or real store traffic.",
      "Funnel counts measure independent stage reach by distinct user, not strictly ordered session journeys.",
      " Monetary queries filter by single currency code rather than applying FX conversion rates.",
    ],
  },
  {
    slug: "landrop",
    number: "05",
    title: "Lan",
    titleAccent: "Drop",
    fullTitle: "LanDrop",
    category: "Desktop Software · Local-Network File Streaming",
    templateTier: "breadth",
    accentHex: "#A78BFA",
    badges: [
      { label: "Prerelease", tone: "warn" },
    ],
    summary: "A Windows C# / WPF desktop application for peer-to-peer LAN file and folder transfer using UDP subnet discovery, pipelined TCP chunk streaming, selective LZ4 compression, and bounded receive-safety checks.",
    status: "v2.0.1-rc.1 prerelease · physical two-PC & WiFi Direct hardware checks pending",
    role: "Primary repository author Sachintha Wijekoon; repository commit history also records GitHub Copilot coding-agent commits.",
    stack: ["C#", "WPF", ".NET 10", "TCP / UDP Sockets", "LZ4"],
    sourceCommit: "3ab0a35b6822a7b08a72f6d7374f7f211044d47e",
    repo: landropRepo,
    releaseUrl: `${landropRepo}/releases/tag/v2.0.1-rc.1`,
    releaseLabel: "v2.0.1-rc.1 prerelease",
    sourceDocs: [
      { label: "Release verification gates", href: `${landropRepo}/blob/3ab0a35b6822a7b08a72f6d7374f7f211044d47e/docs/release-verification.md` },
      { label: "Current README & security notes", href: `${landropRepo}/blob/3ab0a35b6822a7b08a72f6d7374f7f211044d47e/README.md` },
      { label: "GitHub Releases", href: `${landropRepo}/releases` },
    ],
    media: [],
    flow: [
      "UDP 55002 subnet broadcast discovery",
      "Single-connection TCP 55001 receiver gate",
      "ArrayPool<byte> 4 MiB chunks + selective LZ4",
      "30s handshake/payload timeouts & idle pause support",
      "64-bit streaming corruption checksum & history log",
    ],
    problem: "Transferring multi-gigabyte files between nearby Windows machines shouldn't require cloud uploads, while the receiving socket still needs strict memory bounds, timeout guards, and safe cancellation.",
    approach: [
      "Discovers local peers via multi-adapter UDP broadcast beacons and streams files or nested directories over TCP using ArrayPool<byte>.Shared buffers so whole files are never loaded into RAM.",
      "Applies pure-C# LZ4 block compression to compressible files while bypassing pre-compressed extensions (.mp4, .zip, .png), and runs dependency-free loopback regression checks (LanDrop.Checks) in Windows GitHub Actions.",
    ],
    decisions: [
      {
        title: "Strict receive-side memory and connection bounds",
        detail: "Caps control frames at 64 KiB (PIN responses at 128 B), raw/decompressed chunks at 4 MiB, and enforces single-connection acceptance with 30-second handshake/payload read timeouts.",
      },
      {
        title: "Pause-friendly inter-frame idle behavior",
        detail: "Once accepted, waiting between frames has no idle timeout so either peer can pause and resume; cancelling deletes only the active partial file while preserving earlier completed batch files.",
      },
      {
        title: "Honest separation of corruption checks from cryptography",
        detail: "The 64-bit streaming checksum catches accidental bit corruption; README and UI notes state clearly that TCP traffic and optional PINs are plaintext over trusted LAN.",
      },
    ],
    evidence: [
      { value: "TCP 55001", label: "Streaming transfer port", detail: "Paired with UDP 55002 subnet peer discovery (both user-configurable).", sourceRef: "README.md:112-115" },
      { value: "4 MiB", label: "Raw/decompressed chunk cap", detail: "Control payloads capped at 64 KiB; pooled buffers prevent unbounded allocations.", sourceRef: "StreamExtensions.cs:19-20" },
      { value: "30 sec", label: "Handshake & read timeout", detail: "Verified by automated loopback checks in tests/LanDrop.Checks.", sourceRef: "FileReceiver.cs:36" },
    ],
    limits: [
      "v2.0.1-rc.1 is an unsigned Windows prerelease; two physical PCs, WiFi Direct hardware, and mixed-version peers still require manual verification.",
      "Plaintext TCP transport — no TLS/end-to-end encryption or cryptographic peer authentication.",
      "No committed multi-gigabyte hardware throughput benchmark is claimed.",
      "No verified live WPF application screenshot is committed in the repository yet (presented without fabricated UI).",
    ],
  },
  {
    slug: "kdu-academic-advisor",
    number: "06",
    title: "Academic",
    titleAccent: "Advisor",
    fullTitle: "KDU Academic Advisor",
    category: "Group Prototype · Explainable Decision Support",
    templateTier: "breadth",
    accentHex: "#818CF8",
    badges: [
      { label: "Group project", tone: "neutral" },
      { label: "Synthetic data", tone: "warn" },
    ],
    summary: "An explainable academic advising prototype built by KDU Group 22 that combines hard prerequisite rules, renormalized subject-area fit, and 13-dimension cosine interest alignment.",
    status: "Working educational prototype · live Vercel demo verified",
    role: "KDU IT3182 Essentials of AI, Group 22 collaborative project; individual task division is not specified in the public README.",
    stack: ["Python", "FastAPI", "React / Vite", "SQLite"],
    sourceCommit: "56ccf41ac97b3cc192760d9c3a0200eb5a72f707",
    repo: advisorRepo,
    demo: "https://magical-carson-gamma.vercel.app",
    sourceDocs: [
      { label: "AI methodology", href: `${advisorRepo}/blob/56ccf41ac97b3cc192760d9c3a0200eb5a72f707/docs/ai_methodology.md` },
      { label: "Release readiness & disclosures", href: `${advisorRepo}/blob/56ccf41ac97b3cc192760d9c3a0200eb5a72f707/docs/release-readiness.md` },
    ],
    media: [
      {
        src: "/images/advisor/dashboard.png",
        alt: "KDU Academic Advisor academic profile step with illustrative study options",
        caption: "Deployed React prototype · academic profile & student archetypes A–F",
        width: 1023,
        height: 966,
      },
    ],
    flow: [
      "Student stage, completed marks & interests",
      "Explicit prerequisite & credit-stage rules",
      "Renormalized subject-area academic fit (70%)",
      "13-dimension cosine interest alignment (30%)",
      "Explainable specialization & course pathways",
    ],
    problem: "Students comparing IT specializations need to see how completed prerequisites, grades, and subject interests drive a suggestion — without opaque black-box scores or missing-data penalties.",
    approach: [
      "CSV course catalogs seed SQLite; FastAPI validates student profiles, enforces hard prerequisite and stage rules, and computes a configurable 70/30 hybrid score combining renormalized academic fit with 13-dimensional cosine interest similarity.",
      "Includes a synthetic-data decision tree exported to JSON strictly as an educational secondary cross-check rather than the primary recommender.",
    ],
    decisions: [
      {
        title: "Hard rules before weighted scoring",
        detail: "Prerequisite and stage eligibility remain deterministic rules so the UI can explain exactly why a module is Recommended Now, Later, or Low Priority.",
      },
      {
        title: "Renormalize missing subject areas instead of zeroing",
        detail: "Unattempted subject areas have their weights renormalized rather than treated as zero marks, tested explicitly via limited-evidence Student Archetype E.",
      },
      {
        title: "Keep synthetic ML tree secondary",
        detail: "Because training profiles are synthetic, the decision tree is surfaced only as an auxiliary cross-check.",
      },
    ],
    evidence: [
      { value: "70 / 30", label: "Hybrid score default", detail: "Configurable academic-fit vs cosine interest-alignment combination.", sourceRef: "docs/ai_methodology.md:150-154" },
      { value: "13 dims", label: "Canonical subject taxonomy", detail: "Shared vector space across courses, student interests, and specializations.", sourceRef: "docs/ai_methodology.md:117" },
      { value: "Group 22", label: "Collaborative attribution", detail: "KDU IT3182 Essentials of AI team prototype with live hosted demo.", sourceRef: "README.md:3,45" },
    ],
    limits: [
      "Curriculum rules and grading scales are illustrative and not official KDU academic advising policy.",
      "No open-source license has been selected yet; contributor agreement is required before redistribution.",
      "Individual feature allocation across Group 22 members is not documented in the repository README.",
    ],
  },
];

export function caseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export function sourceCommitUrl(study: CaseStudy) {
  return study.repo && study.sourceCommit ? commitUrl(study.repo, study.sourceCommit) : undefined;
}
