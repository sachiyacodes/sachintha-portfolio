"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";

/*
 * [SRC-VERIFIED] Five Black Voronoi Project Tiles (Ref 58.0s–59.5s, matching upstream [data-access] two-layer ignite):
 * - Layer 1 (.ignite-field): crisp dark Voronoi polygon subdivision lines fade to 0.75 over 1.2s (0.1s stagger, power2.out)
 * - Layer 2 (.ignite-surface): warm orange-gold geometric project silhouettes ignite at 0.5s from
 *   blur(8px) brightness(1.9) scale(1.03) -> blur(0px) brightness(1) scale(1) over 1.9s (0.16s stagger, power3.out)
 * - Strips inline filter/transform via clearProps onComplete and adds .is-live for de-synced GPU breathing (2.8s / 3.5s / 4.2s)
 *   plus -6px hover lift!
 */

type IgniteTileSpec = {
  slug: string;
  tag: string;
  metric: string;
  breathDur: string;
  breathDelay: string;
  voronoiPath: string;
  kind: "agency94x" | "touchline" | "retailpulse" | "udcamera" | "landrop";
};

const TILES: IgniteTileSpec[] = [
  {
    slug: "94x",
    tag: "94X · FOUNDER",
    metric: "3 DIVISIONS",
    breathDur: "2.8s",
    breathDelay: "0s",
    voronoiPath:
      "M58 0 L98 74 L0 108 M98 74 L178 58 L224 0 M98 74 L140 172 L76 240 M178 58 L240 128 M140 172 L240 182",
    kind: "agency94x",
  },
  {
    slug: "touchline",
    tag: "TOUCHLINE · ML",
    metric: "6,080 MATCHES",
    breathDur: "3.5s",
    breathDelay: "0.45s",
    voronoiPath:
      "M68 0 L92 78 L0 104 M92 78 L174 62 L220 0 M92 78 L134 176 L72 240 M174 62 L240 132 M134 176 L240 184",
    kind: "touchline",
  },
  {
    slug: "retailpulse",
    tag: "RETAILPULSE · SQL",
    metric: "522,504 ROWS",
    breathDur: "4.2s",
    breathDelay: "0.9s",
    voronoiPath:
      "M116 0 L84 92 L0 74 M84 92 L166 112 L240 58 M84 92 L62 240 M166 112 L188 240",
    kind: "retailpulse",
  },
  {
    slug: "ud-camera",
    tag: "UD CAMERA · POS",
    metric: "PRIVATE · FIFO",
    breathDur: "3.5s",
    breathDelay: "1.35s",
    voronoiPath:
      "M46 0 L108 68 L194 0 M108 68 L136 154 L240 136 M108 68 L0 126 M136 154 L94 240",
    kind: "udcamera",
  },
  {
    slug: "landrop",
    tag: "LANDROP · C# LAN",
    metric: "4 MIB STREAM",
    breathDur: "2.8s",
    breathDelay: "1.8s",
    voronoiPath:
      "M84 0 L122 84 L214 0 M122 84 L196 152 L240 144 M122 84 L44 162 L0 148 M44 162 L112 240",
    kind: "landrop",
  },
];

function TileSilhouette({ kind }: { kind: IgniteTileSpec["kind"] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      className="h-full w-full"
    >
      <defs>
        <radialGradient id={`glow-${kind}`} cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.52" />
          <stop offset="52%" stopColor="#F97316" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="120" cy="112" r="88" fill={`url(#glow-${kind})`} />

      {kind === "agency94x" && (
        <g stroke="#FB923C" fill="none">
          <rect
            x="66"
            y="66"
            width="108"
            height="92"
            rx="18"
            fill="rgba(249,115,22,0.16)"
            strokeWidth="1.7"
          />
          <path
            d="M94 86 L146 138 M146 86 L94 138"
            stroke="#FDE68A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="120" cy="112" r="8" fill="#F97316" stroke="#FDE68A" strokeWidth="1.5" />
        </g>
      )}

      {kind === "touchline" && (
        <g stroke="#FB923C" fill="none">
          <polygon
            points="120,52 172,82 172,142 120,172 68,142 68,82"
            fill="rgba(249,115,22,0.16)"
            strokeWidth="1.8"
          />
          <polygon
            points="120,76 151,94 151,130 120,148 89,130 89,94"
            stroke="#FDE68A"
            strokeWidth="1.4"
          />
          <circle cx="120" cy="112" r="7" fill="#FDE68A" stroke="none" />
        </g>
      )}

      {kind === "retailpulse" && (
        <g stroke="#FB923C" fill="none">
          <rect
            x="66"
            y="66"
            width="108"
            height="24"
            rx="6"
            fill="rgba(249,115,22,0.18)"
            strokeWidth="1.6"
          />
          <rect
            x="66"
            y="100"
            width="108"
            height="24"
            rx="6"
            fill="rgba(251,191,36,0.12)"
            stroke="#FDE68A"
            strokeWidth="1.4"
          />
          <path
            d="M68 156 L98 138 L128 148 L170 124"
            stroke="#FDE68A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="170" cy="124" r="4.5" fill="#F97316" stroke="none" />
        </g>
      )}

      {kind === "udcamera" && (
        <g stroke="#FB923C" fill="none">
          <rect
            x="68"
            y="68"
            width="104"
            height="88"
            rx="16"
            fill="rgba(249,115,22,0.15)"
            strokeWidth="1.7"
          />
          <circle
            cx="120"
            cy="112"
            r="25"
            stroke="#FDE68A"
            strokeWidth="1.7"
          />
          <circle cx="120" cy="112" r="10" fill="rgba(253,230,138,0.85)" stroke="none" />
        </g>
      )}

      {kind === "landrop" && (
        <g stroke="#FB923C" fill="none">
          <circle cx="84" cy="112" r="18" fill="rgba(249,115,22,0.2)" strokeWidth="1.7" />
          <circle
            cx="156"
            cy="112"
            r="18"
            fill="rgba(253,230,138,0.16)"
            stroke="#FDE68A"
            strokeWidth="1.7"
          />
          <path
            d="M102 105 H136 M104 119 H138"
            stroke="#FDE68A"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle
            cx="120"
            cy="112"
            r="56"
            stroke="rgba(251,146,60,0.4)"
            strokeDasharray="5 5"
            strokeWidth="1.3"
          />
        </g>
      )}
    </svg>
  );
}

