"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { type PointerEvent, useState } from "react";
import { AnimatedCounter } from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/primitives";

interface CredibilityFact {
  value: string;
  label: string;
  source: string;
}

/* Voronoi polygonal cells for the ambient right-side & background telemetry field */
const VORONOI_CELLS = [
  {
    id: "c1",
    d: "M680,40 L845,25 L905,145 L775,205 L655,135 Z",
    dur: "5.2s",
    delay: "0s",
    highlight: false,
  },
  {
    id: "c2",
    d: "M845,25 L1035,55 L1060,185 L905,145 Z",
    dur: "6.4s",
    delay: "0.9s",
    highlight: true,
  },
  {
    id: "c3",
    d: "M775,205 L905,145 L975,280 L830,335 L730,275 Z",
    dur: "4.8s",
    delay: "1.5s",
    highlight: true,
  },
  {
    id: "c4",
    d: "M905,145 L1060,185 L1120,315 L975,280 Z",
    dur: "6.8s",
    delay: "0.4s",
    highlight: false,
  },
  {
    id: "c5",
    d: "M655,135 L775,205 L730,275 L590,260 L575,165 Z",
    dur: "5.9s",
    delay: "2.1s",
    highlight: false,
  },
  {
    id: "c6",
    d: "M730,275 L830,335 L790,455 L645,420 L615,320 Z",
    dur: "5.5s",
    delay: "1.1s",
    highlight: true,
  },
  {
    id: "c7",
    d: "M830,335 L975,280 L1055,410 L915,485 L790,455 Z",
    dur: "6.1s",
    delay: "1.8s",
    highlight: false,
  },
];

/* Verified chamfered hexagonal telemetry tags floating on the Voronoi mesh */
const TELEMETRY_TAGS = [
  { id: "t1", x: "61%", y: "14%", text: "KANDY · SRI LANKA", accent: false, delay: 0.15 },
  { id: "t2", x: "79%", y: "26%", text: "6,080 EPL FIXTURES", accent: true, delay: 0.28 },
  { id: "t3", x: "66%", y: "51%", text: "522,504 UCI ROWS", accent: false, delay: 0.4 },
  { id: "t4", x: "81%", y: "66%", text: "14 POSTGRES VIEWS", accent: true, delay: 0.52 },
];

