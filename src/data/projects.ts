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
    slug: "94x",
    number: "01",
    title: "94X",
    shortTitle: "94X",
    category: "Software",
    roleTier: "founder-lead",
    accentHex: "#EA580C",
    type: "Founder · Multi-Division Agency Platform, CMS & CRM",
    summary:
      "Founded 94X (94X Tech, 94X Live, 94X Social) and architected its full-stack agency platform with idempotent lead capture, staff CRM, draft/publish PostgreSQL CMS, customer portal, and Cloudflare Workers edge deployment.",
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
    slug: "touchline",
    number: "02",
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
    slug: "retailpulse",
    number: "03",
    title: "RetailPulse",
    shortTitle: "RetailPulse",
    category: "Analytics",
    roleTier: "analytics-lead",
    accentHex: "#06B6D4",
    type: "Data Pipeline, PostgreSQL Warehouse & Forecasting",
    summary:
      "Reproducible transaction cleaning pipeline feeding a 14-view PostgreSQL star schema, Streamlit analytics, and expanding-window revenue forecasts.",
    proof:
      "Verified on 541,909 real UCI Online Retail rows (exact Decimal SQL match on £10.25M) with a 14-day untouched holdout (32.07% vs 35.13% WAPE).",
    badges: [
      { label: "Synthetic data", tone: "warn" },
      { label: "Audited", tone: "neutral" },
    ],
    stats: [
      { value: "522,504", label: "Cleaned UCI lines verified", sourceRef: "docs/verification.md:43" },
      { value: "14 views", label: "PostgreSQL star schema", sourceRef: "sql/analytics.sql" },
      { value: "3 + 1", label: "Expanding folds + holdout", sourceRef: "docs/forecasting.md:18-22" },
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
    number: "04",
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
    number: "05",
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
    number: "06",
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
    repoUrl: "https://github.com/sachiyacodes/LanDrop",
    releaseUrl: "https://github.com/sachiyacodes/LanDrop/releases/tag/v2.0.1-rc.1",
    releaseLabel: "v2.0.1-rc.1",
    href: "https://github.com/sachiyacodes/LanDrop",
    hrefLabel: "View source on GitHub",
    featured: true,
    caveat:
      "v2.0.1-rc.1 is an unsigned prerelease pending two-PC and WiFi Direct hardware tests. Plaintext LAN transport; not end-to-end encrypted.",
  },
  {
    slug: "kdu-academic-advisor",
    number: "07",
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
