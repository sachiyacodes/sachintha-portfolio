import { ArrowUpRight, Download, Mail } from "lucide-react";
import Link from "next/link";
import { CopyCodeButton } from "@/components/CaseStudyInteractive";
import { RESUME_PDF_PATH } from "@/data/resume";

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer
      id={home ? "contact" : undefined}
      className="border-t border-white/[0.08] bg-bg"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-20">
        {home && (
          <div className="mb-12 rounded-2xl border border-white/[0.09] bg-surface p-6 sm:p-8 md:p-10">
            <p className="font-mono text-sm tracking-wider text-emerald-400 uppercase">
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Want to talk through a project, dataset, or role?
            </h2>
            <p className="mt-2 max-w-xl text-base text-text-muted">
              Reach out directly by email or inspect my source repositories and commit-pinned evaluation reports on GitHub.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="mailto:sachiyaonyt@gmail.com"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-text px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-zinc-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>sachiyaonyt@gmail.com</span>
              </a>
              <CopyCodeButton code="sachiyaonyt@gmail.com" label="Copy email" />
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
              <a
                href={RESUME_PDF_PATH}
                download="Sachintha-Wijekoon-Resume.pdf"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/14 bg-surface-2 px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-white/28"
              >
                <Download className="h-4 w-4 text-text-muted" aria-hidden="true" />
                <span>Résumé PDF</span>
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
