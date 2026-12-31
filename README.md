# Sachintha Wijekoon — Portfolio

Live site: **[sachinthawijekoon.vercel.app](https://sachinthawijekoon.vercel.app)**

An editorial personal portfolio built with Next.js 16 App Router, React 19, and TypeScript. It presents nine evidence-led software, data analytics, and machine-learning research case studies with self-hosted typography (`next/font`), responsive image optimization (`next/image`), a persisted light/dark theme, reduced-motion support, and commit-pinned source disclosures.

## Run locally (Windows PowerShell)

Requirements: Node.js 22+ and npm.

```powershell
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`. If port 3000 is occupied, use the alternate URL printed by Next.js.

## Quality checks

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

Stop any running development server before building so Next.js can write cleanly to `.next` (or pass `$env:NEXT_BUILD_DIR = ".next-verify"` for an isolated build). GitHub Actions (`.github/workflows/ci.yml`) runs `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` on every push and pull request.

## Routes

- `/` — Recruiter-first introduction, role-focus navigation, flagship project scenes, capabilities summary, and contact.
- `/work` — Filterable archive of all nine projects (`Analytics`, `Software`, `Research`, `Group work`).
- `/work/[slug]` — Deep-dive engineering case studies with authentic captures/architecture diagrams, system flows, technical decisions, commit-pinned SQL/evidence, and honest limitations.
- `not-found` (`404`) — Branded editorial fallback route.
- `/dev/palette` — Local development palette laboratory; excluded from `sitemap.xml`, blocked in `robots.txt`, and disabled (`404`) in production.

## Privacy and evidence rules

- **UD Camera (`public/images/ud-camera-dashboard-sanitized.png`)**: Authentic dashboard capture with account identity, exact amounts, chart values, and dates obscured for privacy. The private repository remains unlinked.
- **CommerceLab & RetailPulse**: Bundled dashboard samples use deterministic synthetic data; optional BigQuery / PostgreSQL warehouse paths are documented with exact boundaries.
- **Touchline**: Historical Premier League probability research using strict chronological splits and locked promotion gates—not live betting advice.
- **LanDrop**: C# / WPF local-network streaming prerelease (`v2.0.1-rc.1`), illustrated via an audited protocol architecture diagram (`public/images/landrop/protocol-flow.svg`) and clear plaintext-LAN disclosures.
- **KDU Academic Advisor**: Group 22 collaborative educational prototype (`IT3182 Essentials of AI`).

Full commit-pinned verification notes live in `docs/PORTFOLIO_EVIDENCE.md` and `docs/content-facts.md`.

## Deployment configuration

Set `SITE_URL=https://sachinthawijekoon.vercel.app` in the deployment environment so Next.js emits exact per-route canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt`.
