/*
 * Résumé content — written in clear, interview-friendly language while every
 * fact and number traces to:
 *   [94X] sachiyacodes/94x-agency (commit 43cf22a, docs/94X_REBRAND.md & docs/VERIFICATION.md)
 *   [CS]  src/data/caseStudies.ts (Phase 0 verified, commit-pinned repo evidence)
 *   [PDF] previous résumé (SachinthaWijekoonResume_(1).pdf)
 *   [LI]  linkedin.com/in/sachinthawijekoon (read 2026-12-07)
 */

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface ResumeExperience {
  organization: string;
  role: string;
  period: string;
  location: string;
  stack: string;
  caseStudyHref: string;
  liveUrl?: string;
  liveLabel?: string;
  highlights: { value: string; label: string }[];
  bullets: string[];
}

export interface ResumeProject {
  name: string;
  subtitle: string;
  stack: string;
  caseStudyHref: string;
  repoUrl?: string;
  repoLabel: string;
  bullets: string[];
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  period: string;
  location: string;
  detail: string;
}

export interface ResumeCertification {
  name: string;
  issuer: string;
  issued: string;
  credentialId: string;
}

export interface ResumeLeadership {
  organization: string;
  role: string;
  period: string;
  detail: string;
}

export const RESUME_PDF_PATH = "/Sachintha-Wijekoon-Resume.pdf";

