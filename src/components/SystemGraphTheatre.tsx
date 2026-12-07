"use client";

import { ArrowUpRight, Check, Pause, Play } from "lucide-react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface ChapterSpec {
  id: string;
  code: string;
  pillText: string;
  pillTone: "white" | "outline" | "gold" | "alert";
  summary: string;
  projectHref: string;
  projectCta: string;
  arcDashArray: string;
  arcDashOffset: number;
}

const CHAPTERS: ChapterSpec[] = [
  {
    id: "connections",
    code: "CONNECTIONS",
    pillText: "5 VERIFIED SOURCES · SHA-256",
    pillTone: "white",
    summary:
      "Raw match ledgers, retail invoices, GA4 events, and store stock batches connect into one reproducible audit core.",
    projectHref: "/work/touchline",
    projectCta: "Touchline data audit",
    arcDashArray: "620 2400",
    arcDashOffset: -640,
  },
  {
    id: "topology",
    code: "TOPOLOGY",
    pillText: "MULTI-HOP GRAPH · 14 SQL VIEWS",
    pillTone: "outline",
    summary:
      "2-hop engineering edges map raw inputs into leakage-safe feature pipelines, PostgreSQL star-schema views, and atomic POS services.",
    projectHref: "/work/retailpulse",
    projectCta: "RetailPulse SQL views",
    arcDashArray: "980 2400",
    arcDashOffset: -460,
  },
  {
    id: "validation",
    code: "VALIDATION",
    pillText: "OUT-OF-TIME · 3,040 PREDICTIONS",
    pillTone: "gold",
    summary:
      "Raw source tags step back so chronological holdouts take focus: 380 unseen 2025/26 EPL matches and a locked 14-day retail holdout.",
    projectHref: "/work/retailpulse#interactive-demo",
    projectCta: "Inspect holdout forecast",
    arcDashArray: "1360 2400",
    arcDashOffset: -270,
  },
  {
    id: "anomalies",
    code: "ANOMALIES",
    pillText: "GATE ALERT · OVERFIT REJECTED (-0.53 PP)",
    pillTone: "alert",
    summary:
      "Bootstrap promotion gates isolate unconfirmed model complexity (-0.53 pp on 2025/26) and retain only verified baselines for production.",
    projectHref: "/work/touchline#interactive-demo",
    projectCta: "Inspect 2025/26 gate",
    arcDashArray: "1720 2400",
    arcDashOffset: -90,
  },
];

/* Helper to build flat-topped hexagon SVG polygon points */
function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i);
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

/* 1-hop audited data nodes (radiating from center 540, 265) */
const INNER_NODES = [
  {
    id: "epl",
    x: 382,
    y: 146,
    label: "6,080 EPL FIXTURES",
    tagLeft: "37.2%",
    tagTop: "24.8%",
    glyph: "db",
  },
  {
    id: "uci",
    x: 705,
    y: 162,
    label: "522,504 UCI ROWS",
    tagLeft: "68.2%",
    tagTop: "26%",
    glyph: "grid",
  },
  {
    id: "wyscout",
    x: 325,
    y: 282,
    label: "643,150 WYSCOUT",
    tagLeft: "11.5%",
    tagTop: "48.5%",
    glyph: "check",
  },
  {
    id: "ga4",
    x: 452,
    y: 412,
    label: "GA4 FUNNEL SQL",
    tagLeft: "26.2%",
    tagTop: "76.2%",
    glyph: "funnel",
  },
  {
    id: "pos",
    x: 708,
    y: 368,
    label: "POS STOCK BATCHES",
    tagLeft: "68.5%",
    tagTop: "64.8%",
    glyph: "lock",
  },
];

