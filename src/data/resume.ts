/*
 * Résumé content — grounded, honest undergraduate voice (entering 3rd year at KDU in Jan),
 * zero inflated corporate titles, highlighting real AI-assisted software & data building.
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
  headline: "",
  location: "Kandy, Sri Lanka",
  email: "sachiyaonyt@gmail.com",
  portfolioUrl: "https://sachinthawijekoon.vercel.app",
  portfolioLabel: "sachinthawijekoon.vercel.app",
  githubUrl: "https://github.com/sachiyacodes",
  githubLabel: "github.com/sachiyacodes",
  linkedinUrl: "https://www.linkedin.com/in/sachinthawijekoon/",
  linkedinLabel: "linkedin.com/in/sachinthawijekoon",
  summary:
    "Data Science & Business Analytics undergraduate at KDU (entering 3rd year) and Founder of 94X. Hands-on builder using Python, SQL, TypeScript, and AI-assisted development workflows to ship tested web apps, clean real datasets, and evaluate machine learning models.",
  experience: [
    {
      organization: "94X",
      role: "Founder",
      period: "2026 – Present",
      location: "Sri Lanka",
      stack: "Next.js, TypeScript, PostgreSQL, Cloudflare Workers",
      caseStudyHref: "/work/94x",
      liveUrl: "https://94x-site.94xglobal.workers.dev",
      liveLabel: "94x-site.94xglobal.workers.dev",
      highlights: [
        { value: "Founder", label: "Tech · Live · Social" },
        { value: "Full-Stack", label: "Next.js & PostgreSQL" },
        { value: "Live", label: "Cloudflare Workers" },
      ],
      bullets: [
        "Founded 94X across web/software builds (94X Tech), live events (94X Live), and digital media (94X Social).",
        "Built and deployed the 94X agency website, client enquiry CRM, and PostgreSQL content system using AI-assisted coding workflows and automated tests.",
      ],
    },
  ] satisfies ResumeExperience[],
  skillGroups: [
    {
      category: "Languages",
      items: ["Python", "SQL", "TypeScript", "JavaScript", "C#", "HTML / CSS"],
    },
    {
      category: "Data & ML",
      items: ["pandas", "scikit-learn", "dbt", "Data Cleaning", "Forecasting", "Streamlit"],
    },
    {
      category: "Web & Software",
      items: ["Next.js", "React", "FastAPI", "PostgreSQL", "Cloudflare Workers", ".NET / WPF"],
    },
    {
      category: "Workflow",
      items: ["AI-Assisted Development", "Git & GitHub", "Automated Testing", "Docker"],
    },
  ] satisfies ResumeSkillGroup[],
  projects: [
    {
      name: "FinGuard",
      subtitle: "Card Fraud Detection Study",
      stack: "Python, scikit-learn, NumPy, pandas",
      caseStudyHref: "/work/finguard",
      repoUrl: "https://github.com/sachiyacodes/finguard",
      repoLabel: "github.com/sachiyacodes/finguard",
      bullets: [
        "Tested models on 284,807 real card transactions; caught 64 of 75 test frauds while flagging only 0.5% of payments.",
      ],
    },
    {
      name: "DataFlow",
      subtitle: "Monthly ELT Pipeline & Warehouse",
      stack: "Python, PostgreSQL, dbt, Docker",
      caseStudyHref: "/work/dataflow",
      repoUrl: "https://github.com/sachiyacodes/dataflow",
      repoLabel: "github.com/sachiyacodes/dataflow",
      bullets: [
        "Loaded 25 months of real Olist data (99,441 orders) into a dbt star schema, matching order value to the cent.",
      ],
    },
    {
      name: "Touchline",
      subtitle: "Premier League Match Probability App",
      stack: "Python, scikit-learn, FastAPI, Next.js",
      caseStudyHref: "/work/touchline",
      repoUrl: "https://github.com/sachiyacodes/epl-match-outcome-predictor",
      repoLabel: "github.com/sachiyacodes/epl-match-outcome-predictor",
      bullets: [
        "Tested 5 probability models on 6,080 Premier League matches without future data, then built a web app around them.",
      ],
    },
    {
      name: "RetailPulse",
      subtitle: "Retail Sales SQL Pipeline & Forecast",
      stack: "Python, PostgreSQL, pandas, Streamlit",
      caseStudyHref: "/work/retailpulse",
      repoUrl: "https://github.com/sachiyacodes/retailpulse",
      repoLabel: "github.com/sachiyacodes/retailpulse",
      bullets: [
        "Cleaned 1,003,214 retail sales rows and backtested weekly forecasts, keeping the baseline when the best gain was only 1.05%.",
      ],
    },
    {
      name: "UD Camera",
      subtitle: "Camera Store Inventory & Billing App",
      stack: "Next.js, TypeScript, Prisma, PostgreSQL",
      caseStudyHref: "/work/ud-camera",
      repoLabel: "Private repository",
      bullets: [
        "Built a shop inventory and checkout web app covering stock batches, supplier orders and locked invoices.",
      ],
    },
  ] satisfies ResumeProject[],
  education: [
    {
      institution: "General Sir John Kotelawala Defence University (KDU)",
      degree: "BSc (Hons) in Data Science & Business Analytics",
      period: "2025 – Present",
      location: "Sri Lanka",
      detail: "Undergraduate (entering 3rd year in January).",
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
      detail: "Active member of KDU's IEEE and BCS student chapters.",
    },
    {
      organization: "Leo Club of St. Sylvester's College",
      role: "President (2022–23) · Vice President (2021–22)",
      period: "2021 – 2023",
      detail: "Led the club to Most Outstanding School-Based Leo Club in District 306 C1.",
    },
    {
      organization: "Interact Club of St. Sylvester's College",
      role: "Treasurer (2022–23)",
      period: "2020 – 2023",
      detail: "Managed club finances and event budgets.",
    },
  ] satisfies ResumeLeadership[],
  languages: "English · Sinhala",
};
