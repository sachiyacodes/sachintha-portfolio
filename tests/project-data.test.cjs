const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");

test("project slugs are unique and URL-safe", async () => {
  const { projects } = await import("../src/data/projects.ts");
  const slugs = projects.map((project) => project.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test("each project has a title, summary, stack, badges, and a real destination", async () => {
  const { projects } = await import("../src/data/projects.ts");
  for (const project of projects) {
    assert.ok(project.title.trim(), `${project.slug} needs a title`);
    assert.ok(project.summary.trim(), `${project.slug} needs a summary`);
    assert.ok(project.stack.length > 0, `${project.slug} needs a stack`);
    assert.ok(project.badges.length > 0, `${project.slug} needs provenance/status badges`);
    assert.ok(project.href && project.href !== "#", `${project.slug} needs a destination`);
    assert.ok(project.hrefLabel.trim(), `${project.slug} needs a link label`);
  }
});

test("every referenced local project image exists, is approved (no AI SVG), and has alt text", async () => {
  const { projects } = await import("../src/data/projects.ts");
  for (const project of projects) {
    if (!project.image) continue;
    assert.ok(project.image.startsWith("/images/"), `${project.slug} image should be local`);
    assert.doesNotMatch(project.image, /protocol-flow\.svg/i, "unapproved AI SVG must not be referenced");
    assert.ok(fs.existsSync(path.join(root, "public", project.image.slice(1))), `${project.slug} image is missing`);
    assert.ok(project.imageAlt?.trim(), `${project.slug} image needs alternative text`);
  }
});

test("UD Camera project copy identifies the sanitized real capture and Software classification", async () => {
  const { projects } = await import("../src/data/projects.ts");
  const camera = projects.find((project) => project.slug === "ud-camera");
  assert.ok(camera);
  assert.equal(camera.category, "Software");
  assert.equal(camera.repoUrl, undefined);
  assert.match(camera.caveat, /real dashboard capture/i);
  assert.match(camera.caveat, /obscured for privacy/i);
  assert.ok(fs.existsSync(path.join(root, "public/images/ud-camera-dashboard-sanitized.png")));
});
