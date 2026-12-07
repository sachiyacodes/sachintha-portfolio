"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ensureLoaderPromise } from "@/components/motion/SessionPreloader";

export type CredibilityFact = {
  value: string;
  label: string;
  source: string;
};

const STACK_ITEMS = [
  "PYTHON",
  "POSTGRESQL 16",
  "BIGQUERY SQL",
  "SCIKIT-LEARN",
  "SCIPY / NUMPY",
  "TIME-SPLIT VALIDATION",
  "FASTAPI",
  "NEXT.JS 16",
  "TYPESCRIPT",
  "PRISMA 7",
  "DOCKER CI",
  "C# / .NET 10",
];

/*
 * Progressive white SVG Voronoi polygon rays (viewBox 0 0 1240 680).
 * Portrait sits right-of-centre (~x: 560..1190, head x: 755..1005, y: 115..445).
 * Rays fork around Sachintha's head & shoulders silhouette — NEVER slicing across his face!
 */
const VORONOI_RAYS: Array<{
  id: string;
  d: string;
  delayMs: number;
  durationMs: number;
}> = [
  // 1. Primary top vertical ray drops from top edge toward upper-centre fork
  {
    id: "ray-top-stem",
    d: "M 770 0 L 760 92",
    delayMs: 780,
    durationMs: 720,
  },
  // 2. Forks left and right around top of head crown
  {
    id: "ray-crown-left",
    d: "M 760 92 L 642 188 L 610 342",
    delayMs: 1220,
    durationMs: 860,
  },
  {
    id: "ray-crown-right",
    d: "M 760 92 L 1048 146 L 1132 308",
    delayMs: 1280,
    durationMs: 880,
  },
  // 3. Upper-right cell closure to top & right frame edges
  {
    id: "ray-top-right",
    d: "M 1048 146 L 1146 0",
    delayMs: 1650,
    durationMs: 740,
  },
  {
    id: "ray-right-mid",
    d: "M 1132 308 L 1240 264",
    delayMs: 1850,
    durationMs: 720,
  },
  // 4. Mid-left editorial diagonal framing left of portrait shoulder
  {
    id: "ray-mid-left",
    d: "M 642 188 L 492 142 L 430 0",
    delayMs: 1720,
    durationMs: 860,
  },
  {
    id: "ray-shoulder-left",
    d: "M 610 342 L 498 418 L 540 680",
    delayMs: 1960,
    durationMs: 920,
  },
  // 5. Lower-left polygon cell closure
  {
    id: "ray-left-bridge",
    d: "M 492 142 L 388 302 L 498 418",
    delayMs: 2220,
    durationMs: 900,
  },
  // 6. Right-shoulder cell closure to bottom-right edge
  {
    id: "ray-shoulder-right",
    d: "M 1132 308 L 1184 472 L 1240 520",
    delayMs: 2280,
    durationMs: 860,
  },
];

/* Clipped dark-outlined transparent identification tags anchored inside surrounding polygon cells */
const HERO_POLYGON_TAGS: Array<{
  id: string;
  label: string;
  leftPct: string;
  topPct: string;
  delayMs: number;
}> = [
  {
    id: "tag-fixtures",
    label: "6,080 EPL FIXTURES",
    leftPct: "51.5%",
    topPct: "9.8%",
    delayMs: 2050,
  },
  {
    id: "tag-kdu",
    label: "BSc DS & BA · KDU",
    leftPct: "85.2%",
    topPct: "10.8%",
    delayMs: 2180,
  },
  {
    id: "tag-rows",
    label: "522,504 UCI ROWS",
    leftPct: "44.5%",
    topPct: "52.5%",
    delayMs: 2520,
  },
  {
    id: "tag-loc",
    label: "KANDY · SRI LANKA",
    leftPct: "86.5%",
    topPct: "52.5%",
    delayMs: 2660,
  },
];