/* 2-hop outer model / system hexagons */
const OUTER_NODES = [
  {
    id: "challenger",
    x: 232,
    y: 126,
    fromInner: "epl",
    label: "CHALLENGER · REJECTED",
    metric: "CI [-0.043, +0.003]",
    tagLeft: "11%",
    tagTop: "8.5%",
    isAnomaly: true,
  },
  {
    id: "touchline",
    x: 615,
    y: 86,
    fromInner: "epl",
    label: "TOUCHLINE BASELINE",
    metric: "47.63% · 0.0237 ECE",
    tagLeft: "59.8%",
    tagTop: "9.5%",
    isAnomaly: false,
  },
  {
    id: "retailpulse",
    x: 842,
    y: 256,
    fromInner: "uci",
    label: "RETAILPULSE HOLDOUT",
    metric: "14 VIEWS · 32.07% WAPE",
    tagLeft: "76%",
    tagTop: "40.5%",
    isAnomaly: false,
  },
  {
    id: "udcamera",
    x: 626,
    y: 446,
    fromInner: "pos",
    label: "UD CAMERA · FOR UPDATE",
    metric: "IMMUTABLE LEDGER",
    tagLeft: "61%",
    tagTop: "79.5%",
    isAnomaly: false,
  },
];

const CHAPTER_DURATION_MS = 3600;

function NodeGlyph({ kind }: { kind: string }) {
  if (kind === "db") {
    return (
      <g stroke="#09090B" strokeWidth="1.5" fill="none">
        <ellipse cx="0" cy="-4" rx="5.5" ry="2.4" />
        <path d="M-5.5,-4 V4 C-5.5,5.4 5.5,5.4 5.5,4 V-4" />
      </g>
    );
  }
  if (kind === "grid") {
    return (
      <g stroke="#09090B" strokeWidth="1.5" fill="none">
        <rect x="-5.5" y="-5.5" width="11" height="11" rx="1.5" />
        <line x1="-5.5" y1="0" x2="5.5" y2="0" />
        <line x1="0" y1="-5.5" x2="0" y2="5.5" />
      </g>
    );
  }
  if (kind === "check") {
    return (
      <path
        d="M-5,0.5 L-1.5,4 L5.5,-3.5"
        stroke="#09090B"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    );
  }
  if (kind === "funnel") {
    return (
      <path
        d="M-5.5,-4.5 H5.5 L1.5,0.5 V5 L-1.5,3.5 V0.5 Z"
        stroke="#09090B"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="none"
      />
    );
  }
  return (
    <g stroke="#09090B" strokeWidth="1.5" fill="none">
      <rect x="-5" y="-1" width="10" height="7" rx="1.5" />
      <path d="M-3,-1 V-3.5 A3,3 0 0 1 3,-3.5 V-1" />
    </g>
  );
}

