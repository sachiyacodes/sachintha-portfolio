"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Ball } from "@/components/Ball";
import { GAME_ROUNDS, type GameMatch, type Outcome } from "@/data/demos/matchGame";

const OUTCOMES: Outcome[] = ["H", "D", "A"];
const BALL_X: Record<Outcome, string> = { H: "12%", D: "50%", A: "88%" };
const REVEAL_MS = 750;

function modelPick(match: GameMatch): Outcome {
  return OUTCOMES[match.probs.indexOf(Math.max(...match.probs))];
}

function outcomeText(outcome: Outcome, match: GameMatch) {
  if (outcome === "D") return "Draw";
  return `${outcome === "H" ? match.home : match.away} win`;
}

function matchDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function ScoreMarks({ label, marks }: { label: string; marks: Array<boolean | null> }) {
  const total = marks.filter(Boolean).length;
  return (
    <div className="flex items-center gap-3">
      <span className="w-12 text-sm font-semibold">{label}</span>
      <span aria-hidden="true" className="flex gap-1.5">
        {marks.map((mark, i) => (
          <motion.span
            key={i}
            initial={false}
            animate={{ scale: mark === null ? 0.6 : 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 14 }}
            className={`h-3.5 w-3.5 rounded-full ${
              mark ? "bg-[#F97316]" : mark === false ? "border-2 border-white/45" : "bg-white/20"
            }`}
          />
        ))}
      </span>
      <span className="text-xl font-semibold tabular-nums">{total}</span>
    </div>
  );
}

