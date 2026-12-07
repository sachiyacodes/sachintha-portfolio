const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
const projects = source
  .split(/\n {2}\{\n {4}slug:/)
  .slice(1)
  .map((block) => {
    const section = block.split(/\n {2}\},/)[0];
    const field = (name) => section.match(new RegExp(`\\b${name}:\\s*"([^"]*)"`))?.[1];
    return {
      slug: section.match(/^\s*"([^"]+)"/)?.[1],
      title: field("title"),
      summary: field("summary"),
      href: field("href"),
      hrefLabel: field("hrefLabel"),
      caveat: field("caveat"),
      stack: section.match(/\bstack:\s*\[([^\]]*)\]/)?.[1]?.match(/"[^"]+"/g) ?? [],
      image: field("image"),
      imageAlt: field("imageAlt"),
    };
  });

test("project slugs are unique and URL-safe", () => {
  const slugs = projects.map((project) => project.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test("each project has a title, summary, stack and a real destination", () => {
  for (const project of projects) {
    assert.ok(project.title.trim(), `${project.slug} needs a title`);
    assert.ok(project.summary.trim(), `${project.slug} needs a summary`);
    assert.ok(project.stack.length > 0, `${project.slug} needs a stack`);
    assert.ok(project.href && project.href !== "#", `${project.slug} needs a destination`);
    assert.ok(project.hrefLabel.trim(), `${project.slug} needs a link label`);
  }
});

test("every referenced local project image exists and has alternative text", () => {
  for (const project of projects) {
    if (!project.image) continue;
    assert.ok(project.image.startsWith("/images/"), `${project.slug} image should be local`);
    assert.ok(fs.existsSync(path.join(root, "public", project.image.slice(1))), `${project.slug} image is missing`);
    assert.ok(project.imageAlt?.trim(), `${project.slug} image needs alternative text`);
  }
});

test("UD Camera project copy identifies the sanitized real capture", () => {
  const camera = projects.find((project) => project.slug === "ud-camera");
  assert.ok(camera);
  assert.match(camera.caveat, /real dashboard capture/i);
  assert.match(camera.caveat, /obscured for privacy/i);
  assert.ok(fs.existsSync(path.join(root, "public/images/ud-camera-dashboard-sanitized.png")));
});
