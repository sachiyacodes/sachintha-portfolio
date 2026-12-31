"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { ensureLoaderPromise } from "@/components/motion/SessionPreloader";
import { AnimatedCounter } from "@/components/Reveal";

export type HeroFact = { value: string; label: string };

const POP = { type: "spring", stiffness: 340, damping: 15 } as const;

/* Scattered rows that straighten up. Hovering knocks them over again. */
const ROWS = [
  { id: "a", width: "84%", messy: { rotate: -9, x: "6%", y: "-14%" } },
  { id: "b", width: "62%", messy: { rotate: 7, x: "34%", y: "10%" } },
  { id: "c", width: "74%", messy: { rotate: -5, x: "-6%", y: "-6%" } },
  { id: "d", width: "84%", messy: { rotate: 8, x: "12%", y: "16%" } },
];

const DOTS = Array.from({ length: 24 }, (_, i) => ({ id: `dot-${i}`, missed: i === 6 || i === 17 }));

const APPS = [
  "/images/94x/homepage-hero-light.webp",
  "/images/touchline/dashboard.png",
  "/images/retailpulse/dashboard.png",
  "/images/ud-camera-dashboard-sanitized.png",
];

function Chip({
  show,
  order,
  className,
  onHover,
  children,
}: {
  show: boolean;
  order: number;
  className: string;
  onHover?: () => void;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={show || reduced ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -25 }}
      whileHover={reduced ? undefined : { scale: 1.08, rotate: -3 }}
      transition={{ ...POP, delay: show && !reduced ? 0.35 + order * 0.13 : 0 }}
      onHoverStart={onHover}
      className={`hero-chip ${className}`}
    >
      {children}
    </motion.span>
  );
}

function RowsChip({ show }: { show: boolean }) {
  const reduced = useReducedMotion();
  const [tidy, setTidy] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!show) return;
    setTidy(false);
    const id = window.setTimeout(() => setTidy(true), run === 0 ? 1500 : 700);
    return () => window.clearTimeout(id);
  }, [show, run]);

  return (
    <Chip show={show} order={1} onHover={() => setRun((r) => r + 1)} className="w-[1.95em] bg-[#C2410C]">
      <span className="absolute inset-[17%_12%] flex flex-col justify-between">
        {ROWS.map((row, i) => (
          <motion.span
            key={row.id}
            initial={false}
            animate={tidy || reduced ? { rotate: 0, x: 0, y: 0 } : row.messy}
            transition={{ ...POP, delay: i * 0.06 }}
            className="block h-[17%] rounded-full"
            style={{ width: row.width, background: i === 2 ? "#FBC98B" : "#FFFFFF" }}
          />
        ))}
      </span>
    </Chip>
  );
}

function DotsChip({ show }: { show: boolean }) {
  const reduced = useReducedMotion();
  const [lit, setLit] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!show) return;
    setLit(false);
    const id = window.setTimeout(() => setLit(true), run === 0 ? 1100 : 250);
    return () => window.clearTimeout(id);
  }, [show, run]);

  return (
    <Chip show={show} order={2} onHover={() => setRun((r) => r + 1)} className="w-[1.98em] bg-[#141214]">
      <span className="absolute inset-[17%_8%] grid grid-cols-8 place-items-center">
        {DOTS.map((dot, i) => {
          const on = (lit || reduced) && !dot.missed;
          return (
            <span
              key={dot.id}
              className="h-[0.145em] w-[0.145em] rounded-full"
              style={{
                background: on ? "#F97316" : "#4A4346",
                transform: on ? "scale(1)" : "scale(0.7)",
                transition: `background-color 200ms ease ${i * 32}ms, transform 420ms cubic-bezier(0.34, 1.8, 0.5, 1) ${i * 32}ms`,
              }}
            />
          );
        })}
      </span>
    </Chip>
  );
}

