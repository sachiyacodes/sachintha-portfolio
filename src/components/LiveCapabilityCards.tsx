"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/*
 * Three Live-Animated Preview Cards on Black (Ref 54.0s–57.5s):
 * 1. Out-of-Time ML (Graph Intelligence style): warm orange polygonal Voronoi network with shifting highlighted region & clipped mono tags
 * 2. Reproducible SQL & BI (Profile Intelligence style): layered white floating record card over warm amber gradient with hexagonal icon & refreshing metric rows
 * 3. Transactional Software (Match Intelligence style): warm cream/orange horizontal polygon facets shifting smoothly around a central dark verification capsule
 *
 * De-synced loop cycles: 5.6s / 6.4s / 7.2s, paused in place via IntersectionObserver off-screen.
 */

export function LiveCapabilityCards() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsPaused(!entry.isIntersecting);
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      aria-labelledby="capabilities-heading"
      className={`py-20 sm:py-28 ${isPaused ? "is-paused" : ""}`}
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        {/* Two-Tone Editorial Header */}
        <div
          data-reveal-scope
          className="mb-12 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p
              data-reveal-block
              className="font-mono text-xs font-medium tracking-[0.14em] text-[#C2410C] uppercase [.u-theme-dark_&]:text-[#FB923C]"
            >
              CORE CAPABILITIES
            </p>
            <h2
              id="capabilities-heading"
              data-reveal-lines
              className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] sm:text-[2.65rem] sm:leading-[1.08]"
              style={{ color: "var(--theme-text)" }}
            >
              Three disciplines.{" "}
              <span style={{ color: "var(--theme-heading-accent)" }}>
                One auditable workflow from raw data to software.
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex h-10 w-fit items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-opacity duration-200 hover:opacity-80"
            style={{
              borderColor: "var(--theme-border)",
              backgroundColor: "var(--theme-btn-sec-bg)",
              color: "var(--theme-btn-sec-text)",
            }}
          >
            <span>Browse All 6 Case Studies</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* 3 Horizontal Live-Animated Capability Cards */}
        <div
          data-reveal-scope
          className="grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {/* Card 1: Out-of-Time ML (Graph Intelligence polygonal Voronoi shift, 5.6s cycle) */}
          <Link
            href="/work/touchline"
            data-reveal-card
            className="live-cap-card group flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#09090D] p-3.5 transition-colors duration-300 hover:border-white/30"
          >
            <div className="live-cap-visual relative h-[232px] w-full overflow-hidden rounded-[16px] border border-black/10">
              {/* Warm shifting orange-amber Voronoi composition */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, #FDE8CC 0%, #FBB062 46%, #EA580C 100%)",
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 380 232"
                preserveAspectRatio="xMidYMid slice"
                className="relative z-10 h-full w-full"
              >
                {/* Shifting highlighted Voronoi facet 1 */}
                <polygon
                  points="130,0 258,0 226,98 112,86"
                  fill="#FFF7ED"
                  className="cap-loop-facet-a"
                />
                {/* Shifting highlighted Voronoi facet 2 */}
                <polygon
                  points="226,98 380,68 380,178 246,184"
                  fill="#FB923C"
                  className="cap-loop-facet-b"
                />
                {/* Crisp white Voronoi mesh lines */}
                <path
                  d="M130 0 L112 86 L0 112 M112 86 L226 98 L258 0 M226 98 L246 184 L154 232 M226 98 L380 68 M246 184 L380 178 M112 86 L154 232"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                />
                <circle cx="112" cy="86" r="3" fill="#FFFFFF" />
                <circle cx="226" cy="98" r="3.5" fill="#09090B" />
                <circle cx="246" cy="184" r="3" fill="#FFFFFF" />
              </svg>

              {/* Floating clipped mono badges */}
              <div
                aria-hidden="true"
                className="cap-loop-pill-a absolute top-4 left-4 z-20"
              >
                <span className="id-tag-clipped inline-flex items-center border border-[#09090B]/35 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.09em] text-[#09090B] uppercase shadow-xs">
                  WALK-FORWARD · 7 SEASONS
                </span>
              </div>
              <div
                aria-hidden="true"
                className="cap-loop-pill-b absolute right-4 bottom-4 z-20"
              >
                <span className="id-tag-clipped inline-flex items-center border border-[#09090B] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.09em] text-white uppercase">
                  ECE 0.0237 · LOCKED GATE
                </span>
              </div>
            </div>

            <div className="px-2 pt-5 pb-2">
              <p className="font-mono text-xs tracking-[0.11em] text-[#FB923C] uppercase">
                01 · PROBABILISTIC ML
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                Out-of-Time Model Evaluation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Monthly walk-forward refits across 6,080 EPL fixtures with frozen
                prior-season calibration and pre-registered confirmation gates.
              </p>
            </div>
          </Link>

          {/* Card 2: Reproducible SQL & BI (Profile Intelligence floating white record card, 6.4s cycle) */}
          <Link
            href="/work/retailpulse"
            data-reveal-card
            className="live-cap-card group flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#09090D] p-3.5 transition-colors duration-300 hover:border-white/30"
          >
            <div className="live-cap-visual relative flex h-[232px] w-full items-center justify-center overflow-hidden rounded-[16px] border border-black/10 p-4">
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(150deg, #FEF3E2 0%, #FCD29F 50%, #F48024 100%)",
                }}
              />
              {/* Back Ghost Layer */}
              <div
                aria-hidden="true"
                className="cap-loop-stack-back absolute h-[150px] w-[82%] translate-y-2.5 rounded-2xl border border-black/10 bg-white/55 backdrop-blur-xs"
              />
              {/* Front Crisp White Record Card */}
              <div
                aria-hidden="true"
                className="cap-loop-stack-front relative z-10 w-[88%] rounded-2xl border border-black/[0.08] bg-white p-4 text-[#09090B] shadow-[0_18px_36px_-16px_rgba(124,45,18,0.35)]"
              >
                <div className="flex items-center justify-between border-b border-black/[0.08] pb-2.5">
                  <div className="flex items-center gap-2">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[#EA580C]">
                      <polygon
                        points="12,2 21,7 21,17 12,22 3,17 3,7"
                        fill="rgba(234,88,12,0.12)"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                    </svg>
                    <span className="font-mono text-[11px] font-semibold tracking-wider uppercase">
                      STAR SCHEMA · 14 VIEWS
                    </span>
                  </div>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                    VERIFIED
                  </span>
                </div>

                <div className="mt-3 space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#575050]">UCI RECONCILED</span>
                    <span className="font-semibold text-[#09090B]">522,504 ROWS</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE9E7]">
                    <div className="cap-loop-bar h-full rounded-full bg-[#EA580C]" />
                  </div>
                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-[#575050]">14-DAY HOLDOUT WAPE</span>
                    <span className="font-semibold text-[#09090B]">32.07%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-2 pt-5 pb-2">
              <p className="font-mono text-xs tracking-[0.11em] text-[#FB923C] uppercase">
                02 · WAREHOUSE &amp; FORECASTING
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                Reproducible SQL &amp; Analytics
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Single-contract Python &amp; PostgreSQL pipelines with SHA-256 manifests,
                exact Decimal reconciliation, and untouched temporal holdouts.
              </p>
            </div>
          </Link>

          {/* Card 3: Transactional Software (Match Intelligence warm facets + central dark capsule, 7.2s cycle) */}
          <Link
            href="/work/ud-camera"
            data-reveal-card
            className="live-cap-card group flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#09090D] p-3.5 transition-colors duration-300 hover:border-white/30"
          >
            <div className="live-cap-visual relative flex h-[232px] w-full items-center justify-center overflow-hidden rounded-[16px] border border-black/10">
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(125deg, #FFF5E9 0%, #FBC993 48%, #EA580C 100%)",
                }}
              />
              {/* Horizontal shifting polygon bands */}
              <svg
                aria-hidden="true"
                viewBox="0 0 380 232"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <polygon
                  points="0,36 172,58 380,26 380,96 196,114 0,92"
                  fill="rgba(255,255,255,0.44)"
                  className="cap-loop-band-a"
                />
                <polygon
                  points="0,144 186,124 380,148 380,204 176,188 0,206"
                  fill="rgba(234,88,12,0.34)"
                  className="cap-loop-band-b"
                />
                <path
                  d="M0 92 L196 114 L380 96 M0 144 L186 124 L380 148 M190 0 L190 232"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                />
              </svg>

              {/* Central Dark Verification Capsule */}
              <div
                aria-hidden="true"
                className="cap-loop-capsule relative z-10 flex items-center gap-3 rounded-2xl border border-black/15 bg-[#09090B] px-4 py-3 text-white shadow-[0_20px_38px_-14px_rgba(9,9,11,0.55)]"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#EA580C] font-mono text-xs font-bold text-[#09090B]">
                  TX
                </span>
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-white uppercase">
                    FOR UPDATE · FIFO LOCK
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-[#FDBA74] uppercase">
                    IMMUTABLE SQL TRIGGERS
                  </p>
                </div>
              </div>
            </div>

            <div className="px-2 pt-5 pb-2">
              <p className="font-mono text-xs tracking-[0.11em] text-[#FB923C] uppercase">
                03 · TRANSACTIONAL SYSTEMS
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                Deadlock-Safe Web &amp; Desktop Apps
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Sorted row-lock retail POS checkouts, append-only PL/pgSQL audit triggers,
                and bounded-memory C# / .NET 10 LAN file streaming.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
