"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, Card } from "@/components/ui/primitives";
import rawData from "@/data/demos/retailpulseForecast.json";

type DatasetKey = "uci" | "synthetic";
type MetricKey = "wapePct" | "mae" | "rmse";

interface DailyPoint {
  date: string;
  phase: "train" | "holdout" | "forecast";
  actual: number | null;
  weekdayMean: number | null;
  seasonalNaive: number | null;
}

function formatGbp(value: number): string {
  return `£${value.toLocaleString("en-GB", {
    minimumFractionDigits: value >= 1000 ? 0 : 2,
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  })}`;
}

function formatMetric(value: number, metric: MetricKey): string {
  if (metric === "wapePct") return `${value.toFixed(2)}%`;
  return formatGbp(value);
}

export function RetailPulseDemo() {
  const [activeTab, setActiveTab] = useState<"folds" | "curve">("folds");
  const [datasetKey, setDatasetKey] = useState<DatasetKey>("uci");
  const [metricKey, setMetricKey] = useState<MetricKey>("wapePct");
  const [showFutureForecast, setShowFutureForecast] = useState<boolean>(true);
  const [includeSeasonalNaiveOnCurve, setIncludeSeasonalNaiveOnCurve] =
    useState<boolean>(true);

  const series = useMemo(() => {
    const all = rawData.syntheticDailySeries as DailyPoint[];
    return showFutureForecast ? all : all.filter((p) => p.phase !== "forecast");
  }, [showFutureForecast]);

  // Default selected day to the first day of the untouched 14-day holdout (index 28: 2023-12-18)
  const [selectedIndex, setSelectedIndex] = useState<number>(28);

  const clampedIndex = Math.min(selectedIndex, series.length - 1);
  const activePoint = series[clampedIndex] ?? series[0];

  const dataset = rawData.datasets[datasetKey];

  const maxFoldMetric = useMemo(() => {
    let peak = 1;
    for (const w of dataset.windows) {
      peak = Math.max(peak, w.weekdayMean[metricKey], w.seasonalNaive[metricKey]);
    }
    return peak;
  }, [dataset, metricKey]);

  // SVG coordinate helpers for the daily time-series chart
  const chartGeometry = useMemo(() => {
    const width = 760;
    const height = 260;
    const padLeft = 16;
    const padRight = 16;
    const padTop = 18;
    const padBottom = 22;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    let maxY = 100;
    for (const pt of series) {
      if (pt.actual !== null) maxY = Math.max(maxY, pt.actual);
      if (pt.weekdayMean !== null) maxY = Math.max(maxY, pt.weekdayMean);
      if (includeSeasonalNaiveOnCurve && pt.seasonalNaive !== null) {
        maxY = Math.max(maxY, pt.seasonalNaive);
      }
    }
    const yCeiling = Math.ceil(maxY / 250) * 250;

    const xFor = (idx: number) =>
      padLeft + (series.length <= 1 ? 0 : (idx / (series.length - 1)) * plotW);
    const yFor = (val: number) => padTop + plotH - (val / yCeiling) * plotH;

    const buildPath = (getter: (p: DailyPoint) => number | null) => {
      const cmds: string[] = [];
      let penDown = false;
      series.forEach((pt, idx) => {
        const v = getter(pt);
        if (v === null) {
          penDown = false;
          return;
        }
        const x = xFor(idx).toFixed(1);
        const y = yFor(v).toFixed(1);
        cmds.push(`${penDown ? "L" : "M"}${x},${y}`);
        penDown = true;
      });
      return cmds.join(" ");
    };

    const holdoutStartIdx = series.findIndex((p) => p.phase === "holdout");
    const holdoutEndIdx =
      series.reduce((acc, p, i) => (p.phase === "holdout" ? i : acc), holdoutStartIdx);
    const forecastStartIdx = series.findIndex((p) => p.phase === "forecast");

    return {
      width,
      height,
      padLeft,
      padRight,
      padTop,
      padBottom,
      plotW,
      plotH,
      yCeiling,
      xFor,
      yFor,
      actualPath: buildPath((p) => p.actual),
      weekdayPath: buildPath((p) => p.weekdayMean),
      naivePath: buildPath((p) => p.seasonalNaive),
      holdoutStartIdx,
      holdoutEndIdx,
      forecastStartIdx,
    };
  }, [series, includeSeasonalNaiveOnCurve]);

  const commitUrl = `https://github.com/${rawData.provenance.repo}/blob/${rawData.provenance.commit}/docs/real-data-verification.json`;

  return (
    <section aria-labelledby="retailpulse-demo-heading" className="mb-12">
      <Card className="overflow-hidden border-sky-400/20">
        {/* Top Provenance Header */}
        <div className="border-b border-white/[0.08] bg-surface-2/50 px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-semibold text-sky-400 uppercase">
                Interactive Artifact · Chronological Forecast Audit
              </span>
              <Badge tone="success">UCI 522,504-row audited</Badge>
              <Badge tone="warn">Synthetic daily curve</Badge>
            </div>
            <a
              href={commitUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1 font-mono text-sm text-text-muted underline decoration-white/25 underline-offset-4 hover:text-sky-300"
            >
              <span>real-data-verification.json @ {rawData.provenance.commit.slice(0, 7)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <h2 id="retailpulse-demo-heading" className="mt-2 text-xl font-bold text-text">
            Explore expanding-window folds &amp; 14-day holdout point forecasts
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            Compare the <strong className="text-zinc-200">56-day Weekday Mean</strong> against{" "}
            <strong className="text-zinc-200">7-day Seasonal Naive</strong> across 3
            chronological selection folds and the locked 14-day holdout — on both the verified
            real UCI Online Retail audit and the deterministic bundled synthetic series.
          </p>
        </div>

        <div className="p-5 sm:p-6">
          {/* Primary View Switcher */}
          <div
            role="tablist"
            aria-label="RetailPulse forecast views"
            className="mb-5 flex flex-wrap gap-2"
          >
            <button
              id="rp-tab-folds"
              role="tab"
              type="button"
              aria-selected={activeTab === "folds"}
              aria-controls="rp-panel-folds"
              onClick={() => setActiveTab("folds")}
              className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === "folds"
                  ? "border-sky-400/60 bg-sky-400/14 text-sky-200"
                  : "border-white/12 bg-surface-2 text-zinc-300 hover:border-white/28 hover:text-text"
              }`}
            >
              1. Expanding-Window Fold &amp; Holdout Audit
            </button>
            <button
              id="rp-tab-curve"
              role="tab"
              type="button"
              aria-selected={activeTab === "curve"}
              aria-controls="rp-panel-curve"
              onClick={() => setActiveTab("curve")}
              className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === "curve"
                  ? "border-sky-400/60 bg-sky-400/14 text-sky-200"
                  : "border-white/12 bg-surface-2 text-zinc-300 hover:border-white/28 hover:text-text"
              }`}
            >
              2. Daily Holdout &amp; Forecast Curve (Synthetic Demo)
            </button>
          </div>

          {activeTab === "folds" ? (
            <div
              id="rp-panel-folds"
              role="tabpanel"
              aria-labelledby="rp-tab-folds"
              className="grid gap-5"
            >
              {/* Dataset & Metric Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-surface-2/60 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm text-text-muted">Dataset:</span>
                  {(["uci", "synthetic"] as const).map((key) => {
                    const isSelected = datasetKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setDatasetKey(key)}
                        className={`min-h-10 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors ${
                          isSelected
                            ? "border-sky-400/60 bg-sky-400/14 text-sky-200"
                            : "border-white/10 bg-bg text-zinc-300 hover:border-white/25 hover:text-text"
                        }`}
                      >
                        {key === "uci"
                          ? "Real UCI Audit (522,504 rows)"
                          : "Synthetic Demo (seed=42, 10,738 rows)"}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm text-text-muted">Error metric:</span>
                  {(
                    [
                      { key: "wapePct", label: "WAPE (%)" },
                      { key: "mae", label: "MAE (£)" },
                      { key: "rmse", label: "RMSE (£)" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      aria-pressed={metricKey === m.key}
                      onClick={() => setMetricKey(m.key)}
                      className={`min-h-10 rounded-xl border px-3 py-1.5 font-mono text-sm font-medium transition-colors ${
                        metricKey === m.key
                          ? "border-emerald-400/60 bg-emerald-400/14 text-emerald-200"
                          : "border-white/10 bg-bg text-zinc-300 hover:border-white/25 hover:text-text"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dataset Provenance Summary Strip */}
              <div
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-bg/60 px-4 py-3 text-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={dataset.isSynthetic ? "warn" : "success"}>
                    {dataset.isSynthetic ? "Synthetic data (seed=42)" : "Real UCI data"}
                  </Badge>
                  <span className="text-zinc-200">
                    <strong>{dataset.cleanedRows.toLocaleString("en-GB")}</strong> cleaned rows ·{" "}
                    <strong>{formatGbp(dataset.grossRevenueGbp)}</strong> gross sales ·{" "}
                    <span className="font-mono text-text-muted">{dataset.dateRange}</span>
                  </span>
                </div>
                <span className="font-mono text-sm text-emerald-300">
                  Selected winner: 56-day weekday_mean
                </span>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                    <span
                      className="inline-block h-3 w-3 rounded-sm bg-sky-400"
                      aria-hidden="true"
                    />
                    56-day Weekday Mean (Selected)
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium text-zinc-300">
                    <span
                      className="inline-block h-3 w-3 rounded-sm bg-zinc-500"
                      aria-hidden="true"
                    />
                    7-day Seasonal Naive (Baseline)
                  </span>
                </div>
                <span className="font-mono text-sm text-text-muted">
                  Lower bar = lower forecast error
                </span>
              </div>

              {/* Hand-rolled SVG Grouped Horizontal Bar Comparison per Fold + Holdout */}
              <div className="grid gap-3.5">
                {dataset.windows.map((w) => {
                  const wmVal = w.weekdayMean[metricKey];
                  const snVal = w.seasonalNaive[metricKey];
                  const wmWins = wmVal <= snVal;

                  return (
                    <div
                      key={w.id}
                      className={`rounded-xl border p-4 ${
                        w.isHoldout
                          ? "border-sky-400/45 bg-sky-400/[0.05]"
                          : "border-white/[0.07] bg-surface/80"
                      }`}
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-bold text-text">
                            {w.label}
                          </span>
                          <span className="font-mono text-sm text-text-muted">
                            ({w.window} · trained ≤ {w.trainEnd})
                          </span>
                          {w.isHoldout && (
                            <span className="rounded-md border border-sky-400/35 bg-sky-400/15 px-2 py-0.5 font-mono text-sm font-medium text-sky-200">
                              Untouched evaluation gate
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
                          <span className="text-sky-300">
                            Weekday Mean: {formatMetric(wmVal, metricKey)}
                            {wmWins ? " ★" : ""}
                          </span>
                          <span className="text-zinc-300">
                            Seasonal Naive: {formatMetric(snVal, metricKey)}
                            {!wmWins ? " ★" : ""}
                          </span>
                        </div>
                      </div>

                      <svg
                        viewBox="0 0 400 32"
                        className="h-8 w-full"
                        role="img"
                        aria-label={`${w.label} (${w.window}): 56-day Weekday Mean ${formatMetric(wmVal, metricKey)}, 7-day Seasonal Naive ${formatMetric(snVal, metricKey)}`}
                      >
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
                        <rect
                          x="0"
                          y="2"
                          width={Math.max(6, Number(((wmVal / maxFoldMetric) * 400).toFixed(1)))}
                          height="11"
                          rx="4"
                          fill="#38BDF8"
                        />
                        <rect
                          x="0"
                          y="18"
                          width={Math.max(6, Number(((snVal / maxFoldMetric) * 400).toFixed(1)))}
                          height="11"
                          rx="4"
                          fill="#71717A"
                        />
                      </svg>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              id="rp-panel-curve"
              role="tabpanel"
              aria-labelledby="rp-tab-curve"
              className="grid gap-4"
            >
              {/* Synthetic Provenance Banner + Series Toggles */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3">
                <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-200">
                  <Badge tone="warn">Synthetic data · seed=42</Badge>
                  <span>
                    Bundled daily GBP series (<span className="font-mono">2023-11-20</span> →{" "}
                    <span className="font-mono">
                      {showFutureForecast ? "2024-01-14" : "2023-12-31"}
                    </span>
                    )
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={includeSeasonalNaiveOnCurve}
                    onClick={() => setIncludeSeasonalNaiveOnCurve((v) => !v)}
                    className={`min-h-10 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors ${
                      includeSeasonalNaiveOnCurve
                        ? "border-white/28 bg-surface text-text"
                        : "border-white/10 bg-bg text-text-muted hover:text-text"
                    }`}
                  >
                    {includeSeasonalNaiveOnCurve ? "Hide" : "Show"} Seasonal Naive
                  </button>
                  <button
                    type="button"
                    aria-pressed={showFutureForecast}
                    onClick={() => setShowFutureForecast((v) => !v)}
                    className={`min-h-10 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors ${
                      showFutureForecast
                        ? "border-emerald-400/50 bg-emerald-400/14 text-emerald-200"
                        : "border-white/10 bg-bg text-text-muted hover:text-text"
                    }`}
                  >
                    {showFutureForecast ? "Showing" : "Show"} +14d forecast.csv
                  </button>
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 text-zinc-200">
                    <span
                      className="inline-block h-0.5 w-5 bg-zinc-100"
                      aria-hidden="true"
                    />
                    Actual Daily Sales (£)
                  </span>
                  <span className="inline-flex items-center gap-2 text-sky-300">
                    <span
                      className="inline-block h-0.5 w-5 bg-sky-400"
                      aria-hidden="true"
                    />
                    56-day Weekday Mean
                  </span>
                  {includeSeasonalNaiveOnCurve && (
                    <span className="inline-flex items-center gap-2 text-amber-300">
                      <span
                        className="inline-block h-0.5 w-5 border-t-2 border-dashed border-amber-400"
                        aria-hidden="true"
                      />
                      7-day Seasonal Naive
                    </span>
                  )}
                </div>
                <span className="font-mono text-sm text-text-muted">
                  Y-axis scale: £0 – {formatGbp(chartGeometry.yCeiling)}
                </span>
              </div>

              {/* Hand-rolled Responsive SVG Multi-Series Time-Series Chart */}
              <div className="rounded-xl border border-white/[0.08] bg-bg/80 p-3 sm:p-4">
                <svg
                  viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="RetailPulse daily GBP revenue chart showing 28 trailing training days, 14 untouched holdout days comparing actual revenue against 56-day weekday mean and 7-day seasonal naive point predictions, and 14 future point forecast days."
                >
                  {/* Holdout background band */}
                  {chartGeometry.holdoutStartIdx >= 0 && (
                    <rect
                      x={chartGeometry.xFor(chartGeometry.holdoutStartIdx)}
                      y={chartGeometry.padTop}
                      width={
                        chartGeometry.xFor(chartGeometry.holdoutEndIdx) -
                        chartGeometry.xFor(chartGeometry.holdoutStartIdx)
                      }
                      height={chartGeometry.plotH}
                      fill="rgba(56, 189, 248, 0.08)"
                    />
                  )}

                  {/* Future 14-day forecast background band */}
                  {chartGeometry.forecastStartIdx >= 0 && (
                    <rect
                      x={chartGeometry.xFor(chartGeometry.forecastStartIdx)}
                      y={chartGeometry.padTop}
                      width={
                        chartGeometry.xFor(series.length - 1) -
                        chartGeometry.xFor(chartGeometry.forecastStartIdx)
                      }
                      height={chartGeometry.plotH}
                      fill="rgba(52, 211, 153, 0.07)"
                    />
                  )}

                  {/* Horizontal gridlines (0%, 50%, 100%) */}
                  {[0, 0.5, 1].map((frac) => {
                    const y = chartGeometry.yFor(frac * chartGeometry.yCeiling);
                    return (
                      <line
                        key={frac}
                        x1={chartGeometry.padLeft}
                        y1={y}
                        x2={chartGeometry.width - chartGeometry.padRight}
                        y2={y}
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Boundary dividers */}
                  {chartGeometry.holdoutStartIdx >= 0 && (
                    <line
                      x1={chartGeometry.xFor(chartGeometry.holdoutStartIdx)}
                      y1={chartGeometry.padTop}
                      x2={chartGeometry.xFor(chartGeometry.holdoutStartIdx)}
                      y2={chartGeometry.padTop + chartGeometry.plotH}
                      stroke="rgba(56, 189, 248, 0.45)"
                      strokeWidth="1.25"
                      strokeDasharray="4 3"
                    />
                  )}
                  {chartGeometry.forecastStartIdx >= 0 && (
                    <line
                      x1={chartGeometry.xFor(chartGeometry.forecastStartIdx)}
                      y1={chartGeometry.padTop}
                      x2={chartGeometry.xFor(chartGeometry.forecastStartIdx)}
                      y2={chartGeometry.padTop + chartGeometry.plotH}
                      stroke="rgba(52, 211, 153, 0.45)"
                      strokeWidth="1.25"
                      strokeDasharray="4 3"
                    />
                  )}

                  {/* Actual revenue line */}
                  <path
                    d={chartGeometry.actualPath}
                    fill="none"
                    stroke="#FAFAFA"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />

                  {/* Seasonal Naive line (holdout window) */}
                  {includeSeasonalNaiveOnCurve && chartGeometry.naivePath && (
                    <path
                      d={chartGeometry.naivePath}
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth="2"
                      strokeDasharray="5 4"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Selected 56-day Weekday Mean line (holdout + forecast) */}
                  {chartGeometry.weekdayPath && (
                    <path
                      d={chartGeometry.weekdayPath}
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Selected day vertical cursor & active dots */}
                  <line
                    x1={chartGeometry.xFor(clampedIndex)}
                    y1={chartGeometry.padTop}
                    x2={chartGeometry.xFor(clampedIndex)}
                    y2={chartGeometry.padTop + chartGeometry.plotH}
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.25"
                  />
                  {activePoint.actual !== null && (
                    <circle
                      cx={chartGeometry.xFor(clampedIndex)}
                      cy={chartGeometry.yFor(activePoint.actual)}
                      r="4.5"
                      fill="#FAFAFA"
                      stroke="#09090B"
                      strokeWidth="1.5"
                    />
                  )}
                  {activePoint.weekdayMean !== null && (
                    <circle
                      cx={chartGeometry.xFor(clampedIndex)}
                      cy={chartGeometry.yFor(activePoint.weekdayMean)}
                      r="4.5"
                      fill="#38BDF8"
                      stroke="#09090B"
                      strokeWidth="1.5"
                    />
                  )}
                  {includeSeasonalNaiveOnCurve && activePoint.seasonalNaive !== null && (
                    <circle
                      cx={chartGeometry.xFor(clampedIndex)}
                      cy={chartGeometry.yFor(activePoint.seasonalNaive)}
                      r="4"
                      fill="#FBBF24"
                      stroke="#09090B"
                      strokeWidth="1.5"
                    />
                  )}
                </svg>

                {/* Crisp >=14px HTML Phase Axis Labels (never shrink below 14px on 320px viewports) */}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2 font-mono text-sm text-text-muted">
                  <span>Train context (2023-11-20)</span>
                  <span className="text-sky-300">Holdout (2023-12-18..31)</span>
                  {showFutureForecast && (
                    <span className="text-emerald-300">Forecast (2024-01-01..14)</span>
                  )}
                </div>
              </div>

              {/* Accessible Keyboard Day Scrubber */}
              <div className="grid gap-3 rounded-xl border border-white/[0.08] bg-surface-2/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="rp-day-scrubber"
                    className="font-mono text-sm font-medium text-zinc-200"
                  >
                    Inspect calendar day ({clampedIndex + 1} / {series.length}):{" "}
                    <span className="text-sky-300">{activePoint.date}</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(Math.max(0, clampedIndex - 1))}
                      disabled={clampedIndex === 0}
                      aria-label="Inspect previous calendar day"
                      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/14 bg-bg px-2.5 text-sm text-text disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(28)}
                      className="min-h-10 rounded-xl border border-white/14 bg-bg px-3 font-mono text-sm text-zinc-200 hover:border-white/30"
                    >
                      Jump to holdout start
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(Math.min(series.length - 1, clampedIndex + 1))
                      }
                      disabled={clampedIndex >= series.length - 1}
                      aria-label="Inspect next calendar day"
                      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/14 bg-bg px-2.5 text-sm text-text disabled:opacity-40"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <input
                  id="rp-day-scrubber"
                  type="range"
                  min={0}
                  max={series.length - 1}
                  value={clampedIndex}
                  onChange={(e) => setSelectedIndex(Number(e.target.value))}
                  aria-valuetext={`${activePoint.date} (${activePoint.phase})`}
                  className="h-2 w-full cursor-pointer accent-sky-400"
                />

                {/* Live Day Values */}
                <div
                  aria-live="polite"
                  className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3"
                >
                  <div className="rounded-xl border border-white/[0.08] bg-bg p-3.5">
                    <p className="font-mono text-sm text-text-muted">
                      Phase · {activePoint.date}
                    </p>
                    <p className="mt-1 font-mono text-base font-bold text-text uppercase">
                      {activePoint.phase === "train"
                        ? "Training Context"
                        : activePoint.phase === "holdout"
                          ? "14-Day Holdout"
                          : "Future Point Forecast"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-bg p-3.5">
                    <p className="font-mono text-sm text-text-muted">Actual daily sales</p>
                    <p className="mt-1 font-mono text-lg font-bold text-text">
                      {activePoint.actual !== null
                        ? formatGbp(activePoint.actual)
                        : "Unobserved (future)"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-bg p-3.5">
                    <p className="font-mono text-sm text-text-muted">
                      56-day Weekday Mean
                    </p>
                    <p className="mt-1 font-mono text-lg font-bold text-sky-300">
                      {activePoint.weekdayMean !== null
                        ? formatGbp(activePoint.weekdayMean)
                        : "Fit window (input)"}
                    </p>
                    {activePoint.actual !== null && activePoint.weekdayMean !== null && (
                      <p className="mt-0.5 font-mono text-sm text-text-muted">
                        Abs error:{" "}
                        {formatGbp(Math.abs(activePoint.actual - activePoint.weekdayMean))}
                        {includeSeasonalNaiveOnCurve && activePoint.seasonalNaive !== null
                          ? ` (Naive: ${formatGbp(Math.abs(activePoint.actual - activePoint.seasonalNaive))})`
                          : ""}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Explicit Limitations & Point-Forecast Disclosure */}
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/10 bg-surface-2/50 p-4 text-sm text-zinc-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-text">Scope &amp; limitations:</strong>{" "}
              {rawData.provenance.uciRawNote} Models emit{" "}
              <strong className="text-zinc-200">point forecasts only</strong>; no calibrated
              prediction interval is fabricated, and zero-filled calendar gaps assume zero
              merchandise sales.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
