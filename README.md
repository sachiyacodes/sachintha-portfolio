# Sachintha Wijekoon — Portfolio

An editorial portfolio built with Next.js 16 App Router, React and TypeScript. It presents six evidence-led projects with responsive case studies, a saved light/dark theme, reduced-motion support and a privacy-redacted UD Camera dashboard capture.

## Run on Windows

Requirements: Node.js compatible with Next.js 16 and npm.

```powershell
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`. If port 3000 is occupied, use the alternate URL printed by Next.js.

## Quality checks

```powershell
npm test
npm run build
npm run typecheck
```

Stop the development server before building so the build can use Next.js's standard `.next` directory. ESLint is not configured yet; the current package has no lint script or ESLint dependency. GitHub Actions is configured to run the lockfile-based install, build, typecheck and data tests after the project is pushed to a GitHub repository.

## Routes

- `/` — introduction, selected project scenes, supporting work, About and Contact.
- `/work` — filterable index of six projects.
- `/work/[slug]` — case studies with media, architecture flows, decisions, evidence and limitations.
- `/dev/palette` — development palette comparison; not included in the public sitemap and blocked in `robots.txt`.

## Privacy and evidence

The UD Camera dashboard is a real capture with account identity, exact amounts, chart values and dates obscured. The image is `public/images/ud-camera-dashboard-sanitized.png`. Keep the original unsanitized capture private; do not link the private UD Camera repository. Evidence and publication constraints are recorded in `docs/project-evidence.md` and `docs/content-facts.md`.

CommerceLab dashboard samples are simulated; Touchline is historical research, not live betting advice; RetailPulse uses synthetic data; LanDrop is a prerelease and transfers are not end-to-end encrypted; KDU Academic Advisor is a group educational prototype. See each case study and the evidence notes for details.

## Deployment configuration

Set `SITE_URL` to the exact public origin (for example, the final HTTPS domain) in the deployment environment before building. It supplies the canonical URL, absolute sitemap links and the sitemap reference in `robots.txt`. Without it, no canonical URL is emitted and the sitemap is empty. A domain has not been selected and no deployment has been created.

Fonts are requested from Google Fonts; local system fallbacks are provided. The project does not contain environment secrets. Keep `templates/` as local reference material and do not publish its paid template assets.

## Project documentation

`PORTFOLIO_IMPLEMENTATION_PLAN.md` is the build specification. `docs/template-audit.md`, `docs/content-facts.md`, `docs/project-evidence.md` and `docs/design-decisions.md` track design, claims and asset rights.
