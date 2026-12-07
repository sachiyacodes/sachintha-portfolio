const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");

test("every project slug has a matching case study in the same order", async () => {
  const { projects } = await import("../src/data/projects.ts");
  const { caseStudies, caseStudyBySlug } = await import("../src/data/caseStudies.ts");

  assert.equal(caseStudies.length, projects.length);
  for (let i = 0; i < projects.length; i++) {
    assert.equal(caseStudies[i].slug, projects[i].slug);
    assert.equal(caseStudies[i].number, projects[i].number);
    assert.ok(caseStudyBySlug(projects[i].slug));
  }
});

test("every case study has complete authorship, architecture flow, decisions, evidence, and limits", async () => {
  const { caseStudies } = await import("../src/data/caseStudies.ts");

  for (const study of caseStudies) {
    assert.ok(study.summary.trim(), `${study.slug} summary missing`);
    assert.ok(study.role.trim(), `${study.slug} role missing`);
    assert.doesNotMatch(study.role, /not been documented|not specified|not mapped|not published/i, `${study.slug} role contains placeholder text`);
    assert.ok(study.flow.length >= 4, `${study.slug} needs system flow steps`);
    assert.ok(study.decisions.length >= 3, `${study.slug} needs technical decisions`);
    assert.ok(study.evidence.length >= 3, `${study.slug} needs evidence metrics`);
    assert.ok(study.limits.length >= 3, `${study.slug} needs honest limitations`);
  }
});

test("every case study media item exists on disk with valid dimensions, alt, and caption", async () => {
  const { caseStudies } = await import("../src/data/caseStudies.ts");

  for (const study of caseStudies) {
    assert.ok(study.media.length >= 1, `${study.slug} should include at least one visual or architecture diagram`);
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
    if (study.slug === "ud-camera") {
      assert.equal(study.repo, undefined, "UD Camera private repository must remain unlinked");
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

test("essential App Router files exist including custom 404, sitemap, robots, and Open Graph image", () => {
  const requiredFiles = [
    "src/app/layout.tsx",
    "src/app/page.tsx",
    "src/app/work/page.tsx",
    "src/app/work/[slug]/page.tsx",
    "src/app/not-found.tsx",
    "src/app/sitemap.ts",
    "src/app/robots.ts",
    "src/app/opengraph-image.tsx",
  ];
  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing required route file: ${rel}`);
  }
});
