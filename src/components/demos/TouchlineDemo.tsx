"use client";

import { ArrowLeftRight, ArrowUpRight, Info } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, Card } from "@/components/ui/primitives";
import rawData from "@/data/demos/touchlineConfirmation.json";

interface FixtureRecord {
  d: string; // YYYY-MM-DD
  h: string; // Home club
  a: string; // Away club
  r: "H" | "D" | "A"; // Actual result
  c: string; // Rolling fit cutoff YYYY-MM-DD
  bp: [number, number, number]; // Baseline calibrated [Home, Draw, Away]
  sp: [number, number, number]; // Challenger calibrated [Home, Draw, Away]
  bl: number; // Baseline match log loss
  sl: number; // Challenger match log loss
}

const OUTCOME_META = [
  { key: "H" as const, index: 0, label: "Home win", short: "HOME" },
  { key: "D" as const, index: 1, label: "Draw", short: "DRAW" },
  { key: "A" as const, index: 2, label: "Away win", short: "AWAY" },
];

function topPick(probs: [number, number, number]): "H" | "D" | "A" {
  const [pH, pD, pA] = probs;
  if (pA >= pD && pA >= pH) return "A";
  if (pD >= pA && pD >= pH) return "D";
  return "H";
}

function formatPct(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function outcomeLabel(code: "H" | "D" | "A", home: string, away: string): string {
  if (code === "H") return `${home} win (Home)`;
  if (code === "A") return `${away} win (Away)`;
  return "Draw";
}

export function TouchlineDemo() {
  const fixtures = rawData.fixtures as FixtureRecord[];
  const clubs = rawData.clubs;

  // Deterministic notable real fixtures computed directly from the 380-match artifact
  const presets = useMemo(() => {
    let strongestHome = fixtures[0];
    let peakDrawProb = fixtures[0];
    let modelSplit = fixtures[0];
    let biggestUpset = fixtures[0];

    for (const f of fixtures) {
      if (f.bp[0] > strongestHome.bp[0]) strongestHome = f;
      if (f.bp[1] > peakDrawProb.bp[1]) peakDrawProb = f;
      if (topPick(f.bp) !== topPick(f.sp)) {
        const gap = Math.abs(f.bp[0] - f.sp[0]) + Math.abs(f.bp[2] - f.sp[2]);
        const bestGap =
          Math.abs(modelSplit.bp[0] - modelSplit.sp[0]) +
          Math.abs(modelSplit.bp[2] - modelSplit.sp[2]);
        if (topPick(modelSplit.bp) === topPick(modelSplit.sp) || gap > bestGap) {
          modelSplit = f;
        }
      }
      if (f.bl > biggestUpset.bl) biggestUpset = f;
    }

    return [
      {
        id: "opening",
        label: "Season opener",
        home: fixtures[0].h,
        away: fixtures[0].a,
      },
      {
        id: "strongest-home",
        label: "Highest home probability",
        home: strongestHome.h,
        away: strongestHome.a,
      },
      {
        id: "peak-draw",
        label: "Peak draw probability (0% argmax)",
        home: peakDrawProb.h,
        away: peakDrawProb.a,
      },
      {
        id: "model-split",
        label: "Baseline vs challenger disagreement",
        home: modelSplit.h,
        away: modelSplit.a,
      },
      {
        id: "biggest-upset",
        label: "Largest log-loss upset",
        home: biggestUpset.h,
        away: biggestUpset.a,
      },
    ];
  }, [fixtures]);

  const [homeClub, setHomeClub] = useState<string>(fixtures[0].h);
  const [awayClub, setAwayClub] = useState<string>(fixtures[0].a);

  const awayOptions = useMemo(
    () => clubs.filter((club) => club !== homeClub),
    [clubs, homeClub],
  );

  const activeFixture = useMemo(() => {
    return (
      fixtures.find((f) => f.h === homeClub && f.a === awayClub) ??
      fixtures.find((f) => f.h === homeClub) ??
      fixtures[0]
    );
  }, [fixtures, homeClub, awayClub]);

  const clubStats = useMemo(() => {
    const teamFixtures = fixtures.filter(
      (f) => f.h === activeFixture.h || f.a === activeFixture.h,
    );
    let baseHits = 0;
    let baseLossSum = 0;
    for (const f of teamFixtures) {
      if (topPick(f.bp) === f.r) baseHits += 1;
      baseLossSum += f.bl;
    }
    return {
      club: activeFixture.h,
      matches: teamFixtures.length,
      accuracyPct: ((baseHits / teamFixtures.length) * 100).toFixed(1),
      meanLogLoss: (baseLossSum / teamFixtures.length).toFixed(4),
    };
  }, [fixtures, activeFixture.h]);

  const baseTop = topPick(activeFixture.bp);
  const chalTop = topPick(activeFixture.sp);
  const baseHit = baseTop === activeFixture.r;
  const chalHit = chalTop === activeFixture.r;
  const lossDelta = activeFixture.sl - activeFixture.bl;

  function handleHomeChange(nextHome: string) {
    setHomeClub(nextHome);
    if (nextHome === awayClub) {
      const fallbackAway = clubs.find((c) => c !== nextHome) ?? clubs[0];
      setAwayClub(fallbackAway);
    }
  }

  function handleSwapTeams() {
    const prevHome = activeFixture.h;
    const prevAway = activeFixture.a;
    setHomeClub(prevAway);
    setAwayClub(prevHome);
  }

  const commitUrl = `https://github.com/${rawData.provenance.repo}/blob/${rawData.provenance.commit}/artifacts/research-v2/confirmation.json`;

  return (
    <section aria-labelledby="touchline-demo-heading" className="mb-12">
      <Card className="overflow-hidden border-emerald-400/20">
        {/* Top Provenance Header */}
        <div className="border-b border-white/[0.08] bg-surface-2/50 px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-semibold text-emerald-400 uppercase">
                Interactive Artifact · 2025/26 Out-of-Time Confirmation
              </span>
              <Badge tone="success">Real data · 380 fixtures</Badge>
            </div>
            <a
              href={commitUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1 font-mono text-sm text-text-muted underline decoration-white/25 underline-offset-4 hover:text-emerald-300"
            >
              <span>confirmation.json @ {rawData.provenance.commit.slice(0, 7)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <h2 id="touchline-demo-heading" className="mt-2 text-xl font-bold text-text">
            Inspect calibrated probabilities across all 380 unseen 2025/26 matches
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Select any Premier League club pairing to compare the{" "}
            <strong className="text-zinc-200">Retained Logistic Baseline</strong> against the{" "}
            <strong className="text-zinc-200">Rejected Challenger</strong> using only pre-match
            history up to each rolling cutoff date. Historical evaluation artifact — not live
            betting advice.
          </p>
        </div>

        <div className="p-5 sm:p-6">
          {/* Quick Preset Chips */}
          <div className="mb-5">
            <p className="mb-2 font-mono text-sm text-text-muted">
              Notable out-of-time fixtures:
            </p>
            <div className="flex flex-wrap gap-2">
              {presets.map((preset) => {
                const isSelected =
                  activeFixture.h === preset.home && activeFixture.a === preset.away;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setHomeClub(preset.home);
                      setAwayClub(preset.away);
                    }}
                    aria-pressed={isSelected}
                    className={`min-h-10 rounded-xl border px-3 py-1.5 text-left text-sm font-medium transition-colors ${
                      isSelected
                        ? "border-emerald-400/60 bg-emerald-400/14 text-emerald-200"
                        : "border-white/10 bg-surface-2 text-zinc-300 hover:border-white/25 hover:text-text"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Team Selectors */}
          <div className="grid grid-cols-1 items-end gap-3 rounded-xl border border-white/[0.08] bg-surface-2/60 p-4 sm:grid-cols-[1fr_auto_1fr]">
            <div>
              <label
                htmlFor="touchline-home-select"
                className="block font-mono text-sm text-text-muted uppercase"
              >
                Home Club
              </label>
              <select
                id="touchline-home-select"
                value={activeFixture.h}
                onChange={(e) => handleHomeChange(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-white/14 bg-bg px-3.5 py-2 text-base font-medium text-text focus:border-emerald-400"
              >
                {clubs.map((club) => (
                  <option key={club} value={club}>
                    {club}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSwapTeams}
              aria-label={`Reverse fixture: ${activeFixture.a} versus ${activeFixture.h}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/14 bg-surface px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-text"
            >
              <ArrowLeftRight className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Reverse fixture</span>
            </button>

            <div>
              <label
                htmlFor="touchline-away-select"
                className="block font-mono text-sm text-text-muted uppercase"
              >
                Away Club
              </label>
              <select
                id="touchline-away-select"
                value={activeFixture.a}
                onChange={(e) => setAwayClub(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-white/14 bg-bg px-3.5 py-2 text-base font-medium text-text focus:border-emerald-400"
              >
                {awayOptions.map((club) => (
                  <option key={club} value={club}>
                    {club}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live Match Header & Verdict */}
          <div
            aria-live="polite"
            className="mt-5 rounded-xl border border-white/[0.08] bg-bg/70 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <p className="font-mono text-sm text-text-muted">
                  Fixture date: <span className="text-zinc-200">{activeFixture.d}</span> · Fit
                  cutoff (strictly prior matches):{" "}
                  <span className="text-zinc-200">{activeFixture.c}</span>
                </p>
                <h3 className="mt-1 text-xl font-bold text-text sm:text-2xl">
                  {activeFixture.h}{" "}
                  <span className="font-mono text-base font-normal text-text-muted">vs</span>{" "}
                  {activeFixture.a}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="neutral">
                  Actual: {outcomeLabel(activeFixture.r, activeFixture.h, activeFixture.a)}
                </Badge>
                <Badge tone={baseHit ? "success" : "warn"}>
                  Baseline argmax: {baseTop} ({baseHit ? "Hit" : "Miss"})
                </Badge>
                <Badge tone={chalHit ? "success" : "warn"}>
                  Challenger argmax: {chalTop} ({chalHit ? "Hit" : "Miss"})
                </Badge>
              </div>
            </div>

            {/* Hand-rolled SVG Dual-Bar Probability Comparison */}
            <div className="mt-5 grid gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                    <span
                      className="inline-block h-3 w-3 rounded-sm bg-emerald-400"
                      aria-hidden="true"
                    />
                    Retained Baseline (T={rawData.summary.baseline.temperature})
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium text-zinc-300">
                    <span
                      className="inline-block h-3 w-3 rounded-sm bg-sky-400"
                      aria-hidden="true"
                    />
                    Rejected Challenger (T={rawData.summary.challenger.temperature})
                  </span>
                </div>
                <span className="font-mono text-sm text-text-muted">
                  Dashed marker = 33.3% uniform reference
                </span>
              </div>

              <div className="grid gap-3.5">
                {OUTCOME_META.map((outcome) => {
                  const baseProb = activeFixture.bp[outcome.index];
                  const chalProb = activeFixture.sp[outcome.index];
                  const isActual = activeFixture.r === outcome.key;
                  const isBaseTop = baseTop === outcome.key;
                  const isChalTop = chalTop === outcome.key;

                  return (
                    <div
                      key={outcome.key}
                      className={`rounded-xl border p-3.5 transition-colors ${
                        isActual
                          ? "border-emerald-400/45 bg-emerald-400/[0.05]"
                          : "border-white/[0.07] bg-surface/80"
                      }`}
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-bold text-text">
                            {outcome.short}
                          </span>
                          <span className="text-sm text-zinc-300">
                            {outcome.key === "H"
                              ? activeFixture.h
                              : outcome.key === "A"
                                ? activeFixture.a
                                : "Split points"}
                          </span>
                          {isActual && (
                            <span className="rounded-md border border-emerald-400/35 bg-emerald-400/15 px-2 py-0.5 font-mono text-sm font-medium text-emerald-200">
                              Actual outcome
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
                          <span className="text-emerald-300">
                            Base: {formatPct(baseProb)}
                            {isBaseTop ? " ★" : ""}
                          </span>
                          <span className="text-sky-300">
                            Chal: {formatPct(chalProb)}
                            {isChalTop ? " ★" : ""}
                          </span>
                        </div>
                      </div>

                      {/* Pure hand-rolled SVG dual horizontal bar chart */}
                      <svg
                        viewBox="0 0 400 32"
                        className="h-8 w-full overflow-visible"
                        role="img"
                        aria-label={`${outcome.label} calibrated probability: Retained Baseline ${formatPct(baseProb)}, Rejected Challenger ${formatPct(chalProb)}`}
                      >
                        {/* Background tracks */}
                        <rect
                          x="0"
                          y="2"
                          width="400"
                          height="11"
                          rx="4"
                          fill="rgba(255,255,255,0.06)"
                        />
                        <rect
                          x="0"
                          y="18"
                          width="400"
                          height="11"
                          rx="4"
                          fill="rgba(255,255,255,0.06)"
                        />

                        {/* Baseline bar */}
                        <rect
                          x="0"
                          y="2"
                          width={Math.max(4, Number((baseProb * 400).toFixed(1)))}
                          height="11"
                          rx="4"
                          fill="#34D399"
                        />

                        {/* Challenger bar */}
                        <rect
                          x="0"
                          y="18"
                          width={Math.max(4, Number((chalProb * 400).toFixed(1)))}
                          height="11"
                          rx="4"
                          fill="#38BDF8"
                        />

                        {/* 33.3% uniform prior reference line */}
                        <line
                          x1="133.3"
                          y1="0"
                          x2="133.3"
                          y2="31"
                          stroke="rgba(255,255,255,0.32)"
                          strokeWidth="1.25"
                          strokeDasharray="3 3"
                        />
                      </svg>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Per-match & Club Log-Loss Readout */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.08] bg-surface p-3.5">
                <p className="font-mono text-sm text-text-muted">Baseline match log loss</p>
                <p className="mt-1 font-mono text-lg font-bold text-emerald-300">
                  {activeFixture.bl.toFixed(4)}
                </p>
                <p className="mt-0.5 text-sm text-text-muted">
                  -ln({formatPct(
                    activeFixture.r === "H"
                      ? activeFixture.bp[0]
                      : activeFixture.r === "D"
                        ? activeFixture.bp[1]
                        : activeFixture.bp[2],
                  )}{" "}
                  assigned to actual)
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-surface p-3.5">
                <p className="font-mono text-sm text-text-muted">Challenger match log loss</p>
                <p className="mt-1 font-mono text-lg font-bold text-sky-300">
                  {activeFixture.sl.toFixed(4)}
                </p>
                <p className="mt-0.5 text-sm text-text-muted">
                  Delta:{" "}
                  <span
                    className={
                      lossDelta <= 0 ? "font-mono text-emerald-300" : "font-mono text-amber-300"
                    }
                  >
                    {lossDelta > 0 ? "+" : ""}
                    {lossDelta.toFixed(4)}
                  </span>{" "}
                  ({lossDelta <= 0 ? "challenger sharper" : "baseline sharper"})
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-surface p-3.5">
                <p className="font-mono text-sm text-text-muted">
                  {clubStats.club} season profile
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-text">
                  {clubStats.accuracyPct}%{" "}
                  <span className="text-sm font-normal text-text-muted">
                    ({clubStats.matches} matches)
                  </span>
                </p>
                <p className="mt-0.5 text-sm text-text-muted">
                  Baseline mean log loss: {clubStats.meanLogLoss}
                </p>
              </div>
            </div>
          </div>

          {/* Transparent Gate & Draw Recall Disclosure */}
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-sm text-zinc-200">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
              aria-hidden="true"
            />
            <div className="grid gap-1">
              <p className="font-semibold text-amber-200">
                Why the challenger was rejected &amp; why Draw never wins argmax:
              </p>
              <p className="leading-relaxed text-zinc-300">
                Across all 380 fixtures, the challenger lowered calibrated log loss from{" "}
                <span className="font-mono text-text">
                  {rawData.summary.baseline.logLoss.toFixed(4)}
                </span>{" "}
                to{" "}
                <span className="font-mono text-text">
                  {rawData.summary.challenger.logLoss.toFixed(4)}
                </span>{" "}
                (<span className="font-mono">{rawData.summary.bootstrap.logLossDiff}</span>),
                but the {rawData.summary.bootstrap.resamples.toLocaleString()}-resample paired
                calendar-week bootstrap 95% CI{" "}
                <span className="font-mono text-text">
                  [{rawData.summary.bootstrap.logLossCi95[0]}, +
                  {rawData.summary.bootstrap.logLossCi95[1]}]
                </span>{" "}
                crossed zero and accuracy dipped from{" "}
                <span className="font-mono text-text">181/380 (47.63%)</span> to{" "}
                <span className="font-mono text-text">179/380 (47.11%)</span>. Both models
                allocate calibrated draw probability (~18%–30%), yet neither ever predicts Draw
                as top argmax (<span className="font-mono text-text">0 / 104</span> actual
                draws) because Home or Away probability always exceeds the draw mode.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
