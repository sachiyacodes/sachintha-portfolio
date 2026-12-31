"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

/* Four working habits, each shown with a small thing visitors can play with */

const SPRING = { type: "spring", stiffness: 380, damping: 22 } as const;

const SAMPLE_ROWS = [
  { id: "a", raw: ["  kandy", "13/1/25", "1,200"], clean: ["Kandy", "13 Jan 2025", "1,200"] },
  { id: "b", raw: ["COLOMBO", "2025-01-14", "950 "], clean: ["Colombo", "14 Jan 2025", "950"] },
  { id: "c", raw: ["Colombo", "14 jan 25", "950"], clean: null, note: "Duplicate, removed" },
  { id: "d", raw: ["Galle", "15/1/25", "??"], clean: null, note: "No amount, held for review" },
];

const CHECKS = [
  { count: "454", label: "unit tests" },
  { count: "83", label: "database tests" },
  { count: "48", label: "browser tests" },
];

const WEEKS = 16;

function Tile({ className, title, body, children }: { className: string; title: string; body: ReactNode; children: ReactNode }) {
  return (
    <article data-reveal-card className={`flex flex-col gap-8 overflow-hidden rounded-[28px] p-6 sm:p-8 ${className}`}>
      <div>
        <h3 className="text-[1.6rem] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-[1.9rem]">{title}</h3>
        <p className="mt-3 max-w-md text-base leading-relaxed">{body}</p>
      </div>
      <div className="mt-auto">{children}</div>
    </article>
  );
}

function CleanTable() {
  const ref = useRef<HTMLDivElement | null>(null);
  const seen = useInView(ref, { once: true, amount: 0.7 });
  const reduced = useReducedMotion();
  const [clean, setClean] = useState(false);

  // Tidies itself once on arrival; after that the button is in charge
  useEffect(() => {
    if (!seen) return;
    const id = window.setTimeout(() => setClean(true), 900);
    return () => window.clearTimeout(id);
  }, [seen]);

  return (
    <div ref={ref}>
      <ul aria-label="Example sales records" className="grid gap-2">
        {SAMPLE_ROWS.map((row, i) => {
          const cells = clean && row.clean ? row.clean : row.raw;
          const out = clean && !row.clean;
          return (
            <motion.li
              key={row.id}
              initial={false}
              animate={
                reduced
                  ? { opacity: 1 }
                  : { rotate: clean ? 0 : [-1.6, 1.3, -0.8, 1.8][i], x: clean ? 0 : [6, -4, 10, -2][i] }
              }
              transition={{ ...SPRING, delay: reduced ? 0 : i * 0.07 }}
              className={`grid grid-cols-[1fr_1.1fr_0.7fr] items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-300 sm:text-base ${
                out ? "bg-white/35 text-[#4A2A12]" : "bg-white text-[#09090B]"
              }`}
            >
              {out ? (
                <>
                  <span className="line-through">{row.raw[0].trim()}</span>
                  <span className="col-span-2">{row.note}</span>
                </>
              ) : (
                cells.map((cell, c) => (
                  <motion.span
                    key={`${c}-${cell}`}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.07 }}
                    className={`whitespace-pre ${c === 2 ? "text-right tabular-nums" : ""}`}
                  >
                    {cell}
                  </motion.span>
                ))
              )}
            </motion.li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => setClean((c) => !c)}
        className="mt-5 min-h-11 cursor-pointer rounded-2xl bg-[#09090B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#2B2422]"
      >
        {clean ? "Mess it up again" : "Clean it up"}
      </button>
    </div>
  );
}

function TimeSplit() {
  const [cut, setCut] = useState(11);
  return (
    <div>
      <div aria-hidden="true" className="flex h-32 items-end gap-1.5 lg:h-44">
        {Array.from({ length: WEEKS }, (_, i) => {
          const train = i < cut;
          return (
            <motion.span
              key={`week-${i + 1}`}
              initial={false}
              animate={{ scaleY: train ? 0.55 : 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
              className={`h-full flex-1 origin-bottom rounded-md transition-colors duration-200 ${
                train ? "bg-white/25" : "bg-[#F97316]"
              }`}
            />
          );
        })}
      </div>
      <input
        type="range"
        min={4}
        max={WEEKS - 1}
        value={cut}
        onChange={(e) => setCut(Number(e.target.value))}
        aria-label="Weeks used for learning"
        aria-valuetext={`Learn from ${cut} weeks, test on ${WEEKS - cut}`}
        className="split-range mt-4 w-full cursor-pointer"
      />
      <p className="mt-3 text-base font-semibold">
        Learn from {cut} weeks, test on the next <span className="text-[#FB923C]">{WEEKS - cut}</span>.
      </p>
    </div>
  );
}

function Seesaw() {
  const reduced = useReducedMotion();
  const [fancyWins, setFancyWins] = useState(false);
  return (
    <div>
      <div aria-hidden="true" className="relative mx-auto h-[150px] max-w-[380px]">
        <motion.div
          initial={false}
          animate={{ rotate: fancyWins ? 9 : -9 }}
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 7 }}
          className="absolute inset-x-2 bottom-[52px]"
        >
          <span className="absolute bottom-3 left-3 h-14 w-14 rounded-2xl bg-[#F2792B]" />
          <svg aria-hidden="true" viewBox="0 0 72 72" className="absolute right-2 bottom-3 h-[72px] w-[72px]">
            <g fill="none" stroke="#09090B" strokeWidth="2">
              <path d="M12 14 L36 10 L60 16 L66 40 L52 64 L22 66 L6 44 Z M12 14 L40 38 L60 16 M6 44 L40 38 L66 40 M22 66 L40 38 L52 64 M36 10 L22 66 M12 14 L52 64 M60 16 L22 66" />
            </g>
            <g fill="#09090B">
              {["12 14", "36 10", "60 16", "66 40", "52 64", "22 66", "6 44", "40 38"].map((p) => {
                const [cx, cy] = p.split(" ");
                return <circle key={p} cx={cx} cy={cy} r="4.5" />;
              })}
            </g>
          </svg>
          <span className="block h-3 rounded-full bg-[#09090B]" />
        </motion.div>
        <svg aria-hidden="true" viewBox="0 0 60 54" className="absolute bottom-0 left-1/2 h-[54px] w-[60px] -translate-x-1/2">
          <path d="M30 2 L58 54 H2 Z" fill="#09090B" />
        </svg>
      </div>
      <fieldset className="mt-5 flex flex-wrap gap-2">
        <legend className="mb-3 text-base font-semibold">Is the fancy model clearly better?</legend>
        {[
          { label: "Only slightly", value: false },
          { label: "Yes, clearly", value: true },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={fancyWins === o.value}
            onClick={() => setFancyWins(o.value)}
            className={`min-h-11 cursor-pointer rounded-2xl px-5 text-sm font-semibold transition-colors ${
              fancyWins === o.value ? "bg-[#09090B] text-white" : "bg-black/[0.07] text-[#09090B] hover:bg-black/[0.12]"
            }`}
          >
            {o.label}
          </button>
        ))}
      </fieldset>
      <p aria-live="polite" className="mt-3 text-base">
        {fancyWins ? "Then it earns its place." : "Then the simple one stays."}
      </p>
    </div>
  );
}

