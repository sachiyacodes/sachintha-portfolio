"use client";

import { Pause, Play } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

/*
 * [GRAPH-60FPS] Reconciled 14.800s (14,800ms / 888 frames @ 60Hz) Progressive Identity/Pipeline Graph
 * Matches identia_full_motion_plan.md Section 1.D frame-for-frame, including concurrent transition overlaps,
 * progressive rounded stadium perimeter, lower warm orange-yellow arc glide, Stage 3 & 4 hexagonal ripples,
 * vivid orange multi-hop anomaly rejection path, and smooth 1.48s retraction back to anchored central hexagon.
 */

const TOTAL_MS = 14800;

type ChapterMeta = {
  index: number;
  id: string;
  label: string;
  startMs: number;
  endMs: number;
  tickStartMs: number;
  tickEndMs: number;
  chipText: string;
  isAnomaly?: boolean;
};

const CHAPTERS: ChapterMeta[] = [
  {
    index: 0,
    id: "connections",
    label: "CONNECTIONS",
    startMs: 2700,
    endMs: 5900,
    tickStartMs: 6100,
    tickEndMs: 6300,
    chipText: "6,080 EPL FIXTURES · 66 DATE REPAIRS AUDITED",
  },
  {
    index: 1,
    id: "topology",
    label: "TOPOLOGY",
    startMs: 5900,
    endMs: 8300,
    tickStartMs: 8500,
    tickEndMs: 8700,
    chipText: "5 FAMILIES · 2,660 WALK-FORWARD PREDICTIONS",
  },
  {
    index: 2,
    id: "community",
    label: "COMMUNITY",
    startMs: 8300,
    endMs: 10700,
    tickStartMs: 10900,
    tickEndMs: 11100,
    chipText: "FROZEN PRIOR-SEASON CALIBRATION · ECE 0.0237",
  },
  {
    index: 3,
    id: "anomalies",
    label: "ANOMALIES",
    startMs: 10700,
    endMs: 13000,
    tickStartMs: 13200,
    tickEndMs: 13400,
    chipText: "CHALLENGER REJECTED (-0.53 PP) · BASELINE RETAINED",
    isAnomaly: true,
  },
];

type Hop1Node = {
  id: string;
  x: number;
  y: number;
  popMs: number;
  tagStartMs: number;
  tagText: string;
  tagOffsetY: number;
  anomalyIntermediate?: boolean;
  communityFocus?: boolean;
};

const HOP1_NODES: Hop1Node[] = [
  {
    id: "h1-sha",
    x: 342,
    y: 236,
    popMs: 820,
    tagStartMs: 1020,
    tagText: "SHA-256 AUDIT",
    tagOffsetY: -36,
  },
  {
    id: "h1-cut",
    x: 728,
    y: 236,
    popMs: 920,
    tagStartMs: 1120,
    tagText: "CUTOFF <= T-1",
    tagOffsetY: -36,
    communityFocus: true,
  },
  {
    id: "h1-walk",
    x: 312,
    y: 446,
    popMs: 1040,
    tagStartMs: 1240,
    tagText: "2,660 DEV PREDS",
    tagOffsetY: 38,
    communityFocus: true,
  },
  {
    id: "h1-gate",
    x: 758,
    y: 446,
    popMs: 1150,
    tagStartMs: 1350,
    tagText: "GATE 975DAD87",
    tagOffsetY: 38,
    anomalyIntermediate: true,
  },
];

type Hop2Node = {
  id: string;
  x: number;
  y: number;
  parentX: number;
  parentY: number;
  label: string;
  sublabel: string;
  communityRipple?: boolean;
  anomalyTarget?: boolean;
};

