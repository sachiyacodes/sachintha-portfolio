import { ArrowUpRight, Download, Mail } from "lucide-react";
import Link from "next/link";
import { CopyCodeButton } from "@/components/CaseStudyInteractive";
import { RESUME_PDF_PATH } from "@/data/resume";

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer
      id={home ? "contact" : undefined}
      className="relative overflow-hidden border-t border-white/[0.08] bg-black"
    >
      {/* Identia-inspired warm amber-to-crimson horizon glow */}
      {home && (
        <div
          className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[360px] max-w-[980px] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.25) 0%, rgba(220,38,38,0.12) 48%, rgba(0,0,0,0) 76%)",
          }}
          aria-hidden="true"
        />
      )}

      <div className="relative mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-20">
        {home && (
          <div className="mb-12 rounded-[26px] border border-white/[0.12] bg-[#09090C]/90 p-6 shadow-[0_28px_80px_-28px_rgba(245,158,11,0.22)] backdrop-blur-md sm:p-8 md:p-12">
            <p className="inline-flex items-center gap-2 font-mono text-sm tracking-wider text-amber-300 uppercase">
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-amber-400" aria-hidden="true" />
              <span>Contact</span>
            </p>
            <h2 className="mt-2.5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Proof that holds up.{" "}
              <span className="text-zinc-400">
                Let&apos;s talk through a project, dataset, or role.
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-base text-text-muted">
              Reach out directly by email, grab the 1-page ATS résumé PDF, or inspect my
              source repositories and evaluation reports on GitHub.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="mailto:sachiyaonyt@gmail.com"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black shadow-[0_0_24px_-6px_rgba(255,255,255,0.45)] transition-all hover:bg-amber-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>sachiyaonyt@gmail.com</span>
              </a>
              <CopyCodeButton code="sachiyaonyt@gmail.com" label="Copy email" />
              <a
                href={RESUME_PDF_PATH}
                download="Sachintha-Wijekoon-Resume.pdf"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-sm font-medium text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-400/20"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Résumé PDF</span>
              </a>
              <a
                href="https://github.com/sachiyacodes"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/14 bg-surface-2 px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-white/28"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/sachinthawijekoon/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/14 bg-surface-2 px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-white/28"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 text-sm text-text-muted sm:flex-row sm:items-center">
          <p>© 2026 Sachintha Wijekoon · Kandy, Sri Lanka</p>
          <div className="flex flex-wrap items-center gap-5">
            {!home && (
              <Link href="/" className="transition-colors hover:text-text">
                Home
              </Link>
            )}
            <Link href="/work" className="transition-colors hover:text-text">
              All projects
            </Link>
            <Link href="/resume" className="transition-colors hover:text-text">
              Résumé
            </Link>
            <a
              href="https://github.com/sachiyacodes"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-text"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sachinthawijekoon/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-text"
            >
              LinkedIn
            </a>
            <a
              href="mailto:sachiyaonyt@gmail.com"
              className="transition-colors hover:text-text"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