export const resumeData = {
  name: "Sachintha Wijekoon",
  headline: "Founder @ 94X · Data Science, Analytics & Software Engineering",
  location: "Kandy, Sri Lanka",
  email: "sachiyaonyt@gmail.com",
  portfolioUrl: "https://sachinthawijekoon.vercel.app",
  portfolioLabel: "sachinthawijekoon.vercel.app",
  githubUrl: "https://github.com/sachiyacodes",
  githubLabel: "github.com/sachiyacodes",
  linkedinUrl: "https://www.linkedin.com/in/sachinthawijekoon/",
  linkedinLabel: "linkedin.com/in/sachinthawijekoon",
  summary:
    "Founder of 94X and BSc (Hons) Data Science & Business Analytics undergraduate at KDU. Experienced building full-stack agency and retail software, cleaning large real-world datasets, writing PostgreSQL and BigQuery SQL pipelines, and evaluating predictive models out of time with Python, TypeScript/Next.js, Drizzle/Prisma, Cloudflare Workers, and C#/.NET.",
  experience: [
    {
      organization: "94X (94X Global)",
      role: "Founder & Lead Platform Engineer",
      period: "2026 – Present",
      location: "Sri Lanka",
      stack: "Next.js 16, TypeScript, Drizzle ORM, PostgreSQL, Auth.js, Cloudflare Workers",
      caseStudyHref: "/work/94x",
      liveUrl: "https://94x-site.94xglobal.workers.dev",
      liveLabel: "94x-site.94xglobal.workers.dev",
      highlights: [
        { value: "3 Divisions", label: "94X Tech · Live · Social" },
        { value: "454 + 83", label: "Unit & Postgres 16 tests" },
        { value: "48 E2E", label: "Playwright + WCAG 2.2 AA" },
      ],
      bullets: [
        "Founded 94X uniting software delivery (94X Tech), live event production (94X Live), and digital campaigns (94X Social), and architected the agency's full-stack web platform deployed on Cloudflare Workers + Hyperdrive PostgreSQL.",
        "Engineered idempotent client lead capture with atomic DB rate limiting, a role-gated staff CRM (49 validated status transitions & formula-safe CSV exports), a draft/publish PostgreSQL CMS, and single-use-code customer portal modules.",
        "Verified platform reliability across 454 Vitest unit/PGlite tests, 83 PostgreSQL 16 integration tests, and 48 Playwright + axe WCAG 2.2 AA end-to-end checks.",
      ],
    },
  ] satisfies ResumeExperience[],
  skillGroups: [
    {
      category: "Languages",
      items: ["Python", "SQL (PostgreSQL, BigQuery)", "TypeScript", "JavaScript", "C#", "HTML / CSS"],
    },
    {
      category: "Data & ML",
      items: [
        "pandas",
        "NumPy",
        "scikit-learn",
        "Out-of-Time Validation",
        "Time-Series Forecasting",
        "SQL Warehousing",
        "Streamlit",
      ],
    },
    {
      category: "Software & Cloud",
      items: [
        "Next.js 16",
        "React 19",
        "FastAPI",
        "Drizzle ORM & Prisma",
        "PostgreSQL / Supabase",
        "Cloudflare Workers",
        ".NET / WPF",
      ],
    },
    {
      category: "Testing & Ops",
      items: ["Vitest & Playwright", "pytest", "GitHub Actions CI", "Docker", "Git & GitHub"],
    },
  ] satisfies ResumeSkillGroup[],
  projects: [
    {
      name: "Touchline",
      subtitle: "Premier League Match Outcome Predictor",
      stack: "Python, scikit-learn, FastAPI, Next.js",
      caseStudyHref: "/work/touchline",
      repoUrl: "https://github.com/sachiyacodes/epl-match-outcome-predictor",
      repoLabel: "github.com/sachiyacodes/epl-match-outcome-predictor",
      bullets: [
        "Audited 6,080 Premier League fixtures (2010/11–2025/26), compared 5 model families across 2,660 walk-forward predictions without future score leakage, and evaluated on 380 unseen 2025/26 matches (47.63% accuracy, 0.0237 ECE).",
      ],
    },
    {
      name: "RetailPulse",
      subtitle: "Retail Sales Analytics & Forecasting Pipeline",
      stack: "Python, PostgreSQL, pandas, Streamlit",
      caseStudyHref: "/work/retailpulse",
      repoUrl: "https://github.com/sachiyacodes/retailpulse",
      repoLabel: "github.com/sachiyacodes/retailpulse",
      bullets: [
        "Reconciled 522,504 cleaned UCI Online Retail rows (£10.25M exact Decimal match) across Python and 14 PostgreSQL star-schema views, beating a 7-day seasonal baseline on a 14-day untouched holdout (32.07% vs 35.13% WAPE).",
      ],
    },
    {
      name: "UD Camera",
      subtitle: "Multi-Branch Store Inventory & POS System",
      stack: "Next.js, TypeScript, Prisma, PostgreSQL",
      caseStudyHref: "/work/ud-camera",
      repoLabel: "Private repository",
      bullets: [
        "Built a retail operations system handling multi-branch stock, FIFO cost-batch tracking, deadlock-safe FOR UPDATE checkout locking, and PL/pgSQL triggers enforcing immutable invoices and append-only audit logs.",
      ],
    },
    {
      name: "CommerceLab & LanDrop",
      subtitle: "GA4 Funnel Analytics (BigQuery) & Windows LAN Streamer (C#/.NET)",
      stack: "Python, BigQuery SQL, C#, WPF, TCP/UDP",
      caseStudyHref: "/work/commercelab",
      repoUrl: "https://github.com/sachiyacodes/CommerceLab",
      repoLabel: "github.com/sachiyacodes/CommerceLab",
      bullets: [
        "Built CommerceLab (BigQuery SQL + 7-tab Streamlit ecommerce funnel/RFM workspace) and LanDrop (C#/.NET 10 peer-to-peer LAN file transfer with UDP discovery, 4 MiB pooled chunks, and LZ4 compression).",
      ],
    },
  ] satisfies ResumeProject[],
  education: [
    {
      institution: "General Sir John Kotelawala Defence University (KDU)",
      degree: "BSc (Hons) in Data Science & Business Analytics",
      period: "2025 – Present",
      location: "Sri Lanka",
      detail:
        "Coursework in data science, programming, database management, machine learning, and business analytics.",
    },
    {
      institution: "St. Sylvester's College, Kandy",
      degree: "G.C.E. Advanced Level — Physical Science Stream (with ICT)",
      period: "2023",
      location: "Kandy, Sri Lanka",
      detail: "Combined Mathematics, Physics, and ICT.",
    },
  ] satisfies ResumeEducation[],
  certifications: [
    { name: "Google IT Support Specialization", issuer: "Google", issued: "Feb 2024", credentialId: "U226NUBMSF68" },
    {
      name: "Intro to Web Development (HTML, CSS, JS)",
      issuer: "IBM (Coursera)",
      issued: "Feb 2024",
      credentialId: "U5LMZFNNG9KD",
    },
    { name: "Programming in Python – 1", issuer: "University of Moratuwa", issued: "Jan 2024", credentialId: "2VC5dMnLaK" },
    { name: "Web Design for Beginners", issuer: "University of Moratuwa", issued: "Jan 2024", credentialId: "HttbhqY3yP" },
  ] satisfies ResumeCertification[],
  leadership: [
    {
      organization: "IEEE Student Branch & BCS Student Chapter, KDU",
      role: "Student Member",
      period: "2025 – Present",
      detail: "Member of the university's IEEE and BCS technical communities.",
    },
    {
      organization: "Leo Club of St. Sylvester's College",
      role: "President (2022–23) · Vice President (2021–22)",
      period: "2021 – 2023",
      detail:
        "Led the club to Most Outstanding School-Based Leo Club in District 306 C1 (18th Annual District Conference); Gold Star Award nominee.",
    },
    {
      organization: "Interact Club of St. Sylvester's College",
      role: "Treasurer (2022–23)",
      period: "2020 – 2023",
      detail: "Also served as Assistant Treasurer (2021–22) and Director of Finance (2020–21).",
    },
  ] satisfies ResumeLeadership[],
  languages: "English (full professional) · Sinhala (native)",
};