export function MatchGame() {
  const reduced = useReducedMotion();
  const [round, setRound] = useState(0);
  const [picks, setPicks] = useState<Outcome[]>([]);
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const firstAnswerRef = useRef<HTMLButtonElement | null>(null);
  const movedOn = useRef(false);

  const matches = GAME_ROUNDS[round];
  const finished = step >= matches.length;
  const match = matches[Math.min(step, matches.length - 1)];
  const pick = picks[step];
  const model = modelPick(match);
  const settled = finished ? matches.length : step + (revealed ? 1 : 0);

  const youMarks = matches.map((m, i) => (i < settled ? picks[i] === m.result : null));
  const modelMarks = matches.map((m, i) => (i < settled ? modelPick(m) === m.result : null));
  const you = youMarks.filter(Boolean).length;
  const them = modelMarks.filter(Boolean).length;

  // The ball rolls to your pick first, then to what really happened
  useEffect(() => {
    if (!pick || revealed) return;
    const id = window.setTimeout(() => setRevealed(true), reduced ? 0 : REVEAL_MS);
    return () => window.clearTimeout(id);
  }, [pick, revealed, reduced]);

  useEffect(() => {
    if (revealed) nextRef.current?.focus({ preventScroll: true });
  }, [revealed]);

  // "Next match" disappears when pressed, so hand keyboard focus to the new answers
  useEffect(() => {
    if (!movedOn.current || revealed || pick || finished) return;
    movedOn.current = false;
    firstAnswerRef.current?.focus({ preventScroll: true });
  }, [revealed, pick, finished]);

  const next = () => {
    movedOn.current = true;
    if (finished) {
      setRound((r) => (r + 1) % GAME_ROUNDS.length);
      setPicks([]);
      setStep(0);
    } else {
      setStep((s) => s + 1);
    }
    setRevealed(false);
  };

  const ballAt: Outcome = finished ? "D" : revealed ? match.result : (pick ?? "D");

  let message = "Who won? Take a guess.";
  if (finished) {
    message =
      you > them
        ? `You beat my model, ${you} to ${them}.`
        : you < them
          ? `My model wins this one, ${them} to ${you}.`
          : `A tie, ${you} each.`;
  } else if (revealed) {
    const result = match.result === "D" ? "It was a draw." : `${outcomeText(match.result, match).replace(/ win$/, "")} won.`;
    const youRight = pick === match.result;
    const modelRight = model === match.result;
    message = `${result} ${
      youRight && modelRight
        ? "You both got it."
        : youRight
          ? "You got it, my model didn't."
          : modelRight
            ? "My model got it."
            : "Nobody saw that coming."
    }`;
  }

  return (
    <section id="play" aria-labelledby="play-heading" className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        <div data-reveal-scope className="mb-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
          <h2
            id="play-heading"
            data-reveal-lines
            className="max-w-2xl text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
            style={{ color: "var(--theme-text)" }}
          >
            Can you beat my model?
          </h2>
          <p data-reveal-block className="max-w-lg text-base leading-relaxed" style={{ color: "var(--theme-muted)" }}>
            Five real Premier League matches from 2025/26. Touchline made these predictions without
            seeing the results. Now it&apos;s your turn.
          </p>
        </div>

        <div data-reveal-scope>
          <div
            data-reveal-card
            className="overflow-hidden rounded-[28px] border border-white/[0.12] bg-[#141214] text-white"
          >
            {/* Pitch */}
            <div className="relative h-[210px] overflow-hidden bg-[#F2792B] text-[#09090B] sm:h-[280px]">
              <div aria-hidden="true" className="pitch-stripes absolute inset-0" />
              <svg
                aria-hidden="true"
                viewBox="0 0 1200 280"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 hidden h-full w-full sm:block"
              >
                <g fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="3">
                  <path d="M600 64 V108 M600 240 V280" />
                  <circle cx="600" cy="174" r="66" />
                  <path d="M0 106 H150 V242 H0 M1200 106 H1050 V242 H1200" />
                  <path d="M150 138 A46 46 0 0 1 150 210 M1050 138 A46 46 0 0 0 1050 210" />
                </g>
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 360 210"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full sm:hidden"
              >
                <g fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="2">
                  <path d="M180 72 V88 M180 172 V210" />
                  <circle cx="180" cy="130" r="42" />
                  <path d="M0 82 H62 V178 H0 M360 82 H298 V178 H360" />
                </g>
              </svg>

              <motion.div
                key={`${round}-${step}`}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-start justify-between gap-6 p-5 sm:p-8"
              >
                <p className="text-2xl leading-none font-semibold tracking-[-0.03em] sm:text-5xl">{match.home}</p>
                <p className="text-right text-2xl leading-none font-semibold tracking-[-0.03em] sm:text-5xl">
                  {match.away}
                </p>
              </motion.div>

              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  left: BALL_X[ballAt],
                  rotate: ballAt === "H" ? -540 : ballAt === "A" ? 540 : 0,
                }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 13 }}
                className="absolute top-[62%] -ml-5 h-10 w-10 -translate-y-1/2 sm:-ml-7 sm:h-14 sm:w-14"
              >
                <Ball />
              </motion.div>

              <p className="absolute inset-x-0 top-[52px] text-center text-sm font-medium sm:top-9">
                {matchDate(match.date)}
              </p>
            </div>

            {/* Guess, then see the model's odds in the same place */}
            <div className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
              <div>
                <p aria-live="polite" className="min-h-[3.6rem] text-2xl leading-tight font-semibold tracking-[-0.025em] sm:min-h-0 sm:text-3xl">
                  {message}
                </p>
                <div className="mt-3 grid gap-2.5 sm:mt-5 sm:grid-cols-3">
                  {OUTCOMES.map((outcome, i) => {
                    const isResult = revealed && match.result === outcome;
                    const isPick = pick === outcome;
                    return (
                      <motion.button
                        key={outcome}
                        ref={i === 0 ? firstAnswerRef : undefined}
                        type="button"
                        disabled={Boolean(pick) || finished}
                        onClick={() => setPicks((p) => [...p, outcome])}
                        whileHover={pick || finished || reduced ? undefined : { y: -4 }}
                        whileTap={pick || finished || reduced ? undefined : { scale: 0.96 }}
                        transition={{ type: "spring", stiffness: 500, damping: 18 }}
                        className={`relative flex min-h-[60px] items-center justify-between gap-3 overflow-hidden rounded-2xl border-2 px-4 py-3 text-left sm:min-h-[84px] sm:flex-col sm:items-start sm:justify-center sm:gap-0 ${
                          isPick ? "border-white" : "border-transparent"
                        } ${pick || finished ? "bg-white/[0.08]" : "cursor-pointer bg-white/[0.12] hover:bg-white/[0.18]"}`}
                      >
                        <motion.span
                          aria-hidden="true"
                          initial={false}
                          animate={{ scaleX: revealed || finished ? match.probs[i] : 0 }}
                          transition={{ duration: reduced ? 0 : 0.8, ease: [0.16, 1, 0.3, 1], delay: revealed && !reduced ? i * 0.07 : 0 }}
                          className={`absolute inset-0 origin-left ${isResult ? "bg-[#C2410C]" : "bg-white/[0.14]"}`}
                        />
                        <span className="relative block text-base font-semibold">{outcomeText(outcome, match)}</span>
                        <span className="relative block text-sm text-white/85 sm:mt-1">
                          {revealed || finished
                            ? `Model said ${Math.round(match.probs[i] * 100)}%`
                            : isPick
                              ? "Your pick"
                              : "\u00A0"}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6">
                <div className="grid gap-3">
                  <ScoreMarks label="You" marks={youMarks} />
                  <ScoreMarks label="Model" marks={modelMarks} />
                </div>
                <div className="flex min-h-12 flex-wrap gap-2.5">
                  {(revealed || finished) && (
                    <motion.button
                      ref={nextRef}
                      type="button"
                      onClick={next}
                      initial={reduced ? false : { opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 17 }}
                      className="min-h-12 cursor-pointer rounded-2xl bg-white px-6 text-[0.9375rem] font-semibold text-[#09090B] hover:bg-[#FCE1C4]"
                    >
                      {finished ? "Play five more" : step === matches.length - 1 ? "See final score" : "Next match"}
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <p data-reveal-block className="mt-5 text-sm leading-relaxed" style={{ color: "var(--theme-muted)" }}>
            Over the full season, the model got 181 of 380 results right.{" "}
            <Link
              href="/work/touchline#interactive-demo"
              className="font-semibold underline underline-offset-4"
              style={{ color: "var(--theme-text)" }}
            >
              Explore every match
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
