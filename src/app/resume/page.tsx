import { ArrowUpRight, Download, FileText, Lock, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CopyCodeButton } from "@/components/CaseStudyInteractive";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Badge, ButtonLink, Card, Chip } from "@/components/ui/primitives";
import { RESUME_PDF_PATH, resumeData } from "@/data/resume";

const hasSiteUrl = Boolean(process.env.SITE_URL);

export const metadata: Metadata = {
  title: "Résumé — Sachintha Wijekoon",
  description:
    "One-page technical résumé for Sachintha Wijekoon — Data Science, Analytics & Software Engineering undergraduate at KDU.",
  alternates: hasSiteUrl ? { canonical: "/resume" } : undefined,
  openGraph: {
    title: "Résumé — Sachintha Wijekoon",
    description:
      "Data Science, Analytics & Software Engineering — Python, SQL, scikit-learn, PostgreSQL, BigQuery, Next.js, and C#/.NET.",
    url: hasSiteUrl ? "/resume" : undefined,
    type: "profile",
  },
};

export default function ResumePage() {
  return (
    <div className="page-theme-shell u-theme-dark min-h-screen bg-bg text-text">
      <SiteHeader forceDark />

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1040px] overflow-x-clip px-4 py-10 sm:px-6 md:py-14"
      >
        {/* Top Action & Download Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-400/20 bg-surface p-5 sm:p-6">
          <div>
            <p className="font-mono text-sm tracking-wider text-emerald-400 uppercase">
              Résumé · Single-Column ATS PDF &amp; Web View
            </p>
            <p className="mt-1 text-sm text-text-muted">
              Verified across GitHub repositories, commit-pinned evaluation artifacts, and academic records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME_PDF_PATH}
              download="Sachintha-Wijekoon-Resume.pdf"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-text px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-zinc-200"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download 1-Page PDF</span>
            </a>
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/14 bg-surface-2/90 px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-white/28 hover:bg-zinc-800/90"
            >
              <FileText className="h-4 w-4 text-text-muted" aria-hidden="true" />
              <span>Open PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Résumé Document Sheet */}
        <Card className="p-6 sm:p-8 md:p-10">
          {/* Header */}
          <header className="border-b border-white/[0.08] pb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
                {resumeData.name}
              </h1>
              <p className="font-mono text-sm font-medium text-emerald-400 sm:text-base">
                {resumeData.headline}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-sm text-text-muted">
              <span>{resumeData.location}</span>
              <span className="text-white/20" aria-hidden="true">
                ·
              </span>
              <a
                href={`mailto:${resumeData.email}`}
                className="inline-flex items-center gap-1.5 text-zinc-200 underline decoration-white/25 underline-offset-4 hover:text-emerald-300"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{resumeData.email}</span>
              </a>
              <CopyCodeButton code={resumeData.email} label="Copy email" />
              <span className="text-white/20" aria-hidden="true">
                ·
              </span>
              <a
                href={resumeData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-zinc-200 underline decoration-white/25 underline-offset-4 hover:text-emerald-300"
              >
                <span>{resumeData.githubLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="text-white/20" aria-hidden="true">
                ·
              </span>
              <a
                href={resumeData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-zinc-200 underline decoration-white/25 underline-offset-4 hover:text-emerald-300"
              >
                <span>{resumeData.linkedinLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-200">
              {resumeData.summary}
            </p>
          </header>

          {/* Technical Skills */}
          <section aria-labelledby="resume-skills-heading" className="border-b border-white/[0.08] py-7">
            <h2
              id="resume-skills-heading"
              className="font-mono text-sm font-semibold tracking-wider text-emerald-400 uppercase"
            >
              Technical Skills
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {resumeData.skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-white/[0.07] bg-surface-2/50 p-4"
                >
                  <h3 className="text-sm font-semibold text-text">{group.category}</h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <Chip key={skill}>{skill}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Technical Projects */}
          <section aria-labelledby="resume-projects-heading" className="border-b border-white/[0.08] py-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="resume-projects-heading"
                className="font-mono text-sm font-semibold tracking-wider text-emerald-400 uppercase"
              >
                Selected Engineering &amp; Data Projects
              </h2>
              <Link
                href="/work"
                className="font-mono text-sm text-text-muted underline decoration-white/25 underline-offset-4 hover:text-text"
              >
                View all 6 interactive case studies →
              </Link>
            </div>

            <div className="mt-5 grid gap-5">
              {resumeData.projects.map((project) => (
                <article
                  key={project.name}
                  className="rounded-xl border border-white/[0.08] bg-surface-2/40 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-text">
                        <Link
                          href={project.caseStudyHref}
                          className="hover:text-emerald-300"
                        >
                          {project.name}
                        </Link>
                        <span className="font-normal text-zinc-300">
                          {" "}
                          — {project.subtitle}
                        </span>
                      </h3>
                      <p className="mt-1 font-mono text-sm text-sky-300">
                        {project.stack}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <ButtonLink
                        href={project.caseStudyHref}
                        variant="secondary"
                        className="!min-h-9 !px-3 !py-1.5"
                      >
                        <span>Case study</span>
                      </ButtonLink>
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-white/12 bg-bg px-3 py-1.5 font-mono text-sm text-zinc-200 transition-colors hover:border-white/30 hover:text-text"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Badge tone="warn">
                          <Lock className="mr-1 inline h-3 w-3" aria-hidden="true" />
                          {project.repoLabel}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <ul className="mt-3.5 grid list-disc gap-2 pl-5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Education */}
          <section aria-labelledby="resume-education-heading" className="border-b border-white/[0.08] py-7">
            <h2
              id="resume-education-heading"
              className="font-mono text-sm font-semibold tracking-wider text-emerald-400 uppercase"
            >
              Education
            </h2>
            <div className="mt-4 grid gap-4">
              {resumeData.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-xl border border-white/[0.07] bg-surface-2/40 p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-text">{edu.degree}</h3>
                    <span className="font-mono text-sm text-text-muted">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-zinc-300">
                    {edu.institution} · {edu.location}
                  </p>
                  <p className="mt-2 text-sm text-text-muted">{edu.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section aria-labelledby="resume-certs-heading" className="border-b border-white/[0.08] py-7">
            <h2
              id="resume-certs-heading"
              className="font-mono text-sm font-semibold tracking-wider text-emerald-400 uppercase"
            >
              Certifications
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {resumeData.certifications.map((cert) => (
                <div
                  key={cert.credentialId}
                  className="rounded-xl border border-white/[0.07] bg-surface-2/40 p-4"
                >
                  <h3 className="text-sm font-semibold text-text">{cert.name}</h3>
                  <p className="mt-1 text-sm text-zinc-300">
                    {cert.issuer} · {cert.issued}
                  </p>
                  <p className="mt-1 font-mono text-sm break-all text-text-muted">
                    Credential ID: {cert.credentialId}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership & Languages */}
          <section aria-labelledby="resume-leadership-heading" className="pt-7">
            <h2
              id="resume-leadership-heading"
              className="font-mono text-sm font-semibold tracking-wider text-emerald-400 uppercase"
            >
              Leadership &amp; Professional Affiliations
            </h2>
            <div className="mt-4 grid gap-3.5">
              {resumeData.leadership.map((item) => (
                <div
                  key={item.organization}
                  className="rounded-xl border border-white/[0.07] bg-surface-2/40 p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-text">
                      {item.organization}
                    </h3>
                    <span className="font-mono text-sm text-text-muted">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-sm text-sky-300">{item.role}</p>
                  <p className="mt-1.5 text-sm text-zinc-300">{item.detail}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 font-mono text-sm text-text-muted">
              <strong className="text-zinc-200">Languages:</strong>{" "}
              {resumeData.languages}
            </p>
          </section>
        </Card>
      </main>

      <SiteFooter />
    </div>
  );
}
