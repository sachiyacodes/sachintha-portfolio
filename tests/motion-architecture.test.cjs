const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");

test("motion reconstruction files, personal portrait cutout, and /contact route exist", () => {
  const requiredFiles = [
    "public/images/sachintha-portrait-cutout.png",
    "src/components/motion/MotionEngine.tsx",
    "src/components/motion/SessionPreloader.tsx",
    "src/components/SiteHeader.tsx",
    "src/components/HomeHero.tsx",
    "src/components/MatchGame.tsx",
    "src/components/WhatIDo.tsx",
    "src/components/FeaturedWork.tsx",
    "src/components/CapabilityRows.tsx",
    "src/components/HowIWork.tsx",
    "src/components/SiteFooter.tsx",
    "src/components/ContactFormCard.tsx",
    "src/app/contact/page.tsx",
    "src/app/contact/opengraph-image.tsx",
  ];

  for (const rel of requiredFiles) {
    const abs = path.join(root, rel);
    assert.ok(fs.existsSync(abs), `Missing motion architecture file: ${rel}`);
  }

  const portraitBytes = fs.readFileSync(
    path.join(root, "public/images/sachintha-portrait-cutout.png"),
  );
  // PNG magic header
  assert.deepEqual(
    Array.from(portraitBytes.subarray(0, 8)),
    [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
    "Portrait cutout must be a valid PNG file",
  );
  assert.ok(portraitBytes.length > 100000, "Portrait cutout PNG should contain full studio resolution");
});

test("globals.css registers typed @property color tokens and 0.55s polarity cross-fade", () => {
  const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
  assert.match(css, /@property\s+--theme-bg\b/);
  assert.match(css, /@property\s+--theme-text\b/);
  assert.match(css, /@property\s+--theme-dropdown-bg\b/);
  assert.match(css, /--theme-fade-duration:\s*0\.55s/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("globals.css keeps the styling that interactive sections rely on", () => {
  const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
  for (const name of [
    "pitch-stripes",
    "split-range",
    "area-panel",
    "area-shot",
    "tile-shot",
    "stack-slot",
    "fraud-dot",
    "flow-dot",
    "hero-sentence",
    "hero-chip",
    "logo-loader",
  ]) {
    assert.ok(css.includes(`.${name}`), `globals.css lost the .${name} styles`);
  }
});
