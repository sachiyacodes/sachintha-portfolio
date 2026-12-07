import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { codeToHtml } from "shiki";
import {
  CopyCodeButton,
  HonestBoundariesPanel,
  InteractiveFlowDiagram,
} from "@/components/CaseStudyInteractive";
import { CaseStudyMedia } from "@/components/CaseStudyMedia";
import { CaseStudyDemoSlot } from "@/components/demos/CaseStudyDemoSlot";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Badge, ButtonLink, Card } from "@/components/ui/primitives";
import {
  type CaseStudy,
  caseStudies,
  caseStudyBySlug,
  sourceCommitUrl,
} from "@/data/caseStudies";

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

function EvaluationTableSection({ study }: { study: CaseStudy }) {
  const table = study.evaluationTable;
  if (!table) return null;

  return (
    <section data-reveal-scope aria-labelledby="eval-table-heading" className="mb-12">
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/[0.08] px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
              EVALUATION RESULTS
            </p>
            <h2 id="eval-table-heading" className="mt-1 text-xl font-semibold text-[#09090B]">
              {table.caption}
            </h2>
          </div>
          <span className="font-mono text-xs text-[#524B4B]">
            Source: {table.sourceRef}
          </span>
        </div>

        <div
          className="overflow-x-auto"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: axe scrollable-region-focusable requires keyboard scroll access on narrow viewports
          tabIndex={0}
          role="region"
          aria-labelledby="eval-table-heading"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/[0.08] bg-[#FAF8F7] font-mono text-xs text-[#524B4B] uppercase">
                {table.columns.map((col) => (
                  <th key={col} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr
                  key={row.cells[0]}
                  className={`border-b border-black/[0.06] ${
                    row.highlight ? "bg-emerald-500/[0.08] text-[#09090B]" : "text-[#383230]"
                  }`}
                >
                  {row.cells.map((cell, cellIdx) => (
                    <td
                      key={`${row.cells[0]}-${table.columns[cellIdx]}`}
                      className={`px-4 py-3.5 whitespace-nowrap ${
                        cellIdx === 0 ? "font-semibold text-[#09090B]" : "font-mono"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="px-5 py-3.5 text-sm text-[#524B4B] sm:px-6">
          {table.footnote}
        </p>
      </Card>
    </section>
  );
}

function CodeBlockSection({
  study,
  highlightedCode,
}: {
  study: CaseStudy;
  highlightedCode: string | null;
}) {
  if (!study.querySample || !highlightedCode) return null;

  return (
    <section data-reveal-scope aria-labelledby="code-heading" className="mb-12 min-w-0">
      <Card className="min-w-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] px-5 py-3.5">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
              VERIFIED SOURCE EXCERPT · {study.querySample.lang.toUpperCase()}
            </p>
            <h2 id="code-heading" className="text-base font-semibold text-[#09090B]">
              {study.querySample.title}
            </h2>
          </div>
          <CopyCodeButton code={study.querySample.sql} />
        </div>
        <div
          className="shiki-wrap"
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] px-5 py-3.5 text-sm text-[#524B4B]">
          <p className="max-w-2xl">{study.querySample.explanation}</p>
          <a
            href={study.querySample.sourceHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#09090B] underline decoration-black/25 underline-offset-4 hover:text-[#C2410C]"
          >
            <span>Full file at commit</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </Card>
    </section>
  );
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

  const isDataMlFlagship = study.templateTier === "data-ml-flagship";
  const isSoftwareFlagship = study.templateTier === "software-flagship";
  const hasInteractiveDemo =
    study.slug === "touchline" || study.slug === "retailpulse";

  return (
    <PolarityMotionShell>
      <SiteHeader />

      <main
        id="main-content"
        className="overflow-x-clip px-3 pt-4 pb-16 sm:px-6 sm:pt-5"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          {/* Warm Moving-Gradient Case-Study Hero Stage */}
          <header
            data-reveal-scope
            data-reveal-hero
            className="relative mb-10 overflow-hidden rounded-[26px] border border-black/[0.08] p-6 shadow-[0_24px_60px_-30px_rgba(124,45,18,0.24)] sm:p-10 lg:p-12"
            style={{
              background:
                "linear-gradient(125deg, #FBF4EA 0%, #FCE0C1 40%, #F8B76A 76%, #F38226 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="warm-light-orb pointer-events-none absolute -top-24 -right-16 h-[420px] w-[480px] rounded-full opacity-85 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(234,88,12,0.72) 0%, rgba(251,176,82,0.38) 56%, rgba(251,176,82,0) 80%)",
              }}
            />

            <div className="relative z-10">
              {/* Top Breadcrumb Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4 font-mono text-xs text-[#383230]">
                <Link
                  href="/work"
                  className="inline-flex min-h-9 items-center gap-1.5 font-semibold text-[#09090B] transition-opacity hover:opacity-70"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>ALL 7 PROJECTS</span>
                </Link>
                <span>
                  CASE STUDY {study.number} / 07 ·{" "}
                  {isDataMlFlagship
                    ? "DATA / ML DEEP DIVE"
                    : isSoftwareFlagship
                      ? "SOFTWARE ENGINEERING"
                      : "TECHNICAL DEEP DIVE"}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="id-tag-clipped inline-flex items-center border border-[#09090B]/30 bg-white/45 px-3 py-1 font-mono text-xs font-medium tracking-[0.11em] text-[#09090B] uppercase backdrop-blur-xs">
                  {study.category}
                </span>
                {study.badges.map((b) => (
                  <Badge key={b.label} tone={b.tone}>
                    {b.label}
                  </Badge>
                ))}
              </div>

              <h1
                data-reveal-lines
                className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#09090B] sm:text-5xl"
              >
                {study.fullTitle}
              </h1>
              <p
                data-reveal-lines
                className="mt-3 max-w-3xl text-base leading-relaxed text-[#241E1C] sm:text-lg"
              >
                {study.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-lg border border-black/15 bg-white/70 px-2.5 py-1 font-mono text-xs font-medium text-[#09090B]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Unified Editorial Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {study.repo && (
                  <ButtonLink
                    href={study.repo}
                    variant="primary"
                    external
                    className="!bg-[#09090B] !text-white hover:!bg-[#262626]"
                  >
                    <span>Source Repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                )}
                {study.demo && (
                  <ButtonLink
                    href={study.demo}
                    variant={study.repo ? "secondary" : "primary"}
                    external
                    className={
                      study.repo
                        ? "!border-black/20 !bg-white/75 !text-[#09090B] hover:!bg-white"
                        : "!bg-[#09090B] !text-white hover:!bg-[#262626]"
                    }
                  >
                    <span>Live Platform</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                )}
                {!study.repo && (
                  <span className="ed-btn-secondary !border-black/18 !bg-white/65 !text-[#241E1C] select-none">
                    <Lock className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                    <span>Private Source</span>
                  </span>
                )}
                {study.releaseUrl && (
                  <ButtonLink
                    href={study.releaseUrl}
                    variant="secondary"
                    external
                    className="!border-black/20 !bg-white/75 !text-[#09090B] hover:!bg-white"
                  >
                    <span>Release: {study.releaseLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                )}
                {hasInteractiveDemo && (
                  <ButtonLink
                    href="#interactive-demo"
                    variant="secondary"
                    className="!border-black/20 !bg-white/75 !font-semibold !text-[#09090B] hover:!bg-white"
                  >
                    <span>Interactive Explorer ↓</span>
                  </ButtonLink>
                )}
                {sourceAtCommit && (
                  <a
                    href={sourceAtCommit}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center px-2 font-mono text-xs font-semibold text-[#241E1C] underline decoration-black/30 underline-offset-4 hover:opacity-75"
                  >
                    Snapshot @ {study.sourceCommit?.slice(0, 7)}
                  </a>
                )}
              </div>
            </div>
          </header>

          {/* Main Case-Study Deep-Dive Body (Dedicated Full-Detail Page) */}
          <div className="mx-auto max-w-[1240px]">
            {/* Key Verified Stats Strip */}
            <section data-reveal-scope aria-label="Verified evidence metrics" className="mb-10">
              <div
                className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                  study.evidence.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                }`}
              >
                {study.evidence.map((item) => (
                  <Card key={item.label} data-reveal-card className="p-5">
                    <p className="font-sans text-3xl font-semibold tracking-[-0.03em] text-[#09090B]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#09090B]">{item.label}</p>
                    <p className="mt-1.5 text-sm text-[#524B4B]">{item.detail}</p>
                    <p className="mt-2 font-mono text-xs text-[#6B6260]">
                      Source: {item.sourceRef}
                    </p>
                  </Card>
                ))}
              </div>
            </section>

            {/* Metadata strip */}
            <dl className="mb-10 grid grid-cols-1 gap-4 rounded-[22px] border border-black/[0.09] bg-white p-5 sm:px-6 md:grid-cols-2">
              <div>
                <dt className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                  STATUS
                </dt>
                <dd className="mt-1 text-sm text-[#272220]">{study.status}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                  AUTHORSHIP &amp; ATTRIBUTION
                </dt>
                <dd className="mt-1 text-sm text-[#272220]">{study.role}</dd>
              </div>
            </dl>

            {isDataMlFlagship ? (
              <>
                <div data-reveal-scope className="mb-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <Card className="p-6 lg:col-span-5">
                    <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                      01 · PROBLEM &amp; DATA
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-[#09090B]">
                      Question &amp; dataset provenance
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#383230]">
                      {study.problem}
                    </p>
                    {study.dataAndAudit && (
                      <div className="mt-5 border-t border-black/[0.08] pt-4">
                        <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                          AUDITED DATASET SCOPE
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#383230]">
                          {study.dataAndAudit}
                        </p>
                      </div>
                    )}
                  </Card>

                  <Card className="p-6 lg:col-span-7">
                    <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                      02 · MODELING &amp; VALIDATION PROTOCOL
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-[#09090B]">
                      Out-of-time method
                    </h2>
                    <div className="mt-3 grid gap-3.5 text-base leading-relaxed text-[#383230]">
                      {study.approach.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </Card>
                </div>

                <EvaluationTableSection study={study} />
                <CaseStudyDemoSlot slug={study.slug} />
                <CodeBlockSection study={study} highlightedCode={highlightedCode} />

                <div className="mb-12">
                  <CaseStudyMedia media={study.media} projectTitle={study.fullTitle} />
                  {study.note && (
                    <p className="mt-3 font-mono text-xs text-[#524B4B]">
                      Note: {study.note}
                    </p>
                  )}
                </div>

                <section data-reveal-scope aria-labelledby="flow-heading" className="mb-12">
                  <Card className="p-6">
                    <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                      03 · INTERACTIVE PIPELINE STAGES
                    </p>
                    <h2 id="flow-heading" className="mt-1 mb-4 text-xl font-semibold text-[#09090B]">
                      Select any stage to inspect verification details
                    </h2>
                    <InteractiveFlowDiagram nodes={study.flowNodes} />
                  </Card>
                </section>
              </>
            ) : (
              <>
                <div className="mb-12">
                  <CaseStudyMedia media={study.media} projectTitle={study.fullTitle} />
                  {study.note && (
                    <p className="mt-3 font-mono text-xs text-[#524B4B]">
                      Note: {study.note}
                    </p>
                  )}
                </div>

                <div data-reveal-scope className="mb-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <Card className="p-6 lg:col-span-5">
                    <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                      01 · PROBLEM
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-[#09090B]">
                      What needed solving
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#383230]">
                      {study.problem}
                    </p>
                  </Card>

                  <Card className="p-6 lg:col-span-7">
                    <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                      02 · ARCHITECTURE &amp; IMPLEMENTATION
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-[#09090B]">
                      How it was built
                    </h2>
                    <div className="mt-3 grid gap-3.5 text-base leading-relaxed text-[#383230]">
                      {study.approach.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </Card>
                </div>

                <section data-reveal-scope aria-labelledby="flow-heading" className="mb-12">
                  <Card className="p-6">
                    <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                      03 · SYSTEM ARCHITECTURE FLOW
                    </p>
                    <h2 id="flow-heading" className="mt-1 mb-4 text-xl font-semibold text-[#09090B]">
                      {isSoftwareFlagship
                        ? "Transactional request & database boundary (click any stage)"
                        : "End-to-end execution sequence (click any stage)"}
                    </h2>
                    <InteractiveFlowDiagram nodes={study.flowNodes} />
                  </Card>
                </section>

                <CodeBlockSection study={study} highlightedCode={highlightedCode} />
              </>
            )}

            {/* Key decisions */}
            <section data-reveal-scope aria-labelledby="decisions-heading" className="mb-12">
              <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                04 · KEY DECISIONS &amp; TRADE-OFFS
              </p>
              <h2 id="decisions-heading" className="mt-1 mb-5 text-2xl font-semibold text-[#09090B]">
                Why these choices were made
              </h2>
              <div
                className={`grid grid-cols-1 gap-4 ${
                  study.decisions.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"
                }`}
              >
                {study.decisions.map((d, i) => (
                  <Card key={d.title} data-reveal-card className="p-5">
                    <span className="font-mono text-xs font-semibold tracking-[0.08em] text-[#C2410C]">
                      DECISION {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-[#09090B]">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#524B4B]">
                      {d.detail}
                    </p>
                  </Card>
                ))}
              </div>
            </section>

            {/* Collapsible Honest Boundaries panel */}
            <div className="mb-12">
              <HonestBoundariesPanel limits={study.limits} />
            </div>

            {/* Source documentation links */}
            <section data-reveal-scope aria-labelledby="sources-heading" className="mb-12">
              <Card className="p-6">
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                  SOURCE DOCUMENTATION
                </p>
                <h2 id="sources-heading" className="mt-1 text-xl font-semibold text-[#09090B]">
                  {study.sourceDocs.length > 0
                    ? "Traceable repository files"
                    : "Privacy & audit boundary"}
                </h2>
                {study.sourceDocs.length > 0 ? (
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
                    {study.sourceDocs.map((doc) => (
                      <li key={doc.href}>
                        <a
                          href={doc.href}
                          target="_blank"
                          rel="noreferrer"
                          className="ed-btn-secondary flex !w-full !justify-between !px-4 !py-2.5"
                        >
                          <span>{doc.label}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-[#524B4B]">
                    {study.sourceNote}
                  </p>
                )}
              </Card>
            </section>

            {/* Previous / Next navigation */}
            <nav
              aria-label="Adjacent case studies"
              className="grid grid-cols-1 gap-4 border-t border-black/10 pt-8 sm:grid-cols-2"
            >
              <Link
                href={`/work/${previous.slug}`}
                className="tech-card tech-card--interactive flex flex-col justify-between p-5"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#6B6260]">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  PREVIOUS · {previous.number}
                </span>
                <strong className="mt-2 text-lg font-semibold text-[#09090B]">
                  {previous.fullTitle}
                </strong>
              </Link>
              <Link
                href={`/work/${next.slug}`}
                className="tech-card tech-card--interactive flex flex-col justify-between p-5 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#6B6260] sm:justify-end">
                  NEXT · {next.number}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <strong className="mt-2 text-lg font-semibold text-[#09090B]">
                  {next.fullTitle}
                </strong>
              </Link>
            </nav>
          </div>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
