import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyMedia } from "@/components/CaseStudyMedia";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { caseStudies, caseStudyBySlug, sourceCommitUrl } from "@/data/caseStudies";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) return { title: "Project not found | Sachintha Wijekoon" };
  const hasSiteUrl = Boolean(process.env.SITE_URL);
  const route = `/work/${study.slug}`;
  return {
    title: `${study.fullTitle} | Sachintha Wijekoon`,
    description: study.summary,
    alternates: hasSiteUrl ? { canonical: route } : undefined,
    openGraph: {
      title: `${study.fullTitle} | Sachintha Wijekoon`,
      description: study.summary,
      url: hasSiteUrl ? route : undefined,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const previous = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const sourceAtCommit = sourceCommitUrl(study);

  return (
    <main className="case-study-page">
      <SiteHeader />
      <article className="case-study shell">
        <div className="case-study__back"><Link href="/work">← All work</Link><span>CASE STUDY / {study.number}</span></div>
        <header className="case-study__hero">
          <p className="hero__eyebrow"><span className="eyebrow-dot" /> {study.category.toUpperCase()}</p>
          <h1>{study.title}<em>{study.titleAccent}.</em></h1>
          <p className="case-study__summary">{study.summary}</p>
          <div className="case-study__meta">
            <div><span>STATUS</span><strong>{study.status}</strong></div>
            <div><span>CONTRIBUTION / CREDIT</span><strong>{study.role}</strong></div>
            <div><span>STACK</span><strong>{study.stack.join(" / ")}</strong></div>
          </div>
          <div className="case-study__actions">
            {study.repo && <a className="text-link" href={study.repo} target="_blank" rel="noreferrer">Source repository <span className="arrow" aria-hidden="true">↗</span></a>}
            {study.demo && <a className="text-link" href={study.demo} target="_blank" rel="noreferrer">Open demo <span className="arrow" aria-hidden="true">↗</span></a>}
            {sourceAtCommit && <a className="case-study__commit" href={sourceAtCommit} target="_blank" rel="noreferrer">SOURCE SNAPSHOT / {study.sourceCommit?.slice(0, 7)}</a>}
            {!study.repo && <span className="case-study__commit">PRIVATE PROJECT / NO PUBLIC SOURCE</span>}
          </div>
        </header>

        <CaseStudyMedia media={study.media} projectTitle={study.fullTitle} />
        {study.note && <p className="case-study__note"><span>FIELD NOTE</span>{study.note}</p>}

        <section className="case-section case-section--problem" aria-labelledby="case-problem">
          <div className="case-section__label"><span>01</span><span>THE QUESTION</span></div>
          <div><h2 id="case-problem">What needed <em>solving?</em></h2><p className="case-section__lead">{study.problem}</p></div>
        </section>

        <section className="case-section case-section--approach" aria-labelledby="case-approach">
          <div className="case-section__label"><span>02</span><span>THE APPROACH</span></div>
          <div><h2 id="case-approach">From input to <em>decision.</em></h2><div className="case-section__prose">{study.approach.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
        </section>

        <section className="case-flow" aria-labelledby="case-flow-title">
          <div className="case-section__label"><span>03</span><span>SYSTEM FLOW</span></div>
          <h2 id="case-flow-title">How the pieces <em>connect.</em></h2>
          <ol className="case-flow__steps">{study.flow.map((step, stepIndex) => <li key={step}><span>{String(stepIndex + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}</ol>
          <p className="case-flow__caption">A simplified flow assembled from the reviewed project documentation.</p>
        </section>

        <section className="case-section case-section--decisions" aria-labelledby="case-decisions">
          <div className="case-section__label"><span>04</span><span>TECHNICAL DECISIONS</span></div>
          <div><h2 id="case-decisions">Choices with <em>reasons.</em></h2><div className="case-decisions__list">{study.decisions.map((decision, decisionIndex) => <article key={decision.title}><span>{String(decisionIndex + 1).padStart(2, "0")}</span><div><h3>{decision.title}</h3><p>{decision.detail}</p></div></article>)}</div></div>
        </section>

        {study.querySample && <section className="case-query" aria-labelledby="case-query-title">
          <div className="case-section__label"><span>SQL</span><span>QUERY EXCERPT</span></div>
          <div>
            <h2 id="case-query-title">{study.querySample.title}</h2>
            <pre><code>{study.querySample.sql}</code></pre>
            <p>{study.querySample.explanation}</p>
            <a href={study.querySample.sourceHref} target="_blank" rel="noreferrer">View full query at the reviewed source commit <span aria-hidden="true">↗</span></a>
          </div>
        </section>}

        <section className="case-evidence" aria-labelledby="case-evidence-title">
          <div className="case-section__label"><span>05</span><span>EVIDENCE / MEASURES</span></div>
          <h2 id="case-evidence-title">What the source <em>supports.</em></h2>
          <div className="case-evidence__grid">{study.evidence.map((item) => <article key={item.label}><strong>{item.value}</strong><span>{item.label}</span><p>{item.detail}</p></article>)}</div>
        </section>

        <section className="case-limits" aria-labelledby="case-limits-title">
          <div className="case-section__label"><span>06</span><span>LIMITS / HONEST READ</span></div>
          <div><h2 id="case-limits-title">What this does <em>not claim.</em></h2><ul>{study.limits.map((limit) => <li key={limit}>{limit}</li>)}</ul></div>
        </section>

        <section className="case-sources" aria-labelledby="case-sources-title">
          <div className="case-section__label"><span>07</span><span>SOURCE NOTES</span></div>
          <div><h2 id="case-sources-title">Read the <em>working notes.</em></h2>
            {study.sourceDocs.length ? <ul>{study.sourceDocs.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label}<span aria-hidden="true">↗</span></a></li>)}</ul> : <p>{study.sourceNote ?? "Current source and implementation details were not available to audit. This case study intentionally limits itself to the recorded project scope."}</p>}
          </div>
        </section>

        <nav className="case-neighbors" aria-label="Other case studies">
          {previous && <Link href={`/work/${previous.slug}`}><span>PREVIOUS / {previous.number}</span><strong>{previous.fullTitle}</strong></Link>}
          <Link className="case-neighbors__all" href="/work">All work ↑</Link>
          {next && <Link href={`/work/${next.slug}`}><span>NEXT / {next.number}</span><strong>{next.fullTitle}</strong></Link>}
        </nav>
      </article>
      <SiteFooter />
    </main>
  );
}