function AnimatedFactValue({ raw, active }: { raw: string; active: boolean }) {
  const numericTarget = Number.parseInt(raw.replace(/[^0-9]/g, ""), 10);
  const [display, setDisplay] = useState(raw);

  useEffect(() => {
    if (!active || Number.isNaN(numericTarget)) {
      setDisplay(raw);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(raw);
      return;
    }

    let raf = 0;
    const duration = 1250;
    const t0 = performance.now();

    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - (1 - p) ** 4;
      const current = Math.round(numericTarget * eased);
      setDisplay(current.toLocaleString("en-US"));
      if (p < 1) {
        raf = window.requestAnimationFrame(step);
      } else {
        setDisplay(raw);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [active, numericTarget, raw]);

  return <>{display}</>;
}

export function HeroVoronoiStage({ facts }: { facts: CredibilityFact[] }) {
  const stageRef = useRef<HTMLElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [voronoiReady, setVoronoiReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [statsActive, setStatsActive] = useState(false);

  // Trigger progressive Voronoi rays cleanly after SessionPreloader releases
  useEffect(() => {
    let alive = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVoronoiReady(true);
      setStatsActive(true);
      return;
    }

    ensureLoaderPromise().then(() => {
      if (!alive) return;
      window.requestAnimationFrame(() => {
        if (alive) setVoronoiReady(true);
      });
    });

    return () => {
      alive = false;
    };
  }, []);

  // Pause-in-place contract: freeze warm gradient, portrait drift, and stack marquee off-screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsPaused(!entry.isIntersecting);
      },
      { threshold: 0.04 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Trigger 4-column hairline stat roll-up once visible
  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={stageRef}
      aria-labelledby="hero-heading"
      className={`px-3 pt-3 pb-10 sm:px-6 sm:pt-4 sm:pb-14 ${isPaused ? "is-paused" : ""}`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {/* Full-Width Rounded Warm Atmospheric Hero Canvas */}
        <div
          data-reveal-scope
          data-reveal-hero
          className="relative min-h-[600px] overflow-hidden rounded-[26px] border border-black/[0.08] bg-[#F7DEC2] shadow-[0_28px_72px_-32px_rgba(124,45,18,0.28)] sm:min-h-[660px] lg:min-h-[690px]"
        >
          {/* Multi-Stop Continuously Shifting Cream / Peach / Golden-Amber / Orange Light Layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{
              background:
                "linear-gradient(122deg, #FBF4EA 0%, #FCE1C4 34%, #F9BC72 68%, #F48024 100%)",
            }}
          >
            <div
              className="warm-light-orb absolute -top-24 -right-16 h-[560px] w-[620px] rounded-full opacity-90 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(244,114,22,0.78) 0%, rgba(251,176,82,0.42) 52%, rgba(251,214,174,0) 76%)",
              }}
            />
            <div
              className="warm-light-orb absolute top-1/4 left-[28%] h-[460px] w-[520px] rounded-full opacity-80 blur-3xl"
              style={{
                animationDelay: "-3.6s",
                animationDuration: "10.4s",
                background:
                  "radial-gradient(circle, rgba(254,243,226,0.92) 0%, rgba(253,215,172,0.48) 54%, rgba(253,215,172,0) 78%)",
              }}
            />
            <div
              className="warm-light-orb absolute -bottom-28 right-[8%] h-[420px] w-[580px] rounded-full opacity-85 blur-3xl"
              style={{
                animationDelay: "-5.2s",
                animationDuration: "9.6s",
                background:
                  "radial-gradient(circle, rgba(234,88,12,0.72) 0%, rgba(249,158,64,0.36) 56%, rgba(249,158,64,0) 80%)",
              }}
            />
          </div>

          {/* Progressive Thin Crisp White Voronoi SVG Polygon Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1240 680"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
          >
            {VORONOI_RAYS.map((ray) => (
              <path
                key={ray.id}
                d={ray.d}
                fill="none"
                stroke="rgba(255, 255, 255, 0.88)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: voronoiReady ? 0 : 1,
                  transition: `stroke-dashoffset ${ray.durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${ray.delayMs}ms`,
                }}
              />
            ))}
            {/* Crisp white polygon vertex nodes */}
            {[
              [760, 92, 1300],
              [642, 188, 1750],
              [1048, 146, 1820],
              [610, 342, 2050],
              [1132, 308, 2120],
              [492, 142, 2240],
              [498, 418, 2450],
            ].map(([cx, cy, delay]) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r={2.5}
                fill="#FFFFFF"
                style={{
                  opacity: voronoiReady ? 0.95 : 0,
                  transition: `opacity 420ms ease ${delay}ms`,
                }}
              />
            ))}
          </svg>

          {/* Clipped Transparent Monospace Identification Tags Inside Polygon Cells (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
          >
            {HERO_POLYGON_TAGS.map((tag) => (
              <div
                key={tag.id}
                style={{
                  left: tag.leftPct,
                  top: tag.topPct,
                  opacity: voronoiReady ? 1 : 0,
                  transform: voronoiReady
                    ? "translate3d(-50%, -50%, 0) scale(1)"
                    : "translate3d(-50%, calc(-50% + 6px), 0) scale(0.96)",
                  transition: `opacity 480ms cubic-bezier(0.22, 1, 0.36, 1) ${tag.delayMs}ms, transform 540ms cubic-bezier(0.22, 1, 0.36, 1) ${tag.delayMs}ms`,
                }}
                className="absolute"
              >
                <span className="id-tag-clipped inline-flex items-center border border-[#09090B]/35 bg-white/30 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[#09090B] uppercase backdrop-blur-[2px]">
                  {tag.label}
                </span>
              </div>
            ))}
          </div>

          {/* Right-of-Centre Personal Studio Portrait (Zero Distortion, Warm Rim Integration) */}
          <div className="pointer-events-none relative z-15 mx-auto mt-6 flex w-full max-w-[440px] justify-center px-4 md:absolute md:right-[-1%] md:bottom-0 md:mt-0 md:w-[56%] md:max-w-[700px] md:px-0 lg:right-[1.5%] lg:w-[54%]">
            {/* Warm golden atmospheric rim halo behind shoulders and head */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 bottom-0 h-[86%] rounded-full opacity-85 blur-2xl"
              style={{
                background:
                  "radial-gradient(ellipse at 52% 46%, rgba(255,244,224,0.82) 0%, rgba(251,158,58,0.45) 54%, rgba(244,128,36,0) 78%)",
              }}
            />
            <div className="portrait-cinema-motion relative w-full">
              <Image
                src="/images/sachintha-portrait-cutout.png"
                alt="Portrait of Sachintha Wijekoon"
                width={1024}
                height={764}
                priority
                sizes="(max-width: 768px) 90vw, 680px"
                className="h-auto w-full object-contain object-bottom drop-shadow-[0_22px_42px_rgba(120,42,12,0.22)]"
                style={{
                  filter: "sepia(0.11) saturate(1.08) contrast(1.03)",
                }}
              />
            </div>
          </div>

          {/* Foreground Editorial Grid: Left Headline + Lower-Left Copy & CTA */}
          <div className="relative z-30 flex min-h-[380px] flex-col justify-between p-6 sm:p-10 md:min-h-[660px] lg:min-h-[690px] lg:p-14">
            <div className="max-w-[590px]">
              <div
                data-reveal-block
                className="mb-5 inline-flex items-center gap-2"
              >
                <span className="id-tag-clipped inline-flex items-center border border-[#09090B]/30 bg-white/45 px-3 py-1 font-mono text-xs font-medium tracking-[0.12em] text-[#09090B] uppercase backdrop-blur-xs">
                  DATA SCIENCE · ML · SOFTWARE
                </span>
              </div>

              <h1
                id="hero-heading"
                data-reveal-lines
                className="text-[2.25rem] leading-[1.04] font-semibold tracking-[-0.035em] text-[#09090B] sm:text-[3.1rem] lg:text-[3.85rem]"
              >
                Models audited out of time. Software built to hold up.
              </h1>
            </div>

            <div className="mt-8 max-w-[470px] md:mt-16">
              <p
                data-reveal-lines
                className="text-base leading-relaxed font-normal text-[#241E1C] sm:text-[1.0625rem]"
              >
                I&apos;m Sachintha Wijekoon — a Data Science &amp; Business Analytics
                undergraduate at KDU building leakage-safe ML evaluations, reproducible
                PostgreSQL &amp; BigQuery pipelines, and transactional software.
              </p>

              <div
                data-reveal-pop
                className="mt-6 flex flex-wrap items-center gap-2.5"
              >
                <Link
                  href="/contact"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#09090B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#262626] active:scale-[0.985]"
                >
                  <span>Contact Us</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
                <Link
                  href="/work"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#09090B]/20 bg-white/60 px-4 py-2.5 text-sm font-semibold text-[#09090B] backdrop-blur-xs transition-all duration-200 hover:border-[#09090B]/40 hover:bg-white/85 active:scale-[0.985]"
                >
                  <span>Explore 6 Case Studies</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Stack Continuous Editorial Strip (Ref 30s–33s) */}
        <div className="mt-7 overflow-hidden border-y py-3.5" style={{ borderColor: "var(--theme-border)" }}>
          <div className="flex w-max items-center">
            <div className="marquee-track flex items-center gap-8 pr-8">
              {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-3 font-mono text-xs font-medium tracking-[0.14em] uppercase"
                  style={{ color: "var(--theme-muted)" }}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rotate-45 bg-[#EA580C]"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Column Vertical-Hairline Metrics Grid (Ref 32s–35s) */}
        <div
          ref={statsRef}
          data-reveal-scope
          className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-0"
        >
          {facts.map((fact, idx) => (
            <div
              key={fact.label}
              data-reveal-block
              className={`flex flex-col justify-between ${
                idx > 0 ? "lg:border-l lg:pl-8" : ""
              } ${idx < facts.length - 1 ? "lg:pr-8" : ""}`}
              style={{ borderColor: "var(--theme-border)" }}
            >
              <div>
                <p
                  className="font-sans text-4xl font-semibold tracking-[-0.035em] sm:text-5xl"
                  style={{ color: "var(--theme-text)" }}
                >
                  <AnimatedFactValue raw={fact.value} active={statsActive} />
                </p>
                <p
                  className="mt-2.5 text-base font-medium"
                  style={{ color: "var(--theme-text)" }}
                >
                  {fact.label}
                </p>
              </div>
              <p
                className="mt-2 font-mono text-xs tracking-[0.04em]"
                style={{ color: "var(--theme-muted)" }}
              >
                {fact.source}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
