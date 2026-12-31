"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

/*
 * Four featured projects as a stack of cards. On desktop each card sticks and the next one
 * slides over it while the card behind eases back. Visuals react to the visitor.
 */

const TOTAL_FRAUDS = 75;
const MODELS = {
  simple: { label: "Simple model", caught: 64 },
  boosted: { label: "Boosted model", caught: 63 },
} as const;

/* Fixed shuffle, so the server and browser agree on which dots light up */
const DOT_RANK = Array.from({ length: TOTAL_FRAUDS }, (_, i) => (i * 32 + 11) % TOTAL_FRAUDS);

function useInViewClass<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle("is-inview", entry.isIntersecting),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function FraudDots() {
  const ref = useInViewClass<HTMLDivElement>();
  const [model, setModel] = useState<keyof typeof MODELS>("simple");
  const { caught } = MODELS[model];

  return (
    <div ref={ref} className="fraud-dots flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
      <div className="flex items-baseline justify-between text-white">
        <p className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl" aria-live="polite">
          {caught}
          <span className="text-white/60"> / {TOTAL_FRAUDS}</span>
        </p>
        <p className="text-sm text-white/75">frauds caught</p>
      </div>

      <div aria-hidden="true" className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5 sm:gap-2">
        {DOT_RANK.map((rank, i) => (
          <span
            key={rank}
            className={`fraud-dot ${rank < caught ? "is-caught" : ""}`}
            style={{ "--d": `${(i % 15) * 38 + Math.floor(i / 15) * 24}ms` } as CSSProperties}
          />
        ))}
      </div>

      <fieldset className="flex w-fit gap-1 rounded-2xl bg-white/10 p-1">
        <legend className="sr-only">Compare fraud models</legend>
        {(Object.keys(MODELS) as Array<keyof typeof MODELS>).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={model === key}
            onClick={() => setModel(key)}
            className={`min-h-10 rounded-xl px-4 text-sm font-semibold transition-colors duration-200 ${
              model === key ? "bg-white text-[#09090B]" : "text-white/85 hover:text-white"
            }`}
          >
            {MODELS[key].label}
          </button>
        ))}
      </fieldset>
    </div>
  );
}

const GOOD_PATH = "M20 150 H190 C250 150 260 92 330 92 H500";
const HELD_PATH = "M20 150 H190 C250 150 260 236 330 236 H500";

function RecordFlow() {
  const ref = useInViewClass<HTMLDivElement>();
  return (
    <div ref={ref} className="record-flow flex h-full items-center p-4 sm:p-6">
      <svg
        viewBox="0 0 520 300"
        role="img"
        aria-label="99,441 orders enter a check. 98,832 are loaded and 609 are held back for review."
        className="h-auto w-full"
      >
        <path d={GOOD_PATH} fill="none" stroke="#09090B" strokeOpacity="0.22" strokeWidth="26" strokeLinecap="round" />
        <path d={HELD_PATH} fill="none" stroke="#09090B" strokeOpacity="0.1" strokeWidth="14" strokeLinecap="round" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={`good-${GOOD_PATH.length + i}`}
            r="7"
            fill="#09090B"
            className="flow-dot"
            style={{ offsetPath: `path("${GOOD_PATH}")`, animationDelay: `${i * -0.42}s` }}
          />
        ))}
        <circle
          r="6"
          fill="#FFFFFF"
          stroke="#09090B"
          strokeWidth="2"
          className="flow-dot"
          style={{ offsetPath: `path("${HELD_PATH}")`, animationDelay: "-1.2s" }}
        />
        <g className="flow-gate">
          <polygon points="200,112 233,131 233,169 200,188 167,169 167,131" fill="#09090B" />
          <path d="M186 150 L196 160 L215 140" fill="none" stroke="#F9B861" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g fill="#09090B" fontFamily="var(--font-sans)">
          <text x="20" y="104" fontSize="26" fontWeight="600">99,441</text>
          <text x="20" y="124" fontSize="15">orders in</text>
          <text x="500" y="44" fontSize="26" fontWeight="600" textAnchor="end">98,832</text>
          <text x="500" y="64" fontSize="15" textAnchor="end">loaded</text>
          <text x="500" y="270" fontSize="26" fontWeight="600" textAnchor="end">609</text>
          <text x="500" y="289" fontSize="15" textAnchor="end">held for review</text>
        </g>
      </svg>
    </div>
  );
}

function Screenshot({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="h-full overflow-hidden pt-6 pl-6 sm:pt-10 sm:pl-10">
      <div data-tilt className="h-full overflow-hidden rounded-tl-2xl shadow-[0_24px_60px_-24px_rgba(9,9,11,0.5)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 1024px) 92vw, 660px"
          className="h-full w-full object-cover object-left-top"
        />
      </div>
    </div>
  );
}

type Feature = {
  slug: string;
  name: string;
  headline: string;
  body: string;
  tools: string;
  cta: string;
  dark: boolean;
  background: string;
  visualBackground: string;
  visual: ReactNode;
};

