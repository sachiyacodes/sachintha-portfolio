import type { Metadata } from "next";
import { ProjectIndex } from "@/components/ProjectIndex";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const hasSiteUrl = Boolean(process.env.SITE_URL);

export const metadata: Metadata = {
  title: "Projects & Case Studies — Sachintha Wijekoon",
  description:
    "All six machine-learning, analytics, software-engineering, and collaborative projects by Sachintha Wijekoon.",
  alternates: hasSiteUrl ? { canonical: "/work" } : undefined,
  openGraph: {
    title: "Projects & Case Studies — Sachintha Wijekoon",
    description:
      "All six machine-learning, analytics, software-engineering, and collaborative projects by Sachintha Wijekoon.",
    url: hasSiteUrl ? "/work" : undefined,
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <div className="page-theme-shell u-theme-dark min-h-screen bg-bg text-text">
      <SiteHeader forceDark />
      <main id="main-content" className="mx-auto w-full max-w-[1200px] px-4 py-12 sm:px-6 md:py-16">
        <header className="mb-10 max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-sm tracking-wider text-amber-300 uppercase">
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-amber-400" aria-hidden="true" />
            <span>Project Index · 2024 – 2026</span>
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            All projects &amp; case studies
          </h1>
          <p className="mt-3 text-base text-text-muted">
            Filter by Machine Learning, Analytics, Software Engineering, or Group work. Every project carries explicit provenance and scope badges.
          </p>
        </header>
        <ProjectIndex />
      </main>
      <SiteFooter />
    </div>
  );
}