export function SystemGraphTheatre() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(stageRef, { margin: "-15% 0px -15% 0px" });

  const [chapterIdx, setChapterIdx] = useState(0);
  const [chapterProgress, setChapterProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const lastManualScrollSwitchRef = useRef(0);

  /* Scroll-coupled hybrid sync across the 220vh sticky track */
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v <= 0.02 || v >= 0.98) return;
    const mapped = Math.min(3, Math.max(0, Math.floor(v * 4)));
    setChapterIdx((prev) => {
      if (prev !== mapped) {
        lastManualScrollSwitchRef.current = performance.now();
        setChapterProgress(0);
        return mapped;
      }
      return prev;
    });
  });

  /* Identia-style continuous autoplay loop while in viewport */
  useEffect(() => {
    if (shouldReduceMotion || paused || !isInView) {
      if (shouldReduceMotion) setChapterProgress(1);
      return;
    }

    let rafId = 0;
    let startTs = performance.now() - chapterProgress * CHAPTER_DURATION_MS;

    const tick = (now: number) => {
      // If scroll just switched chapters, anchor timer from that switch moment
      if (lastManualScrollSwitchRef.current > startTs) {
        startTs = lastManualScrollSwitchRef.current;
      }
      const elapsed = now - startTs;
      if (elapsed >= CHAPTER_DURATION_MS) {
        startTs = now;
        setChapterProgress(0);
        setChapterIdx((c) => (c + 1) % CHAPTERS.length);
      } else {
        setChapterProgress(elapsed / CHAPTER_DURATION_MS);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, paused, shouldReduceMotion, chapterIdx]);

  const activeChapter = CHAPTERS[chapterIdx];

  /* Per-chapter hierarchy & opacity rules mirroring Identia's 4 chapters */
  const innerActiveOpacity =
    chapterIdx === 0 ? 1 : chapterIdx === 1 ? 0.82 : chapterIdx === 2 ? 0.26 : 0.24;
  const outerStandardOpacity =
    chapterIdx === 0 ? 0.22 : chapterIdx === 1 ? 0.96 : chapterIdx === 2 ? 1 : 0.52;
  const anomalyOpacity = chapterIdx === 3 ? 1 : 0.18;

  function selectChapter(idx: number) {
    lastManualScrollSwitchRef.current = performance.now();
    setChapterIdx(idx);
    setChapterProgress(shouldReduceMotion ? 1 : 0);
  }

  const pillClasses =
    activeChapter.pillTone === "white"
      ? "bg-white text-black shadow-[0_0_28px_rgba(255,255,255,0.45)]"
      : activeChapter.pillTone === "outline"
        ? "bg-[#0C0C10] text-amber-200 ring-1 ring-white/40 shadow-[0_0_26px_rgba(251,191,36,0.22)]"
        : activeChapter.pillTone === "gold"
          ? "bg-amber-400 text-black shadow-[0_0_32px_rgba(251,191,36,0.55)]"
          : "bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-[0_0_34px_rgba(249,115,22,0.65)]";

  return (
    <section
      id="pipeline"
      ref={trackRef}
      aria-labelledby="pipeline-theatre-heading"
      className="relative bg-black md:h-[215vh]"
    >
      <div
        ref={stageRef}
        className="mx-auto flex w-full max-w-[1220px] flex-col justify-between px-4 py-10 sm:px-6 md:sticky md:top-0 md:min-h-screen md:py-8"
      >
        {/* Top Editorial Strip */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-sm tracking-wider text-amber-300 uppercase">
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-amber-400" aria-hidden="true" />
              <span>Pipeline Graph Intelligence</span>
            </p>
            <h2
              id="pipeline-theatre-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              One metric shows a moment.{" "}
              <span className="text-zinc-400">The full graph proves it holds up.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1.5 font-mono text-sm text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <Link
              href={activeChapter.projectHref}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 font-mono text-sm text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-400/20"
            >
              <span>{activeChapter.projectCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Central Stadium / Orbital Hexagonal Topology Canvas */}
        <div
          id="pipeline-graph-tabpanel"
          role="tabpanel"
          className="relative my-4 flex flex-1 flex-col items-center justify-center"
        >
          {/* Top-Center Chamfered Status Pill (Identia's exact chapter status indicator) */}
          <div className="z-20 mb-2 flex justify-center">
            <motion.div
              key={activeChapter.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`chamfer-pill px-5 py-1.5 font-mono text-sm font-bold tracking-wider uppercase ${pillClasses}`}
            >
              {activeChapter.pillText}
            </motion.div>
          </div>

          {/* Interactive Vector Graph + Crisp >=14px Chamfered HTML Tags */}
          <div className="relative w-full max-w-[1040px]">
            <svg
              viewBox="0 0 1080 520"
              className="h-auto w-full select-none overflow-visible"
              role="img"
              aria-label={`Interactive four-stage pipeline graph currently showing stage ${chapterIdx + 1}: ${activeChapter.code}. ${activeChapter.summary}`}
            >
              <defs>
                <linearGradient id="stadium-amber-arc" x1="10%" y1="15%" x2="90%" y2="95%">
                  <stop offset="0%" stopColor="#FDE047" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
                <radialGradient id="core-hex-fill" cx="50%" cy="38%" r="65%">
                  <stop offset="0%" stopColor="#FDE047" />
                  <stop offset="55%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#78350F" />
                </radialGradient>
                <radialGradient id="outer-hex-gold" cx="50%" cy="40%" r="65%">
                  <stop offset="0%" stopColor="rgba(251, 191, 36, 0.48)" />
                  <stop offset="100%" stopColor="rgba(24, 24, 27, 0.95)" />
                </radialGradient>
                <radialGradient id="outer-hex-alert" cx="50%" cy="40%" r="65%">
                  <stop offset="0%" stopColor="rgba(249, 115, 22, 0.62)" />
                  <stop offset="100%" stopColor="rgba(39, 14, 6, 0.96)" />
                </radialGradient>
                <filter id="amber-rim-glow" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Dashed Gray Stadium Capsule Track */}
              <rect
                x="110"
                y="24"
                width="860"
                height="472"
                rx="236"
                fill="rgba(10, 10, 14, 0.42)"
                stroke="rgba(255, 255, 255, 0.16)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />

              {/* Glowing Sweeping Yellow-to-Orange Bottom/Flank Stadium Perimeter Arc */}
              <motion.rect
                x="110"
                y="24"
                width="860"
                height="472"
                rx="236"
                fill="none"
                stroke="url(#stadium-amber-arc)"
                strokeWidth="2.4"
                strokeLinecap="round"
                filter="url(#amber-rim-glow)"
                animate={{
                  strokeDasharray: activeChapter.arcDashArray,
                  strokeDashoffset: activeChapter.arcDashOffset,
                }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* 2-Hop Outer Topology & Anomaly Edges */}
              {OUTER_NODES.map((outer) => {
                const src =
                  INNER_NODES.find((n) => n.id === outer.fromInner) ?? INNER_NODES[0];
                const isAnomalyEdge = outer.isAnomaly;
                const lit = isAnomalyEdge ? chapterIdx === 3 : chapterIdx >= 1;

                return (
                  <g key={`edge2-${outer.id}`}>
                    <motion.line
                      x1={src.x}
                      y1={src.y}
                      x2={outer.x}
                      y2={outer.y}
                      stroke={
                        isAnomalyEdge && chapterIdx === 3
                          ? "#FB923C"
                          : lit
                            ? "rgba(251, 191, 36, 0.78)"
                            : "rgba(255, 255, 255, 0.16)"
                      }
                      strokeWidth={isAnomalyEdge && chapterIdx === 3 ? 2.2 : lit ? 1.6 : 1.1}
                      strokeDasharray={isAnomalyEdge || !lit ? "5 5" : "0"}
                      animate={{
                        opacity: isAnomalyEdge ? anomalyOpacity : outerStandardOpacity,
                      }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* Secondary cross-cluster dashed link in Chapter 3 & 4 */}
                    {!isAnomalyEdge && (
                      <motion.line
                        x1={540}
                        y1={265}
                        x2={outer.x}
                        y2={outer.y}
                        stroke="rgba(251, 191, 36, 0.24)"
                        strokeWidth="1"
                        strokeDasharray="3 6"
                        animate={{ opacity: chapterIdx === 2 ? 0.85 : 0 }}
                        transition={{ duration: 0.5 }}
                      />
                    )}
                  </g>
                );
              })}

              {/* 1-Hop Solid White Radial Lines from Central Core Hexagon */}
              {INNER_NODES.map((node, i) => (
                <motion.line
                  key={`edge1-${node.id}`}
                  x1={540}
                  y1={265}
                  x2={node.x}
                  y2={node.y}
                  stroke="#FFFFFF"
                  strokeWidth="1.65"
                  initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: innerActiveOpacity }}
                  transition={{
                    pathLength: {
                      duration: 0.75,
                      delay: i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  }}
                />
              ))}

              {/* Outer 2-Hop System & Gate Hexagons */}
              {OUTER_NODES.map((outer) => {
                const active = outer.isAnomaly ? chapterIdx === 3 : chapterIdx >= 1;
                const opacity = outer.isAnomaly ? anomalyOpacity : outerStandardOpacity;
                return (
                  <motion.g
                    key={outer.id}
                    animate={{
                      opacity,
                      scale: active ? 1.06 : 0.94,
                    }}
                    style={{ transformOrigin: `${outer.x}px ${outer.y}px` }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Outer halo ring when active */}
                    {active && (
                      <polygon
                        points={hexPoints(outer.x, outer.y, 31)}
                        fill="none"
                        stroke={
                          outer.isAnomaly
                            ? "rgba(249, 115, 22, 0.45)"
                            : "rgba(251, 191, 36, 0.38)"
                        }
                        strokeWidth="1.2"
                      />
                    )}
                    <polygon
                      points={hexPoints(outer.x, outer.y, 24)}
                      fill={
                        outer.isAnomaly && chapterIdx === 3
                          ? "url(#outer-hex-alert)"
                          : active
                            ? "url(#outer-hex-gold)"
                            : "#0E0E12"
                      }
                      stroke={
                        outer.isAnomaly && chapterIdx === 3
                          ? "#FB923C"
                          : active
                            ? "#FFFFFF"
                            : "rgba(255,255,255,0.28)"
                      }
                      strokeWidth={active ? "1.8" : "1.1"}
                    />
                    <circle
                      cx={outer.x}
                      cy={outer.y}
                      r="4.5"
                      fill={
                        outer.isAnomaly && chapterIdx === 3
                          ? "#FDBA74"
                          : active
                            ? "#FDE047"
                            : "rgba(255,255,255,0.3)"
                      }
                    />
                  </motion.g>
                );
              })}

              {/* Inner 1-Hop Crisp White Hexagonal Icon Nodes */}
              {INNER_NODES.map((node) => (
                <motion.g
                  key={node.id}
                  animate={{
                    opacity: innerActiveOpacity,
                    scale: chapterIdx === 0 ? 1 : 0.92,
                  }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <polygon
                    points={hexPoints(node.x, node.y, 17)}
                    fill="#FFFFFF"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                  />
                  <g transform={`translate(${node.x}, ${node.y})`}>
                    <NodeGlyph kind={node.glyph} />
                  </g>
                </motion.g>
              ))}

              {/* Central Focal Double-Walled Hexagon (Identia Center Focal Node) */}
              <g>
                <polygon
                  points={hexPoints(540, 265, 58)}
                  fill="#050507"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <polygon
                  points={hexPoints(540, 265, 50)}
                  fill="url(#core-hex-fill)"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="1.2"
                />
                {/* Crisp geometric core prism icon */}
                <g transform="translate(540, 265)" stroke="#09090B" strokeWidth="2.2" fill="none">
                  <polygon points="0,-18 16,-8 16,10 0,20 -16,10 -16,-8" fill="rgba(0,0,0,0.14)" />
                  <line x1="0" y1="-18" x2="0" y2="20" />
                  <line x1="-16" y1="-8" x2="16" y2="10" />
                  <line x1="16" y1="-8" x2="-16" y2="10" />
                </g>
              </g>
            </svg>

            {/* Central Core Label Pill (>=14px HTML chamfered badge right below center hexagon) */}
            <div
              aria-hidden="true"
              style={{ left: "50%", top: "63.5%" }}
              className="pointer-events-none absolute hidden -translate-x-1/2 lg:block"
            >
              <div className="rounded-full border border-white/25 bg-black/90 px-4 py-1 font-mono text-sm font-semibold tracking-wider text-white uppercase shadow-lg">
                VERIFIED CORE
              </div>
            </div>

            {/* 1-Hop Chamfered Monospace Data Tags (Desktop >=14px HTML overlays; AA contrast preserved in dimmed states) */}
            <div aria-hidden="true" className="pointer-events-none hidden lg:block">
              {INNER_NODES.map((node) => {
                const isPrimary = chapterIdx <= 1;
                return (
                  <motion.div
                    key={`tag1-${node.id}`}
                    animate={{ scale: isPrimary ? 1 : 0.96 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ left: node.tagLeft, top: node.tagTop }}
                    className="absolute"
                  >
                    <div
                      className={`chamfer-pill px-3.5 py-1 font-mono text-sm tracking-wider uppercase transition-colors duration-500 ${
                        isPrimary
                          ? "bg-[#0D0D12] text-white ring-1 ring-white/30"
                          : "bg-[#07070A] text-zinc-400 ring-1 ring-white/10"
                      }`}
                    >
                      {node.label}
                    </div>
                  </motion.div>
                );
              })}

              {/* 2-Hop Outer Model & Anomaly Tags */}
              {OUTER_NODES.map((outer) => {
                const isLit = outer.isAnomaly ? chapterIdx === 3 : chapterIdx >= 1 && chapterIdx <= 2;
                return (
                  <motion.div
                    key={`tag2-${outer.id}`}
                    animate={{ scale: isLit ? 1.02 : 0.96 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{ left: outer.tagLeft, top: outer.tagTop }}
                    className="absolute"
                  >
                    <div
                      className={`chamfer-pill px-3.5 py-1 font-mono text-sm tracking-wider uppercase transition-colors duration-500 ${
                        outer.isAnomaly && chapterIdx === 3
                          ? "bg-[#2A1006] text-orange-200 ring-1 ring-orange-400"
                          : isLit
                            ? "bg-[#241A06] text-amber-200 ring-1 ring-amber-300/60"
                            : "bg-[#07070A] text-zinc-400 ring-1 ring-white/10"
                      }`}
                    >
                      {outer.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Live Chapter Caption Readout (Ensures mobile & screen readers see full stage context at >=14px) */}
          <p
            aria-live="polite"
            className="mt-3 max-w-2xl text-center text-sm leading-relaxed text-zinc-300 sm:text-base"
          >
            {activeChapter.summary}
          </p>
        </div>

        {/* Bottom 4-Column Hairline Chapter Progress Bars (Identia's exact CONNECTIONS | TOPOLOGY | VALIDATION | ANOMALIES bar) */}
        <div
          role="tablist"
          aria-label="Pipeline intelligence chapters"
          className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4 sm:gap-6"
        >
          {CHAPTERS.map((chap, idx) => {
            const isCurrent = idx === chapterIdx;
            const isCompleted = idx < chapterIdx;
            const fillScale = isCompleted ? 1 : isCurrent ? chapterProgress : 0;

            return (
              <button
                key={chap.id}
                role="tab"
                type="button"
                aria-selected={isCurrent}
                aria-controls="pipeline-graph-tabpanel"
                onClick={() => selectChapter(idx)}
                className="group cursor-pointer text-left focus-visible:outline-offset-4"
              >
                {/* Hairline Progress Track */}
                <div className="relative h-[2px] w-full overflow-hidden bg-white/20">
                  <div
                    className="h-full w-full origin-left bg-white transition-transform duration-75 ease-linear"
                    style={{ transform: `scaleX(${fillScale.toFixed(3)})` }}
                  />
                </div>

                {/* Chapter Label + Checkmark */}
                <div className="mt-2.5 flex items-center gap-1.5 font-mono text-sm tracking-wider uppercase">
                  {isCompleted && (
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-amber-300"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={
                      isCurrent
                        ? "font-semibold text-white"
                        : isCompleted
                          ? "text-zinc-300 group-hover:text-white"
                          : "text-zinc-400 group-hover:text-zinc-200"
                    }
                  >
                    {chap.code}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