const HOP2_NODES: Hop2Node[] = [
  {
    id: "h2-wyscout",
    x: 192,
    y: 184,
    parentX: 342,
    parentY: 236,
    label: "380 WYSCOUT",
    sublabel: "0 CONFLICTS",
  },
  {
    id: "h2-temp",
    x: 878,
    y: 184,
    parentX: 728,
    parentY: 236,
    label: "ECE 0.0237",
    sublabel: "FROZEN TEMP",
    communityRipple: true,
  },
  {
    id: "h2-base",
    x: 176,
    y: 492,
    parentX: 312,
    parentY: 446,
    label: "BASELINE 47.63%",
    sublabel: "RETAINED ACTIVE",
    communityRipple: true,
  },
  {
    id: "h2-chal",
    x: 894,
    y: 492,
    parentX: 758,
    parentY: 446,
    label: "CHALLENGER 47.11%",
    sublabel: "REJECTED -0.53 PP",
    anomalyTarget: true,
  },
];

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-%";

function clamp01(v: number): number {
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  return v;
}

function easeOutCubic(t: number): number {
  const p = clamp01(t);
  return 1 - (1 - p) ** 3;
}

function easeInOutCubic(t: number): number {
  const p = clamp01(t);
  return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
}

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function decodeLabel(target: string, progress: number, retractProgress: number): string {
  if (retractProgress >= 1 || progress <= 0) return "";
  if (retractProgress > 0) {
    const keep = Math.max(0, Math.floor((1 - retractProgress) * target.length));
    return target.slice(0, keep);
  }
  if (progress >= 1) return target;
  const locked = Math.floor(progress * target.length);
  let out = "";
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    if (i < locked || ch === " ") {
      out += ch;
    } else if (i === locked) {
      const idx = (locked * 7 + i * 13) % GLYPHS.length;
      out += GLYPHS[idx];
    }
  }
  return out;
}