export function IgniteProjectTiles() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const sec = sectionRef.current;
    if (!sec) return;

    const fields = sec.querySelectorAll<HTMLElement>(".ignite-field");
    const surfaces = sec.querySelectorAll<HTMLElement>(".ignite-surface");
    const chips = sec.querySelectorAll<HTMLElement>(".ignite-chip");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(fields, { opacity: 0.75 });
      gsap.set(surfaces, { opacity: 1 });
      gsap.set(chips, { opacity: 1 });
      sec.classList.add("is-live");
      return;
    }

    // Initial pre-ignite state
    gsap.set(fields, { opacity: 0 });
    gsap.set(surfaces, {
      opacity: 0,
      scale: 1.03,
      filter: "blur(8px) brightness(1.9)",
    });
    gsap.set(chips, { opacity: 0, y: 6 });

    const st = ScrollTrigger.create({
      trigger: sec,
      start: "top 68%",
      once: true,
      onEnter: () => {
        const tl = gsap.timeline({
          onComplete: () => {
            // [SRC-VERIFIED] Strip temporary blur/brightness compositing layer & unlock .is-live GPU breathe + hover
            gsap.set(surfaces, { clearProps: "filter,transform,scale" });
            gsap.set(chips, { clearProps: "transform" });
            sec.classList.add("is-live");
          },
        });

        // Layer 1: Voronoi subdivision strokes fade in over 1.2s
        tl.to(
          fields,
          {
            opacity: 0.75,
            duration: 1.2,
            stagger: 0.1,
            ease: "power2.out",
          },
          0,
        );

        // Layer 2: Warm orange geometric silhouettes ignite at 0.5s
        tl.to(
          surfaces,
          {
            opacity: 1,
            duration: 1.14,
            stagger: 0.16,
            ease: "power2.out",
          },
          0.5,
        );
        tl.to(
          surfaces,
          {
            scale: 1,
            filter: "blur(0px) brightness(1)",
            duration: 1.9,
            stagger: 0.16,
            ease: "power3.out",
          },
          0.5,
        );

        // Clipped bottom tags
        tl.to(
          chips,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.85,
        );
      },
    });

    // Off-screen pause-in-place for idle breathing
    const io = new IntersectionObserver(
      ([entry]) => {
        sec.classList.toggle("is-paused", !entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(sec);

    return () => {
      st.kill();
      io.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-ignite-section
      aria-labelledby="ignite-tiles-heading"
      className="pt-4 pb-24 sm:pb-32"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        {/* Centred Two-Tone Heading */}
        <div data-reveal-scope className="mx-auto mb-12 max-w-2xl text-center">
          <p
            data-reveal-block
            className="font-mono text-xs font-medium tracking-[0.14em] text-[#C2410C] uppercase [.u-theme-dark_&]:text-[#FB923C]"
          >
            VERIFIED COVERAGE
          </p>
          <h2
            id="ignite-tiles-heading"
            data-reveal-lines
            className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] sm:text-[2.5rem] sm:leading-[1.1]"
            style={{ color: "var(--theme-text)" }}
          >
            From 94X agency edge systems{" "}
            <span style={{ color: "var(--theme-heading-accent)" }}>
              to Premier League ML and retail POS.
            </span>
          </h2>
        </div>

        {/* 5 Horizontal Voronoi-Subdivided Black Project Tiles */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {TILES.map((tile) => (
            <Link
              key={tile.slug}
              href={`/work/${tile.slug}`}
              className="ignite-item group block focus-visible:outline-2 focus-visible:outline-[#EA580C]"
            >
              <div className="ignite-tile relative flex h-[238px] flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.13] bg-[#07070A] p-3.5">
                {/* Top tiny metric eyebrow */}
                <div className="relative z-20 flex items-center justify-between font-mono text-[11px] tracking-[0.09em] text-[#A1A1AA]">
                  <span>{tile.metric}</span>
                  <span aria-hidden="true" className="text-white/50 transition-transform duration-300 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </div>

                {/* Layer 2: Warm Orange Igniting Geometric Silhouette */}
                <div
                  style={
                    {
                      "--breath-dur": tile.breathDur,
                      "--breath-delay": tile.breathDelay,
                    } as CSSProperties
                  }
                  className="ignite-surface pointer-events-none absolute inset-0 z-10"
                >
                  <TileSilhouette kind={tile.kind} />
                </div>

                {/* Layer 1: Crisp Voronoi Subdivision SVG Mesh */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 240"
                  preserveAspectRatio="none"
                  className="ignite-field pointer-events-none absolute inset-0 z-15 h-full w-full"
                >
                  <path
                    d={tile.voronoiPath}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.22)"
                    strokeWidth="1.15"
                  />
                </svg>

                {/* Clipped Bottom Identification Tag */}
                <div className="relative z-20 flex justify-start">
                  <span className="ignite-chip id-tag-clipped inline-flex items-center border border-white/25 bg-[#101015]/90 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.1em] text-zinc-100 uppercase">
                    {tile.tag}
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
