"use client";

import { ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandSignature } from "@/components/BrandSignature";
import { RESUME_PDF_PATH } from "@/data/resume";

/*
 * [SRC-VERIFIED] Warm Moving Red-Orange-Yellow-Cream Atmospheric Pre-Footer & Interlocking White Footer Panels
 * (Ref 70.0s–75.0s):
 * - Seamless warm atmospheric background canvas with slow GPU .warm-light-orb drift (paused off-screen)
 * - Left black display heading + right supporting paragraph + paired merged black Contact & Résumé PDF buttons
 * - Two large interlocking sculpted white panels (.footer-brand-panel & .footer-legal-panel with clip-path: shape(...)
 *   progressive enhancement and clean rounded-3xl fallback)
 */

export function SiteFooter({ home = false }: { home?: boolean }) {
  const footerRef = useRef<HTMLElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsPaused(!entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      id={home ? "contact-cta" : undefined}
      className={`relative overflow-hidden px-3 pt-4 pb-6 sm:px-6 sm:pb-8 ${
        isPaused ? "is-paused" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {/* Large Rounded Warm Atmospheric Gradient Stage */}
        <div
          className="relative overflow-hidden rounded-[28px] border border-black/[0.08] p-5 shadow-[0_28px_80px_-32px_rgba(124,45,18,0.3)] sm:p-8 lg:p-10"
          style={{
            background:
              "linear-gradient(128deg, #DC4C18 0%, #F2741F 34%, #F9B861 70%, #FBF1E3 100%)",
          }}
        >
          {/* Slow Moving GPU Atmospheric Gradient Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className="warm-light-orb absolute -top-28 -left-20 h-[520px] w-[580px] rounded-full opacity-85 blur-3xl"
              style={{
                animationDuration: "9.8s",
                background:
                  "radial-gradient(circle, rgba(220,58,18,0.82) 0%, rgba(244,114,22,0.4) 55%, rgba(244,114,22,0) 78%)",
              }}
            />
            <div
              className="warm-light-orb absolute top-10 right-[-8%] h-[480px] w-[560px] rounded-full opacity-90 blur-3xl"
              style={{
                animationDelay: "-4.1s",
                animationDuration: "10.6s",
                background:
                  "radial-gradient(circle, rgba(254,244,226,0.94) 0%, rgba(252,198,124,0.52) 54%, rgba(252,198,124,0) 80%)",
              }}
            />
          </div>

          {/* Pre-Footer Editorial CTA Header */}
          <div
            data-reveal-scope
            className="relative z-10 mb-8 grid grid-cols-1 gap-6 px-2 pt-4 pb-4 lg:mb-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-4 lg:pt-8"
          >
            <div>
              <span className="id-tag-clipped inline-flex items-center border border-[#09090B]/30 bg-white/45 px-3 py-1 font-mono text-xs font-medium tracking-[0.12em] text-[#09090B] uppercase backdrop-blur-xs">
                AVAILABLE FOR ROLES &amp; PROJECTS
              </span>
              <h2
                data-reveal-lines
                className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.035em] text-[#09090B] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.05]"
              >
                Let&apos;s build something useful.
              </h2>
            </div>

            <div className="lg:pl-8">
              <p className="max-w-md text-base leading-relaxed text-[#1E1917]">
                Open to internships, collaborations, and project enquiries.
              </p>

              {/* Paired Slanted Merge Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center">
                  <Link
                    href="/contact"
                    className="merge-btn-left group inline-flex min-h-11 items-center gap-2 bg-[#09090B] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#262626] active:scale-[0.985]"
                  >
                    <span>Contact Me</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>
                  <a
                    href={RESUME_PDF_PATH}
                    download="Sachintha-Wijekoon-Resume.pdf"
                    className="merge-btn-right inline-flex min-h-11 items-center gap-1.5 bg-white/90 px-4 py-2.5 text-sm font-semibold text-[#09090B] transition-colors duration-200 hover:bg-white active:scale-[0.985]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Résumé PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Two Large Interlocking Sculpted White Footer Panels */}
          <div className="relative z-10 grid grid-cols-1 gap-4 lg:grid-cols-[0.92fr_1.08fr]">
            {/* Left Sculpted White Brand Panel */}
            <div className="footer-brand-panel flex flex-col justify-between bg-white p-6 text-[#09090B] shadow-xs sm:p-8">
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center text-[#09090B]"
                >
                  <BrandSignature />
                </Link>

                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#524B4B]">
                  Data Science &amp; Business Analytics undergraduate at KDU (entering
                  3rd year) and Founder of{" "}
                  <a
                    href="https://94x-site.94xglobal.workers.dev"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#09090B] underline decoration-black/25 underline-offset-4 transition-opacity hover:opacity-70"
                  >
                    94X ↗
                  </a>
                  .
                </p>
              </div>

              <div className="mt-8 border-t border-black/[0.08] pt-5">
                <p className="font-mono text-xs tracking-[0.08em] text-[#524B4B] uppercase">
                  DIRECT EMAIL
                </p>
                <a
                  href="mailto:sachiyaonyt@gmail.com"
                  className="mt-1 inline-block font-mono text-sm font-semibold text-[#09090B] transition-opacity duration-180 hover:opacity-70"
                >
                  sachiyaonyt@gmail.com
                </a>
                <p className="mt-3 text-xs text-[#6B6260]">
                  © 2026 Sachintha Wijekoon · Kandy, Sri Lanka
                </p>
              </div>
            </div>

            {/* Right Sculpted White Navigation & Case-Study Index Panel */}
            <div className="footer-legal-panel flex flex-col justify-between bg-white p-6 text-[#09090B] shadow-xs sm:p-8">
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#6B6260] uppercase">
                    Case Studies
                  </p>
                  <ul className="mt-3 space-y-2 text-sm font-medium">
                    <li>
                      <Link
                        href="/work/94x"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        94X (Founder)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/work/touchline"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        Touchline (ML)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/work/retailpulse"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        RetailPulse (SQL)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/work/ud-camera"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        UD Camera (POS)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/work/commercelab"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        CommerceLab (GA4)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/work/landrop"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        LanDrop (C# LAN)
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#6B6260] uppercase">
                    Navigation
                  </p>
                  <ul className="mt-3 space-y-2 text-sm font-medium">
                    <li>
                      <Link
                        href="/"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        Overview
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/work"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        Project Index
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/resume"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        1-Page Résumé
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/contact"
                        className="transition-opacity duration-180 hover:opacity-65"
                      >
                        Contact Form
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#6B6260] uppercase">
                    Profiles
                  </p>
                  <ul className="mt-3 space-y-2 text-sm font-medium">
                    <li>
                      <a
                        href="https://94x-site.94xglobal.workers.dev"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-opacity duration-180 hover:opacity-65"
                      >
                        <span>94X Agency</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/sachiyacodes"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-opacity duration-180 hover:opacity-65"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.linkedin.com/in/sachinthawijekoon/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-opacity duration-180 hover:opacity-65"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={RESUME_PDF_PATH}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition-opacity duration-180 hover:opacity-65"
                      >
                        <span>ATS PDF</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.08] pt-5 font-mono text-xs text-[#6B6260]">
                <span>COMMIT-PINNED EVIDENCE</span>
                <span>ZERO FABRICATED METRICS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
