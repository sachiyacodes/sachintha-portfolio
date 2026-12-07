import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BentoWorkGrid } from "@/components/BentoWorkGrid";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TechStackMatrix } from "@/components/TechStackMatrix";
import { ButtonLink, Card, Section } from "@/components/ui/primitives";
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
        {/* Hero */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden border-b border-white/[0.08]"
        >
          <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[620px] -translate-x-1/2 rounded-full bg-emerald-500/[0.08] blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-[1200px] px-4 pt-14 pb-16 sm:px-6 md:pt-20 md:pb-24">
            <div>
              <p className="font-mono text-sm tracking-wider text-emerald-400 uppercase">
                Sachintha Wijekoon · Data Science &amp; ML @ KDU
              </p>

              <h1
                id="hero-heading"
                className="mt-4 max-w-4xl font-sans text-[clamp(2.35rem,6vw,4.75rem)] leading-[1.06] font-bold tracking-[-0.035em] text-text"
              >
                I build models that survive out-of-time tests — and the software to use them.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
                From walk-forward Premier League probability models across 6,080 matches to PostgreSQL retail forecasting pipelines and transactional Next.js systems.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="#featured-work" variant="primary">
                  <span>View work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/resume" variant="secondary">
                  <span>Résumé</span>
                </ButtonLink>
                <ButtonLink href="/work" variant="secondary">
                  <span>All 6 case studies</span>
                </ButtonLink>
                <ButtonLink
                  href="https://github.com/sachiyacodes"
                  variant="secondary"
                  external
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            {/* Credibility strip — 100% repo-traceable metrics (no decorative logo marquee) */}
            <Reveal delay={0.08} className="mt-12 md:mt-16">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {credibilityFacts.map((fact) => (
                  <li
                    key={fact.label}
                    className="rounded-2xl border border-white/[0.08] bg-surface/90 px-4 py-4"
                  >
                    <p className="font-mono text-2xl font-bold tracking-tight text-text">
                      {fact.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-200">
                      {fact.label}
                    </p>
                    <p className="mt-1 font-mono text-sm text-text-muted">
                      {fact.source}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Short About intro (2–3 sentences, direct voice) */}
        <Section
          id="about"
          eyebrow="About"
          title="Data science first, shipped end to end"
          className="border-b border-white/[0.08]"
        >
          <Card className="p-6 sm:p-8">
            <p className="max-w-3xl text-base leading-relaxed text-zinc-200 sm:text-lg">
              I&rsquo;m a BSc Data Science &amp; Business Analytics undergraduate at General Sir John Kotelawala Defence University (KDU) in Sri Lanka. My primary focus is building reproducible data pipelines, statistical analyses, and machine-learning baselines evaluated under honest temporal holdouts — then packaging them into clean APIs, dashboards, and full-stack applications people can actually run.
            </p>
          </Card>
        </Section>

        {/* Featured work bento */}
        <Section
          id="featured-work"
          eyebrow="Featured Work"
          title="Evaluated models, data pipelines, and shipping software"
          description="Ordered by evidence depth: primary machine-learning and forecasting proofs first, supported by transactional full-stack software and breadth projects."
          className="border-b border-white/[0.08]"
        >
          <BentoWorkGrid projects={projects} />
        </Section>

        {/* Tech stack grouped & ordered per Brief §7 */}
        <Section
          id="stack"
          eyebrow="Technical Stack"
          title="Tools tied directly to shipped repositories"
          description="Ordered by primary data/ML workflow first. Click or hover any tool to highlight the projects where it is verified in source."
        >
          <TechStackMatrix projects={projects} />
        </Section>
      </main>

      <SiteFooter home />
    </div>
  );
}
