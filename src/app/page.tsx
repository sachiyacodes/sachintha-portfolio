import type { Metadata } from "next";
import { BentoWorkGrid } from "@/components/BentoWorkGrid";
import { CapabilityRows } from "@/components/CapabilityRows";
import { HeroVoronoiStage } from "@/components/HeroVoronoiStage";
import { Reveal, SpotlightCard } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SystemGraphTheatre } from "@/components/SystemGraphTheatre";
import { TechStackMatrix } from "@/components/TechStackMatrix";
import { ButtonLink, Section } from "@/components/ui/primitives";
import { projects } from "@/data/projects";

const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  alternates: siteUrl ? { canonical: "/" } : undefined,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sachintha Wijekoon",
  ...(siteUrl ? { url: siteUrl } : {}),
  jobTitle: "Data Science & Business Analytics Undergraduate",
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
    "C# / .NET",
  ],
  sameAs: [
    "https://github.com/sachiyacodes",
    "https://www.linkedin.com/in/sachinthawijekoon/",
  ],
};

/* Every metric below has an exact repository source documented in docs/phase0/02-evidence-and-assets.md */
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
    value: "14",
    label: "PostgreSQL star-schema views",
    source: "RetailPulse · sql/analytics.sql",
  },
  {
    value: "4",
    label: "Tagged public GitHub releases",
    source: "CommerceLab, RetailPulse, Touchline, LanDrop",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <SiteHeader />

      <main id="main-content">
        {/* 1. Living Voronoi & Warm-Amber Backlit Hero + Hairline Animated Counters */}
        <HeroVoronoiStage facts={credibilityFacts} />

        {/* 2. Identia-Inspired Sticky 4-Chapter Hexagonal Pipeline Graph Theatre */}
        <SystemGraphTheatre />

        {/* 3. High-Contrast Snap-Illuminating Discipline Rows */}
        <CapabilityRows />

        {/* 4. Featured Work Bento with Cursor Spotlight & Hover De-Zoom */}
        <Section
          id="featured-work"
          eyebrow="Featured Work"
          title="Proof across machine learning, analytics, and shipping software"
          description="Ordered by evidence depth: walk-forward ML evaluation first, SQL + holdout forecasting second, and transactional full-stack engineering third."
          className="border-t border-white/[0.08]"
        >
          <BentoWorkGrid projects={projects} />

          <div className="mt-8 flex justify-end">
            <ButtonLink href="/work" variant="secondary">
              <span>Filter &amp; search all 6 case studies →</span>
            </ButtonLink>
          </div>
        </Section>

        {/* 5. Tech Stack Matrix */}
        <Section
          id="stack"
          eyebrow="Technical Stack"
          title="Tools linked directly to verified repositories"
          description="Ordered with Data Science & SQL tools first, followed by application engineering. Select any skill to highlight the projects that use it."
          className="border-t border-white/[0.08]"
        >
          <Reveal>
            <TechStackMatrix projects={projects} />
          </Reveal>
        </Section>

        {/* 6. Concise About Section */}
        <Section
          id="about"
          eyebrow="About"
          title="End-to-end from raw data to working product"
          className="border-t border-white/[0.08]"
        >
          <Reveal>
            <SpotlightCard interactive={false} className="p-6 sm:p-8">
              <p className="max-w-3xl text-base leading-relaxed text-zinc-200 sm:text-lg">
                I&apos;m a Data Science &amp; Business Analytics undergraduate at General
                Sir John Kotelawala Defence University (KDU) in Sri Lanka. I take messy
                records, enforce leakage-safe chronological validation on models and SQL
                pipelines, and ship the surrounding web or desktop software so results can
                actually be inspected and used.
              </p>
            </SpotlightCard>
          </Reveal>
        </Section>
      </main>

      <SiteFooter home />
    </div>
  );
}
