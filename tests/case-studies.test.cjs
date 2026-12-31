const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");

test("every project slug has a matching case study in the approved hierarchy order", async () => {
  const { projects } = await import("../src/data/projects.ts");
  const { caseStudies, caseStudyBySlug } = await import("../src/data/caseStudies.ts");

  assert.deepEqual(
    projects.map((p) => p.slug),
    [
      "finguard",
      "dataflow",
      "touchline",
      "94x",
      "retailpulse",
      "ud-camera",
      "commercelab",
      "landrop",
      "kdu-academic-advisor",
    ],
  );
  assert.equal(caseStudies.length, projects.length);
  for (let i = 0; i < projects.length; i++) {
    assert.equal(caseStudies[i].slug, projects[i].slug);
    assert.equal(caseStudies[i].number, projects[i].number);
    assert.ok(caseStudyBySlug(projects[i].slug));
  }
});

test("every case study has traceable evidence metrics, architecture flow, decisions, and honest limits", async () => {
  const { caseStudies } = await import("../src/data/caseStudies.ts");

  for (const study of caseStudies) {
    assert.ok(study.summary.trim(), `${study.slug} summary missing`);
    assert.ok(study.role.trim(), `${study.slug} role missing`);
    assert.ok(study.flow.length >= 4, `${study.slug} needs system flow steps`);
    assert.ok(study.decisions.length >= 3, `${study.slug} needs technical decisions`);
    assert.ok(study.evidence.length >= 3, `${study.slug} needs evidence metrics`);
    for (const metric of study.evidence) {
      assert.ok(metric.sourceRef?.trim(), `${study.slug} metric ${metric.label} missing sourceRef`);
    }
    assert.ok(study.limits.length >= 3, `${study.slug} needs honest limitations`);
  }
});

test("every case study media item is a verified repository asset with valid dimensions, alt, and caption", async () => {
  const { caseStudies } = await import("../src/data/caseStudies.ts");

  for (const study of caseStudies) {
    if (study.slug === "landrop") {
      continue;
    }
    assert.ok(study.media.length >= 1, `${study.slug} should include verified screenshot media`);
    for (const item of study.media) {
      assert.ok(item.src.startsWith("/images/"), `${study.slug} media must live under /images/`);
      const diskPath = path.join(root, "public", item.src.slice(1));
      assert.ok(fs.existsSync(diskPath), `${study.slug} missing media file: ${item.src}`);
      assert.ok(item.alt.trim().length >= 15, `${study.slug} media alt too short`);
      assert.ok(item.caption.trim().length >= 10, `${study.slug} media caption too short`);
      assert.ok(Number.isInteger(item.width) && item.width > 200, `${study.slug} media width invalid`);
      assert.ok(Number.isInteger(item.height) && item.height > 200, `${study.slug} media height invalid`);
    }
  }
});

test("external repository, commit snapshot, and documentation URLs use HTTPS and private UD Camera omits repo", async () => {
  const { caseStudies, sourceCommitUrl } = await import("../src/data/caseStudies.ts");

  for (const study of caseStudies) {
    if (study.slug === "ud-camera" || study.slug === "94x") {
      assert.equal(study.repo, undefined, `${study.slug} private repository must remain unlinked`);
      continue;
    }
    assert.match(study.repo, /^https:\/\/github\.com\/sachiyacodes\//);
    assert.match(study.sourceCommit, /^[0-9a-f]{40}$/);
    assert.match(sourceCommitUrl(study), /^https:\/\/github\.com\/sachiyacodes\/.+\/tree\/[0-9a-f]{40}$/);
    if (study.demo) assert.match(study.demo, /^https:\/\//);
    for (const doc of study.sourceDocs) {
      assert.ok(doc.label.trim());
      assert.match(doc.href, /^https:\/\/github\.com\/sachiyacodes\//);
    }
  }
});

test("essential App Router files exist including custom 404, error, sitemap, robots, and per-page/project Open Graph images", async () => {
  const { caseStudies } = await import("../src/data/caseStudies.ts");
  const requiredFiles = [
    "src/app/layout.tsx",
    "src/app/page.tsx",
    "src/app/error.tsx",
    "src/app/work/page.tsx",
    "src/app/work/opengraph-image.tsx",
    "src/app/work/[slug]/page.tsx",
    "src/app/work/[slug]/opengraph-image.tsx",
    "src/app/not-found.tsx",
    "src/app/sitemap.ts",
    "src/app/robots.ts",
    "src/app/opengraph-image.tsx",
  ];
  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing required route file: ${rel}`);
  }
  // A root loading screen hides every page from visitors and bots without JavaScript
  assert.ok(!fs.existsSync(path.join(root, "src/app/loading.tsx")), "src/app/loading.tsx must not come back");
  for (const study of caseStudies) {
    assert.equal(study.flowNodes.length, study.flow.length, `${study.slug} flowNodes must match flow steps`);
    if (study.templateTier === "data-ml-flagship") {
      assert.ok(study.evaluationTable, `${study.slug} flagship must include an evaluationTable`);
      assert.ok(study.querySample, `${study.slug} flagship must include a verified code/SQL excerpt`);
    }
  }
});
