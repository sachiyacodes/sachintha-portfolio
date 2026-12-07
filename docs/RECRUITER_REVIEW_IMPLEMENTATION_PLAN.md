# Recruiter-Focused Portfolio Implementation Specification

**Project:** Sachintha Wijekoon portfolio  
**Purpose:** Improve hiring effectiveness while preserving the site's visual identity.  
**Status:** Local implementation pass complete. Milestones 0–5 have been implemented or verified as far as current evidence permits. Exact personal-contribution details and external-release checks remain pending.  
**This document is the single authoritative sequence.**

## Objective

Help an unfamiliar recruiter understand within 15 seconds what Sachintha builds, what he personally contributed, and where to inspect credible evidence. Keep the homepage concise and make case studies convincing in depth.

## Source-of-truth rules

When evidence conflicts, use this order:

1. Current project source code and configuration at the repository's current default-branch commit.
2. Tests and reproducible verification reports tied to that source revision.
3. Current project documentation, screenshots and release records tied to that revision.
4. Portfolio copy and older planning notes.

Do not infer a claim from a stale local checkout or older note. Record the repository, commit/ref, file or artifact for each significant claim. If source evidence cannot be inspected, mark the claim unverified and omit it from public copy until confirmed. A README may be stale; cross-check important implementation statements against code.

For UD Camera, the current private repository source is authoritative. Source inspection at commit 9007d967 confirms Supabase Auth for user sessions and Supabase-hosted PostgreSQL accessed through Prisma. The package and auth implementation do not show NextAuth. Do not repeat the older NextAuth note. Keep deployment and live-database state marked unverified unless directly checked.

## Approval boundaries

- Local source inspection, planning, implementation and local checks in the portfolio repository are within scope.
- Do not disclose new private UD Camera material publicly. The existing privacy-redacted screenshot is approved; any additional private-project details, screenshots or demo must be confirmed as safe to publish before adding them.
- Do not push changes, deploy the site, change production settings, or make a new demo externally accessible without explicit approval after the concrete changes are reviewable.
- Do not add analytics/tracking without explicit approval.
- Use existing components, styles, project data and utilities. Do not add UI libraries, filter systems, animation frameworks or analytics infrastructure unless inspection shows a concrete need.

## Milestone 0 — Verified evidence inventory (required)

1. Inspect the current portfolio routes, components, styles, metadata and available assets.
2. Inspect each featured project's current source, tests/reports, release state and image provenance.
3. Record for every project:
   - What it is and its current completion/release status.
   - What Sachintha personally designed, implemented, tested or documented, with group/AI assistance accurately attributed where known.
   - One concrete engineering challenge and decision/trade-off supported by evidence.
   - Project-appropriate verification or analytical/model outcome.
   - Known limitations, unavailable assets and claims awaiting confirmation.
4. Record source repository and exact commit/ref for each reviewed claim. Identify stale or divergent local checkouts.
5. Verify links, screenshot locations, résumé availability and whether any permitted new captures exist.

**Deliverable:** [PORTFOLIO_EVIDENCE.md](PORTFOLIO_EVIDENCE.md). No unverified claim is promoted into copy.

**Completion gate:** Architecture, contribution, numerical claims and project status have source references or are clearly marked unverified.

## Milestone 1 — Recruiter-first homepage (critical)

1. Replace the broad hero copy with concise positioning about practical software and data products, without generic claims.
2. State the degree/technical direction and a few verified core tools.
3. Provide clear actions for Work and GitHub. Add a résumé download only if an approved résumé file exists.
4. Reduce mobile hero height, oversized type and redundant spacing so a flagship project and evidence appear sooner.
5. Give each featured project preview a short purpose statement, personal contribution, one compact verified technical proof point, relevant stack, and one-click case-study link.
6. Keep detailed diagrams, SQL, evaluation and limitations on case-study pages.

**Acceptance:** In a 15-second review, an unfamiliar person can identify Sachintha's direction, core skills and flagship project. Each featured case study is one click from its preview.

## Milestone 2 — Engineering-focused case studies (critical)

Use one scannable structure, adapting evidence per project:

1. Overview — what was built, for whom and why.
2. My contribution — what Sachintha personally did; for group projects, credit collaborators and state uncertainty if task division is not documented.
3. Architecture — verified components and data flow.
4. Engineering challenge — one concrete difficult problem and how it was handled.
5. Decisions and trade-offs — why the selected approach fit, alternatives/constraints and costs.
6. Verification and outcomes — relevant tests, reproducible findings, model evaluation or benchmarks with definitions and source links.
7. Limitations and next steps — assumptions, incomplete work and realistic follow-up.

Do not invent or pad sections. If individual contribution is not sufficiently evidenced by repository history or project materials, mark it for Sachintha to confirm rather than claiming sole authorship.

