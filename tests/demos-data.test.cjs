const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const touchlinePath = path.join(
  __dirname,
  "..",
  "src",
  "data",
  "demos",
  "touchlineConfirmation.json",
);
const retailpulsePath = path.join(
  __dirname,
  "..",
  "src",
  "data",
  "demos",
  "retailpulseForecast.json",
);

function topPick([pH, pD, pA]) {
  if (pA >= pD && pA >= pH) return "A";
  if (pD >= pA && pD >= pH) return "D";
  return "H";
}

test("Touchline 2025/26 confirmation JSON preserves verified out-of-time invariants", () => {
  const data = JSON.parse(fs.readFileSync(touchlinePath, "utf8"));

  assert.equal(data.provenance.commit, "8f472cc025951d5d4e5082e4bc12826c17ef03b7");
  assert.equal(data.provenance.season, "2025-26");
  assert.equal(data.provenance.fixtureCount, 380);
  assert.equal(data.provenance.activeModel, "baseline");
  assert.equal(data.provenance.promoted, false);

  assert.equal(data.clubs.length, 20);
  assert.equal(data.fixtures.length, 380);

  let baseHits = 0;
  let chalHits = 0;
  let baseDrawsPredicted = 0;
  let chalDrawsPredicted = 0;
  let baseLossSum = 0;
  let chalLossSum = 0;

  for (const f of data.fixtures) {
    const baseSum = f.bp[0] + f.bp[1] + f.bp[2];
    const chalSum = f.sp[0] + f.sp[1] + f.sp[2];
    assert.ok(Math.abs(baseSum - 1) <= 0.001, `Baseline prob sum drift: ${baseSum}`);
    assert.ok(Math.abs(chalSum - 1) <= 0.001, `Challenger prob sum drift: ${chalSum}`);
    assert.ok(
      f.c <= f.d,
      `Exclusive rolling fit cutoff ${f.c} must be <= fixture date ${f.d}`,
    );

    const bTop = topPick(f.bp);
    const sTop = topPick(f.sp);
    if (bTop === f.r) baseHits += 1;
    if (sTop === f.r) chalHits += 1;
    if (bTop === "D") baseDrawsPredicted += 1;
    if (sTop === "D") chalDrawsPredicted += 1;

    baseLossSum += f.bl;
    chalLossSum += f.sl;
  }

  assert.equal(baseHits, 181);
  assert.equal(chalHits, 179);
  assert.equal(baseDrawsPredicted, 0);
  assert.equal(chalDrawsPredicted, 0);
  assert.ok(Math.abs(baseLossSum / 380 - 1.0489) < 0.0005);
  assert.ok(Math.abs(chalLossSum / 380 - 1.0302) < 0.0005);
});

test("RetailPulse forecast JSON preserves verified UCI and synthetic holdout invariants", () => {
  const data = JSON.parse(fs.readFileSync(retailpulsePath, "utf8"));

  assert.equal(data.provenance.commit, "64a501ae038b7f6e9e86e4484d8974a66a9dc627");
  assert.equal(data.provenance.currency, "GBP");

  // UCI 522,504-row audited dataset invariants
  const uci = data.datasets.uci;
  assert.equal(uci.isSynthetic, false);
  assert.equal(uci.cleanedRows, 522504);
  assert.equal(uci.grossRevenueGbp, 10246820.87);
  assert.equal(uci.selectedModel, "weekday_mean");
  assert.equal(uci.windows.length, 4);
  const uciHoldout = uci.windows[3];
  assert.equal(uciHoldout.isHoldout, true);
  assert.equal(uciHoldout.weekdayMean.wapePct, 32.07);
  assert.equal(uciHoldout.seasonalNaive.wapePct, 35.13);

  // Synthetic 10,738-row bundled demo invariants
  const syn = data.datasets.synthetic;
  assert.equal(syn.isSynthetic, true);
  assert.equal(syn.cleanedRows, 10738);
  const synHoldout = syn.windows[3];
  assert.equal(synHoldout.weekdayMean.wapePct, 31.53);
  assert.equal(synHoldout.seasonalNaive.wapePct, 33.4);

  // Daily series structure: 28 train + 14 holdout + 14 future point forecast = 56 days
  const series = data.syntheticDailySeries;
  assert.equal(series.length, 56);
  assert.equal(series.filter((p) => p.phase === "train").length, 28);
  assert.equal(series.filter((p) => p.phase === "holdout").length, 14);
  assert.equal(series.filter((p) => p.phase === "forecast").length, 14);
});

test("homepage match game uses unaltered fixtures picked by position", async () => {
  const { GAME_ROUNDS } = await import("../src/data/demos/matchGame.ts");
  const source = JSON.parse(
    fs.readFileSync(path.join(__dirname, "../src/data/demos/touchlineConfirmation.json"), "utf8"),
  );
  const matches = GAME_ROUNDS.flat();
  assert.deepEqual(
    matches.map((m) => m.index).sort((a, b) => a - b),
    Array.from({ length: 15 }, (_, i) => 12 + 25 * i),
  );
  for (const m of matches) {
    const f = source.fixtures[m.index];
    assert.equal(m.date, f.d);
    assert.equal(m.result, f.r);
    assert.deepEqual(m.probs, f.bp);
  }
});
