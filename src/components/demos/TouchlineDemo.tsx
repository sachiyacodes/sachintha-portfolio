"use client";

import { ArrowLeftRight, ArrowUpRight, Info } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, Card } from "@/components/ui/primitives";
import rawData from "@/data/demos/touchlineConfirmation.json";

interface FixtureRecord {
  d: string;
  h: string;
  a: string;
  r: "H" | "D" | "A";
  c: string;
  bp: [number, number, number];
  sp: [number, number, number];
  bl: number;
  sl: number;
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
        label: "Highest home prob.",
        home: strongestHome.h,
        away: strongestHome.a,
      },
      {
        id: "peak-draw",
        label: "Peak draw prob.",
        home: peakDrawProb.h,
        away: peakDrawProb.a,
      },
      {
        id: "model-split",
        label: "Model disagreement",
        home: modelSplit.h,
        away: modelSplit.a,
      },
      {
        id: "biggest-upset",
        label: "Largest upset",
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
      <Card className="overflow-hidden">
        {/* Top Provenance Header */}
        <div className="border-b border-black/[0.08] bg-[#FAF8F7] px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                INTERACTIVE EXPLORER · 2025/26 CONFIRMATION
              </span>
              <Badge tone="success">Real data · 380 fixtures</Badge>
            </div>
            <a
              href={commitUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-9 items-center gap-1 font-mono text-xs font-semibold text-[#524B4B] underline decoration-black/25 underline-offset-4 hover:text-[#09090B]"
            >
              <span>confirmation.json @ {rawData.provenance.commit.slice(0, 7)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <h2 id="touchline-demo-heading" className="mt-2 text-xl font-semibold text-[#09090B]">
            Inspect calibrated probabilities across all 380 unseen 2025/26 matches
          </h2>
          <p className="mt-1 text-sm text-[#524B4B]">
            Compare the <strong className="text-[#09090B]">Retained Logistic Baseline</strong> against
            the <strong className="text-[#09090B]">Rejected Challenger</strong> using only pre-match
            history up to each rolling cutoff date.
          </p>
        </div>

        <div className="p-5 sm:p-6">
          {/* Quick Preset Pills */}
          <div className="mb-5">
            <p className="mb-2 font-mono text-xs font-medium tracking-[0.06em] text-[#6B6260] uppercase">
              Notable fixtures:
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
                    className={
                      isSelected
                        ? "ed-btn-primary cursor-pointer !min-h-9 !px-3.5 !text-xs"
                        : "ed-btn-secondary cursor-pointer !min-h-9 !px-3.5 !text-xs"
                    }
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Team Selectors */}
          <div className="grid grid-cols-1 items-end gap-3 rounded-2xl border border-black/[0.08] bg-[#FAF8F7] p-4 sm:grid-cols-[1fr_auto_1fr]">
            <div>
              <label
                htmlFor="touchline-home-select"
                className="block font-mono text-xs font-medium tracking-[0.06em] text-[#524B4B] uppercase"
              >
                Home Club
              </label>
              <select
                id="touchline-home-select"
                value={activeFixture.h}
                onChange={(e) => handleHomeChange(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#DFD9D7] bg-white px-3.5 py-2 text-sm font-semibold text-[#09090B] focus:border-[#09090B] focus:outline-none"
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
              className="ed-btn-secondary cursor-pointer !min-h-11 !bg-white"
            >
              <ArrowLeftRight className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span>Swap</span>
            </button>

            <div>
              <label
                htmlFor="touchline-away-select"
                className="block font-mono text-xs font-medium tracking-[0.06em] text-[#524B4B] uppercase"
              >
                Away Club
              </label>
              <select
                id="touchline-away-select"
                value={activeFixture.a}
                onChange={(e) => setAwayClub(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#DFD9D7] bg-white px-3.5 py-2 text-sm font-semibold text-[#09090B] focus:border-[#09090B] focus:outline-none"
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
            className="mt-5 rounded-2xl border border-black/[0.08] bg-[#FAF8F7] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/[0.08] pb-4">
              <div>
                <p className="font-mono text-xs text-[#524B4B]">
                  Date: <strong className="text-[#09090B]">{activeFixture.d}</strong> · Fit cutoff:{" "}
                  <strong className="text-[#09090B]">{activeFixture.c}</strong>
                </p>
                <h3 className="mt-1 text-xl font-semibold text-[#09090B] sm:text-2xl">
                  {activeFixture.h}{" "}
                  <span className="font-mono text-base font-normal text-[#6B6260]">vs</span>{" "}
                  {activeFixture.a}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <Badge tone="neutral">
                  Actual: {outcomeLabel(activeFixture.r, activeFixture.h, activeFixture.a)}
                </Badge>
                <Badge tone={baseHit ? "success" : "warn"}>
                  Baseline: {baseTop} ({baseHit ? "Hit" : "Miss"})
                </Badge>
                <Badge tone={chalHit ? "success" : "warn"}>
                  Challenger: {chalTop} ({chalHit ? "Hit" : "Miss"})
                </Badge>
              </div>
            </div>

            {/* Hand-rolled SVG Dual-Bar Probability Comparison */}
            <div className="mt-5 grid gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#09090B]">
                    <span
                      className="inline-block h-3 w-3 rounded-xs bg-[#09090B]"
                      aria-hidden="true"
                    />
                    Retained Baseline (T={rawData.summary.baseline.temperature})
                  </span>
                  <span className="inline-flex items-center gap-2 font-semibold text-[#C2410C]">
                    <span
                      className="inline-block h-3 w-3 rounded-xs bg-[#EA580C]"
                      aria-hidden="true"
                    />
                    Rejected Challenger (T={rawData.summary.challenger.temperature})
                  </span>
                </div>
                <span className="font-mono text-xs text-[#6B6260]">
                  Dashed line = 33.3% uniform prior
                </span>
              </div>

              <div className="grid gap-3">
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
                          ? "border-emerald-700/35 bg-emerald-500/[0.06]"
                          : "border-black/[0.07] bg-white"
                      }`}
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#09090B]">
                            {outcome.short}
                          </span>
                          <span className="text-sm text-[#383230]">
                            {outcome.key === "H"
                              ? activeFixture.h
                              : outcome.key === "A"
                                ? activeFixture.a
                                : "Split points"}
                          </span>
                          {isActual && <Badge tone="success">Actual outcome</Badge>}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-semibold">
                          <span className="text-[#09090B]">
                            Base: {formatPct(baseProb)}
                            {isBaseTop ? " ★" : ""}
                          </span>
                          <span className="text-[#C2410C]">
                            Chal: {formatPct(chalProb)}
                            {isChalTop ? " ★" : ""}
                          </span>
                        </div>
                      </div>

                      <svg
                        viewBox="0 0 400 32"
                        className="h-7 w-full overflow-visible"
                        role="img"
                        aria-label={`${outcome.label} calibrated probability: Retained Baseline ${formatPct(baseProb)}, Rejected Challenger ${formatPct(chalProb)}`}
                      >
                        <rect
                          x="0"
                          y="2"
                          width="400"
                          height="11"
                          rx="4"
                          fill="rgba(9,9,11,0.07)"
                        />
                        <rect
                          x="0"
                          y="18"
                          width="400"
                          height="11"
                          rx="4"
                          fill="rgba(9,9,11,0.07)"
                        />
                        <rect
                          x="0"
                          y="2"
                          width={Math.max(4, Number((baseProb * 400).toFixed(1)))}
                          height="11"
                          rx="4"
                          fill="#09090B"
                          className="transition-all duration-300"
                        />
                        <rect
                          x="0"
                          y="18"
                          width={Math.max(4, Number((chalProb * 400).toFixed(1)))}
                          height="11"
                          rx="4"
                          fill="#EA580C"
                          className="transition-all duration-300"
                        />
                        <line
                          x1="133.3"
                          y1="0"
                          x2="133.3"
                          y2="31"
                          stroke="rgba(9,9,11,0.35)"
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
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-black/[0.08] bg-white p-3.5">
                <p className="font-mono text-xs text-[#6B6260]">Baseline match log loss</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#09090B]">
                  {activeFixture.bl.toFixed(4)}
                </p>
              </div>

              <div className="rounded-xl border border-black/[0.08] bg-white p-3.5">
                <p className="font-mono text-xs text-[#6B6260]">Challenger match log loss</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#C2410C]">
                  {activeFixture.sl.toFixed(4)}{" "}
                  <span className="text-xs font-normal text-[#524B4B]">
                    ({lossDelta > 0 ? "+" : ""}
                    {lossDelta.toFixed(4)})
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-black/[0.08] bg-white p-3.5">
                <p className="font-mono text-xs text-[#6B6260]">
                  {clubStats.club} 2025/26 accuracy
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-[#09090B]">
                  {clubStats.accuracyPct}%{" "}
                  <span className="text-xs font-normal text-[#524B4B]">
                    ({clubStats.matches} matches)
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Concise Gate & Draw Recall Note */}
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-black/[0.08] bg-[#FAF8F7] p-4 text-sm text-[#383230]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="text-[#09090B]">Promotion gate verdict:</strong> Challenger
              improved mean log loss ({rawData.summary.challenger.logLoss.toFixed(4)} vs{" "}
              {rawData.summary.baseline.logLoss.toFixed(4)}) but its 95% weekly-block bootstrap CI
              crossed zero and accuracy dipped (47.11% vs 47.63%), so the baseline stayed active.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
