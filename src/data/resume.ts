/*
 * Résumé content — every fact traces to one of:
 *   [CS]  src/data/caseStudies.ts (Phase 0 verified, commit-pinned repo evidence)
 *   [PDF] previous résumé (SachinthaWijekoonResume_(1).pdf)
 *   [LI]  linkedin.com/in/sachinthawijekoon (read 2026-12-07)
 * Deliberately excluded: music sections, street address, date of birth, phone,
 * school sports, and digital-marketing certificates (not relevant to target roles).
 */

export interface ResumeSkillGroup {
  category: string;
  items: string[];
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
  headline: "Data Science, Analytics & Software Engineering",
  location: "Kandy, Sri Lanka",
  email: "sachiyaonyt@gmail.com",
  portfolioUrl: "https://sachinthawijekoon.vercel.app",
  portfolioLabel: "sachinthawijekoon.vercel.app",
  githubUrl: "https://github.com/sachiyacodes",
  githubLabel: "github.com/sachiyacodes",
  linkedinUrl: "https://www.linkedin.com/in/sachinthawijekoon/",
  linkedinLabel: "linkedin.com/in/sachinthawijekoon",
  summary:
    "BSc (Hons) Data Science & Business Analytics undergraduate at KDU who builds machine learning, analytics, and software projects end to end — from auditing raw data and running leakage-safe chronological evaluations to shipping tested applications. Works across Python, SQL (PostgreSQL, BigQuery), TypeScript/Next.js, and C#/.NET.",
  skillGroups: [
    {
      category: "Languages",
      items: ["Python", "SQL (PostgreSQL, BigQuery)", "TypeScript", "JavaScript", "C#", "HTML / CSS"],
    },
    {
      category: "Data Science & Analytics",
      items: [
        "scikit-learn",
        "pandas",
        "NumPy",
        "SciPy",
        "Walk-forward & expanding-window validation",
        "Probability calibration",
        "Bootstrap & Wilson confidence intervals",
        "Streamlit",
      ],
    },
    {
      category: "Software & Systems",
      items: [
        "Next.js",
        "React",
        "FastAPI",
        "Prisma",
        "Supabase / PostgreSQL",
        "PL/pgSQL triggers",
        ".NET / WPF",
        "TCP/UDP",
      ],
    },
    {
      category: "Tools & Practices",
      items: ["Git", "GitHub Actions CI", "pytest", "Automated testing", "IT support & networking"],
    },
  ] satisfies ResumeSkillGroup[],
  projects: [
    {
      name: "Touchline",
      subtitle: "Out-of-Time Premier League Probability Models",
      stack: "Python, scikit-learn, FastAPI, Next.js",
      caseStudyHref: "/work/touchline",
      repoUrl: "https://github.com/sachiyacodes/epl-match-outcome-predictor",
      repoLabel: "github.com/sachiyacodes/epl-match-outcome-predictor",
      bullets: [
        "Audited 6,080 Premier League fixtures (2010/11–2025/26) and built leakage-safe features with monthly walk-forward refits, benchmarking 5 model families over 2,660 out-of-time predictions.",
        "Locked promotion criteria before scoring 380 unseen 2025/26 matches; retained the calibrated logistic baseline (47.63% accuracy, 1.0489 log loss, 0.0237 ECE) when the challenger failed the bootstrap gate.",
      ],
    },
    {
      name: "RetailPulse",
      subtitle: "Retail Analytics & Forecasting Pipeline",
      stack: "Python, PostgreSQL, pandas, Streamlit",
      caseStudyHref: "/work/retailpulse",
      repoUrl: "https://github.com/sachiyacodes/retailpulse",
      repoLabel: "github.com/sachiyacodes/retailpulse",
      bullets: [
        "Cleaned 541,909 raw UCI Online Retail lines into 522,504 validated rows, reconciling £10,246,820.87 in revenue exactly between Python and PostgreSQL.",
        "Built 14 PostgreSQL analytics views (RFM, cohort retention, product ABC) and selected a forecaster across 3 expanding folds: 32.07% WAPE vs 35.13% for seasonal naive on an untouched 14-day holdout.",
      ],
    },
    {
      name: "UD Camera",
      subtitle: "Retail POS & Inventory System",
      stack: "Next.js, TypeScript, Prisma, PostgreSQL",
      caseStudyHref: "/work/ud-camera",
      repoLabel: "Private repository",
      bullets: [
        "Built a multi-branch inventory, purchase-order, and POS invoicing system with FIFO cost-batch tracking, Zod validation, and Decimal arithmetic behind server-side role checks.",
        "Prevented checkout deadlocks by sorting line items before SELECT … FOR UPDATE row locks, and enforced invoice immutability and append-only audit logs with PL/pgSQL triggers.",
      ],
    },
    {
      name: "CommerceLab",
      subtitle: "GA4-Style E-Commerce Analytics",
      stack: "Python, BigQuery SQL, Streamlit",
      caseStudyHref: "/work/commercelab",
      repoUrl: "https://github.com/sachiyacodes/CommerceLab",
      repoLabel: "github.com/sachiyacodes/CommerceLab",
      bullets: [
        "Built parameterized BigQuery SQL and Python modules for distinct-user funnels, cohorts, and RFM, with Wilson and bootstrap 95% intervals, a data-validation gate, and 9 pytest checks.",
      ],
    },
    {
      name: "LanDrop",
      subtitle: "Windows LAN File Transfer App",
      stack: "C#, WPF, .NET 10, TCP/UDP",
      caseStudyHref: "/work/landrop",
      repoUrl: "https://github.com/sachiyacodes/LanDrop",
      repoLabel: "github.com/sachiyacodes/LanDrop",
      bullets: [
        "Built a cloud-free peer-to-peer transfer app with UDP peer discovery, pooled-buffer TCP streaming, selective LZ4 compression, bounded 4 MiB chunks, 30-second timeouts, and CI loopback checks.",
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
      name: "Introduction to Web Development with HTML, CSS, JavaScript",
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
        "As president, led the club to Most Outstanding School-Based Leo Club in District 306 C1 (18th Annual District Conference); Gold Star Award nominee.",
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
