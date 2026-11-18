# Content facts and claims

Reviewed 18 November 2026. Project claims are checked against local project checkouts and, for the private UD Camera repository, a read-only source review at commit `9007d9676d526c59a1fffb76e098e5b274471e67`. Keep source revisions recorded with future published evidence.

| Project | Verified copy / status for prototype | Source and publication constraints |
|---|---|---|
| UD Camera POS & Inventory | Private source reviewed at commit `9007d9676d526c59a1fffb76e098e5b274471e67`. Source confirms a Next.js/TypeScript application using Supabase Auth/Postgres and Prisma, with inventory, sales, purchase orders, quotations, customers, reports, audit and settings flows. Invoice creation and stock allocation use transactions; FIFO/manual stock-batch allocation and invoice snapshots are implemented. Live deployment, production database state, migration status and operational use were not verified. The repository README is behind the reviewed code. | Private repository: do not link it or show business/customer data. Homepage and case study use `public/images/ud-camera-dashboard-sanitized.png`, a real capture with account identity, exact amounts, chart values and dates obscured. Never publish the original unsanitized capture. App authorization is enforced in the server application; `docs/DATABASE_RULES.md` says RLS is not part of the security model. Review the plaintext password logging in `scripts/create-user.mjs` and remove it before operational distribution. |
| CommerceLab | GA4-shaped event analytics for funnels, acquisition, cohorts, product performance and segmentation. Bundled data is deterministic simulated data; the optional BigQuery path uses Google's public GA4 sample and requires credentials/billing. The A/B module is seeded synthetic educational analysis. | Local checkout README `sachiyacodes--CommerceLab/README.md`; screenshot `screenshots/dashboard.png`. Avoid presenting synthetic data as Google's sample or as business outcomes. |
| Touchline | Historical EPL match-outcome research with a Next.js frontend, FastAPI and scikit-learn. Evaluation is time-aware; this is not live betting advice. | Local checkout README `sachiyacodes--epl-match-outcome-predictor/README.md`; dashboard image documented at `docs/images/dashboard-desktop.png`. Any metrics require methodology/caveat context. |
| RetailPulse | Retail pipeline and analytics with optional PostgreSQL star schema and time-aware forecasts. Default dashboard imagery uses synthetic data. | Local checkout README `sachiyacodes--retailpulse/README.md`; image `docs/dashboard-desktop.png`. No verified Power BI `.pbix` confirmed. |
| LanDrop | C#/WPF local-network file transfer application. README describes v2.0.1-rc.1 as prerelease. README states transfers are not end-to-end encrypted. | Local checkout README `sachiyacodes--LanDrop/README.md`. No claim of cryptographic security; hardware checks remain. |
| KDU Academic Advisor | Group educational recommendation prototype using rules, weighted scoring, interest matching and an optional decision-tree cross-check. | Local checkout README `sachiyacodes--kdu-academic-advisor/README.md`; preserve group attribution and educational-prototype caveats. Verify hosted demo before linking. |

## Profile facts

- Name: Sachintha Wijekoon.
- Education: BSc (Hons) Data Science & Business Analytics, General Sir John Kotelawala Defence University (KDU), based on the supplied plan/profile export.
- GitHub: `https://github.com/sachiyacodes`.
- LinkedIn: `https://www.linkedin.com/in/sachinthawijekoon/`.
- Email: `sachiyaonyt@gmail.com`.
- No verified resume PDF, public UD Camera demo, personal portrait, or launch domain is available in this workspace. The user supplied a sanitized dashboard capture for the local portfolio preview.

## Prototype status labels

The UD Camera dashboard image is a real capture sanitized for portfolio use. Account identity, exact amounts, chart values and dates are obscured. The underlying project remains private; deployment and live database state have not been verified. Never publish the unsanitized source capture.
