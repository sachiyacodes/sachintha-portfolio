import type { Metadata } from "next";
import { CapabilityRows } from "@/components/CapabilityRows";
import { GeometricDisciplineColumns } from "@/components/GeometricDisciplineColumns";
import { HeroVoronoiStage } from "@/components/HeroVoronoiStage";
import { IgniteProjectTiles } from "@/components/IgniteProjectTiles";
import { LiveCapabilityCards } from "@/components/LiveCapabilityCards";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { SessionPreloader } from "@/components/motion/SessionPreloader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SystemGraphTheatre } from "@/components/SystemGraphTheatre";

const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  alternates: siteUrl ? { canonical: "/" } : undefined,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sachintha Wijekoon",
  ...(siteUrl ? { url: siteUrl } : {}),
  jobTitle: "Data Science & Business Analytics Undergraduate · Founder of 94X",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "General Sir John Kotelawala Defence University",
  },
  knowsAbout: [
    "Python",
    "SQL",
    "scikit-learn",
    "BigQuery",
    "PostgreSQL",
    "Data Science",
    "Machine Learning",
    "Next.js",
    "TypeScript",
    "Drizzle ORM",
    "Cloudflare Workers",
    "C# / .NET",
  ],
  sameAs: [
    "https://github.com/sachiyacodes",
    "https://www.linkedin.com/in/sachinthawijekoon/",
    "https://94x-site.94xglobal.workers.dev",
  ],
};

/* Every metric below traces directly to audited repository artifacts */
const credibilityFacts = [
  {
    value: "6,080",
    label: "Audited EPL fixtures modeled",
    source: "Touchline · MODEL_REPORT.md:7",
  },
  {
    value: "522,504",
    label: "UCI retail rows SQL-reconciled",
    source: "RetailPulse · verification.md:43",
  },
  {
    value: "585",
    label: "Automated 94X platform tests",
    source: "94X · 454 unit + 83 Postgres + 48 E2E",
  },
  {
    value: "14",
    label: "PostgreSQL star-schema views",
    source: "RetailPulse · sql/analytics.sql",
  },
];

export default function Home() {
  return (
    <PolarityMotionShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* 1. Session-gated warm alabaster preloader (RESOLVING / EVIDENCE + 3-fragment mark) */}
      <SessionPreloader />

      {/* 2. Adaptive Header + Gliding Flip Pad + 3-Card Mega-Menu */}
      <SiteHeader />

      <main id="main-content">
        {/* 3. Warm Atmospheric Hero + Sachintha's Portrait + Progressive White Voronoi Polygons + Hairline Metrics */}
        <HeroVoronoiStage facts={credibilityFacts} />

        {/* 4. Dark Polarity Zone (0.55s whole-page @property cross-fade to pure #000000 black) */}
        <div data-theme-dark>
          {/* 4a. Exact 14.800s Delta-Timed Progressive Out-of-Time Verification Graph */}
          <SystemGraphTheatre />

          {/* 4b. Three Live-Animated Capability Preview Cards */}
          <LiveCapabilityCards />

          {/* 4c. Five Two-Layer Blur-Ignite Voronoi Project Tiles */}
          <IgniteProjectTiles />
        </div>

        {/* 5. Light Polarity Return (0.55s cross-fade back to warm alabaster #F5F3F2) */}
        {/* 5a. Six Interactive Case-Study Rows with Provenance Badges & Merged [->][Open] Hover */}
        <CapabilityRows />

        {/* 5b. Five Self-Drawing 1px Geometric SVG Line-Art Methodology Columns */}
        <GeometricDisciplineColumns />
      </main>

      {/* 6. Moving Warm Red-Orange-Yellow-Cream Atmospheric Pre-Footer & Sculpted White Panels */}
      <SiteFooter home />
    </PolarityMotionShell>
  );
}
