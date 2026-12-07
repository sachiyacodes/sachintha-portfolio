import { ArrowUpRight, Award, Download, FileText, GraduationCap, Lock, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CopyCodeButton } from "@/components/CaseStudyInteractive";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Badge, Card, Chip } from "@/components/ui/primitives";
import { projects } from "@/data/projects";
import { RESUME_PDF_PATH, resumeData } from "@/data/resume";

const hasSiteUrl = Boolean(process.env.SITE_URL);

export const metadata: Metadata = {
  title: "Résumé — Sachintha Wijekoon",
  description:
    "Concise technical résumé for Sachintha Wijekoon — Data Science, Analytics & Software Engineering undergraduate at KDU.",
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
    <PolarityMotionShell>
      <SiteHeader />

      <main
        id="main-content"
        className="overflow-x-clip px-3 pt-4 pb-16 sm:px-6 sm:pt-5"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          {/* Warm Moving-Gradient Editorial Header Banner */}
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
              className="warm-light-orb pointer-events-none absolute -top-24 -right-16 h-[400px] w-[460px] rounded-full opacity-85 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(234,88,12,0.72) 0%, rgba(251,176,82,0.38) 56%, rgba(251,176,82,0) 80%)",
              }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span
                  data-reveal-block
                  className="id-tag-clipped inline-flex items-center border border-[#09090B]/30 bg-white/45 px-3 py-1 font-mono text-xs font-medium tracking-[0.12em] text-[#09090B] uppercase backdrop-blur-xs"
                >
                  1-PAGE ATS RÉSUMÉ · {resumeData.location.toUpperCase()}
                </span>

                <h1
                  data-reveal-lines
                  className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#09090B] sm:text-5xl"
                >
                  {resumeData.name}
                </h1>
                <p
                  data-reveal-lines
                  className="mt-2 text-lg font-medium text-[#241E1C]"
                >
                  {resumeData.headline} · BSc (Hons) DS &amp; BA at KDU
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 text-sm">
                  <a
                    href={`mailto:${resumeData.email}`}
                    className="ed-btn-secondary !min-h-9 !border-black/15 !bg-white/70 !px-3 !text-xs !font-semibold !text-[#09090B] hover:!bg-white"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{resumeData.email}</span>
                  </a>
                  <CopyCodeButton code={resumeData.email} label="Copy" />
                  <a
                    href={resumeData.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ed-btn-secondary !min-h-9 !border-black/15 !bg-white/70 !px-3 !text-xs !font-medium !text-[#09090B] hover:!bg-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={resumeData.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ed-btn-secondary !min-h-9 !border-black/15 !bg-white/70 !px-3 !text-xs !font-medium !text-[#09090B] hover:!bg-white"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Clean Paired Download / Open PDF Actions */}
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={RESUME_PDF_PATH}
                  download="Sachintha-Wijekoon-Resume.pdf"
                  className="ed-btn-primary !min-h-11 !bg-[#09090B] !px-5 !text-white hover:!bg-[#262626]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download 1-Page PDF</span>
                </a>
                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noreferrer"
                  className="ed-btn-secondary !min-h-11 !border-black/20 !bg-white/80 !px-4 !font-semibold !text-[#09090B] hover:!bg-white"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Open Full PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1240px] space-y-12">
            {/* 1. Founder & Engineering Spotlight — 94X */}
            <section
              data-reveal-scope
              aria-labelledby="resume-founder-heading"
            >
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                <h2
                  id="resume-founder-heading"
                  className="text-xl font-semibold tracking-[-0.02em] text-[#09090B] sm:text-2xl"
                >
                  Founder &amp; Platform Engineering
                </h2>
                <span className="font-mono text-xs tracking-[0.1em] text-[#C2410C] uppercase">
                  94X TECH · 94X LIVE · 94X SOCIAL
                </span>
              </div>

              {resumeData.experience.map((exp) => (
                <Card
                  key={exp.organization}
                  interactive
                  className="group p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="success">Founder</Badge>
                        <span className="font-mono text-xs font-medium text-[#524B4B]">
                          {exp.period} · {exp.location}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[#09090B] sm:text-3xl">
                        <Link href={exp.caseStudyHref} className="hover:opacity-75">
                          {exp.organization}
                        </Link>{" "}
                        <span className="font-normal text-[#524B4B]">
                          — {exp.role}
                        </span>
                      </h3>
                      <p className="mt-1.5 font-mono text-xs text-[#524B4B]">
                        {exp.stack}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {exp.liveUrl && (
                        <a
                          href={exp.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="ed-btn-secondary"
                        >
                          <span>Live Platform</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <Link href={exp.caseStudyHref} className="ed-btn-primary">
                        <span>94X Case Study</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {exp.highlights.map((h) => (
                      <div
                        key={h.label}
                        className="rounded-xl border border-black/[0.07] bg-[#FAF8F7] px-4 py-3"
                      >
                        <p className="font-sans text-lg font-semibold text-[#09090B]">
                          {h.value}
                        </p>
                        <p className="mt-0.5 text-xs text-[#575050]">{h.label}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </section>

            {/* 2. Core Technical Stack — Clean Scannable 4-Column Bento */}
            <section
              data-reveal-scope
              aria-labelledby="resume-skills-heading"
            >
              <div className="mb-5 flex items-baseline justify-between gap-3">
                <h2
                  id="resume-skills-heading"
                  className="text-xl font-semibold tracking-[-0.02em] text-[#09090B] sm:text-2xl"
                >
                  Core Stack
                </h2>
                <span className="font-mono text-xs tracking-[0.1em] text-[#6B6260] uppercase">
                  PYTHON · SQL · TYPESCRIPT · C#
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {resumeData.skillGroups.map((group) => (
                  <Card key={group.category} data-reveal-card className="p-5">
                    <h3 className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                      {group.category}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <Chip key={skill}>{skill}</Chip>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* 2. Key Projects — Ultra-Clean Metric Cards Linking to Full Case Studies */}
            <section
              data-reveal-scope
              aria-labelledby="resume-projects-heading"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2
                    id="resume-projects-heading"
                    className="text-xl font-semibold tracking-[-0.02em] text-[#09090B] sm:text-2xl"
                  >
                    Selected Engineering &amp; Data Work
                  </h2>
                  <p className="mt-1 text-sm text-[#524B4B]">
                    Key outcomes at a glance — open any case study for full evaluation tables, code, and interactive demos.
                  </p>
                </div>
                <Link href="/work" className="ed-btn-secondary">
                  <span>All 7 Case Studies</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {resumeData.projects.map((proj) => {
                  const slug = proj.caseStudyHref.replace("/work/", "");
                  const meta = projects.find((p) => p.slug === slug);

                  return (
                    <Card
                      key={proj.name}
                      interactive
                      className="group flex flex-col justify-between p-5 sm:p-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="text-xl font-semibold tracking-tight text-[#09090B]">
                              <Link href={proj.caseStudyHref} className="hover:opacity-75">
                                {proj.name}
                              </Link>
                            </h3>
                            <p className="mt-0.5 text-sm text-[#524B4B]">{proj.subtitle}</p>
                          </div>

                          {proj.repoUrl ? (
                            <a
                              href={proj.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="ed-btn-secondary !min-h-8 !px-2.5 !py-1 !text-xs"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <Badge tone="warn">
                              <Lock className="h-3 w-3" aria-hidden="true" />
                              <span>Private POS</span>
                            </Badge>
                          )}
                        </div>

                        {meta && (
                          <div className="mt-4 grid grid-cols-3 gap-2">
                            {meta.stats.map((st) => (
                              <div
                                key={st.label}
                                className="rounded-xl border border-black/[0.07] bg-[#FAF8F7] px-2.5 py-2"
                              >
                                <p className="font-sans text-sm font-semibold text-[#09090B] sm:text-base">
                                  {st.value}
                                </p>
                                <p className="mt-0.5 text-[11px] leading-tight text-[#575050]">
                                  {st.label}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.08] pt-3.5">
                        <span className="font-mono text-xs text-[#524B4B]">
                          {proj.stack}
                        </span>
                        <Link
                          href={proj.caseStudyHref}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-[#09090B] transition-opacity group-hover:text-[#C2410C]"
                        >
                          <span>Full details</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </Link>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* 3. Education, Leadership & Certifications — Compact Side-by-Side Grid */}
            <section
              data-reveal-scope
              aria-label="Education, Leadership, and Certifications"
              className="grid grid-cols-1 gap-5 lg:grid-cols-12"
            >
              {/* Education & Leadership */}
              <div className="space-y-4 lg:col-span-7">
                <Card className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Education</span>
                  </div>
                  {resumeData.education.map((edu) => (
                    <div key={edu.institution} className="mt-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-lg font-semibold text-[#09090B]">
                          {edu.degree}
                        </h3>
                        <span className="font-mono text-xs font-medium text-[#524B4B]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#383230]">
                        {edu.institution} · {edu.location}
                      </p>
                    </div>
                  ))}

                  <div className="mt-6 border-t border-black/[0.08] pt-5">
                    <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                      Leadership &amp; Community
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {resumeData.leadership.map((item) => (
                        <div
                          key={item.organization}
                          className="rounded-xl border border-black/[0.07] bg-[#FAF8F7] p-3.5"
                        >
                          <p className="text-sm font-semibold text-[#09090B]">
                            {item.role}
                          </p>
                          <p className="mt-0.5 text-xs text-[#524B4B]">
                            {item.organization}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-[#6B6260]">
                            {item.period}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>

              {/* Certifications */}
              <div className="lg:col-span-5">
                <Card className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>Verified Certifications</span>
                    </div>

                    <div className="mt-3.5 space-y-2.5">
                      {resumeData.certifications.map((cert) => (
                        <div
                          key={cert.credentialId}
                          className="rounded-xl border border-black/[0.07] bg-[#FAF8F7] px-3.5 py-2.5"
                        >
                          <p className="text-sm font-semibold text-[#09090B]">
                            {cert.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#524B4B]">
                            {cert.issuer} · {cert.issued}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] break-all text-[#6B6260]">
                            ID: {cert.credentialId}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 border-t border-black/[0.08] pt-3.5 font-mono text-xs text-[#524B4B]">
                    <strong className="text-[#09090B]">Languages:</strong>{" "}
                    {resumeData.languages}
                  </p>
                </Card>
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
