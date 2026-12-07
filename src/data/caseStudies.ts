export type CaseMedia = { src: string; alt: string; caption: string; width: number; height: number; unoptimized?: boolean };
export type CaseStudy = {
  slug: string;
  number: string;
  title: string;
  titleAccent: string;
  fullTitle: string;
  category: string;
  summary: string;
  status: string;
  role: string;
  stack: string[];
  sourceCommit?: string;
  repo?: string;
  demo?: string;
  sourceDocs: { label: string; href: string }[];
  sourceNote?: string;
  media: CaseMedia[];
  flow: string[];
  problem: string;
  approach: string[];
  decisions: { title: string; detail: string }[];
  querySample?: { title: string; sql: string; explanation: string; sourceHref: string };
  evidence: { value: string; label: string; detail: string }[];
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
    slug: "ud-camera", number: "01", title: "UD", titleAccent: "Camera", fullTitle: "UD Camera", category: "Retail operations / private project",
    summary: "A private retail operations application connecting camera-store inventory, purchasing, checkout and reporting, with stock history carried through the workflow.",
    status: "Private source reviewed / deployment and live database state not verified",
    role: "Project author & repository owner (Sachintha Wijekoon); designed and built the Next.js/Prisma retail operations workflows reviewed at commit 9007d96.",
    stack: ["Next.js 16", "TypeScript", "React", "Tailwind CSS v4", "Supabase Auth / Postgres", "Prisma 7"],
    sourceDocs: [], sourceNote: "Private source code and project documentation were reviewed at commit 9007d96. Repository links are intentionally omitted; deployment and live database state were not verified.", media: [{ src: "/images/ud-camera-dashboard-sanitized.png", alt: "UD Camera dashboard screenshot with account identity, KPI values, and chart data obscured", caption: "Dashboard capture / identity and business metrics obscured for privacy", width: 1818, height: 865 }], flow: ["Staff sign-in and role checks", "Products and location stock", "Purchase orders create stock batches", "Invoices allocate stock and preserve snapshots", "Reports and append-only audit history"],
    problem: "A camera retailer needs stock, buying, sales and record-keeping to agree as work moves from a supplier delivery to an invoice. Product changes, stock movements and financial records need different history rules.",
    approach: [
      "The reviewed source contains product, brand and category management; supplier and purchase-order flows; location-aware stock; customers, quotations and invoice creation; dashboard, reporting, settings and audit history.",
      "The request path follows a server-side boundary: UI to API route or Server Action, then service, repository, Prisma and PostgreSQL. The app uses Supabase Auth for staff sessions, with role checks in the application layer.",
      "Purchase receipts create stock batches. Invoice creation is transactional: it resolves the selling location, allocates stock by FIFO or a manual batch selection, records cost and movement history, and stores invoice-line snapshots for later review.",
    ],
    decisions: [
      { title: "Keep operations on the server", detail: "Prisma access stays behind server routes and services. Supabase Auth supplies identity; the documented authorization model checks the signed-in user and role in application code." },
      { title: "Treat sales as permanent records", detail: "Invoices and invoice items are protected by database triggers. Corrections are recorded through new records; only invoice notes are editable." },
      { title: "Keep stock traceable", detail: "Location stock, stock movements and cost batches preserve where stock sits and which received batches a sale consumes." },
      { title: "Keep the public preview safe", detail: "The dashboard capture is sanitized: account identity, KPI values, chart values and dates are obscured before publication." },
    ],
    evidence: [
      { value: "FIFO", label: "Stock-cost trace", detail: "Received batches and invoice allocations preserve unit-cost history; manual batch selection is also supported." },
      { value: "Atomic", label: "Multi-step writes", detail: "Invoice creation and related stock/audit writes use database transactions." },
      { value: "Append-only", label: "Audit history", detail: "Database SQL prevents audit-log updates and deletes." },
      { value: "Redacted", label: "Product evidence", detail: "The dashboard structure is visible; account identity and business metrics are obscured." },
    ],
    limits: [
      "The repository README still describes most modules as placeholders, but the later reviewed source contains implementations for several of those flows. The README status is out of date and should be reconciled before the product is described as production-ready.",
      "This portfolio audit reviewed code and project documentation only. It did not connect to the live database, verify migrations, run the app against store data or confirm an operational deployment.",
      "The documented database connection uses a privileged PostgreSQL role and does not rely on table-level Row Level Security; security therefore depends on server-only credentials and complete application-layer authorization.",
      "The displayed dashboard is a sanitized capture. Customer, supplier, price, sales and stock values remain obscured; the screenshot does not verify the live deployment or current database state.",
    ],
    note: "Private source reviewed at commit 9007d96. The repository link is intentionally omitted. This dashboard capture is privacy-redacted and does not expose account identity or exact business metrics.",
  },
  {
    slug: "commercelab", number: "02", title: "Commerce", titleAccent: "Lab", fullTitle: "CommerceLab", category: "E-commerce event analytics",
    summary: "A local analytics workspace for exploring ecommerce events across shopping funnels, acquisition, retention, products and customer segments.",
    status: "Runnable local portfolio project / source reviewed at the recorded commit",
    role: "Solo author (Sachintha Wijekoon / sachiyacodes); designed the event contract, data-quality validator, BigQuery SQL examples, and Streamlit analytics modules.",
    stack: ["Python", "Pandas", "Streamlit", "BigQuery SQL", "pytest"],
    sourceCommit: "68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c", repo: commerceRepo,
    sourceDocs: [
      { label: "Architecture", href: `${commerceRepo}/blob/68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c/docs/architecture.md` },
      { label: "Data dictionary", href: `${commerceRepo}/blob/68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c/docs/data_dictionary.md` },
      { label: "SQL extraction example", href: `${commerceRepo}/blob/68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c/sql/normalize_ga4_events.sql` },
    ],
    media: [
      { src: "/images/commercelab/dashboard.png", alt: "CommerceLab desktop dashboard showing funnel analysis and a synthetic-data disclosure", caption: "Running Streamlit dashboard / bundled deterministic simulated events", width: 1440, height: 1000 },
    ],
    flow: ["Bundled CSV / optional GA4 BigQuery", "Normalize event rows", "Validate data quality", "Analytics and descriptive statistics", "Streamlit dashboard"],
    problem: "Ecommerce event exports are difficult to interpret without a clear data contract and a way to inspect quality before looking at business questions.",
    approach: [
      "The dashboard accepts rows that follow a normalized event schema. A local deterministic CSV makes the project reproducible without a cloud account; a separate loader can query Google's public GA4 sample when credentials and a billing project are configured.",
      "Validation reports dates, types, duplicates, null user identifiers and event counts. Invalid input blocks the dashboard rather than silently hiding data-quality issues.",
      "Analytics are separated into funnel, acquisition, retention, product, RFM and descriptive-statistics modules, then presented in a filterable Streamlit interface.",
    ],
    decisions: [
      { title: "Local first, cloud optional", detail: "The bundled simulated events support an offline demo. BigQuery access is a deliberate opt-in path that can incur query charges." },
      { title: "Treat the data grain explicitly", detail: "A normalized row is an event-item pair. An item event can have multiple rows, so row totals are not the same as event or user totals." },
      { title: "Keep synthetic experiments separate", detail: "The A/B tab generates seeded synthetic assignments and demonstrates a two-sided proportion test. It is not observed experiment evidence." },
    ],
    querySample: {
      title: "Count reach at each funnel stage",
      sql: "WITH counts AS (\n  SELECT event_name, COUNT(DISTINCT user_pseudo_id) AS users\n  FROM `project.dataset.commercelab_events`\n  WHERE event_name IN ('session_start','view_item','add_to_cart','begin_checkout','purchase')\n  GROUP BY event_name\n)\nSELECT event_name, users\nFROM counts;",
      explanation: "Distinct users prevent repeated events from inflating a stage's reach. The project's full query adds a fixed stage order and uses LAG to compare adjacent stage counts.",
      sourceHref: `${commerceRepo}/blob/68d70a3d3c0f8dbcf5cbbd0024014b5eb1d8a81c/sql/funnel.sql`,
    },
    evidence: [
      { value: "5,757", label: "Filtered demo rows", detail: "Bundled deterministic simulated data; this is not observed store traffic." },
      { value: "585", label: "Demo visitors", detail: "Distinct users in the documented sample run, not real customers." },
      { value: "Offline", label: "Default run mode", detail: "Bundled simulated data runs locally without cloud credentials." },
    ],
    limits: [
      "The bundled CSV is simulated and must not be presented as Google's GA4 sample or as a real business result.",
      "Funnel stages count distinct users independently; event sequence and session paths are not reconstructed.",
      "The sample's first-user traffic source fields are not reliable modern session attribution. Currency values are filtered, not converted.",
      "The Wilson interval and bootstrap are descriptive; missing events, selection bias and tracking errors remain possible.",
    ],
    note: "Source commit 68d70a3 / image and method notes are tied to that reviewed checkout.",
  },
  {
    slug: "touchline", number: "03", title: "Touch", titleAccent: "line", fullTitle: "Touchline", category: "Historical football research",
    summary: "A research MVP that turns earlier Premier League results into home-win, draw and away-win probabilities, with model evidence and uncertainty visible beside the prediction.",
    status: "Local research MVP / no public deployment configured",
    role: "Solo author (Sachintha Wijekoon / sachiyacodes); implemented the fixture audit pipeline, chronological feature builder, promotion-gate evaluation, and Next.js + FastAPI interface.",
    stack: ["Next.js", "TypeScript", "FastAPI", "scikit-learn", "NumPy / SciPy"],
    sourceCommit: "8f472cc6cc114b0a4b70121323d67a897d7a299c", repo: touchlineRepo,
    sourceDocs: [
      { label: "Reproducibility guide", href: `${touchlineRepo}/blob/8f472cc6cc114b0a4b70121323d67a897d7a299c/docs/REPRODUCIBILITY.md` },
      { label: "Model report", href: `${touchlineRepo}/blob/8f472cc6cc114b0a4b70121323d67a897d7a299c/MODEL_REPORT.md` },
      { label: "Data sources and licenses", href: `${touchlineRepo}/blob/8f472cc6cc114b0a4b70121323d67a897d7a299c/DATA_SOURCES.md` },
    ],
    media: [
      { src: "/images/touchline/dashboard.png", alt: "Touchline hypothetical Arsenal versus Chelsea probability view with historical-data warnings", caption: "Hypothetical fixture interface / data snapshot ends 24 May 2026", width: 1440, height: 1040 },
      { src: "/images/touchline/evaluation.png", alt: "Touchline confirmation report showing the baseline-retained decision and model metrics", caption: "Locked confirmation summary / challenger did not replace the baseline", width: 1160, height: 710 },
      { src: "/images/touchline/dashboard-mobile.png", alt: "Touchline responsive mobile dashboard with historical-results and uncertainty caveats", caption: "Responsive mobile capture / hypothetical fixture, not a live forecast", width: 390, height: 1500 },
    ],
    flow: ["Versioned historical results", "Checksum and fixture audit", "Earlier-date features", "Chronological evaluation", "Promotion gates", "FastAPI and Next.js"],
    problem: "A model score alone does not show whether a sports prediction is reproducible, calibrated or safe to interpret. Touchline makes the data timeline and model-selection evidence part of the product.",
    approach: [
      "The pipeline verifies pinned source bytes and records fixture-date corrections before creating features. For a match day, every fixture receives features before that day's results are added to history.",
      "Development and later-season confirmation are separated. A challenger has to pass recorded promotion gates before it can replace the serving baseline.",
      "The web dashboard and FastAPI service expose hypothetical outcome probabilities alongside the snapshot cutoff, model metadata, calibration evidence and limitations.",
    ],
    decisions: [
      { title: "Use chronological evaluation", detail: "Training and evaluation move forward through time. Random splits would let later-season patterns leak into earlier evaluation." },
      { title: "Keep the baseline when gates fail", detail: "The challenger improved log loss but missed other locked confirmation criteria. The audited baseline remains the active serving model." },
      { title: "Show uncertainty and stale-data boundaries", detail: "The interface says when the historical snapshot ends and that probabilities describe uncertainty, not certainty." },
    ],
    evidence: [
      { value: "6,080", label: "Historical matches", detail: "Real EPL results spanning 2010/11 through 24 May 2026." },
      { value: "66", label: "Fixture dates repaired", detail: "Corrections are recorded per fixture; raw source bytes remain unchanged." },
      { value: "380", label: "Independent checks", detail: "2025/26 matches reconciled with Wyscout metadata without date or score conflicts." },
      { value: "47.63%", label: "Baseline accuracy", detail: "Confirmation accuracy on 380 matches; challenger scored 47.11%. Neither selected draws as most likely (0% draw recall)." },
    ],
    limits: [
      "This is a historical research tool, not live fixture data, betting advice or a claim of guaranteed accuracy.",
      "The challenger did not pass all promotion gates; the baseline remains active. Accuracy alone does not summarize calibration or uncertainty.",
      "Only 380 matches received independent Wyscout reconciliation; the other 5,700 have structural validation, not independent confirmation.",
      "Current schedules, injuries, lineups, odds and current xG feeds are not part of the project.",
    ],
    note: "The desktop and mobile captures show a hypothetical Arsenal–Chelsea fixture dated 1 August 2026, beyond the 24 May 2026 data snapshot.",
  },
  {
    slug: "retailpulse", number: "04", title: "Retail", titleAccent: "Pulse", fullTitle: "RetailPulse", category: "Retail data pipeline and analytics",
    summary: "A reproducible batch pipeline that turns transaction lines into sales, product and customer analysis, with optional PostgreSQL reporting and time-aware aggregate revenue forecasts.",
    status: "Runnable local batch demo / synthetic default dataset",
    role: "Solo author (Sachintha Wijekoon / sachiyacodes); built the batch cleaning pipeline, PostgreSQL star-schema snapshot loader, 14 analytical SQL views, and expanding-window forecast validation.",
    stack: ["Python", "Pandas", "PostgreSQL", "SQL", "Streamlit"],
    sourceCommit: "64a501a21cdd3b2d3db0f210f4eac6c2767f0079", repo: retailRepo,
    sourceDocs: [
      { label: "Architecture", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/docs/architecture.md` },
      { label: "Forecasting method", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/docs/forecasting.md` },
      { label: "SQL guide", href: `${retailRepo}/blob/64a501a21cdd3b2d3db0f210f4eac6c2767f0079/docs/sql-guide.md` },
    ],
    media: [
      { src: "/images/retailpulse/dashboard.png", alt: "RetailPulse sales overview showing synthetic demo data, sales KPIs and product analysis", caption: "Sales overview / seeded synthetic transactions", width: 1440, height: 1050 },
      { src: "/images/retailpulse/dashboard-mobile.png", alt: "RetailPulse responsive dashboard on a mobile viewport", caption: "Mobile dashboard capture / synthetic demonstration data", width: 390, height: 844 },
    ],
    flow: ["Seeded generator or explicit CSV/XLSX", "Clean, validate and record provenance", "Transaction outputs", "Forecast validation", "Dashboard and optional PostgreSQL star schema"],
    problem: "Retail analysis often breaks when the same cleaned transactions are interpreted differently by a dashboard, a forecast and a warehouse. RetailPulse keeps those paths tied to one reproducible batch output.",
    approach: [
      "A Python pipeline maps and cleans generated or imported transactions, reconciles exclusion counts, writes stable outputs and records input/output hashes.",
      "The Streamlit dashboard reads those outputs. An optional loader writes a PostgreSQL star schema and SQL views in one transaction, so reloads replace a snapshot rather than append duplicates.",
      "Forecasting aggregates positive merchandise purchase revenue by day and uses expanding-window development folds before a separate final holdout.",
    ],
    decisions: [
      { title: "One cleaned output, multiple readers", detail: "The dashboard and warehouse consume the same cleaned transaction file, making business metrics easier to reconcile." },
      { title: "Time-aware baseline models", detail: "Seasonal-naive and weekday-mean forecasts use earlier observations only. The final holdout does not select the model." },
      { title: "Keep the database optional", detail: "The default synthetic demo can run without PostgreSQL; the warehouse path demonstrates schema, SQL and transactional loading separately." },
    ],
    evidence: [
      { value: "14", label: "Analytics views", detail: "Reusable PostgreSQL views cover retail business questions." },
      { value: "3 + 1", label: "Forecast evaluation windows", detail: "Three expanding development folds and one separate final holdout at the documented default horizon." },
      { value: "1", label: "Shared transaction output", detail: "Dashboard and optional warehouse consume the same cleaned batch data." },
    ],
    limits: [
      "The dashboard capture uses seeded synthetic data. It is not retailer performance or evidence from UCI Online Retail.",
      "Forecasts describe daily aggregate positive merchandise revenue in GBP, not SKU demand, profit, returns, inventory or guaranteed cash receipts.",
      "Filling missing dates with zero assumes the source extract is complete. Missing extracts violate that assumption.",
      "No native Power BI `.pbix` or production deployment is supplied or verified.",
    ],
    note: "The repository reports hosted CI for its recorded source commit; any new release should be checked against its current verification report.",
  },
  {
    slug: "landrop", number: "05", title: "Lan", titleAccent: "Drop", fullTitle: "LanDrop", category: "Windows desktop / local-network transfer",
    summary: "A Windows desktop application for direct peer-to-peer file transfer over a local network, with discovery, bounded streaming, transfer history and receive controls.",
    status: "v2.0.1-rc.1 prerelease / physical-device gates remain",
    role: "Primary author (Sachintha Wijekoon), with GitHub Copilot coding-agent commits recorded in repository history across protocol hardening and regression checks.",
    stack: ["C#", "WPF", ".NET 10", "TCP / UDP", "LZ4"],
    sourceCommit: "3ab0a35b6822a7b08a72f6d7374f7f211044d47e", repo: landropRepo,
    sourceDocs: [
      { label: "Release verification gates", href: `${landropRepo}/blob/3ab0a35b6822a7b08a72f6d7374f7f211044d47e/docs/release-verification.md` },
      { label: "Release assets", href: `${landropRepo}/releases` },
      { label: "Current README", href: `${landropRepo}/blob/3ab0a35b6822a7b08a72f6d7374f7f211044d47e/README.md` },
    ],
    media: [
      { src: "/images/landrop/protocol-flow.svg", alt: "LanDrop architectural protocol diagram showing UDP peer discovery on port 55002 and bounded 4 MiB TCP streaming on port 55001", caption: "System architecture diagram / audited v2.0.1-rc.1 protocol (no UI capture fabricated)", width: 1440, height: 900, unoptimized: true },
    ],
    flow: ["UDP peer discovery", "Select trusted device", "TCP streaming sender", "Bounded receive and file reconstruction", "Checksum verification and history"],
    problem: "Moving large files between nearby Windows PCs should not require a cloud upload or an account, while receive-side behavior still needs explicit bounds and cancellation handling.",
    approach: [
      "LanDrop discovers peers on the local subnet and streams files or folder trees over TCP. The WPF desktop interface coordinates sender, receiver, discovery and transfer-history services.",
      "The receiver limits control frames and chunks, applies handshake and payload timeouts, handles duplicate names, and can cancel a partial file while retaining earlier completed files.",
      "Compression is applied to eligible data blocks and bypassed for common already-compressed formats; pooled buffers avoid retaining entire files in memory.",
    ],
    decisions: [
      { title: "Stream rather than buffer entire files", detail: "Files and nested folders are transferred in bounded chunks, so the app does not need to load a complete large file into memory." },
      { title: "Bound receive work", detail: "The documented receiver allows one incoming connection, caps control and data payload sizes, and times out handshake and payload reads." },
      { title: "Separate integrity from security", detail: "The streaming checksum can detect accidental corruption. It is not a cryptographic authenticity check and does not encrypt the connection." },
    ],
    evidence: [
      { value: "TCP 55001", label: "Transfer channel", detail: "Configurable local-network file streaming port." },
      { value: "UDP 55002", label: "Discovery channel", detail: "Configurable local subnet peer-discovery port." },
      { value: "4 MiB", label: "Raw/decompressed chunk cap", detail: "Documented receive bound; control payload cap is 64 KiB." },
      { value: "30 sec", label: "Handshake and payload timeout", detail: "Waiting for the next frame after acceptance has no idle timeout, supporting pause/resume." },
    ],
    limits: [
      "The v2.0.1-rc.1 release remains a prerelease. Two physical PCs, WiFi Direct hardware, mixed-version peers and packaged GUI behavior still need manual verification.",
      "File contents and the optional PIN travel in plaintext over TCP. Use trusted peers on a trusted LAN; the PIN does not encrypt or verify peer identity.",
      "The checksum detects accidental corruption only. No reproducible multi-gigabyte throughput or memory benchmark is committed.",
      "The application is unsigned, and a checksum does not prove publisher identity.",
    ],
    note: "No live Windows GUI capture was committed in the reviewed checkout; the diagram above documents the audited v2.0.1-rc.1 UDP discovery and bounded TCP streaming protocol directly from source.",
  },
  {
    slug: "kdu-academic-advisor", number: "06", title: "Academic", titleAccent: "Advisor", fullTitle: "KDU Academic Advisor", category: "Group project / educational prototype",
    summary: "A decision-support prototype that combines prerequisite rules, academic fit and interests to explain possible specialization and course pathways.",
    status: "Working academic prototype / hosted demo linked from source README",
    role: "Contributor & repository maintainer — KDU IT3182 Essentials of AI, Group 22 collaborative team project.",
    stack: ["Python", "FastAPI", "React / Vite", "SQLite", "scikit-learn"],
    sourceCommit: "56ccf41ac97b3cc192760d9c3a0200eb5a72f707", repo: advisorRepo,
    demo: "https://magical-carson-gamma.vercel.app",
    sourceDocs: [
      { label: "Release readiness and disclosures", href: `${advisorRepo}/blob/56ccf41ac97b3cc192760d9c3a0200eb5a72f707/docs/release-readiness.md` },
      { label: "Group source repository", href: `${advisorRepo}/tree/56ccf41ac97b3cc192760d9c3a0200eb5a72f707` },
    ],
    media: [
      { src: "/images/advisor/dashboard.png", alt: "KDU Academic Advisor academic profile step with illustrative study options", caption: "Academic profile step / demonstration options, not a real student record", width: 1023, height: 966 },
    ],
    flow: ["Academic profile and completed courses", "Prerequisite and stage rules", "Academic-fit score", "Interest alignment", "Explainable course and specialization suggestions"],
    problem: "Students need to see how completed courses, prerequisite rules, academic stage and personal interests affect possible study directions, without treating a recommendation as an official academic decision.",
    approach: [
      "The backend validates the profile, recalculates grades and GPA, and reads course metadata from the bundled catalog. CSV files are the configuration source and seed the SQLite database.",
      "Explicit rules determine prerequisite satisfaction and stage eligibility. Weighted academic-fit and cosine-based interest scores are combined into a final recommendation.",
      "A decision-tree model trained on synthetic data is shown as an experimental cross-check; it does not replace the core recommendation engine.",
    ],
    decisions: [
      { title: "Rules first for requirements", detail: "Prerequisites and academic-stage eligibility are explicit rules, so a user can inspect why a course is available now, later or low priority." },
      { title: "Do not turn missing grades into zero", detail: "Subject-area weights are renormalized when a profile has no data for an area, avoiding a false penalty for missing information." },
      { title: "Keep machine learning in a secondary role", detail: "The synthetic-data decision tree is an educational cross-check only; the rule and scoring engine remains the source of recommendations." },
    ],
    evidence: [
      { value: "70 / 30", label: "Default score mix", detail: "Academic fit and interest alignment; configurable prototype defaults, not a sourced institutional policy." },
      { value: "13", label: "Interest dimensions", detail: "Shared subject-area taxonomy used by student and specialization interest vectors." },
      { value: "Group 22", label: "Project attribution", detail: "KDU IT3182 Essentials of AI group prototype." },
    ],
    limits: [
      "The curriculum, grading scale and graduation rules are illustrative and may not match current official KDU policy.",
      "Recommendations are decision support, not guaranteed outcomes or a replacement for official academic guidance.",
      "The project has no selected license. Contributors must agree on reuse and distribution before the work is relicensed or redistributed.",
      "Individual contributions within Group 22 are not separated in the public README; this portfolio keeps the group attribution visible.",
    ],
    note: "The screenshot contains demonstration options only. The linked demo may change independently of the captured image.",
  },
];

export function caseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export function sourceCommitUrl(study: CaseStudy) {
  return study.repo && study.sourceCommit ? commitUrl(study.repo, study.sourceCommit) : undefined;
}