export function SystemGraphTheatre() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  // Respect prefers-reduced-motion: settle cleanly at Stage 4 (11,800ms) so full topology + anomaly path is legible
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        elapsedRef.current = 11800;
        setElapsedMs(11800);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pause-in-place IntersectionObserver (threshold: 0.15) — NEVER resets elapsedRef to 0!
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 },
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  // Delta-timed 14.800s clock (dt clamped <= 50ms on tab switch / scroll resume)
  useEffect(() => {
    if (reducedMotion || userPaused || !inView) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const rawDt = now - lastFrameRef.current;
      lastFrameRef.current = now;
      const dt = Math.min(Math.max(rawDt, 0), 50);

      const next = (elapsedRef.current + dt) % TOTAL_MS;
      elapsedRef.current = next;
      setElapsedMs(next);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [inView, reducedMotion, userPaused]);

  const seekToChapter = useCallback((ms: number) => {
    elapsedRef.current = ms;
    lastFrameRef.current = null;
    setElapsedMs(ms);
  }, []);

  const t = elapsedMs;

  // --- Computed Timeline Curves (Section 1.D Exact Windows) ---
  // Beat 0: Central hexagon settles 0..750ms and remains anchored across cycle wrap
  const coreScale = 0.94 + 0.06 * easeOutCubic((t - 80) / 580);

  // Smooth retraction window: 13,320ms .. 14,800ms
  const tagRetract = clamp01((t - 13750) / 550);
  const lineRetract = easeInOutCubic((t - 14000) / 500);
  const outerNodeRetract = easeInOutCubic((t - 14520) / 260);
  const barClear = easeInOutCubic((t - 14100) / 300);

  // Rounded stadium perimeter: draws 3400..4200ms (800ms), retracts 14000..14500ms
  const ringDraw = easeOutCubic((t - 3400) / 800);
  const ringVisibleDash = Math.max(0, ringDraw * (1 - lineRetract));

  // Lower warm orange-yellow perimeter highlight: ignites 3550..4200ms, glides 4200..7800ms, fades into anomaly/retract
  const glowAppear = easeOutCubic((t - 3550) / 650) * (1 - easeInOutCubic((t - 13800) / 550));
  const glowTravel = easeInOutCubic((t - 4000) / 4200); // 0 -> 1 along bottom arc

  // Top status pill (tag-chip): pops 4100..4400ms, morphs across concurrent hand-offs, exits 13320..13600ms
  const chipEnter = easeOutCubic((t - 4100) / 300);
  const chipExit = easeInOutCubic((t - 13320) / 280);
  const chipOpacity = chipEnter * (1 - chipExit);

  let activeChipChapter = CHAPTERS[0];
  if (t >= 11020) activeChipChapter = CHAPTERS[3];
  else if (t >= 8630) activeChipChapter = CHAPTERS[2];
  else if (t >= 6120) activeChipChapter = CHAPTERS[1];

  // Stage 2 (5900ms+): 2-hop outer hexagons & connections brighten
  const stage2Active = easeOutCubic((t - 5900) / 650) * (1 - outerNodeRetract);

  // Stage 3 (8300ms+): community nodes brighten + 5 sequential hexagonal ripples every 250ms (8480..9480ms, 617ms each)
  const stage3Active =
    easeOutCubic((t - 8300) / 500) * (1 - easeInOutCubic((t - 13850) / 500));
  const STAGE3_RIPPLE_STARTS = [8480, 8730, 8980, 9230, 9480];

  // Stage 4 (10700ms+): vivid orange multi-hop anomaly path + 3 waves of orange hexagonal ripples every 700ms (11430..13850ms)
  const anomalyActive =
    easeOutCubic((t - 10850) / 520) * (1 - easeInOutCubic((t - 13750) / 550));
  const STAGE4_RIPPLE_STARTS = [11430, 12130, 12830];

  const cx = 535;
  const cy = 342;

  return (
    <section
      id="pipeline"
      ref={sectionRef}
      aria-labelledby="graph-theatre-heading"
      className="relative min-h-[165vh] lg:min-h-[195vh]"
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-center py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          {/* Editorial Top Copy + Controls */}
          <div
            data-reveal-scope
            className="mb-6 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <p
                data-reveal-block
                className="font-mono text-xs font-medium tracking-[0.14em] text-[#C2410C] uppercase [.u-theme-dark_&]:text-[#FB923C]"
              >
                OUT-OF-TIME VERIFICATION GRAPH · TOUCHLINE PROTOCOL
              </p>
              <h2
                id="graph-theatre-heading"
                data-reveal-lines
                className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-4xl"
                style={{ color: "var(--theme-text)" }}
              >
                Every prediction traced through chronological gates.{" "}
                <span style={{ color: "var(--theme-heading-accent)" }}>
                  When a challenger misses promotion, the baseline stays active.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
                className="inline-flex h-9 items-center gap-2 rounded-xl border px-3.5 font-mono text-xs font-medium tracking-wider uppercase transition-opacity duration-180 hover:opacity-80"
                style={{
                  borderColor: "var(--theme-border)",
                  backgroundColor: "var(--theme-btn-sec-bg)",
                  color: "var(--theme-btn-sec-text)",
                }}
              >
                {userPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <Link
                href="/work/touchline#interactive-demo"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-opacity duration-180 hover:opacity-85"
                style={{
                  backgroundColor: "var(--theme-btn-bg)",
                  color: "var(--theme-btn-text)",
                }}
              >
                <span>Inspect 380 Matches</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Main Black Graph Stage */}
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#030305] px-3 pt-6 pb-5 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.95)] sm:px-7 sm:pt-8 sm:pb-7">
            {/* Subtle Ambient Core Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgba(249,115,22,0.11) 0%, rgba(251,191,36,0.03) 34%, rgba(0,0,0,0) 68%)",
              }}
            />

            {/* Top Floating Dynamic Status Badge (tag-chip: pops at 4.10s, flips orange at 11.02s, exits 13.32s) */}
            <div className="relative z-20 mb-2 flex min-h-8 items-center justify-center">
              <div
                style={{
                  opacity: chipOpacity,
                  transform: `translate3d(0, ${(1 - chipOpacity) * -6}px, 0) scale(${
                    0.96 + 0.04 * chipOpacity
                  })`,
                }}
                className={`id-tag-clipped inline-flex items-center gap-2 border px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.11em] uppercase transition-colors duration-300 ${
                  activeChipChapter.isAnomaly
                    ? "border-[#F97316] bg-[#F97316] text-[#09090B]"
                    : "border-white/25 bg-[#121217] text-[#FAFAFA]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-1.5 w-1.5 rotate-45 ${
                    activeChipChapter.isAnomaly ? "bg-[#09090B]" : "bg-[#FBBF24]"
                  }`}
                />
                <span>{activeChipChapter.chipText}</span>
              </div>
            </div>

            {/* 1070x660 Progressive Identity / Verification Graph SVG */}
            <div className="relative z-10 mx-auto w-full max-w-[1040px]">
              <svg
                role="img"
                aria-label="Animated four-stage out-of-time model verification graph showing connections, topology, calibration community ripples, and orange challenger anomaly rejection"
                viewBox="0 0 1070 650"
                className="h-auto w-full overflow-visible select-none"
              >
                <defs>
                  <linearGradient id="stadiumWarmGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FDE047" stopOpacity="0.1" />
                    <stop offset="45%" stopColor="#FBBF24" stopOpacity="0.95" />
                    <stop offset="80%" stopColor="#F97316" stopOpacity="1" />
                    <stop offset="100%" stopColor="#EA580C" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="coreGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="50%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                  <filter id="orangeGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* 1. Progressive Rounded Stadium Perimeter (draws 3.40s–4.20s, retracts 14.00s–14.50s) */}
                <rect
                  x="84"
                  y="76"
                  width="902"
                  height="520"
                  rx="240"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.24)"
                  strokeWidth="1.35"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - ringVisibleDash}
                />

                {/* Lower Warm Orange-Yellow Travelling Perimeter Highlight (ring-glow) */}
                {glowAppear > 0.01 && (
                  <rect
                    x="84"
                    y="76"
                    width="902"
                    height="520"
                    rx="240"
                    fill="none"
                    stroke="url(#stadiumWarmGlow)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    filter="url(#orangeGlowFilter)"
                    pathLength={1}
                    strokeDasharray="0.22 0.78"
                    strokeDashoffset={-(0.34 + glowTravel * 0.22)}
                    opacity={glowAppear}
                  />
                )}

                {/* 2. Dotted 2-Hop Outer Connectors (emerge faintly at 1.45s, brighten in Stage 2, orange on Anomaly path) */}
                {HOP2_NODES.map((node, idx) => {
                  const emerge =
                    easeOutCubic((t - (1450 + idx * 120)) / 700) * (1 - lineRetract);
                  if (emerge <= 0.01) return null;

                  const isAnom = Boolean(node.anomalyTarget) && anomalyActive > 0.02;
                  const baseOpacity = 0.22 + 0.52 * stage2Active;

                  return (
                    <g key={`edge2-${node.id}`}>
                      <line
                        x1={node.parentX}
                        y1={node.parentY}
                        x2={
                          node.parentX + (node.x - node.parentX) * emerge
                        }
                        y2={
                          node.parentY + (node.y - node.parentY) * emerge
                        }
                        stroke={isAnom ? "#F97316" : "#FFFFFF"}
                        strokeOpacity={isAnom ? 0.35 + 0.65 * anomalyActive : baseOpacity}
                        strokeWidth={isAnom ? 2.3 : 1.2}
                        strokeDasharray={isAnom ? "none" : "4 5"}
                      />
                    </g>
                  );
                })}

                {/* 3. Solid White 1-Hop Radial Connectors (draw outward 1.05s–2.35s, orange on Anomaly path) */}
                {HOP1_NODES.map((node, idx) => {
                  const draw =
                    easeOutCubic((t - (1050 + idx * 140)) / 780) * (1 - lineRetract);
                  if (draw <= 0.01) return null;

                  const isAnom = Boolean(node.anomalyIntermediate) && anomalyActive > 0.02;

                  return (
                    <line
                      key={`edge1-${node.id}`}
                      x1={cx}
                      y1={cy}
                      x2={cx + (node.x - cx) * draw}
                      y2={cy + (node.y - cy) * draw}
                      stroke={isAnom ? "#F97316" : "rgba(255,255,255,0.78)"}
                      strokeWidth={isAnom ? 2.5 : 1.4}
                      filter={isAnom ? "url(#orangeGlowFilter)" : undefined}
                    />
                  );
                })}

                {/* 4. Stage 3 Sequential Hexagonal Community Ripples (8.48s..9.48s, 5 ripples, 617ms each) */}
                {HOP2_NODES.filter((n) => n.communityRipple).map((node) =>
                  STAGE3_RIPPLE_STARTS.map((startMs) => {
                    const p = (t - startMs) / 617;
                    if (p <= 0 || p >= 1) return null;
                    const r = 26 + easeOutCubic(p) * 36;
                    const op = (1 - p) * 0.75;
                    return (
                      <polygon
                        key={`c-rip-${node.id}-${startMs}`}
                        points={hexPoints(node.x, node.y, r)}
                        fill="none"
                        stroke="#FBBF24"
                        strokeWidth="1.5"
                        opacity={op}
                      />
                    );
                  }),
                )}

                {/* 5. Stage 4 Vivid Orange Anomaly Hexagonal Radar Ripples (11.43s..13.85s, every 700ms) */}
                {HOP2_NODES.filter((n) => n.anomalyTarget).map((node) =>
                  STAGE4_RIPPLE_STARTS.map((startMs) => {
                    const p = (t - startMs) / 680;
                    if (p <= 0 || p >= 1) return null;
                    const r = 28 + easeOutCubic(p) * 48;
                    const op = (1 - p) * 0.92;
                    return (
                      <polygon
                        key={`a-rip-${node.id}-${startMs}`}
                        points={hexPoints(node.x, node.y, r)}
                        fill="none"
                        stroke="#F97316"
                        strokeWidth="2.1"
                        opacity={op}
                      />
                    );
                  }),
                )}

                {/* 6. 2-Hop Outer Hexagon Nodes & Labels */}
                {HOP2_NODES.map((node, idx) => {
                  const pop =
                    easeOutCubic((t - (1680 + idx * 130)) / 520) * (1 - outerNodeRetract);
                  if (pop <= 0.01) return null;

                  const isAnom = Boolean(node.anomalyTarget) && anomalyActive > 0.02;
                  const isComm = Boolean(node.communityRipple) && stage3Active > 0.05;

                  const strokeColor = isAnom
                    ? "#F97316"
                    : isComm
                      ? "#FBBF24"
                      : stage2Active > 0.2
                        ? "#FFFFFF"
                        : "rgba(255,255,255,0.42)";

                  const fillColor = isAnom
                    ? "rgba(249, 115, 22, 0.2)"
                    : isComm
                      ? "rgba(251, 191, 36, 0.12)"
                      : "#0B0B10";

                  const labelText = decodeLabel(
                    node.label,
                    clamp01((t - (2050 + idx * 120)) / 620),
                    tagRetract,
                  );

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y}) scale(${0.84 + 0.16 * pop})`}
                      opacity={pop}
                    >
                      <polygon
                        points={hexPoints(0, 0, 26)}
                        fill={fillColor}
                        stroke={strokeColor}
                        strokeWidth={isAnom ? 2.2 : 1.4}
                      />
                      <polygon
                        points={hexPoints(0, 0, 15)}
                        fill="none"
                        stroke={strokeColor}
                        strokeOpacity={0.55}
                        strokeWidth="1"
                      />
                      <circle
                        cx={0}
                        cy={0}
                        r={3.5}
                        fill={isAnom ? "#F97316" : isComm ? "#FBBF24" : "#FAFAFA"}
                      />

                      {/* Outlined Label Pill (High-contrast text for WCAG AA legibility) */}
                      {labelText && (
                        <g transform={`translate(0, ${node.y < cy ? -46 : 46})`}>
                          <rect
                            x="-78"
                            y="-13"
                            width="156"
                            height="26"
                            rx="6"
                            fill={isAnom ? "#2A1205" : "#0E0E14"}
                            stroke={
                              isAnom
                                ? "#F97316"
                                : isComm
                                  ? "rgba(251,191,36,0.65)"
                                  : "rgba(255,255,255,0.28)"
                            }
                            strokeWidth="1.1"
                          />
                          <text
                            x="0"
                            y="4"
                            textAnchor="middle"
                            fill={isAnom ? "#FDBA74" : "#F4F4F5"}
                            fontSize="11"
                            fontFamily="var(--font-mono)"
                            letterSpacing="0.08em"
                          >
                            {labelText}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* 7. 1-Hop Attribute Nodes + Character-Decoding Monospace Tag Frames */}
                {HOP1_NODES.map((node) => {
                  const pop =
                    easeOutCubic((t - node.popMs) / 420) * (1 - outerNodeRetract);
                  if (pop <= 0.01) return null;

                  const isAnom = Boolean(node.anomalyIntermediate) && anomalyActive > 0.02;
                  const isComm = Boolean(node.communityFocus) && stage3Active > 0.05;

                  const tagProgress = clamp01((t - node.tagStartMs) / 680);
                  const decoded = decodeLabel(node.tagText, tagProgress, tagRetract);
                  const tagFrameOpacity =
                    easeOutCubic((t - (node.tagStartMs - 80)) / 300) * (1 - tagRetract);

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y}) scale(${0.82 + 0.18 * pop})`}
                      opacity={pop}
                    >
                      <circle
                        cx={0}
                        cy={0}
                        r={19}
                        fill={isAnom ? "#2D1206" : "#111116"}
                        stroke={
                          isAnom
                            ? "#F97316"
                            : isComm
                              ? "#FBBF24"
                              : "rgba(255, 255, 255, 0.72)"
                        }
                        strokeWidth={isAnom ? 2.2 : 1.35}
                      />
                      <polygon
                        points={hexPoints(0, 0, 8.5)}
                        fill="none"
                        stroke={isAnom ? "#FB923C" : "#FBBF24"}
                        strokeWidth="1.25"
                      />

                      {tagFrameOpacity > 0.02 && (
                        <g
                          transform={`translate(0, ${node.tagOffsetY})`}
                          opacity={tagFrameOpacity}
                        >
                          <rect
                            x="-68"
                            y="-12"
                            width="136"
                            height="24"
                            rx="5"
                            fill={isAnom ? "#2A1205" : "#0D0D12"}
                            stroke={
                              isAnom ? "#F97316" : "rgba(255, 255, 255, 0.34)"
                            }
                            strokeWidth="1"
                          />
                          <text
                            x="0"
                            y="4"
                            textAnchor="middle"
                            fill={isAnom ? "#FED7AA" : "#FAFAFA"}
                            fontSize="11"
                            fontFamily="var(--font-mono)"
                            letterSpacing="0.08em"
                          >
                            {decoded}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* 8. Central Double-Walled Golden Hexagon Anchor (Always present across loop boundary) */}
                <g transform={`translate(${cx}, ${cy}) scale(${coreScale})`}>
                  {/* Ambient subtle golden aura */}
                  <circle
                    cx="0"
                    cy="0"
                    r="72"
                    fill="rgba(245, 158, 11, 0.09)"
                  />
                  {/* Outer double-walled golden hexagon */}
                  <polygon
                    points={hexPoints(0, 0, 56)}
                    fill="#0B0B10"
                    stroke="url(#coreGoldGrad)"
                    strokeWidth="2.2"
                  />
                  <polygon
                    points={hexPoints(0, 0, 44)}
                    fill="#14110E"
                    stroke="rgba(251, 191, 36, 0.55)"
                    strokeWidth="1.2"
                  />
                  {/* Inner core geometric monogram */}
                  <polygon
                    points={hexPoints(0, 0, 20)}
                    fill="rgba(249, 115, 22, 0.18)"
                    stroke="#FBBF24"
                    strokeWidth="1.5"
                  />
                  <text
                    x="0"
                    y="5"
                    textAnchor="middle"
                    fill="#FEF3C7"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    letterSpacing="0.06em"
                  >
                    EPL
                  </text>

                  {/* Central Identification Tag below core hexagon */}
                  {(() => {
                    const coreTagOp =
                      easeOutCubic((t - 680) / 380) * (1 - tagRetract);
                    const coreText = decodeLabel(
                      "TOUCHLINE · 8F472CC",
                      clamp01((t - 760) / 680),
                      tagRetract,
                    );
                    if (coreTagOp <= 0.02) return null;
                    return (
                      <g transform="translate(0, 78)" opacity={coreTagOp}>
                        <rect
                          x="-86"
                          y="-13"
                          width="172"
                          height="26"
                          rx="6"
                          fill="#12100E"
                          stroke="rgba(251, 191, 36, 0.55)"
                          strokeWidth="1.15"
                        />
                        <text
                          x="0"
                          y="4"
                          textAnchor="middle"
                          fill="#FEF3C7"
                          fontSize="11"
                          fontFamily="var(--font-mono)"
                          letterSpacing="0.09em"
                        >
                          {coreText}
                        </text>
                      </g>
                    );
                  })()}
                </g>
              </svg>
            </div>

            {/* Bottom 4 Stage Progress Bars with Concurrent Checkmark Hand-Off Overlaps */}
            <div
              role="tablist"
              aria-label="Verification graph stages"
              className="relative z-20 mt-4 grid grid-cols-2 gap-3 border-t border-white/[0.1] pt-4 sm:grid-cols-4 sm:gap-4"
            >
              {CHAPTERS.map((ch) => {
                const rawFill = clamp01((t - ch.startMs) / (ch.endMs - ch.startMs));
                const fillPct = rawFill * (1 - barClear) * 100;
                const tickDone = t >= ch.tickStartMs && barClear < 0.5;
                const tickDraw = clamp01(
                  (t - ch.tickStartMs) / (ch.tickEndMs - ch.tickStartMs),
                );
                const isCurrent = t >= ch.startMs && t < ch.endMs;

                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => seekToChapter(ch.startMs)}
                    className="group text-left focus-visible:outline-2 focus-visible:outline-[#EA580C]"
                  >
                    {/* 2px Hairline Progress Track */}
                    <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/20 transition-colors duration-180 group-hover:bg-white/40">
                      <div
                        className={`h-full transition-none ${
                          ch.isAnomaly ? "bg-[#F97316]" : "bg-white"
                        }`}
                        style={{ width: `${fillPct.toFixed(1)}%` }}
                      />
                    </div>

                    <div className="mt-2.5 flex items-center gap-2">
                      {/* Concurrent Checkmark (tick-N draws 200ms after fill-N while fill-(N+1) is already advancing) */}
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-180 ${
                          tickDone
                            ? ch.isAnomaly
                              ? "border-[#F97316] bg-[#F97316]/20 text-[#FB923C]"
                              : "border-white/70 bg-white/15 text-white"
                            : isCurrent
                              ? "border-white/50 text-transparent"
                              : "border-white/20 text-transparent"
                        }`}
                      >
                        <svg aria-hidden="true" viewBox="0 0 12 12" className="h-2.5 w-2.5">
                          <path
                            d="M2.5 6.2 L5 8.6 L9.5 3.6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            pathLength={1}
                            strokeDasharray="1"
                            strokeDashoffset={tickDone ? 1 - tickDraw : 1}
                          />
                        </svg>
                      </span>

                      <span
                        className={`font-mono text-xs font-medium tracking-[0.11em] uppercase transition-colors duration-180 ${
                          isCurrent || tickDone
                            ? ch.isAnomaly && isCurrent
                              ? "text-[#FB923C]"
                              : "text-white"
                            : "text-[#A1A1AA] group-hover:text-white"
                        }`}
                      >
                        {ch.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
