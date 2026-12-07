import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { codeToHtml } from "shiki";
import { CopyCodeButton, HonestBoundariesPanel } from "@/components/CaseStudyInteractive";
import { CaseStudyMedia } from "@/components/CaseStudyMedia";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Badge, ButtonLink, Card, Chip } from "@/components/ui/primitives";
import { caseStudies, caseStudyBySlug, sourceCommitUrl } from "@/data/caseStudies";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) return { title: "Project not found — Sachintha Wijekoon" };
  const hasSiteUrl = Boolean(process.env.SITE_URL);
  const route = `/work/${study.slug}`;
  return {
    title: `${study.fullTitle} — Sachintha Wijekoon`,
    description: study.summary,
    alternates: hasSiteUrl ? { canonical: route } : undefined,
    openGraph: {
      title: `${study.fullTitle} — Sachintha Wijekoon`,
      description: study.summary,
      url: hasSiteUrl ? route : undefined,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((item) => item.slug === study.slug);
  const previous = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const sourceAtCommit = sourceCommitUrl(study);

  const highlightedCode = study.querySample
    ? await codeToHtml(study.querySample.sql, {
        lang: study.querySample.lang,
        theme: "github-dark-default",
      })
    : null;

  return (
    <div className="min-h-screen bg-bg text-text">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 md:py-14">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 font-mono text-sm text-text-muted">
          <Link
            href="/work"
            className="inline-flex min-h-10 items-center gap-1.5 text-text hover:text-emerald-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All projects</span>
          </Link>
          <span>CASE STUDY {study.number} / 06</span>
        </div>

        {/* Hero banner */}
        <header className="py-8 md:py-12">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono text-sm font-medium uppercase"
              style={{ color: study.accentHex }}
            >
              {study.category}
            </span>
            <span className="text-white/20" aria-hidden="true">·</span>
            {study.badges.map((b) => (
              <Badge key={b.label} tone={b.tone}>
                {b.label}
              </Badge>
            ))}
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-5xl">
            {study.fullTitle}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            {study.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {study.repo ? (
              <ButtonLink href={study.repo} variant="primary" external>
                <span>Source repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-2.5 font-mono text-sm text-amber-200">
                <Lock className="h-4 w-4" aria-hidden="true" />
                Private source repository
              </span>
            )}
            {study.demo && (
              <ButtonLink href={study.demo} variant="secondary" external>
                <span>Open live demo</span>
                <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
              </ButtonLink>
            )}
            {study.releaseUrl && (
              <ButtonLink href={study.releaseUrl} variant="secondary" external>
                <span>Release: {study.releaseLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
              </ButtonLink>
            )}
            {sourceAtCommit && (
              <a
                href={sourceAtCommit}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center font-mono text-sm text-text-muted underline decoration-white/25 underline-offset-4 hover:text-text"
              >
                Audited snapshot @ {study.sourceCommit?.slice(0, 7)}
              </a>
            )}
          </div>

          {/* Metadata strip */}
          <dl className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-surface p-5 md:grid-cols-2">
            <div>
              <dt className="font-mono text-sm text-text-muted uppercase">Status</dt>
              <dd className="mt-1 text-sm text-zinc-200">{study.status}</dd>
            </div>
            <div>
              <dt className="font-mono text-sm text-text-muted uppercase">
                Authorship &amp; Attribution
              </dt>
              <dd className="mt-1 text-sm text-zinc-200">{study.role}</dd>
            </div>
          </dl>
        </header>

        {/* Key verified stats row */}
        <section aria-label="Verified evidence metrics" className="mb-10">
          <div
            className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
              study.evidence.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {study.evidence.map((item) => (
              <Card key={item.label} className="p-5">
                <p
                  className="font-mono text-2xl font-bold tracking-tight"
                  style={{ color: study.accentHex }}
                >
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-text">{item.label}</p>
                <p className="mt-1.5 text-sm text-text-muted">{item.detail}</p>
                <p className="mt-2 font-mono text-sm text-text-muted">
                  Source: {item.sourceRef}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Real screenshots / lightbox */}
        <div className="mb-12">
          <CaseStudyMedia media={study.media} projectTitle={study.fullTitle} />
          {study.note && (
            <p className="mt-3 font-mono text-sm text-text-muted">
              Note: {study.note}
            </p>
          )}
        </div>

        {/* Problem + Data/Method */}
        <div className="mb-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Card className="p-6 lg:col-span-5">
            <p className="font-mono text-sm text-emerald-400 uppercase">01 · Problem</p>
            <h2 className="mt-2 text-xl font-bold text-text">What needed solving</h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-200">
              {study.problem}
            </p>
            {study.dataAndAudit && (
              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <p className="font-mono text-sm text-sky-300 uppercase">
                  Data &amp; Audit Scope
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {study.dataAndAudit}
                </p>
              </div>
            )}
          </Card>

          <Card className="p-6 lg:col-span-7">
            <p className="font-mono text-sm text-emerald-400 uppercase">
              02 · Method &amp; Evaluation
            </p>
            <h2 className="mt-2 text-xl font-bold text-text">How it was built and verified</h2>
            <div className="mt-3 grid gap-3.5 text-base leading-relaxed text-zinc-200">
              {study.approach.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Card>
        </div>

        {/* System architecture flow */}
        <section aria-labelledby="flow-heading" className="mb-12">
          <Card className="p-6">
            <p className="font-mono text-sm text-emerald-400 uppercase">
              03 · System Flow
            </p>
            <h2 id="flow-heading" className="mt-1 text-xl font-bold text-text">
              Pipeline &amp; request sequence
            </h2>
            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {study.flow.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-surface-2/80 p-4"
                >
                  <span
                    className="font-mono text-sm font-bold"
                    style={{ color: study.accentHex }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium text-text">{step}</span>
                </li>
              ))}
            </ol>
          </Card>
        </section>

        {/* Key decisions */}
        <section aria-labelledby="decisions-heading" className="mb-12">
          <p className="font-mono text-sm text-emerald-400 uppercase">
            04 · Engineering &amp; Modeling Decisions
          </p>
          <h2 id="decisions-heading" className="mt-1 mb-5 text-2xl font-bold text-text">
            Trade-offs backed by source
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {study.decisions.map((d, i) => (
              <Card key={d.title} className="p-5">
                <span
                  className="font-mono text-sm font-semibold"
                  style={{ color: study.accentHex }}
                >
                  DECISION {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-semibold text-text">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {d.detail}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Optional Shiki SQL/code sample */}
        {study.querySample && highlightedCode && (
          <section aria-labelledby="code-heading" className="mb-12">
            <Card className="overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5">
                <div>
                  <p className="font-mono text-sm text-sky-300 uppercase">
                    Query Excerpt · {study.querySample.lang.toUpperCase()}
                  </p>
                  <h2 id="code-heading" className="text-base font-semibold text-text">
                    {study.querySample.title}
                  </h2>
                </div>
                <CopyCodeButton code={study.querySample.sql} />
              </div>
              <div
                className="shiki-wrap"
                dangerouslySetInnerHTML={{ __html: highlightedCode }}
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3.5 text-sm text-text-muted">
                <p className="max-w-2xl">{study.querySample.explanation}</p>
                <a
                  href={study.querySample.sourceHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-sm text-text underline decoration-white/25 underline-offset-4 hover:text-emerald-300"
                >
                  <span>Full file at commit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Card>
          </section>
        )}

        {/* Collapsible Honest Boundaries panel */}
        <div className="mb-12">
          <HonestBoundariesPanel limits={study.limits} />
        </div>

        {/* Source documentation links */}
        <section aria-labelledby="sources-heading" className="mb-12">
          <Card className="p-6">
            <p className="font-mono text-sm text-emerald-400 uppercase">
              Source Documentation
            </p>
            <h2 id="sources-heading" className="mt-1 text-xl font-bold text-text">
              Traceable repository files
            </h2>
            {study.sourceDocs.length > 0 ? (
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {study.sourceDocs.map((doc) => (
                  <li key={doc.href}>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 items-center justify-between rounded-xl border border-white/10 bg-surface-2 px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-white/28"
                    >
                      <span>{doc.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-text-muted">
                {study.sourceNote}
              </p>
            )}
          </Card>
        </section>

        {/* Previous / Next navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/work/${previous.slug}`}
            className="tech-card tech-card--interactive flex flex-col justify-between p-5"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-sm text-text-muted">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              PREVIOUS · {previous.number}
            </span>
            <strong className="mt-2 text-lg font-semibold text-text">
              {previous.fullTitle}
            </strong>
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="tech-card tech-card--interactive flex flex-col justify-between p-5 sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-sm text-text-muted sm:justify-end">
              NEXT · {next.number}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <strong className="mt-2 text-lg font-semibold text-text">
              {next.fullTitle}
            </strong>
          </Link>
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