function AppsChip({ show }: { show: boolean }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [turns, setTurns] = useState(0);

  // One lap through the projects, then it rests until someone hovers
  useEffect(() => {
    if (!show || reduced || turns >= APPS.length) return;
    const id = window.setTimeout(
      () => {
        setIndex((i) => (i + 1) % APPS.length);
        setTurns((t) => t + 1);
      },
      turns === 0 ? 2300 : 1300,
    );
    return () => window.clearTimeout(id);
  }, [show, reduced, turns]);

  return (
    <Chip show={show} order={3} onHover={() => setIndex((i) => (i + 1) % APPS.length)} className="w-[2.2em] bg-white">
      {APPS.map((src, i) => (
        <motion.span
          key={src}
          initial={false}
          animate={{ y: i === index ? "0%" : "101%", zIndex: i === index ? 2 : 1 }}
          transition={
            reduced || i !== index
              ? { duration: 0, delay: i === index || reduced ? 0 : 0.45 }
              : { type: "spring", stiffness: 220, damping: 24 }
          }
          className="absolute inset-0"
        >
          <Image src={src} alt="" fill sizes="240px" className="object-cover object-left-top" />
        </motion.span>
      ))}
    </Chip>
  );
}

function Line({ i, children }: { i: number; children: ReactNode }) {
  return (
    <span className="sentence-line" style={{ "--i": i } as CSSProperties}>
      <span className="sentence-text">{children}</span>
    </span>
  );
}

export function HomeHero({ facts }: { facts: HeroFact[] }) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [ready, setReady] = useState(false);
  const show = ready && inView;

  useEffect(() => {
    let alive = true;
    ensureLoaderPromise().then(() => {
      if (alive) window.requestAnimationFrame(() => alive && setReady(true));
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section ref={ref} aria-labelledby="hero-heading" className="px-3 pt-3 pb-10 text-[#09090B] sm:px-6 sm:pt-4 sm:pb-14">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="flex lg:min-h-[min(760px,calc(100svh-96px))] flex-col justify-between gap-12 rounded-[28px] bg-[#FBC98B] p-6 sm:p-10 lg:p-14">
          <h1 id="hero-heading" className={`hero-sentence ${show ? "is-in" : ""}`}>
            <Line i={0}>
              Hi, I&apos;m{" "}
              <span className="whitespace-nowrap">
                Sachintha.
                <Chip show={show} order={0} className="w-[0.92em] !rounded-full bg-[#F2792B]">
                  <Image
                    src="/images/sachintha-portrait-cutout.png"
                    alt=""
                    width={1024}
                    height={764}
                    priority
                    sizes="240px"
                    className="absolute top-[4%] left-1/2 h-auto w-[198%] max-w-none -translate-x-[50%]"
                  />
                </Chip>
              </span>{" "}
            </Line>
            <Line i={1}>
              I turn messy{" "}
              <span className="whitespace-nowrap">
                data
                <RowsChip show={show} />
              </span>{" "}
            </Line>
            <Line i={2}>
              into tested{" "}
              <span className="whitespace-nowrap">
                models
                <DotsChip show={show} />
              </span>{" "}
            </Line>
            <Line i={3}>
              and working{" "}
              <span className="whitespace-nowrap">
                apps.
                <AppsChip show={show} />
              </span>
            </Line>
          </h1>

          <div data-reveal-scope data-reveal-hero className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <p data-reveal-block className="max-w-[30rem] text-lg leading-relaxed">
              Data science undergraduate at KDU in Sri Lanka, and founder of{" "}
              <Link href="/work/94x" className="font-semibold underline underline-offset-4">
                94X
              </Link>
              . I&apos;m open to internships.
            </p>
            <div data-reveal-pop className="flex shrink-0 flex-wrap gap-3 md:flex-nowrap">
              <a
                href="#featured"
                data-magnetic
                className="inline-flex min-h-14 items-center whitespace-nowrap rounded-2xl bg-[#09090B] px-7 text-base font-semibold text-white transition-colors hover:bg-[#2B2422]"
              >
                See my work
              </a>
              <Link
                href="/contact"
                data-magnetic
                className="inline-flex min-h-14 items-center whitespace-nowrap rounded-2xl bg-white px-7 text-base font-semibold transition-colors hover:bg-[#FFF1E0]"
              >
                Contact me
              </Link>
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 px-1 lg:mt-16 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1.5 text-base text-[#524B4B]">{fact.label}</dt>
              <dd className="text-[1.9rem] leading-none font-semibold tracking-[-0.04em] tabular-nums sm:text-5xl">
                <AnimatedCounter value={fact.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
