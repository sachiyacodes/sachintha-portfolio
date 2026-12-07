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
      <Card className="overflow-hidden">
        {/* Top Provenance Header */}
        <div className="border-b border-black/[0.08] bg-[#FAF8F7] px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
                INTERACTIVE EXPLORER · FORECAST AUDIT
              </span>
              <Badge tone="success">UCI 522,504-row audited</Badge>
              <Badge tone="warn">Synthetic daily curve</Badge>
            </div>
            <a
              href={commitUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-9 items-center gap-1 font-mono text-xs font-semibold text-[#524B4B] underline decoration-black/25 underline-offset-4 hover:text-[#09090B]"
            >
              <span>real-data-verification.json @ {rawData.provenance.commit.slice(0, 7)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <h2 id="retailpulse-demo-heading" className="mt-2 text-xl font-semibold text-[#09090B]">
            Explore expanding-window folds &amp; 14-day holdout point forecasts
          </h2>
          <p className="mt-1 text-sm text-[#524B4B]">
            Compare <strong className="text-[#09090B]">56-day Weekday Mean</strong> against{" "}
            <strong className="text-[#09090B]">7-day Seasonal Naive</strong> across 3 chronological
            development folds and the untouched 14-day holdout.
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
              className={
                activeTab === "folds"
                  ? "ed-btn-primary cursor-pointer"
                  : "ed-btn-secondary cursor-pointer"
              }
            >
              1. Expanding Folds &amp; Holdout
            </button>
            <button
              id="rp-tab-curve"
              role="tab"
              type="button"
              aria-selected={activeTab === "curve"}
              aria-controls="rp-panel-curve"
              onClick={() => setActiveTab("curve")}
              className={
                activeTab === "curve"
                  ? "ed-btn-primary cursor-pointer"
                  : "ed-btn-secondary cursor-pointer"
              }
            >
              2. Daily Holdout &amp; Forecast Curve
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
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/[0.08] bg-[#FAF8F7] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-[#6B6260] uppercase">
                    Dataset:
                  </span>
                  {(["uci", "synthetic"] as const).map((key) => {
                    const isSelected = datasetKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setDatasetKey(key)}
                        className={
                          isSelected
                            ? "ed-btn-primary cursor-pointer !min-h-9 !px-3.5 !text-xs"
                            : "ed-btn-secondary cursor-pointer !min-h-9 !bg-white !px-3.5 !text-xs"
                        }
                      >
                        {key === "uci"
                          ? "Real UCI Audit (522,504 rows)"
                          : "Synthetic Demo (10,738 rows)"}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-[#6B6260] uppercase">
                    Metric:
                  </span>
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
                      className={
                        metricKey === m.key
                          ? "ed-btn-primary cursor-pointer !min-h-9 !px-3 !font-mono !text-xs"
                          : "ed-btn-secondary cursor-pointer !min-h-9 !bg-white !px-3 !font-mono !text-xs"
                      }
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dataset Provenance Summary Strip */}
              <div
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/[0.08] bg-[#FAF8F7] px-4 py-3 text-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={dataset.isSynthetic ? "warn" : "success"}>
                    {dataset.isSynthetic ? "Synthetic data" : "Real UCI data"}
                  </Badge>
                  <span className="text-[#272220]">
                    <strong>{dataset.cleanedRows.toLocaleString("en-GB")}</strong> rows ·{" "}
                    <strong>{formatGbp(dataset.grossRevenueGbp)}</strong> gross sales
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#C2410C]">
                  WINNER: 56-DAY WEEKDAY_MEAN
                </span>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#09090B]">
                    <span
                      className="inline-block h-3 w-3 rounded-xs bg-[#09090B]"
                      aria-hidden="true"
                    />
                    56-day Weekday Mean (Selected)
                  </span>
                  <span className="inline-flex items-center gap-2 font-semibold text-[#C2410C]">
                    <span
                      className="inline-block h-3 w-3 rounded-xs bg-[#EA580C]"
                      aria-hidden="true"
                    />
                    7-day Seasonal Naive (Baseline)
                  </span>
                </div>
                <span className="font-mono text-xs text-[#6B6260]">
                  Shorter bar = lower error
                </span>
              </div>

              {/* Hand-rolled SVG Grouped Horizontal Bar Comparison per Fold + Holdout */}
              <div className="grid gap-3">
                {dataset.windows.map((w) => {
                  const wmVal = w.weekdayMean[metricKey];
                  const snVal = w.seasonalNaive[metricKey];
                  const wmWins = wmVal <= snVal;

                  return (
                    <div
                      key={w.id}
                      className={`rounded-xl border p-4 ${
                        w.isHoldout
                          ? "border-[#EA580C]/40 bg-[#FFF7ED]"
                          : "border-black/[0.07] bg-white"
                      }`}
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#09090B]">
                            {w.label}
                          </span>
                          <span className="font-mono text-xs text-[#6B6260]">
                            ({w.window})
                          </span>
                          {w.isHoldout && <Badge tone="warn">Untouched holdout</Badge>}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-semibold">
                          <span className="text-[#09090B]">
                            Weekday Mean: {formatMetric(wmVal, metricKey)}
                            {wmWins ? " ★" : ""}
                          </span>
                          <span className="text-[#C2410C]">
                            Naive: {formatMetric(snVal, metricKey)}
                            {!wmWins ? " ★" : ""}
                          </span>
                        </div>
                      </div>

                      <svg
                        viewBox="0 0 400 32"
                        className="h-7 w-full"
                        role="img"
                        aria-label={`${w.label} (${w.window}): 56-day Weekday Mean ${formatMetric(wmVal, metricKey)}, 7-day Seasonal Naive ${formatMetric(snVal, metricKey)}`}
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
                          width={Math.max(6, Number(((wmVal / maxFoldMetric) * 400).toFixed(1)))}
                          height="11"
                          rx="4"
                          fill="#09090B"
                          className="transition-all duration-300"
                        />
                        <rect
                          x="0"
                          y="18"
                          width={Math.max(6, Number(((snVal / maxFoldMetric) * 400).toFixed(1)))}
                          height="11"
                          rx="4"
                          fill="#EA580C"
                          className="transition-all duration-300"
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
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/[0.08] bg-[#FAF8F7] px-4 py-3">
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#272220]">
                  <Badge tone="warn">Synthetic data · seed=42</Badge>
                  <span className="font-mono text-xs text-[#524B4B]">
                    2023-11-20 → {showFutureForecast ? "2024-01-14" : "2023-12-31"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={includeSeasonalNaiveOnCurve}
                    onClick={() => setIncludeSeasonalNaiveOnCurve((v) => !v)}
                    className="ed-btn-secondary cursor-pointer !min-h-9 !bg-white !px-3 !text-xs"
                  >
                    {includeSeasonalNaiveOnCurve ? "Hide" : "Show"} Seasonal Naive
                  </button>
                  <button
                    type="button"
                    aria-pressed={showFutureForecast}
                    onClick={() => setShowFutureForecast((v) => !v)}
                    className={
                      showFutureForecast
                        ? "ed-btn-primary cursor-pointer !min-h-9 !px-3 !text-xs"
                        : "ed-btn-secondary cursor-pointer !min-h-9 !bg-white !px-3 !text-xs"
                    }
                  >
                    {showFutureForecast ? "Showing" : "Show"} +14d Forecast
                  </button>
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#09090B]">
                    <span className="inline-block h-0.5 w-5 bg-[#09090B]" aria-hidden="true" />
                    Actual Daily Sales (£)
                  </span>
                  <span className="inline-flex items-center gap-2 font-semibold text-[#C2410C]">
                    <span className="inline-block h-0.5 w-5 bg-[#EA580C]" aria-hidden="true" />
                    56-day Weekday Mean
                  </span>
                  {includeSeasonalNaiveOnCurve && (
                    <span className="inline-flex items-center gap-2 font-medium text-[#6B6260]">
                      <span
                        className="inline-block h-0.5 w-5 border-t-2 border-dashed border-[#78716C]"
                        aria-hidden="true"
                      />
                      7-day Seasonal Naive
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-[#6B6260]">
                  Y-axis: £0 – {formatGbp(chartGeometry.yCeiling)}
                </span>
              </div>

              {/* Hand-rolled Responsive SVG Multi-Series Time-Series Chart */}
              <div className="rounded-2xl border border-black/[0.08] bg-[#FAF8F7] p-3 sm:p-4">
                <svg
                  viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="RetailPulse daily GBP revenue chart showing 28 trailing training days, 14 untouched holdout days comparing actual revenue against 56-day weekday mean and 7-day seasonal naive point predictions, and 14 future point forecast days."
                >
                  {chartGeometry.holdoutStartIdx >= 0 && (
                    <rect
                      x={chartGeometry.xFor(chartGeometry.holdoutStartIdx)}
                      y={chartGeometry.padTop}
                      width={
                        chartGeometry.xFor(chartGeometry.holdoutEndIdx) -
                        chartGeometry.xFor(chartGeometry.holdoutStartIdx)
                      }
                      height={chartGeometry.plotH}
                      fill="rgba(234, 88, 12, 0.09)"
                    />
                  )}

                  {chartGeometry.forecastStartIdx >= 0 && (
                    <rect
                      x={chartGeometry.xFor(chartGeometry.forecastStartIdx)}
                      y={chartGeometry.padTop}
                      width={
                        chartGeometry.xFor(series.length - 1) -
                        chartGeometry.xFor(chartGeometry.forecastStartIdx)
                      }
                      height={chartGeometry.plotH}
                      fill="rgba(16, 185, 129, 0.08)"
                    />
                  )}

                  {[0, 0.5, 1].map((frac) => {
                    const y = chartGeometry.yFor(frac * chartGeometry.yCeiling);
                    return (
                      <line
                        key={frac}
                        x1={chartGeometry.padLeft}
                        y1={y}
                        x2={chartGeometry.width - chartGeometry.padRight}
                        y2={y}
                        stroke="rgba(9,9,11,0.09)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {chartGeometry.holdoutStartIdx >= 0 && (
                    <line
                      x1={chartGeometry.xFor(chartGeometry.holdoutStartIdx)}
                      y1={chartGeometry.padTop}
                      x2={chartGeometry.xFor(chartGeometry.holdoutStartIdx)}
                      y2={chartGeometry.padTop + chartGeometry.plotH}
                      stroke="rgba(234, 88, 12, 0.55)"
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
                      stroke="rgba(5, 150, 105, 0.55)"
                      strokeWidth="1.25"
                      strokeDasharray="4 3"
                    />
                  )}

                  <path
                    d={chartGeometry.actualPath}
                    fill="none"
                    stroke="#09090B"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />

                  {includeSeasonalNaiveOnCurve && chartGeometry.naivePath && (
                    <path
                      d={chartGeometry.naivePath}
                      fill="none"
                      stroke="#78716C"
                      strokeWidth="1.8"
                      strokeDasharray="5 4"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  )}

                  {chartGeometry.weekdayPath && (
                    <path
                      d={chartGeometry.weekdayPath}
                      fill="none"
                      stroke="#EA580C"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  )}

                  <line
                    x1={chartGeometry.xFor(clampedIndex)}
                    y1={chartGeometry.padTop}
                    x2={chartGeometry.xFor(clampedIndex)}
                    y2={chartGeometry.padTop + chartGeometry.plotH}
                    stroke="rgba(9,9,11,0.35)"
                    strokeWidth="1.25"
                  />
                  {activePoint.actual !== null && (
                    <circle
                      cx={chartGeometry.xFor(clampedIndex)}
                      cy={chartGeometry.yFor(activePoint.actual)}
                      r="4.5"
                      fill="#09090B"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  )}
                  {activePoint.weekdayMean !== null && (
                    <circle
                      cx={chartGeometry.xFor(clampedIndex)}
                      cy={chartGeometry.yFor(activePoint.weekdayMean)}
                      r="4.5"
                      fill="#EA580C"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  )}
                </svg>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.08] pt-2 font-mono text-xs text-[#524B4B]">
                  <span>Train (2023-11-20)</span>
                  <span className="font-semibold text-[#C2410C]">Holdout (14d)</span>
                  {showFutureForecast && (
                    <span className="font-semibold text-emerald-800">Forecast (+14d)</span>
                  )}
                </div>
              </div>

              {/* Accessible Keyboard Day Scrubber */}
              <div className="grid gap-3 rounded-2xl border border-black/[0.08] bg-[#FAF8F7] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="rp-day-scrubber"
                    className="font-mono text-xs font-semibold text-[#09090B]"
                  >
                    Day {clampedIndex + 1} / {series.length}:{" "}
                    <span className="text-[#C2410C]">{activePoint.date}</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(Math.max(0, clampedIndex - 1))}
                      disabled={clampedIndex === 0}
                      aria-label="Inspect previous calendar day"
                      className="ed-btn-secondary cursor-pointer !min-h-9 !w-9 !bg-white !p-0 disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(28)}
                      className="ed-btn-secondary cursor-pointer !min-h-9 !bg-white !px-3 font-mono !text-xs"
                    >
                      Holdout start
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(Math.min(series.length - 1, clampedIndex + 1))
                      }
                      disabled={clampedIndex >= series.length - 1}
                      aria-label="Inspect next calendar day"
                      className="ed-btn-secondary cursor-pointer !min-h-9 !w-9 !bg-white !p-0 disabled:opacity-40"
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
                  className="h-2 w-full cursor-pointer accent-[#EA580C]"
                />

                <div
                  aria-live="polite"
                  className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3"
                >
                  <div className="rounded-xl border border-black/[0.08] bg-white p-3.5">
                    <p className="font-mono text-xs text-[#6B6260]">Phase</p>
                    <p className="mt-1 font-mono text-sm font-bold text-[#09090B] uppercase">
                      {activePoint.phase === "train"
                        ? "Training Context"
                        : activePoint.phase === "holdout"
                          ? "14-Day Holdout"
                          : "Future Forecast"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-black/[0.08] bg-white p-3.5">
                    <p className="font-mono text-xs text-[#6B6260]">Actual daily sales</p>
                    <p className="mt-1 font-mono text-lg font-bold text-[#09090B]">
                      {activePoint.actual !== null
                        ? formatGbp(activePoint.actual)
                        : "Unobserved"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-black/[0.08] bg-white p-3.5">
                    <p className="font-mono text-xs text-[#6B6260]">56-day Weekday Mean</p>
                    <p className="mt-1 font-mono text-lg font-bold text-[#C2410C]">
                      {activePoint.weekdayMean !== null
                        ? formatGbp(activePoint.weekdayMean)
                        : "Fit window"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 flex items-start gap-3 rounded-xl border border-black/[0.08] bg-[#FAF8F7] p-4 text-sm text-[#383230]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-[#09090B]">Scope:</strong> {rawData.provenance.uciRawNote}{" "}
              Models emit point forecasts only without fabricated confidence bands.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
