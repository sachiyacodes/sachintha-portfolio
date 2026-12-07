import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CopyCodeButton } from "@/components/CaseStudyInteractive";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Badge, Card, Chip } from "@/components/ui/primitives";
import { RESUME_PDF_PATH, resumeData } from "@/data/resume";

const hasSiteUrl = Boolean(process.env.SITE_URL);

export const metadata: Metadata = {
  title: "Résumé — Sachintha Wijekoon",
  description:
    "Résumé for Sachintha Wijekoon — Data Science & Business Analytics undergraduate at KDU and Founder of 94X.",
  alternates: hasSiteUrl ? { canonical: "/resume" } : undefined,
  openGraph: {
    title: "Résumé — Sachintha Wijekoon",
    description:
      "Data Science & Business Analytics undergraduate at KDU and Founder of 94X.",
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
          {/* Minimal Warm Moving-Gradient Header — Just Name, Links & 1-Page PDF */}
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
              <div>
                <span
                  data-reveal-block
                  className="id-tag-clipped inline-flex items-center border border-[#09090B]/30 bg-white/45 px-3 py-1 font-mono text-xs font-medium tracking-[0.12em] text-[#09090B] uppercase backdrop-blur-xs"
                >
                  RÉSUMÉ · {resumeData.location.toUpperCase()}
                </span>

                <h1
                  data-reveal-lines
                  className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#09090B] sm:text-5xl"
                >
                  {resumeData.name}
                </h1>
                <p
                  data-reveal-lines
                  className="mt-2 text-base font-medium text-[#241E1C] sm:text-lg"
                >
                  BSc (Hons) Data Science &amp; Business Analytics at KDU (entering 3rd year)
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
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
                  <a
                    href="https://94x-site.94xglobal.workers.dev"
                    target="_blank"
                    rel="noreferrer"
                    className="ed-btn-secondary !min-h-9 !border-black/15 !bg-white/70 !px-3 !text-xs !font-semibold !text-[#09090B] hover:!bg-white"
                  >
                    <span>94X Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={RESUME_PDF_PATH}
                  download="Sachintha-Wijekoon-Resume.pdf"
                  className="ed-btn-primary !min-h-11 !bg-[#09090B] !px-5 !text-white hover:!bg-[#262626]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noreferrer"
                  className="ed-btn-secondary !min-h-11 !border-black/20 !bg-white/80 !px-4 !font-semibold !text-[#09090B] hover:!bg-white"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Full 1-Page PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </header>

          {/* Clean, Airy Snapshot — Zero Paragraph Walls */}
          <div className="mx-auto max-w-[1240px] space-y-10">
            {/* 1. Experience + Education Side-by-Side */}
            <section
              data-reveal-scope
              aria-label="Experience and Education"
              className="grid grid-cols-1 gap-4 lg:grid-cols-2"
            >
              {resumeData.experience.map((exp) => (
                <Card
                  key={exp.organization}
                  interactive
                  className="flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                        EXPERIENCE
                      </span>
                      <span className="font-mono text-xs text-[#6B6260]">
                        {exp.period}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <h2 className="text-2xl font-semibold tracking-tight text-[#09090B]">
                        {exp.organization}
                      </h2>
                      <Badge tone="success">{exp.role}</Badge>
                    </div>

                    <p className="mt-2 text-sm text-[#524B4B]">
                      94X Tech · 94X Live · 94X Social — AI-assisted web, CRM &amp; media builds.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.07] pt-4">
                    <span className="font-mono text-xs text-[#6B6260]">
                      {exp.stack}
                    </span>
                    <div className="flex items-center gap-2">
                      {exp.liveUrl && (
                        <a
                          href={exp.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="ed-btn-secondary !min-h-8 !px-3 !text-xs"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <Link
                        href={exp.caseStudyHref}
                        className="ed-btn-primary !min-h-8 !px-3 !text-xs"
                      >
                        <span>Details →</span>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}

              <Card className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                      EDUCATION
                    </span>
                    <span className="font-mono text-xs text-[#6B6260]">
                      {resumeData.education[0].period}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#09090B] sm:text-2xl">
                    {resumeData.education[0].degree}
                  </h2>
                  <p className="mt-1 text-sm text-[#524B4B]">
                    {resumeData.education[0].institution}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-[#6B6260]">
                    {resumeData.education[0].detail}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.07] pt-4 font-mono text-xs text-[#524B4B]">
                  <span>St. Sylvester&apos;s College, Kandy (A/L Maths · ICT)</span>
                  <span>2023</span>
                </div>
              </Card>
            </section>

            {/* 2. Core Skills & AI-Assisted Workflow */}
            <section data-reveal-scope aria-labelledby="resume-skills-heading">
              <h2
                id="resume-skills-heading"
                className="mb-4 text-lg font-semibold tracking-[-0.015em] text-[#09090B]"
              >
                Skills &amp; Tools
              </h2>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {resumeData.skillGroups.map((group) => (
                  <Card key={group.category} data-reveal-card className="p-4">
                    <h3 className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                      {group.category}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <Chip key={skill}>{skill}</Chip>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* 3. Projects — One-Line Links to Separate Full-Detail Case Study Pages */}
            <section data-reveal-scope aria-labelledby="resume-projects-heading">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2
                  id="resume-projects-heading"
                  className="text-lg font-semibold tracking-[-0.015em] text-[#09090B]"
                >
                  Selected Projects
                </h2>
                <Link href="/work" className="ed-btn-secondary !min-h-9 !px-3.5 !text-xs">
                  <span>All 7 Projects →</span>
                </Link>
              </div>

              <div className="divide-y divide-black/[0.07] rounded-[22px] border border-black/[0.09] bg-white">
                {resumeData.projects.map((proj) => (
                  <Link
                    key={proj.name}
                    href={proj.caseStudyHref}
                    className="group flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors duration-200 first:rounded-t-[22px] last:rounded-b-[22px] hover:bg-[#FAF8F7]"
                  >
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="text-base font-semibold text-[#09090B]">
                        {proj.name}
                      </span>
                      <span className="text-sm text-[#524B4B]">
                        {proj.subtitle}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden font-mono text-xs text-[#6B6260] sm:inline">
                        {proj.stack}
                      </span>
                      {!proj.repoUrl && <Badge tone="warn">Private</Badge>}
                      <span className="font-sans text-xs font-semibold text-[#09090B] transition-transform duration-200 group-hover:translate-x-0.5">
                        Full details →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 4. Compact Leadership & Certifications Strip */}
            <section
              data-reveal-scope
              aria-label="Certifications and Leadership"
              className="grid grid-cols-1 gap-4 lg:grid-cols-2"
            >
              <Card className="p-5">
                <h2 className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                  Certifications
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {resumeData.certifications.map((c) => (
                    <li
                      key={c.credentialId}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <span className="font-medium text-[#09090B]">{c.name}</span>
                      <span className="font-mono text-xs text-[#6B6260]">
                        {c.issuer} · {c.issued}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-5">
                <h2 className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                  Leadership &amp; Clubs
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {resumeData.leadership.map((l) => (
                    <li
                      key={l.organization}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <span className="font-medium text-[#09090B]">
                        {l.organization}
                      </span>
                      <span className="font-mono text-xs text-[#6B6260]">
                        {l.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
