const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.join(__dirname, "..");

test("1-page ATS resume PDF exists, is valid PDF, and strictly fits on 1 page", async () => {
  const { RESUME_PDF_PATH } = await import("../src/data/resume.ts");
  const pdfDiskPath = path.join(root, "public", RESUME_PDF_PATH.replace(/^\//, ""));

  assert.ok(fs.existsSync(pdfDiskPath), `Expected PDF at ${pdfDiskPath}`);
  const bytes = fs.readFileSync(pdfDiskPath);
  assert.ok(bytes.length > 15000, "Resume PDF appears unexpectedly small");
  assert.equal(bytes.subarray(0, 5).toString("ascii"), "%PDF-");

  const latin1 = bytes.toString("latin1");
  const pageMatches = latin1.match(/\/Type\s*\/Page\b(?!s)/g) ?? [];
  assert.equal(pageMatches.length, 1, `Expected 1-page PDF, found ${pageMatches.length} pages`);
});

test("resumeData enforces privacy boundaries, excludes music/grade filler, and links valid case studies", async () => {
  const { resumeData } = await import("../src/data/resume.ts");
  const { caseStudyBySlug } = await import("../src/data/caseStudies.ts");

  const serialized = JSON.stringify(resumeData);
  // Shapes of private details, so the real values never have to be written here
    const privatePatterns = [
      ["phone number", /(?:\+94|\b0)[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/],
      ["date of birth", /\b\d{1,2}[./-]\d{1,2}[./-](?:19|20)\d{2}\b|date of birth/i],
      ["street address", /\b(?:street|road|lane|mawatha|postal code)\b/i],
      ["exam grades", /\b\d\s?[ABCS](?:'s|\s?\d[ABCS]|\s+passes)/],
    ];
    for (const [name, pattern] of privatePatterns) {
      assert.doesNotMatch(serialized, pattern, `resumeData must not include a ${name}`);
    }

  assert.equal(resumeData.education[0].period, "2025 – Present");
  assert.ok(resumeData.experience.length >= 1, "resumeData must highlight 94X founder experience");
  assert.match(resumeData.experience[0].organization, /94X/);
  assert.equal(resumeData.experience[0].caseStudyHref, "/work/94x");
  assert.ok(resumeData.projects.length >= 4);

  for (const proj of resumeData.projects) {
    assert.ok(proj.caseStudyHref.startsWith("/work/"));
    const slug = proj.caseStudyHref.slice("/work/".length);
    const matched = caseStudyBySlug(slug);
    assert.ok(matched, `Missing case study for resume project slug: ${slug}`);

    if (slug === "ud-camera") {
      assert.equal(proj.repoUrl, undefined, "Private UD Camera must omit public repoUrl");
    } else {
      assert.ok(proj.repoUrl?.startsWith("https://github.com/sachiyacodes/"));
    }
  }

  assert.ok(fs.existsSync(path.join(root, "src", "app", "resume", "page.tsx")));
  assert.ok(fs.existsSync(path.join(root, "src", "app", "resume", "opengraph-image.tsx")));
});
