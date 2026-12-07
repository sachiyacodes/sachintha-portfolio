"use client";

import Link from "next/link";
import { projects } from "@/data/projects";

/*
 * Light Interactive Case-Study Rows (Ref 60.0s–66.0s):
 * Exiting [data-theme-dark] cross-fades the page smoothly (550ms) to warm alabaster (#F5F3F2).
 * Renders all 6 portfolio case studies with honest provenance badges (Real data, Synthetic data,
 * Private, Prerelease, Group project), left hexagonal icon container, crisp dark title, concise
 * summary, and right [->] square that darkens and smoothly expands its paired merged [->][Open]
 * action pill on hover without shifting row height.
 */

function RowHexIcon({ index }: { index: number }) {
  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/[0.1] bg-white/80 text-[#09090B] transition-colors duration-200 group-hover:border-[#EA580C]/45 group-hover:bg-[#FFF5EC]">
      <svg aria-hidden="true" viewBox="0 0 28 28" className="h-6 w-6">
        <polygon
          points="14,2.5 24,8.2 24,19.8 14,25.5 4,19.8 4,8.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
        />
        {index === 0 && (
          <circle cx="14" cy="14" r="3.5" fill="#EA580C" />
        )}
        {index === 1 && (
          <path
            d="M8.5 16.5 L12 12.5 L15.5 14.5 L19.5 10"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
        {index === 2 && (
          <rect
            x="10"
            y="10"
            width="8"
            height="8"
            rx="1.5"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.6"
          />
        )}
        {index === 3 && (
          <polygon
            points="9,10 19,10 16,18 12,18"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.5"
          />
        )}
        {index === 4 && (
          <path
            d="M9 12 H19 M9 16 H19"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
        {index === 5 && (
          <polygon
            points="14,8.5 19,14 14,19.5 9,14"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.5"
          />
        )}
      </svg>
    </div>
  );
}

export function CapabilityRows() {
  return (
    <section
      id="projects"
      aria-labelledby="case-study-rows-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        {/* Two-Tone Section Header */}
        <div
          data-reveal-scope
          className="mb-12 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p
              data-reveal-block
              className="font-mono text-xs font-medium tracking-[0.14em] text-[#C2410C] uppercase"
            >
              CASE STUDIES &amp; PROVENANCE
            </p>
            <h2
              id="case-study-rows-heading"
              data-reveal-lines
              className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] sm:text-[2.65rem] sm:leading-[1.08]"
              style={{ color: "var(--theme-text)" }}
            >
              Six systems with explicit scope.{" "}
              <span style={{ color: "var(--theme-heading-accent)" }}>
                Inspect every dataset, commit, and honest boundary.
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex h-10 w-fit items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors duration-200 hover:bg-white/75"
            style={{
              borderColor: "var(--theme-border)",
              color: "var(--theme-text)",
            }}
          >
            <span>Filter &amp; Search Index</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Hairline-Divided Interactive Rows (Locked row height, smooth merged [->][Open] hover) */}
        <div
          data-reveal-scope
          className="divide-y border-y"
          style={{ borderColor: "var(--theme-border)" }}
        >
          {projects.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              data-reveal-block
              className="group relative flex flex-col gap-4 px-3 py-6 transition-colors duration-240 hover:bg-white/70 focus-visible:bg-white/70 sm:px-5 lg:grid lg:grid-cols-[auto_290px_1fr_auto] lg:items-center lg:gap-7"
              style={{ borderColor: "var(--theme-border)" }}
            >
              {/* Left Hexagonal Icon + Number */}
              <div className="flex items-center gap-4">
                <RowHexIcon index={idx} />
                <span
                  className="font-mono text-xs font-medium tracking-[0.12em] lg:hidden"
                  style={{ color: "var(--theme-muted)" }}
                >
                  {project.number} · {project.category.toUpperCase()}
                </span>
              </div>

              {/* Project Title + Explicit Provenance Badges */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="hidden font-mono text-xs font-medium lg:inline"
                    style={{ color: "var(--theme-muted)" }}
                  >
                    {project.number}
                  </span>
                  <h3
                    className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
                    style={{ color: "var(--theme-text)" }}
                  >
                    {project.title}
                  </h3>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {project.badges.map((badge) => {
                    const pillClass =
                      badge.tone === "success"
                        ? "border-emerald-700/30 bg-emerald-500/12 text-emerald-950"
                        : badge.tone === "warn"
                          ? "border-amber-700/35 bg-amber-500/14 text-amber-950"
                          : "border-black/15 bg-black/[0.05] text-[#272220]";
                    return (
                      <span
                        key={`${project.slug}-${badge.label}`}
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.04em] ${pillClass}`}
                      >
                        {badge.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Concise Summary + Primary Verified Stat */}
              <div className="max-w-2xl">
                <p
                  className="text-sm leading-relaxed sm:text-[0.95rem]"
                  style={{ color: "var(--theme-muted)" }}
                >
                  {project.summary}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#241E1C]">
                  {project.stats.slice(0, 2).map((st) => (
                    <span key={st.label}>
                      <strong className="font-semibold">{st.value}</strong>{" "}
                      <span style={{ color: "var(--theme-muted)" }}>{st.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Paired Merged [->][Open] Action Control (Ref 60s–66s, zero height shift) */}
              <div className="flex items-center justify-end">
                <div className="inline-flex h-10 items-center">
                  <span className="merge-btn-left inline-flex h-10 w-11 items-center justify-center border border-black/12 bg-[#ECE8E6] text-sm font-semibold text-[#09090B] transition-colors duration-240 group-hover:border-[#09090B] group-hover:bg-[#09090B] group-hover:text-white group-focus-visible:border-[#09090B] group-focus-visible:bg-[#09090B] group-focus-visible:text-white">
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-240 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                  <span className="row-merge-reveal merge-btn-right inline-flex h-10 max-w-0 items-center overflow-hidden bg-[#09090B] font-sans text-xs font-semibold tracking-wide text-white opacity-0 transition-all duration-240 group-hover:max-w-[84px] group-hover:pr-4 group-hover:opacity-100 group-focus-visible:max-w-[84px] group-focus-visible:pr-4 group-focus-visible:opacity-100">
                    Open
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
