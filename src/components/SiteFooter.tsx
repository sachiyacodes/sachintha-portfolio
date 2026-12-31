"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CopyEmail } from "@/components/CopyEmail";
import { projects } from "@/data/projects";
import { RESUME_PDF_PATH, resumeData } from "@/data/resume";

const NAME = Array.from("Sachintha", (letter, i) => ({ letter, id: `${letter}${i}` }));

const PAGES = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/work" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

const ELSEWHERE = [
  { label: "GitHub", href: resumeData.githubUrl },
  { label: "LinkedIn", href: resumeData.linkedinUrl },
  { label: "94X", href: "https://94x-site.94xglobal.workers.dev" },
];

const linkClass = "inline-block py-1 text-base font-medium underline-offset-4 hover:underline";

/* The name across the bottom: letters rise in one by one, then hop when the pointer touches them */
function JumpingName() {
  const reduced = useReducedMotion();
  return (
    <motion.p
      aria-hidden="true"
      initial={reduced ? false : "down"}
      whileInView="up"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.05 }}
      className="-mb-[0.13em] flex justify-between px-1 text-[17.6vw] sm:text-[19.4vw] leading-[0.95] font-semibold tracking-[-0.06em] select-none min-[1280px]:text-[258px]"
    >
      {NAME.map(({ letter, id }) => (
        <motion.span
          key={id}
          variants={{
            down: { y: "70%" },
            up: { y: 0, transition: { type: "spring", stiffness: 260, damping: 15 } },
          }}
          className="inline-block"
        >
          <motion.span
            whileHover={reduced ? undefined : { y: "-9%", rotate: -4 }}
            transition={{ type: "spring", stiffness: 520, damping: 9 }}
            className="inline-block"
          >
            {letter}
          </motion.span>
        </motion.span>
      ))}
    </motion.p>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  const onContact = usePathname() === "/contact";

  return (
    <footer id={home ? "contact-cta" : undefined} className="px-3 pt-4 pb-3 sm:px-6 sm:pb-6">
      <div className="mx-auto w-full max-w-[1280px] overflow-hidden rounded-[28px] bg-[#F2792B] text-[#09090B]">
        {!onContact && (
          <div data-reveal-scope className="px-6 pt-12 sm:px-10 sm:pt-20">
            <h2
              data-reveal-lines
              className="max-w-4xl text-[2.75rem] leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-7xl lg:text-[6rem]"
            >
              Let&apos;s build something useful.
            </h2>
            <p data-reveal-block className="mt-6 max-w-md text-lg leading-relaxed">
              I&apos;m open to internships, collaborations and new projects.
            </p>
            <div data-reveal-pop className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                data-magnetic
                className="inline-flex min-h-14 items-center rounded-2xl bg-[#09090B] px-7 text-base font-semibold text-white transition-colors hover:bg-[#2B2422]"
              >
                Write to me
              </Link>
              <a
                href={RESUME_PDF_PATH}
                download="Sachintha-Wijekoon-Resume.pdf"
                data-magnetic
                className="inline-flex min-h-14 items-center rounded-2xl bg-white px-7 text-base font-semibold transition-colors hover:bg-[#FFF1E0]"
              >
                Download résumé
              </a>
            </div>
          </div>
        )}

        <div className={`grid gap-10 px-6 sm:px-10 lg:grid-cols-[1fr_auto] lg:gap-20 ${onContact ? "pt-12 sm:pt-16" : "pt-16 sm:pt-24"}`}>
          <div>
            <a href={`mailto:${resumeData.email}`} className="text-xl font-semibold tracking-[-0.02em] underline-offset-4 hover:underline sm:text-2xl">
              {resumeData.email}
            </a>
            <div className="mt-3">
              <CopyEmail className="bg-black/10 hover:bg-black/20" />
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-[auto_auto_auto_auto] sm:gap-x-14">
            <ul className="col-span-2 grid grid-flow-col grid-rows-5 content-start gap-x-10 sm:gap-x-14">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className={linkClass}>
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
            <ul>
              {PAGES.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={linkClass}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul>
              {ELSEWHERE.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="px-6 pt-14 text-sm font-medium sm:px-10 sm:pt-20">© 2026 Sachintha Wijekoon. Made in Kandy, Sri Lanka.</p>
        <div className="overflow-hidden px-4 pt-6 sm:px-8">
          <JumpingName />
        </div>
      </div>
    </footer>
  );
}
