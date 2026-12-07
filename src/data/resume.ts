/*
 * Résumé content — written in clear, interview-friendly language while every
 * fact and number traces to:
 *   [CS]  src/data/caseStudies.ts (Phase 0 verified, commit-pinned repo evidence)
 *   [PDF] previous résumé (SachinthaWijekoonResume_(1).pdf)
 *   [LI]  linkedin.com/in/sachinthawijekoon (read 2026-12-07)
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
    "BSc (Hons) Data Science & Business Analytics undergraduate at KDU building practical data analysis, machine learning, and software projects. Experienced cleaning real datasets, writing SQL queries, testing predictive models on unseen data, and building working web and desktop applications with Python, SQL, TypeScript/Next.js, and C#/.NET.",
  skillGroups: [
    {
      category: "Languages",
      items: ["Python", "SQL (PostgreSQL, BigQuery)", "TypeScript", "JavaScript", "C#", "HTML / CSS"],
    },
    {
      category: "Data & Analytics",
      items: [
        "pandas",
        "NumPy",
        "scikit-learn",
        "Data Cleaning & Validation",
        "Sales Forecasting",
        "Model Evaluation",
        "SQL Reporting",
        "Streamlit",
      ],
    },
    {
      category: "Software Development",
      items: [
        "Next.js",
        "React",
        "FastAPI",
        "Prisma",
        "Supabase / PostgreSQL",
        ".NET / WPF",
        "Local Network (TCP/UDP)",
      ],
    },
    {
      category: "Tools & Workflow",
      items: ["Git & GitHub", "GitHub Actions CI", "Automated Testing (pytest)", "IT Support & Networking"],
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
        "Cleaned and checked 6,080 Premier League match records (2010/11–2025/26) and trained match-outcome probability models using only past match history so future scores never leaked into training.",
        "Compared 5 modeling approaches across 7 seasons (2,660 predictions), evaluated the final logistic regression model on 380 unseen 2025/26 matches (47.63% accuracy), and built a FastAPI + Next.js web interface.",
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
        "Cleaned 541,909 raw UCI Online Retail transaction rows into 522,504 valid sales records (removing duplicates, cancellations, and invalid prices) and matched £10.25M in total sales between Python and PostgreSQL.",
        "Wrote 14 PostgreSQL reporting views (customer retention, repeat buyers, top products, monthly growth) and built a 14-day daily sales forecast that improved on a 7-day baseline on held-out test data (32.07% vs 35.13% error).",
      ],
    },
    {
      name: "UD Camera",
      subtitle: "Store Inventory & Point-of-Sale System",
      stack: "Next.js, TypeScript, Prisma, PostgreSQL",
      caseStudyHref: "/work/ud-camera",
      repoLabel: "Private repository",
      bullets: [
        "Built a full-stack web application for a multi-branch camera store covering product stock, supplier purchase orders, stock-batch cost tracking, point-of-sale billing, and role-based staff permissions.",
        "Used database transactions and row locking so simultaneous checkouts cannot oversell stock, and added database rules that prevent saved invoices and activity logs from being edited or deleted.",
      ],
    },
    {
      name: "CommerceLab",
      subtitle: "E-Commerce Funnel & Customer Analytics",
      stack: "Python, BigQuery SQL, Streamlit",
      caseStudyHref: "/work/commercelab",
      repoUrl: "https://github.com/sachiyacodes/CommerceLab",
      repoLabel: "github.com/sachiyacodes/CommerceLab",
      bullets: [
        "Built BigQuery SQL queries and a 7-tab Streamlit dashboard analyzing customer shopping funnels, acquisition channels, retention, and spending patterns, backed by input validation checks and 9 pytest tests.",
      ],
    },
    {
      name: "LanDrop",
      subtitle: "Windows Local-Network File Sharing App",
      stack: "C#, WPF, .NET 10, TCP/UDP",
      caseStudyHref: "/work/landrop",
      repoUrl: "https://github.com/sachiyacodes/LanDrop",
      repoLabel: "github.com/sachiyacodes/LanDrop",
      bullets: [
        "Built a Windows desktop app that automatically discovers nearby PCs on the same Wi-Fi/LAN and transfers large files directly without cloud uploads, including pause/resume controls, file compression, and automated tests.",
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
