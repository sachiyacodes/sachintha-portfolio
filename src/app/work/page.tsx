import type { Metadata } from "next";

import { ProjectIndex } from "@/components/ProjectIndex";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const hasSiteUrl = Boolean(process.env.SITE_URL);

export const metadata: Metadata = {
  title: "Selected Work | Sachintha Wijekoon",
  description: "A selected archive of analytics, software and research projects by Sachintha Wijekoon.",
  alternates: hasSiteUrl ? { canonical: "/work" } : undefined,
  openGraph: {
    title: "Selected Work | Sachintha Wijekoon",
    description: "A selected archive of analytics, software and research projects by Sachintha Wijekoon.",
    url: hasSiteUrl ? "/work" : undefined,
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <main className="work-page">
      <SiteHeader />
      <section className="work-index shell" aria-labelledby="work-title">
        <div className="chapter-label"><span>01</span><span className="chapter-label__rule" /><span>PROJECT ARCHIVE</span><span className="chapter-label__year">2024 - 2026</span></div>
        <div className="work-index__intro">
          <p className="hero__eyebrow"><span className="eyebrow-dot" /> SELECTED PROJECTS / FIELD NOTES</p>
          <h1 id="work-title">Work in <em>progress.</em></h1>
          <p>Experiments, systems and research, each shaped by a practical question and the evidence available to answer it.</p>
        </div>
        <ProjectIndex />
      </section>
      <SiteFooter />
    </main>
  );
}