const FEATURES: Feature[] = [
  {
    slug: "finguard",
    name: "FinGuard",
    headline: "Caught 64 of 75 frauds by checking 0.5% of payments.",
    body: "I tested two fraud models on 284,807 real card transactions. The fancier one caught one fewer, so I kept the simple one.",
    tools: "Python, scikit-learn",
    cta: "See how I tested it",
    dark: true,
    background: "#0C0B0D",
    visualBackground: "#1A1719",
    visual: <FraudDots />,
  },
  {
    slug: "dataflow",
    name: "DataFlow",
    headline: "99,441 orders moved, with every cent accounted for.",
    body: "A monthly data pipeline that checks each record, holds back the bad ones and builds clean tables for reporting.",
    tools: "Python, PostgreSQL, dbt, Docker",
    cta: "Follow the pipeline",
    dark: false,
    background: "#FBC98B",
    visualBackground: "#F79A45",
    visual: <RecordFlow />,
  },
  {
    slug: "touchline",
    name: "Touchline",
    headline: "Premier League odds, tested on matches it had never seen.",
    body: "A web app that turns 6,080 past matches into win, draw and loss probabilities. You can explore all 380 test matches.",
    tools: "Python, FastAPI, Next.js",
    cta: "Explore the matches",
    dark: false,
    background: "#FFFFFF",
    visualBackground: "#DCE9E1",
    visual: (
      <Screenshot
        src="/images/touchline/dashboard.png"
        alt="Touchline app showing win, draw and loss probabilities for Arsenal against Chelsea"
        width={1440}
        height={1040}
      />
    ),
  },
  {
    slug: "94x",
    name: "94X",
    headline: "The agency I founded, and the platform that runs it.",
    body: "Website, client enquiry tracking and content system in one, live on Cloudflare and covered by 585 automated tests.",
    tools: "Next.js, TypeScript, PostgreSQL",
    cta: "Look inside 94X",
    dark: true,
    background: "#C2410C",
    visualBackground: "#E4571B",
    visual: (
      <Screenshot
        src="/images/94x/homepage-hero-light.webp"
        alt="94X agency homepage with the headline Good things multiply"
        width={1012}
        height={640}
      />
    ),
  },
];

export function FeaturedWork() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Cards behind ease back as the next one arrives
    mm.add("(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      const slots = gsap.utils.toArray<HTMLElement>("[data-stack-slot]", section);
      slots.slice(0, -1).forEach((slot, i) => {
        const card = slot.querySelector("[data-stack-card]");
        gsap.to(card, {
          scale: 0.93,
          rotation: i % 2 ? 1.1 : -1.1,
          ease: "none",
          scrollTrigger: {
            trigger: slots[i + 1],
            start: "top bottom",
            end: "top 104px",
            scrub: 0.4,
          },
        });
      });
    });

    // Screenshots lean gently towards the pointer
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = gsap.utils.toArray<HTMLElement>("[data-stack-card]", section).map((card) => {
        const target = card.querySelector<HTMLElement>("[data-tilt]");
        if (!target) return () => {};
        gsap.set(target, { transformPerspective: 1100, transformOrigin: "60% 60%" });
        const opts = { duration: 0.7, ease: "power3.out" };
        const rx = gsap.quickTo(target, "rotationX", opts);
        const ry = gsap.quickTo(target, "rotationY", opts);
        const y = gsap.quickTo(target, "y", opts);
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          rx(((e.clientY - r.top) / r.height - 0.5) * -5);
          ry(((e.clientX - r.left) / r.width - 0.5) * 7);
          y(-8);
        };
        const leave = () => {
          rx(0);
          ry(0);
          y(0);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        return () => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        };
      });
      return () => {
        for (const fn of cleanups) fn();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="featured" ref={sectionRef} aria-labelledby="featured-heading" className="pt-10 pb-24 sm:pt-16 sm:pb-32">
      <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-6">
        <div data-reveal-scope className="mb-10 flex flex-col justify-between gap-5 px-1 md:mb-14 md:flex-row md:items-end">
          <h2
            id="featured-heading"
            data-reveal-lines
            className="max-w-2xl text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
            style={{ color: "var(--theme-text)" }}
          >
            Four projects worth your time.
          </h2>
          <Link href="/work" data-magnetic className="ed-btn-secondary w-fit">
            See all 9 projects
          </Link>
        </div>

        <div className="grid gap-5 lg:gap-10">
          {FEATURES.map((f) => (
            <div key={f.slug} data-stack-slot className="stack-slot">
              <article
                data-stack-card
                className={`grid overflow-hidden rounded-[28px] border border-black/[0.08] lg:h-[min(600px,calc(100svh-136px))] lg:grid-cols-[0.86fr_1.14fr] ${
                  f.dark ? "text-white" : "text-[#09090B]"
                }`}
                style={{ background: f.background }}
              >
                <div className="flex flex-col justify-between gap-8 p-6 sm:p-10">
                  <p className="text-lg font-semibold">{f.name}</p>
                  <div>
                    <h3 className="text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-[2.35rem]">
                      {f.headline}
                    </h3>
                    <p className={`mt-4 max-w-md text-base leading-relaxed ${f.dark ? "text-white/85" : "text-[#2B2422]"}`}>
                      {f.body}
                    </p>
                    <p className={`mt-3 text-sm ${f.dark ? "text-white/75" : "text-[#4A403D]"}`}>{f.tools}</p>
                  </div>
                  <Link
                    href={`/work/${f.slug}`}
                    data-magnetic
                    className={`inline-flex min-h-12 w-fit items-center rounded-2xl px-6 text-[0.9375rem] font-semibold transition-colors duration-200 ${
                      f.dark ? "bg-white text-[#09090B] hover:bg-[#FCE1C4]" : "bg-[#09090B] text-white hover:bg-[#2B2422]"
                    }`}
                  >
                    {f.cta}
                  </Link>
                </div>
                <div className="min-h-[300px] overflow-hidden lg:min-h-0" style={{ background: f.visualBackground }}>
                  {f.visual}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