export function HeroVoronoiStage({ facts }: { facts: CredibilityFact[] }) {
  const shouldReduceMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 12 });
  }

  return (
    <section
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative px-3 pt-4 pb-10 sm:px-5 md:pt-6 md:pb-14"
    >
      {/* Full-bleed Identia-inspired rounded obsidian hero card */}
      <div className="relative mx-auto w-full max-w-[1220px] overflow-hidden rounded-[28px] border border-white/[0.11] bg-[#050507] px-5 pt-12 pb-10 shadow-[0_30px_90px_-30px_rgba(245,158,11,0.18)] sm:px-10 md:pt-16 md:pb-14">
        {/* Warm Backlit Amber-Gold Horizon Glow */}
        <div
          className="amber-halo-breathe pointer-events-none absolute -top-24 right-[-10%] h-[440px] w-[560px] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.24) 0%, rgba(234,88,12,0.12) 45%, rgba(0,0,0,0) 74%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 left-[12%] h-[300px] w-[520px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(251,191,36,0.12) 0%, rgba(0,0,0,0) 72%)",
          }}
          aria-hidden="true"
        />

        {/* Animated Polygonal Voronoi SVG Network */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out"
          style={{
            transform: shouldReduceMotion
              ? undefined
              : `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1160 520"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="h-full w-full opacity-80"
          >
            <defs>
              <linearGradient id="voronoi-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(253, 224, 71, 0.38)" />
                <stop offset="55%" stopColor="rgba(245, 158, 11, 0.22)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.05)" />
              </linearGradient>
              <radialGradient id="voronoi-mask" cx="76%" cy="44%" r="54%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="68%" stopColor="#ffffff" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
              <mask id="hero-mesh-fade">
                <rect width="1160" height="520" fill="url(#voronoi-mask)" />
              </mask>
            </defs>

            <g mask="url(#hero-mesh-fade)">
              {VORONOI_CELLS.map((cell) => (
                <path
                  key={cell.id}
                  d={cell.d}
                  fill={cell.highlight ? "rgba(245, 158, 11, 0.045)" : "transparent"}
                  stroke={
                    cell.highlight
                      ? "url(#voronoi-amber)"
                      : "rgba(255, 255, 255, 0.14)"
                  }
                  strokeWidth={cell.highlight ? "1.35" : "1"}
                  className="voronoi-cell-breathe"
                  style={
                    {
                      "--breathe-dur": cell.dur,
                      "--breathe-delay": cell.delay,
                    } as React.CSSProperties
                  }
                />
              ))}

              {/* Vertex anchor nodes */}
              {[
                [845, 25],
                [905, 145],
                [775, 205],
                [975, 280],
                [830, 335],
                [730, 275],
              ].map(([cx, cy]) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r="3"
                  fill="#FBBF24"
                  opacity="0.75"
                />
              ))}
            </g>
          </svg>

          {/* Floating Chamfered Hexagonal Monospace Data Badges (Desktop) */}
          <div className="hidden lg:block">
            {TELEMETRY_TAGS.map((tag) => (
              <motion.div
                key={tag.id}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: tag.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ left: tag.x, top: tag.y }}
                className=" absolute flex items-center gap-1.5"
              >
                <span
                  className={`h-2 w-2 rotate-45 ${
                    tag.accent ? "bg-amber-400 shadow-[0_0_10px_#FBBF24]" : "bg-white/70"
                  }`}
                />
                <span
                  className={`chamfer-pill px-3.5 py-1 font-mono text-sm tracking-wider uppercase ${
                    tag.accent
                      ? "bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/40"
                      : "bg-white/[0.08] text-zinc-200"
                  }`}
                >
                  {tag.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Main Hero Typography & CTAs (SSR-visible immediately for <1s LCP!) */}
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2.5">
            <span className="chamfer-pill bg-amber-400 px-3 py-0.5 font-mono text-sm font-bold text-black uppercase">
              DS · ML · SWE
            </span>
            <span className="font-mono text-sm tracking-wider text-zinc-300 uppercase">
              Sachintha Wijekoon · KDU
            </span>
          </div>

          {/* Two-tone display headline inspired by Identia (opacity stays 1 for instant LCP while transform glides) */}
          <motion.h1
            id="hero-heading"
            initial={shouldReduceMotion ? false : { y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-sans text-[clamp(2.35rem,5.6vw,4.65rem)] leading-[1.04] font-bold tracking-[-0.038em] text-white"
          >
            I build models that survive out-of-time tests —{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              and the software to use them.
            </span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.68, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            From walk-forward Premier League probability models across 6,080 matches to
            PostgreSQL retail forecasting pipelines and transactional Next.js systems.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.68, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="#pipeline" variant="primary">
              <span>Explore pipeline graph</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#featured-work" variant="secondary">
              <span>Featured projects</span>
            </ButtonLink>
            <ButtonLink href="/resume" variant="secondary">
              <span>Résumé</span>
            </ButtonLink>
            <ButtonLink
              href="https://github.com/sachiyacodes"
              variant="secondary"
              external
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
            </ButtonLink>
          </motion.div>
        </div>

        {/* Identia-Style 4-Column Hairline Stats Grid with Animated Roll-Up Counters */}
        <div className="relative z-10 mt-12 border-t border-white/[0.1] pt-7 md:mt-16">
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/[0.1]">
            {facts.map((fact, idx) => (
              <li
                key={fact.label}
                className={idx === 0 ? "lg:pr-6" : "lg:px-6"}
              >
                <p className="font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  <AnimatedCounter value={fact.value} />
                </p>
                <p className="mt-1.5 text-sm font-medium text-zinc-200">{fact.label}</p>
                <p className="mt-1 font-mono text-sm text-text-muted">{fact.source}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
