"use client";

import gsap from "gsap";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ensureLoaderPromise } from "@/components/motion/SessionPreloader";

export type CredibilityFact = {
  value: string;
  label: string;
  source: string;
};

const STACK_ITEMS = ["Python", "PostgreSQL", "scikit-learn", "Next.js", "TypeScript", "FastAPI", "dbt", "BigQuery", "Docker", "Prisma", "C#"];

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
    delayMs: 351,
    durationMs: 576,
  },
  // 2. Forks left and right around top of head crown
  {
    id: "ray-crown-left",
    d: "M 760 92 L 642 188 L 610 342",
    delayMs: 549,
    durationMs: 688,
  },
  {
    id: "ray-crown-right",
    d: "M 760 92 L 1048 146 L 1132 308",
    delayMs: 576,
    durationMs: 704,
  },
  // 3. Upper-right cell closure to top & right frame edges
  {
    id: "ray-top-right",
    d: "M 1048 146 L 1146 0",
    delayMs: 742,
    durationMs: 592,
  },
  {
    id: "ray-right-mid",
    d: "M 1132 308 L 1240 264",
    delayMs: 832,
    durationMs: 576,
  },
  // 4. Mid-left editorial diagonal framing left of portrait shoulder
  {
    id: "ray-mid-left",
    d: "M 642 188 L 492 142 L 430 0",
    delayMs: 774,
    durationMs: 688,
  },
  {
    id: "ray-shoulder-left",
    d: "M 610 342 L 498 418 L 540 680",
    delayMs: 882,
    durationMs: 736,
  },
  // 5. Lower-left polygon cell closure
  {
    id: "ray-left-bridge",
    d: "M 492 142 L 388 302 L 498 418",
    delayMs: 999,
    durationMs: 720,
  },
  // 6. Right-shoulder cell closure to bottom-right edge
  {
    id: "ray-shoulder-right",
    d: "M 1132 308 L 1184 472 L 1240 520",
    delayMs: 1026,
    durationMs: 688,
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
    id: "tag-founder",
    label: "Founder of 94X",
    leftPct: "57%",
    topPct: "9.8%",
    delayMs: 922,
  },
  {
    id: "tag-kdu",
    label: "Data science at KDU",
    leftPct: "85.2%",
    topPct: "10.8%",
    delayMs: 981,
  },
  {
    id: "tag-ai",
    label: "Builds with AI",
    leftPct: "44.5%",
    topPct: "52.5%",
    delayMs: 1134,
  },
  {
    id: "tag-loc",
    label: "Kandy, Sri Lanka",
    leftPct: "86.5%",
    topPct: "52.5%",
    delayMs: 1197,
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

const HEADLINE = ["Clean data", "Tested models", "Working software"];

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

  // Portrait, lines and tags drift at different depths as the pointer moves
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", el).map((node) => ({
          depth: Number(node.dataset.depth),
          x: gsap.quickTo(node, "x", { duration: 1, ease: "power3.out" }),
          y: gsap.quickTo(node, "y", { duration: 1, ease: "power3.out" }),
        }));
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          for (const l of layers) {
            l.x(nx * l.depth);
            l.y(ny * l.depth * 0.6);
          }
        };
        el.addEventListener("pointermove", move);
        return () => el.removeEventListener("pointermove", move);
      },
    );
    return () => mm.revert();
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
            data-depth="-14"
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
              [760, 92, 585],
              [642, 188, 788],
              [1048, 146, 819],
              [610, 342, 922],
              [1132, 308, 954],
              [492, 142, 1008],
              [498, 418, 1102],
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
            className="pointer-events-none absolute inset-0 z-40 hidden lg:block"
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
                <motion.span
                  drag
                  dragSnapToOrigin
                  dragElastic={0.6}
                  dragTransition={{ bounceStiffness: 320, bounceDamping: 11 }}
                  whileHover={{ scale: 1.07, rotate: -3 }}
                  whileDrag={{ scale: 1.14, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 420, damping: 14 }}
                  className="pointer-events-auto inline-flex cursor-grab touch-none items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#09090B] shadow-[0_10px_24px_-12px_rgba(124,45,18,0.55)] select-none active:cursor-grabbing"
                >
                  {tag.label}
                </motion.span>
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
            <div data-depth="22" className="relative w-full">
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
          <div className="pointer-events-none relative z-30 flex min-h-[380px] flex-col justify-between p-6 sm:p-10 md:min-h-[660px] lg:min-h-[690px] lg:p-14">
            <div className="max-w-[590px]">
              <div
                data-reveal-block
                className="mb-6 inline-flex items-center gap-2.5 text-[0.9375rem] font-semibold text-[#09090B]"
              >
                <span aria-hidden="true" className="open-dot" />
                Open to internships
              </div>

              <h1
                id="hero-heading"
                className={`hero-title text-[clamp(1.9rem,9.6vw,2.6rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-[#09090B] sm:text-[3.4rem] lg:text-[4.3rem] ${
                  voronoiReady ? "is-in" : ""
                }`}
              >
                {HEADLINE.map((line, i) => (
                  <span key={line} className="hero-line" style={{ "--i": i } as CSSProperties}>
                    <span className="hero-line-text">{line}</span>
                    <span className="hero-stop">.</span>{" "}
                  </span>
                ))}
              </h1>
            </div>

            <div className="pointer-events-auto mt-8 max-w-[430px] md:mt-16">
              <p
                data-reveal-lines
                className="text-base leading-relaxed font-normal text-[#241E1C] sm:text-[1.0625rem]"
              >
                I&apos;m Sachintha Wijekoon, a data science undergraduate at KDU and founder of{" "}
                <a
                  href="https://94x-site.94xglobal.workers.dev"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#09090B] underline decoration-[#09090B]/35 underline-offset-4 transition-opacity hover:opacity-75"
                >
                  94X
                </a>
                . I build data pipelines, machine learning models and web apps.
              </p>

              <div
                data-reveal-pop
                className="mt-6 flex flex-wrap items-center gap-2.5"
              >
                <Link
                  href="#featured"
                  data-magnetic
                  className="ed-btn-primary group !min-h-11 !bg-[#09090B] !px-5 !text-white hover:!bg-[#262626]"
                >
                  <span>See my work</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-y-0.5"
                  >
                    ↓
                  </span>
                </Link>
                <Link
                  href="/contact"
                  data-magnetic
                  className="ed-btn-secondary !min-h-11 !border-[#09090B]/20 !bg-white/65 !px-4 !font-semibold !text-[#09090B] backdrop-blur-xs hover:!border-[#09090B]/40 hover:!bg-white/90"
                >
                  <span>Contact me</span>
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
                  className="inline-flex items-center gap-8 text-lg font-semibold tracking-[-0.01em]"
                  style={{ color: "var(--theme-muted)" }}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-[#EA580C]"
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
          className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 lg:mt-14 lg:grid-cols-4 lg:gap-0"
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
                  className="font-sans text-[1.9rem] font-semibold tracking-[-0.035em] sm:text-5xl"
                  style={{ color: "var(--theme-text)" }}
                >
                  <AnimatedFactValue raw={fact.value} active={statsActive} />
                </p>
                <p
                  className="mt-2 text-sm font-medium"
                  style={{ color: "var(--theme-muted)" }}
                >
                  {fact.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