function CheckList() {
  const ref = useRef<HTMLUListElement | null>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const on = seen || Boolean(reduced);
  return (
    <ul ref={ref} className="grid gap-5 sm:grid-cols-3">
      {CHECKS.map((c, i) => (
        <li key={c.label} className="flex items-center gap-4 sm:flex-col sm:items-start">
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ scale: on ? 1 : 0.4, rotate: on ? 0 : -40 }}
            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 11, delay: 0.25 + i * 0.22 }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
              <motion.path
                d="M5 12.5 L10 17.5 L19 7"
                fill="none"
                stroke="#B93A0B"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: on ? 1 : 0 }}
                transition={reduced ? { duration: 0 } : { duration: 0.35, delay: 0.45 + i * 0.22 }}
              />
            </svg>
          </motion.span>
          <p>
            <span className="block text-5xl leading-none font-semibold tracking-[-0.045em] sm:text-7xl">{c.count}</span>
            <span className="mt-1 block text-base">{c.label}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export function HowIWork() {
  return (
    <section id="disciplines" aria-labelledby="disciplines-heading" className="pt-6 pb-24 sm:pb-32">
      <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-6">
        <div data-reveal-scope className="mb-10 px-1 md:mb-14">
          <h2
            id="disciplines-heading"
            data-reveal-lines
            className="max-w-3xl text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
            style={{ color: "var(--theme-text)" }}
          >
            Four habits behind everything I build.
          </h2>
        </div>

        <div data-reveal-scope className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Tile
            className="bg-[#FBC98B] text-[#09090B] lg:col-span-7"
            title="Clean the data first."
            body="Real data is messy. I fix what can be fixed and set aside what can't, so nothing bad slips through quietly."
          >
            <CleanTable />
          </Tile>
          <Tile
            className="bg-[#0C0B0D] text-white lg:col-span-5"
            title="Test on the future."
            body="A model only gets to learn from the past. Then I score it on weeks it has never seen. Drag to move the line."
          >
            <TimeSplit />
          </Tile>
          <Tile
            className="border border-black/[0.08] bg-white text-[#09090B] lg:col-span-5"
            title="Keep it simple."
            body="A complex model has to win clearly. In FinGuard it didn't, so I kept the simple one. Touchline and RetailPulse kept their baselines too."
          >
            <Seesaw />
          </Tile>
          <Tile
            className="bg-[#B93A0B] text-white lg:col-span-7"
            title="Build fast with AI, then check it."
            body="AI helps me move quickly. Automated tests tell me whether the result works. These are the checks on the 94X site."
          >
            <CheckList />
          </Tile>
        </div>
      </div>
    </section>
  );
}
