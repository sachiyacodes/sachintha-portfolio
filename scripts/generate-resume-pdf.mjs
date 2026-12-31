import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resumeData } from "../src/data/resume.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const FONTS_DIR = path.join(ROOT, "node_modules", "geist", "dist", "fonts");
const OUT_PDF = path.join(ROOT, "public", "Sachintha-Wijekoon-Resume.pdf");

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chromePath = CHROME_CANDIDATES.find((candidate) => fs.existsSync(candidate));
if (!chromePath) {
  throw new Error("Chrome executable not found; set CHROME_PATH environment variable.");
}

function fontDataUri(relPath) {
  const buf = fs.readFileSync(path.join(FONTS_DIR, relPath));
  return `data:font/woff2;base64,${buf.toString("base64")}`;
}

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${esc(resumeData.name)} — Resume</title>
  <style>
    @font-face {
      font-family: "GeistSans";
      src: url("${fontDataUri("geist-sans/Geist-Regular.woff2")}") format("woff2");
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: "GeistSans";
      src: url("${fontDataUri("geist-sans/Geist-Medium.woff2")}") format("woff2");
      font-weight: 500;
      font-style: normal;
    }
    @font-face {
      font-family: "GeistSans";
      src: url("${fontDataUri("geist-sans/Geist-SemiBold.woff2")}") format("woff2");
      font-weight: 600;
      font-style: normal;
    }
    @font-face {
      font-family: "GeistSans";
      src: url("${fontDataUri("geist-sans/Geist-Bold.woff2")}") format("woff2");
      font-weight: 700;
      font-style: normal;
    }
    @font-face {
      font-family: "GeistMono";
      src: url("${fontDataUri("geist-mono/GeistMono-Regular.woff2")}") format("woff2");
      font-weight: 400;
      font-style: normal;
    }

    @page {
      size: A4 portrait;
      margin: 12mm 14mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      background: #ffffff;
      color: #111114;
      font-family: "GeistSans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: 9.4pt;
      line-height: 1.42;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .sheet {
      width: 100%;
    }

    @media screen {
      body {
        padding: 10mm 12mm;
      }
    }

    a {
      color: #0f172a;
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    /* Header */
    .header {
      border-bottom: 1.5px solid #111114;
      padding-bottom: 5.5px;
      margin-bottom: 6px;
    }

    .header-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
    }

    h1 {
      font-size: 19pt;
      font-weight: 700;
      letter-spacing: -0.025em;
      color: #09090b;
      line-height: 1.08;
    }

    .headline {
      font-size: 9.5pt;
      font-weight: 600;
      color: #27272a;
    }

    .contact-row {
      margin-top: 4px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 3px 8px;
      font-family: "GeistMono", monospace;
      font-size: 7.6pt;
      color: #3f3f46;
      white-space: nowrap;
    }

    .sep {
      color: #a1a1aa;
    }

    /* Sections */
    section {
      margin-top: 10px;
    }

    h2 {
      font-size: 8.3pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #09090b;
      border-bottom: 1px solid #d4d4d8;
      padding-bottom: 2px;
      margin-bottom: 5px;
    }

    .summary {
      color: #27272a;
      font-size: 9.2pt;
      line-height: 1.42;
    }

    /* Skills */
    .skills-grid {
      display: grid;
      gap: 2px;
    }

    .skill-row {
      font-size: 8.85pt;
      line-height: 1.35;
      color: #27272a;
    }

    .skill-cat {
      font-weight: 600;
      color: #09090b;
    }

    /* Entries */
    .entries {
      display: grid;
      gap: 6px;
    }

    .entry-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }

    .entry-title {
      font-size: 9.3pt;
      font-weight: 700;
      color: #09090b;
    }

    .entry-sub {
      font-size: 8.95pt;
      font-weight: 500;
      color: #3f3f46;
    }

    .entry-meta {
      font-family: "GeistMono", monospace;
      font-size: 7.9pt;
      color: #52525b;
      white-space: nowrap;
    }

    .entry-stack {
      font-family: "GeistMono", monospace;
      font-size: 7.6pt;
      color: #3f3f46;
      margin-top: 0.5px;
    }

    ul.bullets {
      margin-top: 1.5px;
      padding-left: 13px;
      display: grid;
      gap: 1.2px;
    }

    ul.bullets li {
      color: #27272a;
      font-size: 8.85pt;
      line-height: 1.35;
    }

    /* Compact 2-column grid for Certifications only */
    .cert-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.5px 14px;
    }

    .cert-item {
      font-size: 8.65pt;
      color: #27272a;
      line-height: 1.3;
    }

    .cert-name {
      font-weight: 600;
      color: #09090b;
    }

    .cert-id {
      font-family: "GeistMono", monospace;
      font-size: 7.35pt;
      color: #52525b;
    }

    .compact-entries {
      display: grid;
      gap: 3px;
    }

    .detail-line {
      font-size: 8.65pt;
      color: #27272a;
      margin-top: 1px;
    }
  </style>
