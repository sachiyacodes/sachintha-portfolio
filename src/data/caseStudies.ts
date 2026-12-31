import type { ProjectBadge } from "@/data/projects";

export type CaseMedia = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type EvaluationTable = {
  caption: string;
  sourceRef: string;
  columns: string[];
  rows: { cells: string[]; highlight?: boolean }[];
  footnote: string;
};

export type FlowNode = {
  step: string;
  detail: string;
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
  flowNodes: FlowNode[];
  problem: string;
  dataAndAudit?: string;
  evaluationTable?: EvaluationTable;
  approach: string[];
  decisions: { title: string; detail: string }[];
  querySample?: {
    title: string;
    lang: "sql" | "python" | "typescript";
    sql: string;
    explanation: string;
    sourceHref: string;
  };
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
    slug: "finguard",
    number: "01",
    title: "Fin",
    titleAccent: "Guard",
    fullTitle: "FinGuard",
    category: "ML · Financial Risk",
    templateTier: "data-ml-flagship",
    accentHex: "#EF4444",
    badges: [
      { label: "Real data", tone: "success" },
      { label: "Audited", tone: "neutral" },
    ],
    summary:
      "I tested two fraud models on 284,807 real card transactions, keeping them in time order. At the review limit I set, the more complex model caught one fewer fraud, so I kept the simple one.",
    status: "Verified on real OpenML 1597 (pre-run spec b283a8d; v2 correction 5921a79)",
    role: "Sole author · chronological split design, tie-free margin ranking, and bootstrap CIs.",
    stack: ["Python", "scikit-learn", "NumPy", "Pandas"],
    sourceCommit: "0ab7250d3ad88a2234d8b6f74b3b455c91eb4dc2",
    repo: "https://github.com/sachiyacodes/finguard",
    sourceDocs: [
      { label: "Case Study", href: "https://github.com/sachiyacodes/finguard/blob/main/docs/case-study-finguard.md" },
      { label: "Pass Conditions (pre-run)", href: "https://github.com/sachiyacodes/finguard/blob/b283a8d/docs/pass-conditions.md" },
    ],
    media: [
      {
        src: "/images/finguard/summary.png",
        alt: "FinGuard OpenML 1597 chronological fraud evaluation comparing Logistic Regression vs Regularised HGB at 0.1%, 0.5%, and 1.0% review capacity",
        caption: "Real OpenML 1597 untouched test results (v2 margin ranking, earliest-Time tie-break, 500-draw bootstrap 95% CIs).",
        width: 1200,
        height: 760,
      },
    ],
    flow: ["OpenML 1597 (keep Time)", "60/20/20 Time Split", "Val-Only Tune & Platt", "Margin Ranking", "Bootstrap 95% CI"],
    flowNodes: [
      { step: "Data", detail: "284,807 real ULB transactions (492 frauds), Time preserved from ARFF" },
      { step: "Split", detail: "Strictly chronological 60% train / 20% val / 20% test (75 frauds)" },
      { step: "Rank", detail: "Uncalibrated decision_function margins + earliest-Time tie-break" },
      { step: "Calibrate", detail: "Platt/sigmoid calibration on validation only for Brier score" },
      { step: "Gate", detail: "+5 recall pts at 0.5% capacity with 95% CI > 0 (missed -> kept LR)" },
    ],
    problem:
      "On real Time-ordered card transactions, does a regularised gradient-boosted classifier catch at least +5 recall points more fraud than Logistic Regression at 0.5% review capacity?",
    dataAndAudit:
      "OpenML 1597 (ULB Credit Card Fraud, DbCL v1.0, needs no account). Loaded directly from creditcard.arff.gz because fetch_openml drops Time by default.",
    evaluationTable: {
      caption: "Untouched test set (56,962 rows, 75 frauds) — v2 margin ranking with 500-draw bootstrap 95% CIs",
      sourceRef: "docs/case-study-finguard.md",
      columns: ["Capacity", "Logistic (Prec / Recall)", "Regularised HGB (Prec / Recall)", "Gain (HGB - LR, pts [95% CI])"],
      rows: [
        { cells: ["0.1%", "89.47% / 68.00%", "89.47% / 68.00%", "0.00 [-3.87, +8.39]"] },
        { cells: ["0.5%", "22.46% / 85.33% (64/75)", "22.11% / 84.00% (63/75)", "-1.33 [-5.80, +3.08]"], highlight: true },
        { cells: ["1.0%", "11.40% / 86.67%", "11.58% / 88.00%", "+1.33 [0.00, +4.33]"] },
      ],
      footnote: "Test PR-AUC (margin): HGB 0.7850 vs Logistic 0.7438. Kept Logistic Regression because HGB missed the pre-set +5-pt gain bar.",
    },
    approach: [
      "Commit the +5 recall-point pass mark at 0.5% capacity (b283a8d) before running on OpenML 1597.",
      "Rank review queues by uncalibrated decision_function margins to avoid piecewise-constant calibration ties.",
      "Break any remaining ties deterministically by earliest transaction Time in both point estimates and bootstrap.",
    ],
    decisions: [
      { title: "Preserve Time directly from ARFF", detail: "fetch_openml drops Time by default because OpenML marks it as ignore_attribute; parsing creditcard.arff.gz directly preserves strict chronological ordering." },
      { title: "Separate tie-fix from tuning (v2 correction)", detail: "v1 isotonic calibration left many tied HGB scores; margin ranking fixed the ties, while a 4-config val-only HGB grid lifted PR-AUC to 0.7850." },
      { title: "Keep Logistic Regression on pre-set bar", detail: "At 0.5% capacity the two models differed by one fraud (64 vs 63 of 75), so Logistic Regression was kept because boosting missed the pre-set gain." },
    ],
    querySample: {
      title: "Tie-free margin ranking with earliest-Time tie-break",
      lang: "python",
      sql: "def metrics_at_capacity_tiebreak(y_true, margins, times, capacity):\n    k = max(1, int(round(capacity * len(y_true))))\n    order = np.lexsort((times, -margins))[:k]\n    tp = float(y_true[order].sum())\n    return tp / k, tp / max(float(y_true.sum()), 1.0)",
      explanation: "Ranking on uncalibrated decision_function margins eliminates isotonic score plateaus and breaks any remaining ties deterministically by earliest Time.",
      sourceHref: "https://github.com/sachiyacodes/finguard/blob/0ab7250d3ad88a2234d8b6f74b3b455c91eb4dc2/scripts/run_openml_1597_v2.py",
    },
    evidence: [
      { value: "85.33%", label: "Logistic recall at 0.5%", detail: "Catches 64 of 75 test frauds while reviewing only 0.5% of transactions.", sourceRef: "docs/case-study-finguard.md" },
      { value: "0.7850", label: "Regularised HGB PR-AUC", detail: "Higher overall PR-AUC than Logistic (0.7438), yet missed +5-pt capacity bar.", sourceRef: "docs/case-study-finguard.md" },
      { value: "284,807", label: "Real card transactions", detail: "Split by time. The pass mark was committed before the first run (b283a8d), and the later v2 correction is disclosed.", sourceRef: "docs/case-study-finguard.md" },
    ],
    limits: [
      "V1-V28 are anonymised 2013 PCA components; no business reason codes or current-fraud claims are made.",
      "v2 margin ranking and HGB tuning were a correction made after seeing the v1 test set.",
      "Dataset spans two days of European card transactions (492 total frauds, 75 in test), so capacity-level recall intervals remain ~15 percentage points wide.",
    ],
  },
  {
    slug: "dataflow",
    number: "02",
    title: "Data",
    titleAccent: "Flow",
    fullTitle: "DataFlow",
    category: "Analytics · Data Engineering",
    templateTier: "data-ml-flagship",
    accentHex: "#0EA5E9",
    badges: [
      { label: "Real data", tone: "success" },
      { label: "Audited", tone: "neutral" },
    ],
    summary:
      "A pipeline that loads 25 months of real online orders into clean reporting tables. It holds back bad records, and running it on real data exposed bugs that my made-up test data had missed.",
    status: "Verified on local Docker Postgres 16 + dbt build (commit 23b3dbf / 53c0e86)",
    role: "Sole author · data engineering, dbt modeling, and reconciliation testing.",
    stack: ["Python", "PostgreSQL 16", "dbt", "Docker", "SQL", "GitHub Actions"],
    sourceCommit: "ebaf598a5bf1f1d93a3e5c4013591e431886caf3",
    repo: "https://github.com/sachiyacodes/dataflow",
    sourceDocs: [
      { label: "Case Study", href: "https://github.com/sachiyacodes/dataflow/blob/main/docs/case-study-dataflow.md" },
      { label: "Pass Conditions (pre-run)", href: "https://github.com/sachiyacodes/dataflow/blob/1c4f817/docs/pass-conditions.md" },
    ],
    media: [
      {
        src: "/images/dataflow/summary.png",
        alt: "DataFlow Postgres 16 and dbt build reconciliation summary across 99,441 real Olist orders with 21/21 passing checks",
        caption: "Real 25-month Olist reconciliation on local Docker Postgres 16 + dbt build (Pass 1 & Pass 2 identical).",
        width: 1200,
        height: 760,
      },
    ],
    flow: ["Raw CSV/JSON", "Schema Contracts", "Postgres 16 Raw", "dbt Star Schema", "Reconciliation"],
    flowNodes: [
      { step: "Ingest", detail: "25 monthly Olist drops + FX + JSON status events" },
      { step: "Contract", detail: "Pre-load schema check rejects renamed, extra, or bad-type columns" },
      { step: "Load", detail: "Atomic Postgres 16 upsert + composite-key quarantine tables" },
      { step: "Transform", detail: "dbt builds dim_customer, dim_product, dim_seller, fct_order_items" },
      { step: "Verify", detail: "21/21 dbt models & RI tests + exact 0.00 BRL CSV-to-mart check" },
    ],
    problem:
      "Can an incremental ELT pipeline ingest changing e-commerce data, recover atomically from mid-write failure, and produce reconciled star-schema marts?",
    dataAndAudit:
      "Real Olist Brazilian E-Commerce (2016-2018, 99,441 orders, 112,650 items, 13,591,643.70 BRL). Pass conditions committed at 1c4f817 before running on real data.",
    evaluationTable: {
      caption: "Real Olist stage-by-stage reconciliation (local Docker Postgres 16 + dbt build)",
      sourceRef: "docs/case-study-dataflow.md",
      columns: ["Stage", "Orders", "Items", "Price (BRL)", "Freight (BRL)"],
      rows: [
        { cells: ["Raw CSVs", "99,441", "112,650", "13,591,643.70", "2,251,909.54"] },
        { cells: ["Loaded (raw.*)", "98,832", "112,643", "13,589,636.01", "2,251,776.74"] },
        { cells: ["Quarantined", "609", "7", "2,007.69", "132.80"] },
        { cells: ["Mart (fct_order_items)", "—", "112,643", "13,589,636.01", "2,251,776.74"], highlight: true },
        { cells: ["Mart + Quarantined vs CSV", "0 diff", "0 diff", "0.00 diff", "0.00 diff"], highlight: true },
      ],
      footnote: "Pass 2 on the same Postgres 16 database (no reset) inserted 0 new rows and matched every count and total identically.",
    },
    approach: [
      "Commit all 6 pass conditions (1c4f817) before touching real Olist CSVs.",
      "Use one shared Python loader targeting SQLite locally or Postgres 16 via DATABASE_URL.",
      "Build 4 dbt star-schema models with 17 data tests including 3 referential-integrity relationships.",
    ],
    decisions: [
      { title: "Allow NULL review_score (08b05a9)", detail: "Real Olist had 754 valid unreviewed orders; allowing NULL recovered them while keeping unavailable orders (609) quarantined as a business rule." },
      { title: "Composite quarantine PKs & orphan-item quarantine", detail: "Fixed Pass 2 quarantine duplication (1,363 -> 2,726) and quarantined 7 items belonging to unavailable orders so source == mart + quarantined." },
      { title: "Composite order_item_key grain (e26ff90)", detail: "Real Olist had 9,802 multi-item orders that broke a naive unique(order_id) test; fixed to order_id || '-' || order_item_id." },
    ],
    querySample: {
      title: "Composite-grain fact model (fct_order_items.sql)",
      lang: "sql",
      sql: "SELECT\n  i.order_id || '-' || i.order_item_id AS order_item_key,\n  i.order_id, o.customer_id, i.seller_id, i.product_id,\n  i.price_brl, i.freight_brl\nFROM raw.raw_order_items i\nINNER JOIN raw.raw_orders o ON i.order_id = o.order_id",
      explanation: "Composite order_item_key enforces the true multi-item grain verified across 112,643 real Olist items.",
      sourceHref: "https://github.com/sachiyacodes/dataflow/blob/ebaf598a5bf1f1d93a3e5c4013591e431886caf3/dbt/models/marts/fct_order_items.sql",
    },
    evidence: [
      { value: "99,441", label: "Real Olist orders reconciled", detail: "98,832 loaded + 609 unavailable quarantined = exact CSV count.", sourceRef: "docs/case-study-dataflow.md" },
      { value: "21 / 21", label: "dbt build PASS (Postgres 16)", detail: "4 models + 17 tests including 3 relationships RI tests on both passes.", sourceRef: "docs/case-study-dataflow.md" },
      { value: "0.00 BRL", label: "Money reconciliation delta", detail: "Exact match on 13,591,643.70 BRL price and 2,251,909.54 BRL freight.", sourceRef: "docs/case-study-dataflow.md" },
    ],
    limits: [
      "Crash-recovery, late-record, and schema-break failure tests in CI use synthetic fixtures.",
      "dim_customer (98,832 rows) uses Olist's order-scoped customer_id grain, not distinct persons (customer_unique_id).",
      "Staging layer is omitted as a recorded scope simplification; marts read directly from validated raw.* tables.",
    ],
  },
  {
    slug: "touchline",
    number: "03",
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
    summary:
      "A web app that turns past Premier League results into win, draw and loss probabilities. I tested it on 380 matches the models had never seen, and the simpler model stayed.",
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
    flowNodes: [
      {
        step: "SHA-256 raw source audit & 66 date repairs",
        detail: "Verifies immutable raw file checksums, applies 66 audited fixture-date fixes, and cross-checks 380 2017/18 fixtures against Wyscout CC BY 4.0 event data.",
      },
      {
        step: "Strictly earlier-date feature state updates",
        detail: "Groups fixtures by date and computes every matchday feature vector before revealing any goal outcome from that calendar day.",
      },
      {
        step: "7-season walk-forward model comparison (5 families)",
        detail: "Refits monthly across 2018/19–2024/25 (2,660 out-of-time predictions) comparing logistic baseline, Elo/rich logistic, shallow boosting, Poisson, and Dixon–Coles.",
      },
      {
        step: "Preceding-season frozen temperature calibration",
        detail: "Fits post-hoc temperature scaling strictly on the prior season's out-of-time logits so confirmation calibration never peeks at current-season outcomes.",
      },
      {
        step: "Locked 2025/26 confirmation & promotion gate",
        detail: "Evaluates once on 380 unseen 2025/26 matches under protocol digest 975dad87...; retains the baseline because accuracy gain (-0.53 pp) did not clear the gate.",
      },
      {
        step: "FastAPI serving + Next.js diagnostics UI",
        detail: "Exposes home/draw/away probabilities alongside snapshot cutoff dates, Brier/ECE/log-loss diagnostics, and the promotion verdict.",
      },
    ],
    problem:
      "Sports prediction demos routinely report inflated accuracy from random splits, same-day score leakage, or post-hoc threshold tuning. Touchline was built to test whether richer football rating and goal models actually beat a clean baseline under strict chronological rules — and to display the evaluation evidence beside every probability.",
    dataAndAudit:
      "6,080 real English Premier League fixtures (2010/11 through 24 May 2026). Raw source bytes remain immutable while an audit pass applies 66 documented fixture-date repairs. All 380 fixtures from the 2017/18 season (6.25% of the dataset) were independently cross-checked against Wyscout's CC BY 4.0 event release (643,150 events) with zero date or score conflicts.",
    evaluationTable: {
      caption: "Locked 2025/26 Confirmation Results (380 unseen matches)",
      sourceRef: "MODEL_REPORT.md:31-39",
      columns: ["Model", "Accuracy ↑", "Calibrated Log Loss ↓", "Brier ↓", "ECE ↓", "Draw Recall", "Gate Status"],
      rows: [
        {
          cells: ["Corrected monthly baseline", "47.63%", "1.0489", "0.6320", "0.0237", "0.00%", "Retained (Active)"],
          highlight: true,
        },
        {
          cells: ["Dev-selected challenger", "47.11%", "1.0302", "0.6190", "0.0738", "0.00%", "Rejected (-0.53 pp)"],
        },
      ],
      footnote:
        "Paired 95% weekly-block bootstrap intervals: accuracy delta -0.53 pp [-4.44, +3.58]; calibrated log-loss delta -0.0186 [-0.0434, +0.0034]. Promotion required positive accuracy gain with 95% CI > 0.",
    },
    approach: [
      "For every matchday, team features update only after all fixtures on that date receive their pre-match feature vectors, preventing same-day leakage. Models refit monthly moving forward through time.",
      "Across seven development seasons (2018/19–2024/25; 2,660 out-of-time predictions per family), five families were benchmarked: corrected monthly logistic baseline (53.01% acc / 0.9975 log loss), Elo / rich logistic (54.55% / 0.9719), shallow boosting (53.05% / 0.9939), independent Poisson (54.59% / 0.9660), and Dixon–Coles (54.36% / 0.9665).",
      "Before touching the unseen 2025/26 confirmation season (380 matches), promotion criteria were locked (protocol SHA-256 975dad87...): positive confirmation accuracy gain, a 95% weekly-block bootstrap accuracy interval strictly above zero, and calibrated log loss no more than 0.01 worse.",
    ],
    querySample: {
      title: "Same-day leakage guard in chronological feature construction",
      lang: "python",
      sql: 'for day, batch in matches.groupby("date", sort=True):\n    if fixture and day >= pd.Timestamp(fixture[2]):\n        break\n    # Produce every same-day feature before revealing any same-day outcome.\n    for row in batch.itertuples():\n        rows.append(team_features(history[row.home_team], day) +\n                    team_features(history[row.away_team], day))\n    for row in batch.itertuples():\n        hg, ag = row.home_goals, row.away_goals\n        history[row.home_team].append((3 if hg > ag else 1 if hg == ag else 0, hg, ag, day))\n        history[row.away_team].append((3 if ag > hg else 1 if hg == ag else 0, ag, hg, day))',
      explanation:
        "Two separate passes over each calendar day's fixture batch guarantee earlier kickoffs on the same date never leak goals or points into later kickoffs.",
      sourceHref: `${touchlineRepo}/blob/8f472cc6cc114b0a4b70121323d67a897d7a299c/backend/epl/features.py`,
    },
    decisions: [
      {
        title: "Chronological walk-forward splits only",
        detail:
          "Random k-fold splits leak later-season team strength backward in time. Monthly walk-forward refitting with frozen preceding-season temperature scaling mirrors real out-of-time forecasting.",
      },
      {
        title: "Retain the baseline when promotion gates fail",
        detail:
          "On the 2025/26 confirmation set, the selected challenger improved calibrated log loss (1.0302 vs 1.0489) and Brier score (0.6190 vs 0.6320) but scored 47.11% accuracy vs the baseline's 47.63% (-0.53 pp) with higher ECE (0.0738 vs 0.0237). Criteria were not relaxed; the baseline stayed active.",
      },
      {
        title: "Keep secondary xG experiments separate from serving",
        detail:
          "An out-of-time logistic shot-quality model over 6,427 non-penalty 2017/18 shots yielded +2 correct outcomes across 130 fixtures (43.85% to 45.38%) — documented honestly as inconclusive rather than promoted.",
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
    slug: "94x",
    number: "04",
    title: "94",
    titleAccent: "X",
    fullTitle: "94X",
    category: "Founder · Independent Multi-Division Agency",
    templateTier: "software-flagship",
    accentHex: "#EA580C",
    badges: [
      { label: "Founder", tone: "success" },
      { label: "Private", tone: "warn" },
    ],
    summary:
      "I founded 94X, an agency covering software, live events and social media. This is its website, its client enquiry system and its content system, built with AI-assisted workflows and automated tests.",
    status: "Private source reviewed at commit 43cf22a · deployed on Cloudflare Workers",
    role: "Founder of 94X; built and verified using AI-assisted coding workflows under sachiyacodes.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "Drizzle ORM",
      "PostgreSQL 16 / PGlite",
      "Auth.js",
      "Cloudflare Workers + Hyperdrive",
    ],
    demo: "https://94x-site.94xglobal.workers.dev",
    sourceDocs: [],
    sourceNote:
      "Private production codebase (sachiyacodes/94x-agency) reviewed at commit 43cf22a. Client records, environment secrets, and internal staff routes remain private.",
    media: [
      {
        src: "/images/94x/homepage-hero-light.webp",
        alt: "94X independent Sri Lankan agency homepage featuring Good things multiply headline and 94X Tech, 94X Live, and 94X Social division plates",
        caption: "94X public agency site · 94X Tech, 94X Live & 94X Social under one brand",
        width: 1012,
        height: 640,
      },
      {
        src: "/images/94x/technology-workflow-demo.webp",
        alt: "94X interactive enquiry-to-organised-lead workflow demonstration component",
        caption: "Interactive client enquiry → organised lead → next action workflow preview",
        width: 1012,
        height: 640,
      },
    ],
    flow: [
      "Multi-division public site (94X Tech · Live · Social)",
      "Zod-validated idempotent lead capture & DB rate limit",
      "Role-gated staff CRM, status state machine & CSV export",
      "Draft / publish PostgreSQL CMS with slug-redirect preservation",
      "Cloudflare Workers + Hyperdrive edge deployment & 454+ CI checks",
    ],
    flowNodes: [
      {
        step: "Multi-division public site (94X Tech · Live · Social)",
        detail:
          "Unites software engineering, live event production, and digital campaigns under a centralized TypeScript brand configuration with strict pre-launch placeholder gates.",
      },
      {
        step: "Zod-validated idempotent lead capture & DB rate limit",
        detail:
          "Normalizes enquiries server-side, enforces atomic database rate limiting and unique lead_idempotency keys under concurrent bursts, and decouples lead persistence from email notification retries.",
      },
      {
        step: "Role-gated staff CRM, status state machine & CSV export",
        detail:
          "Enforces Auth.js Google allow-list roles (owner/admin/editor), validates all 49 lead status transitions server-side, logs sanitized audit trails, and mitigates spreadsheet formula injection on CSV exports.",
      },
      {
        step: "Draft / publish PostgreSQL CMS with slug-redirect preservation",
        detail:
          "Supports local embedded PGlite offline and PostgreSQL 16 in production via Drizzle ORM; editors save private drafts while owners publish atomic revisions and automatic HTTP 308 slug redirects.",
      },
      {
        step: "Cloudflare Workers + Hyperdrive edge deployment & 454+ CI checks",
        detail:
          "Compiled via OpenNext for Cloudflare Workers with Hyperdrive connection pooling, backed by 454 Vitest tests, 83 PostgreSQL integration tests, and 48 Playwright + axe WCAG 2.2 AA checks.",
      },
    ],
    problem:
      "Running a multi-disciplinary creative and technology agency across software builds, live events, and social campaigns requires more than a static brochure: client enquiries must never be lost or duplicated under load, content updates need safe draft/publish workflows, and client portals require strict session isolation.",
    approach: [
      "Founded 94X (+94 Sri Lanka × collaboration) across three divisions — 94X Tech, 94X Live, and 94X Social — and engineered the entire web platform in Next.js 16, TypeScript, Drizzle ORM, and PostgreSQL (with zero-setup local PGlite parity).",
      "Built an idempotent lead-capture and staff CRM pipeline featuring atomic DB rate limiting, sanitized audit logging (zero PII in audit metadata), formula-safe CSV exports verified against headless LibreOffice, and feature-flagged booking, waitlist, customer portal (24h single-use codes), and test billing modules.",
      "Deployed to the Cloudflare Workers edge runtime using OpenNext and Hyperdrive PostgreSQL pooling, enforcing CSP nonces, HSTS, and automated WCAG 2.2 AA contrast and accessibility gates across 26 routes.",
    ],
    decisions: [
      {
        title: "Database-enforced lead idempotency & notification decoupling",
        detail:
          "Unique lead_idempotency constraints guarantee concurrent identical submissions persist exactly one lead, while email delivery failures are recorded separately for authorized staff retry without losing enquiries.",
      },
      {
        title: "Dual PGlite + PostgreSQL 16 Drizzle architecture",
        detail:
          "Running identical Drizzle migrations against embedded PGlite locally and PostgreSQL 16 in CI/Hyperdrive lets 454 unit/integration tests run offline in seconds while proving real parallel transaction safety on Postgres.",
      },
      {
        title: "Strict feature flags & pre-launch verification script",
        detail:
          "Optional modules (booking, first-party analytics, product waitlist, customer portal, billing) default to off and return clean 404s until explicitly enabled and cleared by npm run prelaunch.",
      },
    ],
    evidence: [
      {
        value: "454",
        label: "Vitest unit & PGlite tests",
        detail: "Covers config, contrast tokens, crypto tokens, lead idempotency, and CMS migrations.",
        sourceRef: "docs/94X_REBRAND.md:40",
      },
      {
        value: "83",
        label: "PostgreSQL 16 integration tests",
        detail: "Authoritative concurrent transaction, portal isolation, and CSV safety checks.",
        sourceRef: "docs/94X_REBRAND.md:41",
      },
      {
        value: "48",
        label: "Playwright + axe E2E suites",
        detail: "0 WCAG 2.2 AA violations across 26 routes × light/dark × 6 viewports.",
        sourceRef: "docs/94X_REBRAND.md:43-44",
      },
      {
        value: "Edge",
        label: "Cloudflare Workers + Hyperdrive",
        detail: "Live OpenNext Worker deployment with CSP nonces and first-party observability.",
        sourceRef: "wrangler.jsonc:4-35",
      },
    ],
    limits: [
      "94X is an independent working brand; formal company/trademark registration and custom .lk/.com domain cutover remain in progress.",
      "Feature-flagged modules (booking, customer portal, product waitlist, and billing) default to off on the public Worker until production transactional email and legal notices are finalized.",
      "The sachiyacodes/94x-agency source repository is private to protect client work and internal agency operations.",
    ],
    note: "Live agency platform preview is deployed on Cloudflare Workers at 94x-site.94xglobal.workers.dev.",
  },
  {
    slug: "retailpulse",
    number: "05",
    title: "Retail",
    titleAccent: "Pulse",
    fullTitle: "RetailPulse",
    category: "Data Engineering · Analytics & Time-Series Forecasting",
    templateTier: "data-ml-flagship",
    accentHex: "#06B6D4",
    badges: [
      { label: "Real data", tone: "success" },
      { label: "Audited", tone: "neutral" },
    ],
    summary:
      "I cleaned real retail sales data into 1,003,214 rows and tested whether smarter models could forecast weekly product sales. The best one was only 1.05% better, so I kept the baseline.",
    status: "v1.0.0 pipeline released · v2 weekly product forecasting study complete",
    role: "Personal portfolio project; repository commit history is under Sachintha Wijekoon / sachiyacodes.",
    stack: ["Python", "Pandas", "PostgreSQL 16", "SQL", "Streamlit", "Docker"],
    sourceCommit: "e035dc4a29797dc051bf125dc84d03a8888c720e",
    repo: retailRepo,
    releaseUrl: `${retailRepo}/releases/tag/v1.0.0`,
    releaseLabel: "v1.0.0 source",
    sourceDocs: [
      { label: "Weekly forecasting case study (v2)", href: `${retailRepo}/blob/e035dc4a29797dc051bf125dc84d03a8888c720e/docs/case-study-forecasting.md` },
      { label: "Delivery & real-UCI verification", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/docs/verification.md` },
      { label: "Forecasting methodology", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/docs/forecasting.md` },
      { label: "14 PostgreSQL analytics views", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/sql/analytics.sql` },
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
    flowNodes: [
      {
        step: "Seeded demo generator or UCI XLSX/CSV input",
        detail: "Runs offline via a deterministic synthetic retail generator or ingests external workbooks matching UCI Online Retail.",
      },
      {
        step: "Clean, reconcile exclusions & write SHA-256 manifest",
        detail: "Filters non-merchandise/negative lines, logs exact sequential exclusion counts in quality_report.json, and hashes inputs/outputs in manifest.json.",
      },
      {
        step: "Shared transactions.csv batch contract",
        detail: "Writes one canonically sorted cleaned dataset consumed identically by Streamlit, the forecaster, and the PostgreSQL loader.",
      },
      {
        step: "Atomic PostgreSQL star schema + 14 SQL views",
        detail: "Replaces warehouse tables inside a single database transaction (rolling back cleanly on failure) and exposes 14 views (KPIs, cohorts, RFM, ABC, 7-day trend).",
      },
      {
        step: "3 expanding folds + separate 14-day holdout forecast",
        detail: "Selects between seasonal_naive and 56-day weekday_mean on 3 contiguous development folds before scoring once on the untouched final 14 days.",
      },
    ],
    problem:
      "Retail reporting often drifts when a dashboard, a SQL warehouse, and a forecasting script clean raw invoice lines differently. RetailPulse ties all three consumers to a single audited batch output with reconciled row exclusions and exact Decimal revenue checks.",
    dataAndAudit:
      "Default repo execution uses a deterministic synthetic generator (10,738 cleaned rows, £392,016.00 revenue) so the project runs offline without database credentials. Independently, the pipeline and PostgreSQL warehouse were verified end-to-end on the public UCI Online Retail workbook (541,909 raw rows → 522,504 retained purchase lines, 19,405 excluded rows, £10,246,820.87 exact Decimal SQL reconciliation). The later v2 forecasting study uses the larger UCI Online Retail II dataset: 1,067,371 raw rows cleaned to 1,003,214 rows across 104 complete weeks.",
    evaluationTable: {
      caption: "Weekly product forecasts across 13 non-overlapping 4-week windows (UCI Online Retail II)",
      sourceRef: "docs/case-study-forecasting.md",
      columns: ["Model", "Weighted RMSSE ↓", "WAPE ↓", "Bias", "Outcome"],
      rows: [
        {
          cells: ["TSB", "0.5990", "0.8586", "+5.73%", "Kept: best simple baseline"],
          highlight: true,
        },
        {
          cells: ["ETS (non-seasonal)", "0.5927", "0.8302", "+2.53%", "1.05% better, short of the 5% pass mark"],
        },
        {
          cells: ["4-week average", "0.6050", "0.8424", "+1.65%", "Baseline"],
        },
        {
          cells: ["Gradient boosting", "0.7982", "1.1260", "+39.52%", "Rejected"],
        },
      ],
      footnote:
        "The pass mark was not committed before the first run, and an early run on the top 200 products was replaced by this full-cohort run. Both are disclosed in the repository. The explorer below shows the separate v1 daily revenue forecast.",
    },
    approach: [
      "The ingestion pipeline validates invoice lines, logs sequential exclusion counts in quality_report.json, records input/output SHA-256 hashes in manifest.json, and writes a canonically ordered transactions.csv.",
      "An optional PostgreSQL loader replaces warehouse snapshots atomically inside a transaction and exposes 14 analytical views covering KPIs, daily/monthly growth, cohorts, market share, and product ABC rankings.",
      "The v2 study forecasts weekly units sold per product, 4 weeks ahead, for every product with at least 26 weeks of history. Five alternatives were scored against the best simple baseline over 13 rolling windows.",
      "In the earlier v1 study, daily aggregate GBP revenue is evaluated across three non-overlapping expanding-window development folds (minimum 28 training days, 14-day horizon) comparing seasonal_naive (last 7 days) against weekday_mean (56-day weekday average) before scoring once on an untouched 14-day holdout.",
    ],
    querySample: {
      title: "Expanding-window fold selection isolated from final holdout",
      lang: "python",
      sql: 'development = series.iloc[:-horizon]\nfolds = []\nfor model in ("seasonal_naive", "weekday_mean"):\n    for fold in range(3):\n        end = len(development) - (3 - fold) * horizon\n        train = development.iloc[:end]\n        actual = development.iloc[end : end + horizon]\n        folds.append({"model": model, "fold": fold + 1,\n                      **score(actual, predict(train, horizon, model))})\nwinner = min(("seasonal_naive", "weekday_mean"),\n             key=lambda m: np.mean([x["mae"] for x in folds if x["model"] == m]))\nholdout = series.iloc[-horizon:]',
      explanation:
        "Slicing series.iloc[:-horizon] before building the three expanding development windows ensures the final 14-day holdout never influences model selection.",
      sourceHref: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/src/retailpulse/forecast.py`,
    },
    decisions: [
      {
        title: "Single cleaned batch contract across Python and SQL",
        detail:
          "Both Streamlit and the PostgreSQL star-schema loader consume the same cleaned transactions.csv, guaranteeing orders, customers, units, and Decimal revenue match identically.",
      },
      {
        title: "Separate model selection from the final holdout",
        detail:
          "Mean development-fold MAE selects weekday_mean; automated tests assert that mutating final holdout values cannot alter development scores or model choice.",
      },
      {
        title: "Report null-safe WAPE instead of unstable MAPE",
        detail:
          "Zero-sales calendar days make MAPE undefined; RetailPulse reports MAE, RMSE, and WAPE (returning JSON null only if all actuals are zero) with no fabricated confidence bands.",
      },
    ],
    evidence: [
      { value: "1,003,214", label: "Real sales rows cleaned", detail: "From 1,067,371 raw UCI Online Retail II rows, covering 104 complete weeks.", sourceRef: "docs/case-study-forecasting.md" },
      { value: "1.05%", label: "Gain from the best model", detail: "ETS 0.5927 vs TSB 0.5990. Short of the 5% pass mark, so the baseline stayed.", sourceRef: "docs/case-study-forecasting.md" },
      { value: "14", label: "PostgreSQL SQL views", detail: "Star schema, foreign keys, snapshot reload, and rollback verified on PostgreSQL 16/18.", sourceRef: "docs/verification.md:25,83" },
      { value: "£0.00", label: "Money lost in loading", detail: "In v1, £10,246,820.87 across 522,504 cleaned rows matched exactly between CSV and PostgreSQL.", sourceRef: "docs/verification.md:40-50" },
    ],
    limits: [
      "All committed dashboard screenshots show seeded synthetic demo data (£392,016.00), not the UCI Online Retail run.",
      "The v1 forecast covers total daily revenue only. The v2 study covers recorded weekly units sold per product, not true demand, because stockouts are not in the data.",
      "Zero-filling missing calendar dates assumes extract completeness; the final day in UCI Online Retail ends at 12:50 and may be partial.",
      "No native Power BI .pbix file or hosted cloud Streamlit deployment is supplied.",
    ],
    note: "Hosted CI verification is recorded at GitHub Actions run 44109069269; raw UCI customer data is not redistributed in the repo.",
  },
  {
    slug: "ud-camera",
    number: "06",
    title: "UD",
    titleAccent: "Camera",
    fullTitle: "UD Camera",
    category: "Software Engineering · Retail POS & Inventory (Private)",
    templateTier: "software-flagship",
    accentHex: "#F59E0B",
    badges: [{ label: "Private", tone: "warn" }],
    summary:
      "A web app for a camera shop's stock, supplier orders and billing. It is designed to keep stock counts and invoices correct when several people are selling at once.",
    status: "Private source reviewed at commit 9007d96 · live deployment unverified",
    role: "Private project owned under sachiyacodes; reviewed repository commits are authored by Sachintha Wijekoon.",
    stack: ["Next.js 16", "TypeScript", "React 19", "Tailwind CSS v4", "Prisma 7", "Supabase Auth / PostgreSQL"],
    sourceDocs: [],
    sourceNote:
      "Private repository reviewed read-only at commit 9007d96. Public repository links, branch specifics, and store figures are intentionally omitted.",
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
    flowNodes: [
      {
        step: "Supabase Auth session & server role guard",
        detail: "Validates authenticated staff identity via server-side Supabase Auth cookies and checks role permissions before invoking Prisma services.",
      },
      {
        step: "Multi-location catalog & purchase-order stock batches",
        detail: "Tracks active SKUs/barcodes (with partial unique indexes) and creates unit-cost StockBatch records upon purchase-order receipt.",
      },
      {
        step: "Sorted productId FOR UPDATE row locking",
        detail: "Sorts multi-item checkouts by productId ascending before acquiring PostgreSQL SELECT ... FOR UPDATE locks, eliminating concurrent deadlock cycles.",
      },
      {
        step: "FIFO / manual cost-batch invoice depletion & snapshots",
        detail: "Validates minimum selling price floors server-side, depletes cost batches via FIFO or manual batch selection, and snapshots item/warranty fields onto invoice_items.",
      },
      {
        step: "PL/pgSQL immutable invoices & append-only audit log",
        detail: "Database BEFORE UPDATE OR DELETE triggers reject financial mutations on invoices/invoice_items and enforce append-only audit_logs.",
      },
    ],
    problem:
      "A retail store needs stock counts, supplier purchase costs, and checkout invoices to stay consistent under concurrent staff usage — where products change price over time, yet historical invoices and audit logs must never be silently altered.",
    approach: [
      "Classified strictly as full-stack software engineering (zero computer-vision or ML components). All database writes stay behind Next.js server routes/actions, service modules, and Prisma repositories with Zod validation and Decimal arithmetic.",
      "Checkout runs inside a single database transaction: it generates an atomic invoice number, sorts line items by productId ascending to prevent deadlocks, locks product and branch-stock rows via SELECT ... FOR UPDATE, enforces minimum selling price floors, depletes StockBatch cost records (FIFO or manual selection), and snapshots item/warranty details.",
      "Custom PostgreSQL triggers enforce financial record integrity below the application layer: invoice headers (except internal notes), invoice line items, and audit_logs reject UPDATE and DELETE statements at the database engine level.",
    ],
    decisions: [
      {
        title: "Deterministic FOR UPDATE lock ordering across stock and sales",
        detail:
          "Sorting multi-item invoices by productId before acquiring row locks prevents concurrent checkouts from deadlocking, while uniform FOR UPDATE locking handles Stock In, Stock Out, and exact Stock Adjustments consistently.",
      },
      {
        title: "Database-level invoice immutability & append-only audit triggers",
        detail:
          "PL/pgSQL triggers (06_invoice_immutability.sql, 07_append_only_audit_log.sql) ensure neither an application bug nor direct SQL access can mutate finalized financial lines or erase audit history.",
      },
      {
        title: "Batch-level cost traceability (FIFO + manual override)",
        detail:
          "Purchase receipts create unit-cost batches; invoice allocation records exact batch consumption so cost history survives catalog edits.",
      },
      {
        title: "Strict public privacy boundary",
        detail:
          "Only one sanitized dashboard capture is published, with account identity, KPI figures, chart values, and dates blurred.",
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
    number: "07",
    title: "Commerce",
    titleAccent: "Lab",
    fullTitle: "CommerceLab",
    category: "Product Analytics · GA4 Event Streams",
    templateTier: "breadth",
    accentHex: "#60A5FA",
    badges: [{ label: "Synthetic data", tone: "warn" }],
    summary:
      "A workspace for studying how visitors move through an online shop, from first visit to purchase. It runs on simulated data, with optional BigQuery queries.",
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
    flowNodes: [
      {
        step: "Bundled simulated CSV or optional GA4 BigQuery loader",
        detail: "Loads deterministic local sample events offline or queries bigquery-public-data.ga4_obfuscated_sample_ecommerce when credentials are supplied.",
      },
      {
        step: "Schema, timestamp, duplicate & null-ID validation gate",
        detail: "Blocks dashboard execution visibly if required columns, numeric quantities/prices, or user_pseudo_id checks fail.",
      },
      {
        step: "Event-item grain handling & currency filtering",
        detail: "Separates multi-row item events from user/session counts and enforces single-currency filtering on monetary KPIs.",
      },
      {
        step: "Funnels, cohorts, RFM + Wilson/bootstrap 95% CIs",
        detail: "Computes Wilson score intervals on conversion rates and a 2,000-draw seeded percentile bootstrap on customer spend.",
      },
      {
        step: "7-tab Streamlit analytics workspace",
        detail: "Presents Funnel, Acquisition, Retention, Products, Customers, Data Quality, and an explicitly labeled synthetic A/B teaching tab.",
      },
    ],
    problem:
      "Raw event-item exports inflate counts when multi-item events, mixed currencies, or missing user IDs aren't validated before computing conversion funnels and spend metrics.",
    approach: [
      "Ingestion enforces a normalized event-item CSV contract and blocks dashboard rendering visibly if schema, numeric, duplicate, or user-ID checks fail.",
      "Includes parameterized BigQuery SQL queries (@currency required on monetary aggregations) alongside Python analytics modules for funnels, acquisition, monthly cohorts, RFM segmentation, Wilson 95% conversion intervals, and a 2,000-draw seeded bootstrap for mean customer spend.",
    ],
    decisions: [
      {
        title: "Offline deterministic demo first, BigQuery opt-in",
        detail:
          "Seed 20261115 generates 5,757 reproducible rows locally with zero cloud billing; Google's public GA4 BigQuery dataset remains an explicit opt-in loader.",
      },
      {
        title: "Explicit event-item grain & distinct-user funnel counts",
        detail:
          "One multi-item purchase creates multiple rows, so stage reach counts distinct user_pseudo_id values rather than row totals.",
      },
      {
        title: "Quarantine synthetic A/B simulation",
        detail:
          "The A/B tab labels its seeded randomized assignment and two-sided z-test strictly as an educational module, never real experiment evidence.",
      },
    ],
    querySample: {
      title: "Distinct-user reach per shopping funnel stage",
      lang: "sql",
      sql: "WITH counts AS (\n  SELECT event_name, COUNT(DISTINCT user_pseudo_id) AS users\n  FROM `project.dataset.commercelab_events`\n  WHERE event_name IN ('session_start','view_item','add_to_cart','begin_checkout','purchase')\n  GROUP BY event_name\n)\nSELECT event_name, users\nFROM counts;",
      explanation:
        "Counting DISTINCT user_pseudo_id prevents repeated item views from inflating stage reach. The full SQL file adds fixed stage ordering and LAG() step conversion.",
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
      "Monetary queries filter by single currency code rather than applying FX conversion rates.",
    ],
  },
  {
    slug: "landrop",
    number: "08",
    title: "Lan",
    titleAccent: "Drop",
    fullTitle: "LanDrop",
    category: "Desktop Software · Local-Network File Streaming",
    templateTier: "breadth",
    accentHex: "#A78BFA",
    badges: [{ label: "Prerelease", tone: "warn" }],
    summary:
      "A Windows app that sends files and folders straight between PCs on the same network, with no cloud upload. It is an early release, and transfers are not encrypted.",
    status: "v2.1.0-rc.1 prerelease · two-PC & hotspot checks pending",
    role: "Primary repository author Sachintha Wijekoon; repository commit history also records GitHub Copilot coding-agent commits.",
    stack: ["C#", "WPF", ".NET 10", "TCP / UDP Sockets", "LZ4"],
    sourceCommit: "2ba2c894c30bc6770524c58dd526006613eda46c",
    repo: landropRepo,
    releaseUrl: `${landropRepo}/releases/tag/v2.1.0-rc.1`,
    releaseLabel: "v2.1.0-rc.1 prerelease",
    sourceDocs: [
      { label: "Release verification gates", href: `${landropRepo}/blob/2ba2c894c30bc6770524c58dd526006613eda46c/docs/release-verification.md` },
      { label: "Current README & security notes", href: `${landropRepo}/blob/2ba2c894c30bc6770524c58dd526006613eda46c/README.md` },
      { label: "GitHub Releases", href: `${landropRepo}/releases` },
    ],
    media: [
      {
        src: "/images/landrop/summary.png",
        alt: "LanDrop summary: UDP discovery, compressed TCP transfer and a 64-bit checksum",
        caption: "How LanDrop moves a file. The repository has no app screenshot yet.",
        width: 1200,
        height: 760,
      },
    ],
    flow: [
      "UDP 55002 subnet broadcast discovery",
      "Single-connection TCP 55001 receiver gate",
      "ArrayPool<byte> 4 MiB chunks + selective LZ4",
      "30s handshake/payload timeouts & idle pause support",
      "64-bit streaming corruption checksum & history log",
    ],
    flowNodes: [
      {
        step: "UDP 55002 subnet broadcast discovery",
        detail: "Broadcasts presence beacons across active local adapters so nearby Windows peers appear without manual IP entry.",
      },
      {
        step: "Single-connection TCP 55001 receiver gate",
        detail: "Accepts one inbound transfer session at a time and caps control frames at 64 KiB (PIN responses at 128 bytes).",
      },
      {
        step: "ArrayPool<byte> 4 MiB chunks + selective LZ4",
        detail: "Recycles pooled buffers capped at 4 MiB and bypasses LZ4 compression automatically on already-compressed media (.mp4, .zip, .png).",
      },
      {
        step: "30s handshake/payload timeouts & idle pause support",
        detail: "Enforces 30-second timeouts during handshake and active frame reads while allowing unbounded inter-frame pause/resume.",
      },
      {
        step: "64-bit streaming corruption checksum & history log",
        detail: "Verifies a 64-bit streaming checksum before finalizing files, renames duplicate filenames safely, and cleans up partial files on cancel.",
      },
    ],
    problem:
      "Transferring multi-gigabyte files between nearby Windows machines shouldn't require cloud uploads, while the receiving socket still needs strict memory bounds, timeout guards, and safe cancellation.",
    approach: [
      "Discovers local peers via multi-adapter UDP broadcast beacons and streams files or nested directories over TCP using ArrayPool<byte>.Shared buffers so whole files are never loaded into RAM.",
      "Applies pure-C# LZ4 block compression to compressible files while bypassing pre-compressed extensions (.mp4, .zip, .png), and runs dependency-free loopback regression checks (LanDrop.Checks) in Windows GitHub Actions.",
    ],
    decisions: [
      {
        title: "Strict receive-side memory and connection bounds",
        detail:
          "Caps control frames at 64 KiB (PIN responses at 128 B), raw/decompressed chunks at 4 MiB, and enforces single-connection acceptance with 30-second handshake/payload read timeouts.",
      },
      {
        title: "Pause-friendly inter-frame idle behavior",
        detail:
          "Once accepted, waiting between frames has no idle timeout so either peer can pause and resume; the receiver holds the sender to the accepted size and file count, and reports missing files as an incomplete transfer; cancelling deletes only the active partial file while preserving earlier completed batch files.",
      },
      {
        title: "Honest separation of corruption checks from cryptography",
        detail:
          "The 64-bit streaming checksum catches accidental bit corruption; README and UI notes state clearly that TCP traffic and optional PINs are plaintext over trusted LAN.",
      },
    ],
    evidence: [
      { value: "TCP 55001", label: "Streaming transfer port", detail: "Paired with UDP 55002 subnet peer discovery (both user-configurable).", sourceRef: "README.md:104-105" },
      { value: "4 MiB", label: "Raw/decompressed chunk cap", detail: "Control payloads capped at 64 KiB; pooled buffers prevent unbounded allocations.", sourceRef: "StreamExtensions.cs:19-20" },
      { value: "30 sec", label: "Handshake & read timeout", detail: "Verified by automated loopback checks in tests/LanDrop.Checks.", sourceRef: "FileReceiver.cs:36" },
    ],
    limits: [
      "v2.1.0-rc.1 is an unsigned Windows prerelease, tried on one PC sending to itself. Two separate PCs, the hotspot and mixed versions still need testing.",
      "Plaintext TCP transport — no TLS/end-to-end encryption or cryptographic peer authentication.",
      "No committed multi-gigabyte hardware throughput benchmark is claimed.",
      "No verified live WPF application screenshot is committed in the repository yet (presented without fabricated UI).",
    ],
  },
  {
    slug: "kdu-academic-advisor",
    number: "09",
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
    summary:
      "A group prototype that suggests courses to students by combining prerequisite rules, results so far and their interests. The curriculum rules in it are only examples.",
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
    flowNodes: [
      {
        step: "Student stage, completed marks & interests",
        detail: "Validates student semester, passed modules, and 13-item subject interest selections (or loads archetypes A–F).",
      },
      {
        step: "Explicit prerequisite & credit-stage rules",
        detail: "Evaluates hard prerequisite satisfaction and stage eligibility to bucket courses into Recommended Now, Later, or Low Priority.",
      },
      {
        step: "Renormalized subject-area academic fit (70%)",
        detail: "Reweights observed subject areas proportionally when a student has no prior modules in an area, avoiding false zero penalties.",
      },
      {
        step: "13-dimension cosine interest alignment (30%)",
        detail: "Computes cosine similarity across the shared 13-dimension subject-area taxonomy between student interests and specialization profiles.",
      },
      {
        step: "Explainable specialization & course pathways",
        detail: "Returns transparent score breakdowns alongside a secondary synthetic-data decision-tree cross-check.",
      },
    ],
    problem:
      "Students comparing IT specializations need to see how completed prerequisites, grades, and subject interests drive a suggestion — without opaque black-box scores or missing-data penalties.",
    approach: [
      "CSV course catalogs seed SQLite; FastAPI validates student profiles, enforces hard prerequisite and stage rules, and computes a configurable 70/30 hybrid score combining renormalized academic fit with 13-dimensional cosine interest similarity.",
      "Includes a synthetic-data decision tree exported to JSON strictly as an educational secondary cross-check rather than the primary recommender.",
    ],
    decisions: [
      {
        title: "Hard rules before weighted scoring",
        detail:
          "Prerequisite and stage eligibility remain deterministic rules so the UI can explain exactly why a module is Recommended Now, Later, or Low Priority.",
      },
      {
        title: "Renormalize missing subject areas instead of zeroing",
        detail:
          "Unattempted subject areas have their weights renormalized rather than treated as zero marks, tested explicitly via limited-evidence Student Archetype E.",
      },
      {
        title: "Keep synthetic ML tree secondary",
        detail:
          "Because training profiles are synthetic, the decision tree is surfaced only as an auxiliary cross-check.",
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
