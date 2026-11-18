export type ProjectCategory = "Analytics" | "Software" | "Research" | "Group work";

export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  type: string;
  summary: string;
  stack: string[];
  image?: string;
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
    href: "/#ud-camera-preview", hrefLabel: "View privacy-redacted dashboard capture", featured: true,
    caveat: "This is a real dashboard capture. Account identity, exact amounts, chart values and dates are obscured for privacy.",
  },
  {
    slug: "commercelab", number: "02", title: "CommerceLab", shortTitle: "CommerceLab",
    category: "Analytics", type: "E-commerce analytics / Product",
    summary: "An analytics workspace for exploring ecommerce events, funnels, acquisition, retention, products and customer segments.",
    stack: ["Python", "SQL", "Streamlit", "GA4 sample schema"],
    image: "/images/commercelab/dashboard.png", imageAlt: "CommerceLab funnel dashboard with a visible synthetic-data notice",
    imageNote: "Product capture / bundled data is synthetic",
    href: "https://github.com/sachiyacodes/CommerceLab", hrefLabel: "View source on GitHub", featured: true,
    caveat: "The bundled dataset is simulated. BigQuery access to Google's public sample is optional; the A/B module is educational synthetic analysis.",
  },
  {
    slug: "touchline", number: "03", title: "Touchline", shortTitle: "Touchline",
    category: "Research", type: "Football data / Research MVP",
    summary: "A historical Premier League match-outcome research tool with time-aware evaluation and clear probability caveats.",
    stack: ["Next.js", "FastAPI", "scikit-learn"],
    image: "/images/touchline/dashboard.png", imageAlt: "Touchline historical match probability interface with research and uncertainty caveats",
    imageNote: "Product capture / historical matches",
    href: "https://github.com/sachiyacodes/epl-match-outcome-predictor", hrefLabel: "View source on GitHub", featured: true,
    caveat: "Historical research only; it is not live betting advice and does not promise certainty.",
  },
  {
    slug: "retailpulse", number: "04", title: "RetailPulse", shortTitle: "RetailPulse",
    category: "Analytics", type: "Retail analytics / Data product",
    summary: "A retail analytics pipeline for sales, products, customer activity and time-aware forecasting.",
    stack: ["Python", "SQL", "PostgreSQL", "Streamlit"],
    image: "/images/retailpulse/dashboard.png", imageAlt: "RetailPulse sales overview with synthetic demo data label",
    imageNote: "Product capture / synthetic demo data",
    href: "https://github.com/sachiyacodes/retailpulse", hrefLabel: "View source on GitHub",
    caveat: "Dashboard sample values use synthetic data; PostgreSQL is optional.",
  },
  {
    slug: "landrop", number: "05", title: "LanDrop", shortTitle: "LanDrop",
    category: "Software", type: "Windows application / Local network",
    summary: "A Windows desktop tool for transferring files between devices on a local network, with transfer history and integrity checks.",
    stack: ["C#", "WPF", ".NET"],
    href: "https://github.com/sachiyacodes/LanDrop", hrefLabel: "View source on GitHub",
    caveat: "The repository describes v2.0.1-rc.1 as a prerelease. Transfers are not end-to-end encrypted.",
  },
  {
    slug: "kdu-academic-advisor", number: "06", title: "KDU Academic Advisor", shortTitle: "Academic Advisor",
    category: "Group work", type: "Course recommendation / Educational prototype",
    summary: "A group-built prototype that combines course rules, weighted scoring and student interests to explain possible academic pathways.",
    stack: ["Python", "Rules", "Weighted scoring"],
    image: "/images/advisor/dashboard.png", imageAlt: "KDU Academic Advisor group prototype showing a student profile flow",
    imageNote: "Group prototype / educational use",
    href: "https://github.com/sachiyacodes/kdu-academic-advisor", hrefLabel: "View group project on GitHub",
    caveat: "Group project by IT3182 Essentials of AI, Group 22. Recommendations are educational guidance, not official degree advice.",
  },
];

export const categories: ProjectCategory[] = ["Analytics", "Software", "Research", "Group work"];
