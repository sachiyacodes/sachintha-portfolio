import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { ResumeSheet } from "@/components/ResumeSheet";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkillsAndProjects } from "@/components/SkillsAndProjects";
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

const contactLink = "text-base font-semibold underline decoration-black/30 underline-offset-4 hover:decoration-black";

export default function ResumePage() {
  const [job] = resumeData.experience;
  const [degree, school] = resumeData.education;

  return (
    <PolarityMotionShell>
      <SiteHeader />

      <main id="main-content" className="overflow-x-clip px-3 pt-4 pb-20 text-[#09090B] sm:px-6 sm:pt-5 sm:pb-28">
        <div className="mx-auto w-full max-w-[1280px]">
          <header
            data-reveal-scope
            data-reveal-hero
            className="relative overflow-hidden rounded-[28px] bg-[#FBC98B] p-6 sm:p-10 lg:min-h-[460px] lg:p-14"
          >
            <div className="relative z-10 flex h-full max-w-[680px] flex-col lg:max-w-[500px] xl:max-w-[680px] justify-between gap-10 lg:min-h-[348px]">
              <div>
                <h1
                  data-reveal-lines
                  className="text-[2.75rem] leading-[0.98] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[4.75rem]"
                >
                  {resumeData.name}
                </h1>
                <p data-reveal-block className="mt-5 max-w-md text-lg leading-relaxed">
                  Data science undergraduate at KDU, going into my third year. Founder of 94X. Based in Kandy, Sri Lanka.
                </p>
              </div>
              <div>
                <div data-reveal-pop className="flex flex-wrap gap-3">
                  <a
                    href={RESUME_PDF_PATH}
                    download="Sachintha-Wijekoon-Resume.pdf"
                    data-magnetic
                    className="inline-flex min-h-14 items-center rounded-2xl bg-[#09090B] px-7 text-base font-semibold text-white transition-colors hover:bg-[#2B2422]"
                  >
                    Download PDF
                  </a>
                  <CopyEmail className="min-h-14 bg-white px-6 !text-base hover:bg-[#FFF1E0]" />
                </div>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <a href={resumeData.githubUrl} target="_blank" rel="noreferrer" className={contactLink}>
                    GitHub
                  </a>
                  <a href={resumeData.linkedinUrl} target="_blank" rel="noreferrer" className={contactLink}>
                    LinkedIn
                  </a>
                  <a href={RESUME_PDF_PATH} target="_blank" rel="noreferrer" className={`${contactLink} lg:hidden`}>
                    Open PDF
                  </a>
                </div>
              </div>
            </div>
            <div className="absolute top-14 right-16 hidden lg:block xl:right-24">
              <ResumeSheet />
            </div>
          </header>

          <div className="mx-auto max-w-[1200px] px-1 sm:px-4">
            <section
              data-reveal-scope
              aria-label="Experience and education"
              className="grid gap-12 pt-16 sm:pt-24 lg:grid-cols-2 lg:gap-16"
            >
              <div data-reveal-block>
                <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Work</h2>
                <div className="mt-6 border-t-2 border-[#09090B] pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                      {job.role}, {job.organization}
                    </h3>
                    <p className="text-base text-[#524B4B]">{job.period}</p>
                  </div>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-[#383230]">
                    I started an agency that builds software, runs live events and makes digital media. I also built its website,
                    client enquiry system and content system.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    <Link href={job.caseStudyHref} className={contactLink}>
                      Read the case study
                    </Link>
                    <a href={job.liveUrl} target="_blank" rel="noreferrer" className={contactLink}>
                      Visit 94X
                    </a>
                  </div>
                </div>
              </div>

              <div data-reveal-block>
                <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Study</h2>
                <div className="mt-6 border-t-2 border-[#09090B] pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">Data Science &amp; Business Analytics</h3>
                    <p className="text-base text-[#524B4B]">{degree.period}</p>
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-[#383230]">BSc (Hons), {degree.institution}</p>
                </div>
                <div className="mt-6 border-t border-black/15 pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">A/Levels in maths, physics and ICT</h3>
                    <p className="text-base text-[#524B4B]">{school.period}</p>
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-[#383230]">{school.institution}</p>
                </div>
              </div>
            </section>

            <section aria-label="Skills and projects" className="pt-20 sm:pt-28">
              <SkillsAndProjects />
            </section>

            <section
              data-reveal-scope
              aria-label="Leadership and certificates"
              className="grid gap-12 pt-20 sm:pt-28 lg:grid-cols-2 lg:gap-16"
            >
              <div data-reveal-block>
                <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Leadership</h2>
                <ul className="mt-6">
                  {resumeData.leadership.map((l) => (
                    <li key={l.organization} className="border-t border-black/10 py-4">
                      <h3 className="text-lg font-semibold tracking-[-0.015em]">{l.organization}</h3>
                      <p className="text-base text-[#524B4B]">{l.role}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal-block>
                <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Certificates</h2>
                <ul className="mt-6">
                  {resumeData.certifications.map((c) => (
                    <li key={c.credentialId} className="border-t border-black/10 py-4">
                      <h3 className="text-lg font-semibold tracking-[-0.015em]">{c.name}</h3>
                      <p className="text-base text-[#524B4B]">
                        {c.issuer}, {c.issued}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
