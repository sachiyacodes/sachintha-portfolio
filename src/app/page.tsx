import type { Metadata } from "next";
import { CapabilityRows } from "@/components/CapabilityRows";
import { FeaturedWork } from "@/components/FeaturedWork";
import { HeroVoronoiStage } from "@/components/HeroVoronoiStage";
import { HowIWork } from "@/components/HowIWork";
import { MatchGame } from "@/components/MatchGame";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { SessionPreloader } from "@/components/motion/SessionPreloader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatIDo } from "@/components/WhatIDo";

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
    label: "football matches modelled",
    source: "Touchline · MODEL_REPORT.md:7",
  },
  {
    value: "1,003,214",
    label: "retail sales rows cleaned",
    source: "RetailPulse · docs/case-study-forecasting.md",
  },
  {
    value: "284,807",
    label: "card transactions tested",
    source: "FinGuard · docs/case-study-finguard.md",
  },
  {
    value: "99,441",
    label: "online orders reconciled",
    source: "DataFlow · docs/case-study-dataflow.md",
  },
];

export default function Home() {
  return (
    <PolarityMotionShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* 1. Session-gated warm alabaster preloader (name + 3-fragment mark, under 1s) */}
      <SessionPreloader />

      {/* 2. Adaptive Header + Gliding Flip Pad + 3-Card Mega-Menu */}
      <SiteHeader />

      <main id="main-content">
        {/* 3. Warm Atmospheric Hero + Sachintha's Portrait + Progressive White Voronoi Polygons + Hairline Metrics */}
        <HeroVoronoiStage facts={credibilityFacts} />

        {/* Featured projects: sticky card stack */}
        <FeaturedWork />

        {/* 4. Dark Polarity Zone (0.55s whole-page @property cross-fade to pure #000000 black) */}
        <div data-theme-dark>
          {/* 4a. Guess real match results against the Touchline model */}
          <MatchGame />

          {/* 4b. Three areas that open up on hover */}
          <WhatIDo />
        </div>

        {/* 5. Light Polarity Return (0.55s cross-fade back to warm alabaster #F5F3F2) */}
        {/* 5a. All nine Case-Study Rows with Provenance Badges & Merged [->][Open] Hover */}
        <CapabilityRows />

        {/* 5b. Four working habits, each with something to play with */}
        <HowIWork />
      </main>

      {/* 6. Closing call to action, links and the jumping name */}
      <SiteFooter home />
    </PolarityMotionShell>
  );
}