</head>
<body>
  <div class="sheet">
    <header class="header">
      <div class="header-top">
        <h1>${esc(resumeData.name.toUpperCase())}</h1>
        ${resumeData.headline ? `<span class="headline">${esc(resumeData.headline)}</span>` : ""}
      </div>
      <div class="contact-row">
        <span>${esc(resumeData.location)}</span>
        <span class="sep">·</span>
        <a href="mailto:${esc(resumeData.email)}">${esc(resumeData.email)}</a>
        <span class="sep">·</span>
        <a href="${esc(resumeData.portfolioUrl)}">${esc(resumeData.portfolioLabel)}</a>
        <span class="sep">·</span>
        <a href="${esc(resumeData.githubUrl)}">${esc(resumeData.githubLabel)}</a>
        <span class="sep">·</span>
        <a href="${esc(resumeData.linkedinUrl)}">${esc(resumeData.linkedinLabel)}</a>
      </div>
    </header>

    <section>
      <h2>Summary</h2>
      <p class="summary">${esc(resumeData.summary)}</p>
    </section>

    <section>
      <h2>Experience</h2>
      <div class="entries">
        ${resumeData.experience
          .map(
            (exp) => `<div class="entry">
          <div class="entry-head">
            <div>
              <span class="entry-title">${esc(exp.organization)}</span>
              <span class="entry-sub"> — ${esc(exp.role)}</span>
            </div>
            <span class="entry-meta">${esc(exp.period)} · ${
              exp.liveUrl
                ? `<a href="${esc(exp.liveUrl)}">${esc(exp.liveLabel ?? "Live ↗")}</a>`
                : esc(exp.location)
            }</span>
          </div>
          <p class="entry-stack">${esc(exp.stack)}</p>
          <ul class="bullets">
            ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join("\n            ")}
          </ul>
        </div>`,
          )
          .join("\n        ")}
      </div>
    </section>

    <section>
      <h2>Technical Skills</h2>
      <div class="skills-grid">
        ${resumeData.skillGroups
          .map(
            (g) =>
              `<p class="skill-row"><span class="skill-cat">${esc(g.category)}:</span> ${esc(g.items.join(", "))}</p>`,
          )
          .join("\n        ")}
      </div>
    </section>

    <section>
      <h2>Projects</h2>
      <div class="entries">
        ${resumeData.projects
          .map(
            (p) => `<div class="entry">
          <div class="entry-head">
            <div>
              <span class="entry-title">${esc(p.name)}</span>
              <span class="entry-sub"> — ${esc(p.subtitle)}</span>
            </div>
            <span class="entry-meta">${esc(p.stack)} · ${
              p.repoUrl
                ? `<a href="${esc(p.repoUrl)}">GitHub ↗</a>`
                : esc(p.repoLabel)
            }</span>
          </div>
          <ul class="bullets">
            ${p.bullets.map((b) => `<li>${esc(b)}</li>`).join("\n            ")}
          </ul>
        </div>`,
          )
          .join("\n        ")}
      </div>
    </section>

    <section>
      <h2>Education</h2>
      <div class="compact-entries">
        ${resumeData.education
          .map(
            (e) => `<div class="entry">
          <div class="entry-head">
            <div>
              <span class="entry-title">${esc(e.degree)}</span>
              <span class="entry-sub"> — ${esc(e.institution)}</span>
            </div>
            <span class="entry-meta">${esc(e.period)}</span>
          </div>
          <p class="detail-line">${esc(e.detail)}</p>
        </div>`,
          )
          .join("\n        ")}
      </div>
    </section>

    <section>
      <h2>Certifications</h2>
      <div class="cert-list">
        ${resumeData.certifications
          .map(
            (c) => `<div class="cert-item">
          <span class="cert-name">${esc(c.name)}</span> — ${esc(c.issuer)}
          <span class="cert-id">(${esc(c.issued)} · ID ${esc(c.credentialId)})</span>
        </div>`,
          )
          .join("\n        ")}
      </div>
    </section>

    <section>
      <h2>Leadership &amp; Professional Affiliations</h2>
      <div class="compact-entries">
        ${resumeData.leadership
          .map(
            (l) => `<div class="entry">
          <div class="entry-head">
            <div>
              <span class="entry-title">${esc(l.organization)}</span>
              <span class="entry-sub"> — ${esc(l.role)}</span>
            </div>
            <span class="entry-meta">${esc(l.period)}</span>
          </div>
          <p class="detail-line">${esc(l.detail)}</p>
        </div>`,
          )
          .join("\n        ")}
      </div>
    </section>
  </div>
</body>
</html>`;

const tmpHtmlPath = path.join(os.tmpdir(), `sachintha-resume-${Date.now()}.html`);
fs.writeFileSync(tmpHtmlPath, html, "utf8");

try {
  const fileUrl = pathToFileURL(tmpHtmlPath).toString();
  execFileSync(chromePath, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-pdf-header-footer",
    `--print-to-pdf=${OUT_PDF}`,
    fileUrl,
  ]);

  const pdfBytes = fs.readFileSync(OUT_PDF);
  const pdfLatin1 = pdfBytes.toString("latin1");
  const pageMatches = pdfLatin1.match(/\/Type\s*\/Page\b(?!s)/g) ?? [];

  const previewArg = process.argv.find((arg) => arg.startsWith("--preview="));
  // The résumé page shows this picture of the sheet, so it is refreshed with every PDF
  const previewPath = previewArg
    ? previewArg.slice("--preview=".length)
    : path.join(ROOT, "public", "images", "resume-preview.png");
  execFileSync(chromePath, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    "--window-size=794,1123",
    "--force-device-scale-factor=2",
    `--screenshot=${previewPath}`,
    fileUrl,
  ]);

  console.log(
    JSON.stringify(
      {
        outputPdf: OUT_PDF,
        sizeBytes: pdfBytes.length,
        pages: pageMatches.length,
      },
      null,
      2,
    ),
  );

  if (pageMatches.length !== 1) {
    throw new Error(`Expected strictly 1-page PDF, but generated ${pageMatches.length} pages.`);
  }
} finally {
  fs.rmSync(tmpHtmlPath, { force: true });
}
