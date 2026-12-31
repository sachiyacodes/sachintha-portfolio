export type ProjectCategory = "ML" | "Analytics" | "Software" | "Group";

export type ProjectBadge = {
  label:
    | "Founder"
    | "Synthetic data"
    | "Prerelease"
    | "Private"
    | "Group project"
    | "Real data"
    | "Audited";
  tone: "warn" | "neutral" | "success";
};

export type ProjectStat = {
  value: string;
  label: string;
  sourceRef: string;
};

export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  roleTier: "founder-lead" | "ml-lead" | "analytics-lead" | "software-proof" | "breadth";
  accentHex: string;
  type: string;
  summary: string;
  proof?: string;
  badges: ProjectBadge[];
  stats: ProjectStat[];
  stack: string[];
  skillTags: string[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  imageNote?: string;
  protocolPreview?: { label: string; value: string; detail: string }[];
  repoUrl?: string;
  demoUrl?: string;
  releaseUrl?: string;
  releaseLabel?: string;
  href: string;
  hrefLabel: string;
  featured?: boolean;
  caveat: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "finguard",
    number: "01",
    title: "FinGuard",
    shortTitle: "FinGuard",
    category: "ML",
    roleTier: "ml-lead",
    accentHex: "#EF4444",
    type: "Chronological Fraud Detection & Capacity Evaluation",
    summary:
      "Fixing tied scores and tuning the model changed the picture, but boosting still didn't earn its place. Time-ordered evaluation on 284,807 real OpenML 1597 card transactions with margin ranking and bootstrap CIs.",
    proof:
      "At 0.5% review capacity, Logistic Regression caught 85.33% (64/75) vs regularised HGB 84.00% (63/75; PR-AUC 0.7850 vs 0.7438) — HGB missed the pre-set +5-pt gain bar, so Logistic Regression was kept.",
    badges: [
      { label: "Real data", tone: "success" },
      { label: "Audited", tone: "neutral" },
    ],
    stats: [
      { value: "284,807", label: "Real OpenML 1597 rows", sourceRef: "docs/case-study-finguard.md" },
      { value: "85.33%", label: "Recall at 0.5% capacity", sourceRef: "docs/case-study-finguard.md" },
      { value: "64 vs 63", label: "Frauds caught (LR vs HGB)", sourceRef: "docs/case-study-finguard.md" },
    ],
    stack: ["Python", "scikit-learn", "NumPy", "Pandas"],
    skillTags: ["Python", "scikit-learn", "Time-Split Validation", "pytest"],
    image: "/images/finguard/summary.png",
    imageWidth: 1200,
    imageHeight: 760,
    imageAlt: "FinGuard OpenML 1597 chronological fraud evaluation comparing Logistic Regression vs Regularised HGB at 0.1%, 0.5%, and 1.0% review capacity",
    imageNote: "Real OpenML 1597 v2 margin-ranking evaluation with 95% bootstrap CIs",
    repoUrl: "https://github.com/sachiyacodes/finguard",
    href: "https://github.com/sachiyacodes/finguard",
    hrefLabel: "View FinGuard on GitHub",
    featured: true,
    caveat:
      "V1-V28 are anonymised 2013 PCA features (no business reason codes claimed). Margin-ranking and HGB tuning were a v2 correction made after seeing the v1 test set.",
  },
  {
    slug: "dataflow",
    number: "02",
    title: "DataFlow",
    shortTitle: "DataFlow",
    category: "Analytics",
    roleTier: "analytics-lead",
    accentHex: "#0EA5E9",
    type: "End-to-End ELT Warehouse (Postgres 16 + dbt)",
    summary:
      "Real data exposed bugs that my synthetic tests missed. Multi-source monthly ELT pipeline with strict schema contracts, quarantine tables, and a 4-model dbt star schema verified on 25 months of real Olist data.",
    proof:
      "Local Docker Postgres 16 + dbt build (4 models, 17 tests incl. 3 referential-integrity tests): PASS=21, exact 0.00 BRL CSV-to-mart + quarantine reconciliation across 99,441 orders and identical Pass 2 rerun.",
    badges: [
      { label: "Real data", tone: "success" },
      { label: "Audited", tone: "neutral" },
    ],
    stats: [
      { value: "99,441", label: "Real Olist orders reconciled", sourceRef: "docs/case-study-dataflow.md" },
      { value: "21 / 21", label: "dbt models & RI tests pass", sourceRef: "docs/case-study-dataflow.md" },
      { value: "0.00 BRL", label: "CSV-to-mart money delta", sourceRef: "docs/case-study-dataflow.md" },
    ],
    stack: ["Python", "PostgreSQL 16", "dbt", "Docker", "SQL", "GitHub Actions"],
    skillTags: ["Python", "PostgreSQL", "SQL", "dbt", "Docker", "pytest"],
    image: "/images/dataflow/summary.png",
    imageWidth: 1200,
    imageHeight: 760,
    imageAlt: "DataFlow Postgres 16 and dbt build reconciliation summary across 99,441 real Olist orders with 21/21 passing checks",
    imageNote: "Verified local Docker Postgres 16 + dbt build reconciliation",
    repoUrl: "https://github.com/sachiyacodes/dataflow",
    href: "https://github.com/sachiyacodes/dataflow",
    hrefLabel: "View DataFlow on GitHub",
    featured: true,
    caveat:
      "Failure, crash-recovery, late-record, and schema-break tests in CI use synthetic fixtures; dim_customer uses Olist's order-scoped customer_id grain.",
  },
  {
    slug: "touchline",
    number: "03",
    title: "Touchline",
    shortTitle: "Touchline",
    category: "ML",
    roleTier: "ml-lead",
    accentHex: "#10B981",
    type: "Probabilistic ML / Walk-Forward Evaluation",
    summary:
      "Out-of-time Premier League match outcome probabilities evaluated across 6,080 historical fixtures with frozen calibration and locked promotion gates.",
    proof:
      "2025/26 confirmation (380 unseen matches): baseline 47.63% accuracy vs challenger 47.11% — challenger missed promotion gates, so baseline stayed active.",
    badges: [
      { label: "Real data", tone: "success" },
      { label: "Audited", tone: "neutral" },
    ],
    stats: [
      { value: "6,080", label: "EPL matches (2010–2026)", sourceRef: "MODEL_REPORT.md:7" },
      { value: "5 families", label: "2,660 walk-forward preds", sourceRef: "MODEL_REPORT.md:9,18-24" },
      { value: "47.63%", label: "Locked confirmation acc.", sourceRef: "MODEL_REPORT.md:33" },
    ],
    stack: ["Python", "scikit-learn", "SciPy", "FastAPI", "Next.js", "TypeScript"],
    skillTags: [
      "Python",
      "scikit-learn",
      "SciPy",
      "Time-Split Validation",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "pytest",
    ],
    image: "/images/touchline/dashboard.png",
    imageWidth: 1440,
    imageHeight: 1040,
    imageAlt:
      "Touchline historical match probability interface showing Arsenal vs Chelsea outcome bars and snapshot cutoff warnings",
    imageNote: "Running Next.js + FastAPI app · historical snapshot ends 24 May 2026",
    repoUrl: "https://github.com/sachiyacodes/epl-match-outcome-predictor",
    releaseUrl: "https://github.com/sachiyacodes/epl-match-outcome-predictor/releases/tag/v0.1.0",
    releaseLabel: "v0.1.0 preview",
    href: "https://github.com/sachiyacodes/epl-match-outcome-predictor",
    hrefLabel: "View source on GitHub",
    featured: true,
    caveat:
      "Historical research only; not live fixture forecasts or betting advice. Both models had 0% draw recall on argmax classification.",
  },
  {
    slug: "94x",
    number: "04",
    title: "94X",
    shortTitle: "94X",
    category: "Software",
    roleTier: "founder-lead",
    accentHex: "#EA580C",
    type: "Founder · Multi-Division Agency Website, CRM & CMS",
    summary:
      "Founded 94X (94X Tech, 94X Live, 94X Social) and built its agency website, client enquiry CRM, and PostgreSQL content system using AI-assisted development workflows and automated tests.",
    proof:
      "Verified by 454 automated Vitest unit/PGlite tests, 83 PostgreSQL 16 integration tests, and 48 Playwright + axe WCAG 2.2 AA end-to-end checks.",
    badges: [
      { label: "Founder", tone: "success" },
      { label: "Private", tone: "warn" },
    ],
    stats: [
      { value: "454", label: "Vitest unit & PGlite tests", sourceRef: "docs/94X_REBRAND.md:40" },
      { value: "83", label: "PostgreSQL 16 integration tests", sourceRef: "docs/94X_REBRAND.md:41" },
      { value: "3 divisions", label: "Tech · Live · Social", sourceRef: "docs/94X_REBRAND.md:7" },
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "Auth.js",
      "Cloudflare Workers",
    ],
    skillTags: [
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "SQL",
      "Cloudflare Workers",
      "Playwright",
    ],
    image: "/images/94x/homepage-hero-light.webp",
    imageWidth: 1012,
    imageHeight: 640,
    imageAlt:
      "94X independent Sri Lankan agency homepage showing Good things multiply headline and 94X Tech, 94X Live, and 94X Social division plates",
    imageNote: "Deployed on Cloudflare Workers + Hyperdrive PostgreSQL",
    demoUrl: "https://94x-site.94xglobal.workers.dev",
    href: "/work/94x",
    hrefLabel: "Read 94X founder & architecture case study",
    featured: true,
    caveat:
      "Source repository (sachiyacodes/94x-agency) is private; optional booking, portal, and billing modules stay behind feature flags until owner legal sign-off.",
  },
  {
    slug: "retailpulse",
    number: "05",
    title: "RetailPulse",
    shortTitle: "RetailPulse",
    category: "Analytics",
    roleTier: "analytics-lead",
    accentHex: "#06B6D4",
    type: "Data Pipeline, PostgreSQL Warehouse & Forecasting",
    summary:
      "ETS improved on TSB by only 1.05%, so I kept the baseline. Full-cohort weekly SKU forecasting across 1,067,371 real UCI Online Retail II rows (13 non-overlapping 4-week windows) alongside a PostgreSQL star schema.",
    proof:
      "Full >=26-week cohort on real UCI Online Retail II: ETS 0.5927 vs TSB 0.5990 weighted RMSSE (1.05%, short of 5% pass mark; duplicate sensitivity 1.07% — verdict unchanged).",
    badges: [
      { label: "Real data", tone: "success" },
      { label: "Audited", tone: "neutral" },
    ],
    stats: [
      { value: "1,003,214", label: "Cleaned UCI II rows verified", sourceRef: "docs/case-study-forecasting.md" },
      { value: "1.05%", label: "ETS vs TSB (kept TSB)", sourceRef: "docs/case-study-forecasting.md" },
      { value: "13 x 4w", label: "Rolling weekly backtest", sourceRef: "docs/case-study-forecasting.md" },
    ],
    stack: ["Python", "Pandas", "SQL", "PostgreSQL", "Streamlit", "Docker"],
    skillTags: [
      "Python",
      "Pandas",
      "SQL",
      "PostgreSQL",
      "Time-Split Validation",
      "Streamlit",
      "Docker",
      "pytest",
    ],
    image: "/images/retailpulse/dashboard.png",
    imageWidth: 1440,
    imageHeight: 1050,
    imageAlt:
      "RetailPulse sales overview dashboard displaying synthetic demo KPIs, weekly revenue trend, and UK/France/Germany share",
    imageNote: "Dashboard screenshot displays seeded synthetic demo (£392,016 · 10,738 rows)",
    repoUrl: "https://github.com/sachiyacodes/retailpulse",
    releaseUrl: "https://github.com/sachiyacodes/retailpulse/releases/tag/v1.0.0",
    releaseLabel: "v1.0.0 source",
    href: "https://github.com/sachiyacodes/retailpulse",
    hrefLabel: "View source on GitHub",
    featured: true,
    caveat:
      "Dashboard UI captures use seeded synthetic data; real UCI Online Retail results are documented in the repository verification audit.",
  },
  {
    slug: "ud-camera",
    number: "06",
    title: "UD Camera",
    shortTitle: "UD Camera",
    category: "Software",
    roleTier: "software-proof",
    accentHex: "#F59E0B",
    type: "Full-Stack Retail POS & Inventory System",
    summary:
      "Transactional retail operations application handling multi-location stock, purchase receipts, FIFO/manual cost-batch allocation, and immutable invoicing.",
    proof:
      "Deterministic FOR UPDATE row-lock ordering prevents checkout deadlocks; PostgreSQL triggers enforce invoice immutability and append-only audit logs.",
    badges: [{ label: "Private", tone: "warn" }],
    stats: [
      { value: "FIFO", label: "Batch cost depletion", sourceRef: "sales.service.ts:88-165" },
      { value: "FOR UPDATE", label: "Sorted row-lock ordering", sourceRef: "SALES_ARCHITECTURE.md:14-24" },
      { value: "PL/pgSQL", label: "Immutable invoice triggers", sourceRef: "06_invoice_immutability.sql" },
    ],
    stack: ["Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL", "Supabase Auth"],
    skillTags: ["Next.js", "TypeScript", "React", "PostgreSQL", "SQL", "Prisma"],
    image: "/images/ud-camera-dashboard-sanitized.png",
    imageWidth: 1818,
    imageHeight: 865,
    imageAlt:
      "UD Camera dark-mode dashboard capture with account identity and business figures obscured for privacy",
    imageNote: "Real dashboard capture · account identity and all business figures obscured",
    href: "/work/ud-camera",
    hrefLabel: "Read privacy-redacted engineering case study",
    featured: true,
    caveat:
      "This is a real dashboard capture. Account identity, exact amounts, chart values and dates are obscured for privacy. Source repository is private.",
  },
  {
    slug: "commercelab",
    number: "07",
    title: "CommerceLab",
    shortTitle: "CommerceLab",
    category: "Analytics",
    roleTier: "breadth",
    accentHex: "#60A5FA",
    type: "GA4 Event & Product Analytics",
    summary:
      "Local-first workspace validating normalized ecommerce event streams across distinct-user funnels, cohorts, RFM segments, and confidence intervals.",
    proof:
      "Includes parameterized BigQuery SQL queries, Wilson 95% conversion bounds, and 2,000-draw percentile bootstrap intervals for customer spend.",
    badges: [{ label: "Synthetic data", tone: "warn" }],
    stats: [
      { value: "5,757", label: "Validated simulated rows", sourceRef: "docs/verification.md:9" },
      { value: "585", label: "Distinct demo visitors", sourceRef: "docs/verification.md:9" },
    ],
    stack: ["Python", "Pandas", "BigQuery SQL", "Streamlit", "pytest"],
    skillTags: ["Python", "Pandas", "SQL", "BigQuery", "Streamlit", "pytest"],
    image: "/images/commercelab/dashboard.png",
    imageWidth: 1440,
    imageHeight: 1000,
    imageAlt:
      "CommerceLab funnel dashboard showing visitor KPIs, distinct-user stage bars, and synthetic data disclosure",
    imageNote: "Streamlit capture · bundled deterministic simulated dataset",
    repoUrl: "https://github.com/sachiyacodes/CommerceLab",
    releaseUrl: "https://github.com/sachiyacodes/CommerceLab/releases/tag/v1.0.0",
    releaseLabel: "v1.0.0 source",
    href: "https://github.com/sachiyacodes/CommerceLab",
    hrefLabel: "View source on GitHub",
    featured: true,
    caveat:
      "Bundled CSV is simulated (not Google's GA4 sample); BigQuery loader is optional and the A/B tab is a synthetic teaching module.",
  },
  {
    slug: "landrop",
    number: "08",
    title: "LanDrop",
    shortTitle: "LanDrop",
    category: "Software",
    roleTier: "breadth",
    accentHex: "#A78BFA",
    type: "Windows LAN Peer-to-Peer File Transfer",
    summary:
      "Native C# / WPF desktop tool streaming large files and folder trees over a local network with UDP subnet discovery, LZ4 compression, and bounded receive guards.",
    badges: [{ label: "Prerelease", tone: "warn" }],
    stats: [
      { value: "4 MiB", label: "Chunk cap (64 KiB control)", sourceRef: "StreamExtensions.cs:19-20" },
      { value: "30 sec", label: "Handshake/payload timeout", sourceRef: "FileReceiver.cs:36" },
    ],
    protocolPreview: [
      { label: "DISCOVERY", value: "UDP 55002", detail: "Multi-adapter local subnet broadcast beacons" },
      { label: "STREAMING", value: "TCP 55001", detail: "Pooled ArrayPool<byte> chunks + selective LZ4" },
      {
        label: "GUARDRAILS",
        value: "4 MiB / 64 KiB",
        detail: "Single-connection gate, 30s read timeouts, 64-bit stream checksum",
      },
    ],
    stack: ["C#", "WPF", ".NET 10", "TCP / UDP", "LZ4"],
    skillTags: ["C# / .NET"],
    image: "/images/landrop/summary.png",
    imageWidth: 1200,
    imageHeight: 760,
    imageAlt: "LanDrop peer-to-peer LAN transfer protocol diagram showing UDP discovery, TCP LZ4 streaming, and a 64-bit streaming checksum",
    imageNote: "Protocol architecture summary (no fabricated desktop GUI mockup)",
    repoUrl: "https://github.com/sachiyacodes/LanDrop",
    releaseUrl: "https://github.com/sachiyacodes/LanDrop/releases/tag/v2.1.0-rc.1",
    releaseLabel: "v2.1.0-rc.1",
    href: "https://github.com/sachiyacodes/LanDrop",
    hrefLabel: "View source on GitHub",
    featured: true,
    caveat:
      "v2.1.0-rc.1 is an unsigned prerelease, tried on one PC sending to itself; two-PC and hotspot tests are pending. Plaintext LAN transport; not end-to-end encrypted.",
  },
  {
    slug: "kdu-academic-advisor",
    number: "09",
    title: "KDU Academic Advisor",
    shortTitle: "Academic Advisor",
    category: "Group",
    roleTier: "breadth",
    accentHex: "#818CF8",
    type: "Explainable Course & Specialization Prototype",
    summary:
      "Collaborative academic advising prototype combining prerequisite rules, renormalized subject-area weights, and 13-dimension cosine interest alignment.",
    badges: [
      { label: "Group project", tone: "neutral" },
      { label: "Synthetic data", tone: "warn" },
    ],
    stats: [
      { value: "70 / 30", label: "Academic fit / interest split", sourceRef: "docs/ai_methodology.md:150" },
      { value: "13 dims", label: "Subject-area taxonomy", sourceRef: "docs/ai_methodology.md:117" },
    ],
    stack: ["Python", "FastAPI", "React", "SQLite"],
    skillTags: ["Python", "FastAPI", "React", "SQL", "scikit-learn"],
    image: "/images/advisor/dashboard.png",
    imageWidth: 1023,
    imageHeight: 966,
    imageAlt:
      "KDU Academic Advisor dark-mode academic profile step showing degree selection and student archetypes",
    imageNote: "Deployed prototype · demonstration student archetypes",
    repoUrl: "https://github.com/sachiyacodes/kdu-academic-advisor",
    demoUrl: "https://magical-carson-gamma.vercel.app",
    href: "https://github.com/sachiyacodes/kdu-academic-advisor",
    hrefLabel: "View group project on GitHub",
    featured: true,
    caveat:
      "Group project by KDU IT3182 Essentials of AI, Group 22. Curriculum rules are illustrative; no open-source license has been selected yet.",
  },
];

export const categories: ProjectCategory[] = ["ML", "Analytics", "Software", "Group"];
