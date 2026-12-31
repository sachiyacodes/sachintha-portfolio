import { ArrowUpRight } from "lucide-react";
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
import { Card } from "@/components/ui/primitives";
import {
  type CaseStudy,
  caseStudies,
  caseStudyBySlug,
  sourceCommitUrl,
} from "@/data/caseStudies";
import { projectLook, projectStatus } from "@/data/projectLook";

const heroButton = "inline-flex min-h-13 items-center rounded-2xl px-6 text-base font-semibold transition-colors";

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
    <section data-reveal-scope aria-labelledby="eval-table-heading" className="mb-16 sm:mb-24">
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/[0.08] px-5 py-4 sm:px-6">
          <div>
            <h2 id="eval-table-heading" className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
              {table.caption}
            </h2>
          </div>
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
              <tr className="border-b border-black/[0.08] bg-[#FCE1C4] text-sm text-[#3B322F]">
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
                    row.highlight ? "bg-[#FFF3E4] font-semibold text-[#09090B]" : "text-[#383230]"
                  }`}
                >
                  {row.cells.map((cell, cellIdx) => (
                    <td
                      key={`${row.cells[0]}-${table.columns[cellIdx]}`}
                      className={`px-4 py-3.5 whitespace-nowrap ${
                        cellIdx === 0 ? "font-semibold text-[#09090B]" : "tabular-nums"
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
    <section data-reveal-scope aria-labelledby="code-heading" className="mb-16 sm:mb-24 min-w-0">
      <Card className="min-w-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] px-5 py-3.5">
          <div>
            <h2 id="code-heading" className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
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
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#09090B] underline decoration-black/25 underline-offset-4 hover:text-[#C2410C]"
          >
            <span>See the full file</span>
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

  const look = projectLook(study.slug);
  const status = projectStatus(study.badges);
  const quiet = look.dark ? "bg-white/15 text-white hover:bg-white/25" : "bg-black/10 text-[#09090B] hover:bg-black/15";
  const nextLook = projectLook(next.slug);

  const isDataMlFlagship = study.templateTier === "data-ml-flagship";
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
          <header
            data-reveal-scope
            data-reveal-hero
            className={`mb-14 rounded-[28px] p-6 sm:mb-20 sm:p-10 lg:p-14 ${look.dark ? "text-white" : "text-[#09090B]"}`}
            style={{ background: look.background }}
          >
            <Link href="/work" className="inline-flex min-h-10 items-center text-base font-semibold underline-offset-4 hover:underline">
              All projects
            </Link>
            <h1
              data-reveal-lines
              className="mt-10 text-[3rem] leading-[0.96] font-semibold tracking-[-0.05em] text-balance sm:mt-16 sm:text-7xl lg:text-[7rem]"
            >
              {study.fullTitle}
            </h1>
            <p data-reveal-block className="mt-5 text-xl font-semibold tracking-[-0.02em] sm:text-3xl">
              {look.line}
            </p>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
              <div>
                <p data-reveal-block className="max-w-2xl text-lg leading-relaxed">
                  {study.summary}
                </p>
                <div data-reveal-pop className="mt-8 flex flex-wrap gap-3">
                  {hasInteractiveDemo && (
                    <a href="#interactive-demo" className={`${heroButton} ${look.dark ? "bg-white text-[#09090B]" : "bg-[#09090B] text-white"}`}>
                      Try the demo
                    </a>
                  )}
                  {study.demo && (
                    <a href={study.demo} target="_blank" rel="noreferrer" className={`${heroButton} ${look.dark ? "bg-white text-[#09090B]" : "bg-[#09090B] text-white"}`}>
                      Visit it live
                    </a>
                  )}
                  {study.repo && (
                    <a
                      href={study.repo}
                      target="_blank"
                      rel="noreferrer"
                      className={`${heroButton} ${
                        hasInteractiveDemo || study.demo ? quiet : look.dark ? "bg-white text-[#09090B]" : "bg-[#09090B] text-white"
                      }`}
                    >
                      See the code
                    </a>
                  )}
                  {study.releaseUrl && (
                    <a href={study.releaseUrl} target="_blank" rel="noreferrer" className={`${heroButton} ${quiet}`}>
                      Latest release
                    </a>
                  )}
                </div>
              </div>
              <dl className="grid content-start gap-5 text-base leading-relaxed">
                <div>
                  <dt className="font-semibold">Built with</dt>
                  <dd>{study.stack.join(", ")}</dd>
                </div>
                {status && (
                  <div>
                    <dt className="font-semibold">Good to know</dt>
                    <dd>{status}</dd>
                  </div>
                )}
              </dl>
            </div>
          </header>

          {/* Main Case-Study Deep-Dive Body (Dedicated Full-Detail Page) */}
          <div className="mx-auto max-w-[1240px]">
            {/* Key Verified Stats Strip */}
            <section data-reveal-scope aria-label="Key results" className="mb-16 sm:mb-24">
              <div
                className={`grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 ${
                  study.evidence.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                }`}
              >
                {study.evidence.map((item) => (
                  <div key={item.label} data-reveal-card className="border-t-2 border-[#09090B] pt-5">
                    <p className="text-4xl leading-none font-semibold tracking-[-0.045em] text-[#09090B] sm:text-5xl">{item.value}</p>
                    <p className="mt-3 text-base font-semibold text-[#09090B]">{item.label}</p>
                    <p className="mt-1.5 text-base leading-relaxed text-[#524B4B]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {isDataMlFlagship ? (
              <>
                <div data-reveal-scope className="mb-16 sm:mb-24 grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <Card className="p-6 sm:p-9 lg:col-span-5">
                    <h2 className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
                      The question
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#383230]">
                      {study.problem}
                    </p>
                    {study.dataAndAudit && (
                      <div className="mt-5 border-t border-black/[0.08] pt-4">
                        <h3 className="text-lg font-semibold text-[#09090B]">The data</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#383230]">
                          {study.dataAndAudit}
                        </p>
                      </div>
                    )}
                  </Card>

                  <Card className="p-6 sm:p-9 lg:col-span-7">
                    <h2 className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
                      How I tested it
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

                <div className="mb-16 sm:mb-24">
                  <CaseStudyMedia media={study.media} projectTitle={study.fullTitle} />
                  {study.note && (
                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#524B4B]">
                      {study.note}
                    </p>
                  )}
                </div>

                <section data-reveal-scope aria-labelledby="flow-heading" className="mb-16 sm:mb-24">
                  <Card className="p-6">
                    <h2 id="flow-heading" className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
                      Step by step
                    </h2>
                    <InteractiveFlowDiagram nodes={study.flowNodes} />
                  </Card>
                </section>
              </>
            ) : (
              <>
                <div className="mb-16 sm:mb-24">
                  <CaseStudyMedia media={study.media} projectTitle={study.fullTitle} />
                  {study.note && (
                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#524B4B]">
                      {study.note}
                    </p>
                  )}
                </div>

                <div data-reveal-scope className="mb-16 sm:mb-24 grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <Card className="p-6 sm:p-9 lg:col-span-5">
                    <h2 className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
                      The problem
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#383230]">
                      {study.problem}
                    </p>
                  </Card>

                  <Card className="p-6 sm:p-9 lg:col-span-7">
                    <h2 className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
                      How I built it
                    </h2>
                    <div className="mt-3 grid gap-3.5 text-base leading-relaxed text-[#383230]">
                      {study.approach.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </Card>
                </div>

                <section data-reveal-scope aria-labelledby="flow-heading" className="mb-16 sm:mb-24">
                  <Card className="p-6">
                    <h2 id="flow-heading" className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
                      Step by step
                    </h2>
                    <InteractiveFlowDiagram nodes={study.flowNodes} />
                  </Card>
                </section>

                <CodeBlockSection study={study} highlightedCode={highlightedCode} />
              </>
            )}

            {/* Key decisions */}
            <section data-reveal-scope aria-labelledby="decisions-heading" className="mb-16 sm:mb-24">
              <h2 id="decisions-heading" className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
                Choices I made
              </h2>
              <div
                className={`grid grid-cols-1 gap-8 ${
                  study.decisions.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"
                }`}
              >
                {study.decisions.map((d) => (
                  <div key={d.title} data-reveal-card className="border-t border-black/20 pt-5">
                    <h3 className="text-xl leading-snug font-semibold tracking-[-0.02em] text-[#09090B]">{d.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-[#524B4B]">
                      {d.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Collapsible Honest Boundaries panel */}
            <div className="mb-16 sm:mb-24">
              <HonestBoundariesPanel limits={study.limits} />
            </div>

            {/* Source documentation links */}
            <section data-reveal-scope aria-labelledby="sources-heading" className="mb-16 sm:mb-24">
              <Card className="p-6">
                <h2 id="sources-heading" className="mb-5 text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
                  {study.sourceDocs.length > 0
                    ? "Read the source"
                    : "Why the code is private"}
                </h2>
                <p className="max-w-3xl text-base leading-relaxed text-[#524B4B]">
                  {study.role} {study.status}.
                  {sourceAtCommit && (
                    <>
                      {" "}
                      <a href={sourceAtCommit} target="_blank" rel="noreferrer" className="font-semibold text-[#09090B] underline underline-offset-4">
                        See the exact version I describe here
                      </a>
                      .
                    </>
                  )}
                </p>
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

            <nav aria-label="More projects">
              <Link
                href={`/work/${next.slug}`}
                className={`project-tile group flex flex-col justify-between gap-12 overflow-hidden rounded-[28px] p-6 sm:p-10 ${
                  nextLook.dark ? "text-white" : "text-[#09090B]"
                }`}
                style={{ background: nextLook.background }}
              >
                <span className="text-lg font-semibold">Next project</span>
                <span className="block transition-transform duration-500 ease-out group-hover:translate-x-3">
                  <span className="block text-5xl leading-none font-semibold tracking-[-0.045em] sm:text-7xl">{next.fullTitle}</span>
                  <span className="mt-4 block text-lg sm:text-xl">{nextLook.line}</span>
                </span>
              </Link>
              <Link href={`/work/${previous.slug}`} className="mt-5 inline-block py-2 text-base font-semibold text-[#09090B] underline underline-offset-4">
                Or go back to {previous.fullTitle}
              </Link>
            </nav>
          </div>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