Project-specific evidence:
- **UD Camera:** Verify architecture and workflow against source. A useful story is stock receipt, cost batch creation, invoice allocation, cost capture and immutable invoice snapshots. Explain transactional and audit behavior only where code/tests establish it. Keep the source private and use only approved, sanitized imagery.
- **CommerceLab:** Show one representative SQL query, explain data validation and assumptions, and present a reproducible result from the actual bundled simulated dataset. Do not imply its demo CSV is Google's GA4 sample or treat its synthetic A/B module as observed causal evidence.
- **Touchline:** Show temporal validation, baseline/challenger comparison and limitations. State accurately when the challenger did not replace the baseline.
- **RetailPulse:** Explain its shared cleaned output, optional PostgreSQL warehouse and time-aware forecasts. Label synthetic data; scope forecast outcomes precisely.
- **LanDrop:** Explain actual streaming, discovery, transfer controls and integrity checks. Preserve prerelease, physical-device verification and security limitations. Do not claim a fixed throughput without a reproducible benchmark.
- **KDU Academic Advisor:** Attribute it as Group 22 work. Do not imply sole authorship or official curriculum guidance where individual task division and official status are not verified.

**Acceptance:** Every featured case study has a sourced contribution statement or marks feature-level ownership as undocumented, plus at least one technical decision, appropriate evidence and honest limitations.

## Milestone 3 — Role discovery and project navigation (high)

1. Make Software, Data/Analytics and ML/Research projects easy to identify using existing categories, anchors or concise curated links.
2. Reuse the current work index and filter infrastructure. Do not build duplicate pages or a new filtering system without a demonstrated need.
3. Keep each role path within the same site and consistent with homepage project previews.

**Acceptance:** A visitor can find a relevant featured project in one obvious action; no role-specific copy overstates expertise.

## Milestone 4 — Visual polish, responsiveness and accessibility (high)

1. Preserve existing design tokens, themes, typography and motion.
2. Reduce headings/whitespace only where they displace project evidence; improve authentic screenshot scale and readability.
3. Keep each project's title, image, summary, caveat and links visually grouped at phone, tablet and desktop widths.
4. Check mobile navigation, contrast, keyboard operation, visible focus, touch targets and reduced-motion behavior; report remaining issues.
5. Do not replace real project images with AI-generated UI mockups.

**Acceptance:** No horizontal overflow, overlapping content, misplaced project imagery or unreadable media at representative phone, tablet and desktop widths. Keyboard and reduced-motion checks pass or remaining gaps are documented.

## Milestone 5 — Quality assurance and release (required)

1. Verify every significant claim, project link, internal route, image alt and résumé link if present.
2. Run existing typecheck, tests and production build; report exact outcomes. Do not claim unrun lint, accessibility or performance checks.
3. Record reproducible mobile production performance measurements and define a budget before optimization; never publish an unmeasured score.
4. Check titles, descriptions, canonical URL, sitemap and Open Graph preview using the configured production SITE_URL.
5. Produce an implementation report listing changed files, checks run, claims verified, missing assets and unresolved items.
6. Stop for user approval before pushing, deploying, publishing new private project material or exposing a new demo.

**Acceptance:** Existing checks and production build pass or failures are documented and addressed; links and metadata are verified; no external release occurs without approval.

## Codex implementation rules

- Inspect current components/routes/project data before editing and reuse existing infrastructure.
- Keep homepage proof compact; keep detailed technical evidence on case-study pages.
- Use current source as the truth for stack, architecture, tests and status.
- Keep completed, experimental, group, educational and prerelease work distinguishable.
- Avoid dependencies and infrastructure that are not required.
- Do not treat this plan's completion as evidence that the deployed website is ready.

## Current implementation state

- **Milestone 0:** Complete. The evidence inventory records source commits, verified details, stale checkouts, missing assets and attribution questions.
- **Milestone 1:** Implemented locally. The hero now states the degree and technical direction, includes GitHub/email/work actions, shows the privacy-redacted UD Camera capture, and brings verified project evidence onto the homepage. No résumé file was available to link.
- **Milestone 2:** Implemented within available evidence. Case studies show architecture, technical decisions, project-specific evidence and limitations; CommerceLab includes a commit-pinned funnel SQL excerpt. Contribution/credit text identifies repository authorship and marks feature-level ownership as undocumented where it cannot be verified.
- **Milestone 3:** Implemented using direct links to the existing Software, Analytics and Research project sections. The existing work index filters remain in place.
- **Milestone 4:** Reviewed desktop and mobile screenshots in both themes. The mobile SQL overflow was fixed, and mobile project media now preserves the full screenshot. Keyboard focus, reduced-motion behavior, theme-token contrast and representative touch targets were checked. No production performance measurement or timed human recruiter test was performed.
- **Milestone 5:** Typecheck passed and the existing tests passed (4/4). The final application source also passed a production build in the isolated `.next-final-verify` directory and generated all 15 static pages. The local run warned that `metadataBase` had no `SITE_URL` in its shell; Vercel has the confirmed `SITE_URL` for Production and Preview, and canonical metadata resolved to that URL in generated output. Desktop and mobile production screenshots were reviewed; no material layout issue was found in the sampled widths. Production performance metrics, a human recruiter test, and the deployed social preview were not measured. No changes were pushed or deployed.

See [PORTFOLIO_IMPLEMENTATION_REPORT.md](PORTFOLIO_IMPLEMENTATION_REPORT.md) for changed files, verification details and remaining questions.

