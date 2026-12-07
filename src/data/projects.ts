export type ProjectCategory = "Analytics" | "Software" | "Research" | "Group work";

export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  type: string;
  summary: string;
  proof?: string;
  stack: string[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  imageNote?: string;
  href: string;
  hrefLabel: string;
  featured?: boolean;
  caveat?: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "ud-camera", number: "01", title: "UD Camera", shortTitle: "UD Camera",
    category: "Software", type: "Retail operations / Private project",
    summary: "A retail operations system for the everyday work behind a camera store, from stock and purchasing to checkout.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    image: "/images/ud-camera-dashboard-sanitized.png", imageWidth: 1818, imageHeight: 865,
    imageAlt: "UD Camera dashboard with account identity and business figures obscured",
    href: "/work/ud-camera", hrefLabel: "Read privacy-redacted engineering case study", featured: true,
    caveat: "This is a real dashboard capture. Account identity, exact amounts, chart values and dates are obscured for privacy.",
  },
  {
    slug: "commercelab", number: "02", title: "CommerceLab", shortTitle: "CommerceLab",
    category: "Analytics", type: "E-commerce analytics / Product",
    summary: "A reproducible workspace for validating ecommerce events and exploring funnels, acquisition, retention, products and RFM segments.",
    proof: "Funnel counts show distinct-user reach; they do not reconstruct ordered journeys.",
    stack: ["Python", "SQL", "Streamlit", "GA4 sample schema"],
    image: "/images/commercelab/dashboard.png", imageWidth: 1440, imageHeight: 1000,
    imageAlt: "CommerceLab funnel dashboard with a visible synthetic-data notice",
    imageNote: "Product capture / bundled data is synthetic",
    href: "https://github.com/sachiyacodes/CommerceLab", hrefLabel: "View source on GitHub", featured: true,
    caveat: "The bundled dataset is simulated. BigQuery access to Google's public sample is optional; the A/B module is educational synthetic analysis.",
  },
  {
    slug: "touchline", number: "03", title: "Touchline", shortTitle: "Touchline",
    category: "Research", type: "Football data / Research MVP",
    summary: "Historical Premier League probabilities with audited data and same-day leakage controls.",
    proof: "2025/26 confirmation: baseline 47.63% accuracy; challenger 47.11%, so the baseline stayed active.",
    stack: ["Next.js", "FastAPI", "scikit-learn"],
    image: "/images/touchline/dashboard.png", imageWidth: 1440, imageHeight: 1040,
    imageAlt: "Touchline historical match probability interface with research and uncertainty caveats",
    imageNote: "Product capture / historical matches",
    href: "https://github.com/sachiyacodes/epl-match-outcome-predictor", hrefLabel: "View source on GitHub", featured: true,
    caveat: "Historical research only; it is not live betting advice and does not promise certainty.",
  },
  {
    slug: "retailpulse", number: "04", title: "RetailPulse", shortTitle: "RetailPulse",
    category: "Analytics", type: "Retail analytics / Data product",
    summary: "A retail analytics pipeline for sales, products, customer activity and time-aware forecasting.",
    stack: ["Python", "SQL", "PostgreSQL", "Streamlit"],
    image: "/images/retailpulse/dashboard.png", imageWidth: 1440, imageHeight: 1050,
    imageAlt: "RetailPulse sales overview with synthetic demo data label",
    imageNote: "Product capture / synthetic demo data",
    href: "https://github.com/sachiyacodes/retailpulse", hrefLabel: "View source on GitHub",
    caveat: "Dashboard sample values use synthetic data; PostgreSQL is optional.",
  },
  {
    slug: "landrop", number: "05", title: "LanDrop", shortTitle: "LanDrop",
    category: "Software", type: "Windows application / Local network",
    summary: "A Windows desktop tool for transferring files between devices on a local network, with transfer history and integrity checks.",
    stack: ["C#", "WPF", ".NET 10"],
    image: "/images/landrop/protocol-flow.svg", imageWidth: 1440, imageHeight: 900,
    imageAlt: "LanDrop architectural protocol diagram showing UDP peer discovery on port 55002 and bounded 4 MiB TCP streaming on port 55001",
    imageNote: "System architecture diagram / audited v2.0.1-rc.1 protocol",
    href: "https://github.com/sachiyacodes/LanDrop", hrefLabel: "View source on GitHub",
    caveat: "The repository describes v2.0.1-rc.1 as a prerelease. Transfers are not end-to-end encrypted.",
  },
  {
    slug: "kdu-academic-advisor", number: "06", title: "KDU Academic Advisor", shortTitle: "Academic Advisor",
    category: "Group work", type: "Course recommendation / Educational prototype",
    summary: "A group-built prototype that combines course rules, weighted scoring and student interests to explain possible academic pathways.",
    stack: ["Python", "FastAPI", "React", "Weighted scoring"],
    image: "/images/advisor/dashboard.png", imageWidth: 1023, imageHeight: 966,
    imageAlt: "KDU Academic Advisor group prototype showing a student profile flow",
    imageNote: "Group prototype / educational use",
    href: "https://github.com/sachiyacodes/kdu-academic-advisor", hrefLabel: "View group project on GitHub",
    caveat: "Group project by IT3182 Essentials of AI, Group 22. Recommendations are educational guidance, not official degree advice.",
  },
];

export const categories: ProjectCategory[] = ["Analytics", "Software", "Research", "Group work"];
