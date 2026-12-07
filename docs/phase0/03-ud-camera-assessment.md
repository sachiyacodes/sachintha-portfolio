# Phase 0 Deliverable 3: UD Camera Privacy, Classification & Contribution Assessment

**Source inspected (read-only):** Local checkout `C:\Users\ASUS\Projects\Agency-and-Clients\ud-camera` at `HEAD` `9007d9676d526c59a1fffb76e098e5b274471e67` (remote `https://github.com/sachiyacodes/ud-camera.git`, private).

---

## 1. Domain Classification: Software Engineering ONLY (Zero Data Science / CV / ML)

Per Section 3 & Execution Rule 6 of the Master Brief, I searched the entire `ud-camera` repository (`package.json`, `src/`, `docs/`, `prisma/`) for any data science, computer vision, machine learning, forecasting, or statistical modeling components:

- **`package.json` dependencies (`ud-camera/package.json:25-53`):**
  - Web & server: `next@16.2.10`, `react@19.2.4`, `@prisma/client@7.8.0`, `@prisma/adapter-pg@7.8.0`, `pg@8.22.0`, `@supabase/ssr@0.12.0`, `@supabase/supabase-js@2.110.0`, `zod@4.4.3`, `decimal.js@10.6.0`.
  - UI & charts: `@tanstack/react-table`, `react-hook-form`, `chart.js`, `react-chartjs-2`, `recharts`, `lucide-react`, `sonner`, `next-themes`, `tailwindcss@4`.
  - Barcodes & documents: `bwip-js@4.11.2` (1D/2D barcode rendering), `html5-qrcode@2.3.8` (standard browser camera barcode decoding), `pdf-lib@1.17.1` (invoice/quotation PDF generation), `papaparse@5.5.4` (CSV import/export).
- **Code & SQL search (`opencv`, `yolo`, `tensorflow`, `torch`, `onnx`, `scikit`, `vision`, `forecast`, `predict`, `machine learning`, `embedding`, `pgvector`):**
  - Zero ML, CV, or forecasting implementations exist anywhere in `src/`, `prisma/`, or `docs/`. ("Camera" in *UD Camera* refers strictly to the retail business domain—a camera equipment store—plus standard QR/barcode reading via `html5-qrcode`).
  - `src/services/reports.service.ts` and `src/services/dashboard.service.ts` compute deterministic descriptive accounting/inventory totals (revenue, invoice counts, low-stock thresholds, top-selling products), not statistical models or forecasts.

**Conclusion:** UD Camera is **100% a Full-Stack Software Engineering / Operational Database System**. It must be classified under **Software** and never framed as a data science, analytics, computer vision, or ML project.

---

## 2. Verified Software Engineering Substance

Even without live store deployment verification, the codebase demonstrates strong, concrete backend and database engineering worth highlighting as **supporting software-delivery proof**:

1. **Deadlock-free transactional invoicing (`src/services/sales.service.ts:27-165`, `docs/SALES_ARCHITECTURE.md:14-90`):**
   - Sorts invoice line items deterministically by `productId` ascending before acquiring PostgreSQL `SELECT ... FOR UPDATE` locks so concurrent checkouts sharing products block cleanly instead of deadlocking.
   - Enforces minimum selling price floors server-side (`sales.service.ts:70-77`), deducts location stock, depletes `StockBatch` cost records via **FIFO or manual batch selection** (`sales.service.ts:88-165`), snapshots product/warranty attributes onto `invoice_items`, increments atomic `UDS-0000001` counters (`document-counter.service.ts`), and writes an audit record inside a single `prisma.$transaction`.
2. **Database-enforced immutability (`prisma/sql/06_invoice_immutability.sql:24-77`, `prisma/sql/07_append_only_audit_log.sql:8-21`):**
   - PL/pgSQL `BEFORE UPDATE OR DELETE` triggers (`invoices_guard`, `invoice_items_guard`, `audit_logs_guard`) block financial mutation or deletion even against a service bug or direct SQL studio access (allowing only `invoices.notes` typo fixes).
   - `prisma/sql/08_no_hard_delete_catalog.sql` and `10/11_active_*_uniqueness.sql` enforce soft-archival and partial unique indexes on active SKUs/barcodes.
3. **Uniform concurrency locking for stock mutations (`docs/STOCK_ARCHITECTURE.md:35-69`):**
   - Documents why `FOR UPDATE` row locking was chosen uniformly across Stock In, Stock Out, and Exact Adjustment instead of mixing Prisma `{ increment }` with an unlocked `setExact`.
4. **Automated service/repository tests (`src/tests/services/`):**
   - `sales.service.test.ts`, `quotation.service.test.ts`, and `stock.repository.test.ts` exist using Vitest (`package.json:21,70`), though running them requires `.env.test` pointing at a test PostgreSQL instance (not executed in this read-only pass).

---

## 3. Contribution Evidence & Unverified Boundaries

- **What git & docs show:** All 21 commits in `ud-camera` (`f12eaa2` through `9007d96`) are authored by `sachiyacodes`. Architecture documents (`docs/SALES_ARCHITECTURE.md`, `docs/STOCK_ARCHITECTURE.md`, `docs/architecture-decisions.md`) are written in first-person engineering prose tracking iterative design and two audit rounds (`commit 7a40249`).
- **What remains unverified (must ask you before claiming):**
  - Whether any part of the architecture, code, or audit rounds was pair-built with AI coding agents or collaborators.
  - Whether the application is currently deployed or used operationally in a store (commit `07d1452` notes *"Milestone 3.1 verified against live Supabase"* and `8db4aaa` names two store branches, **which must NOT be named publicly** unless you have client permission).

---

## 4. Privacy & Security Boundary Check

1. **Current public portfolio check (`sachintha-portfolio`):**
   - **PASS** — No link to `github.com/sachiyacodes/ud-camera` exists in `src/`.
   - **PASS** — No branch locations (`Panadura` / `Chilaw`), customer names, supplier names, real product prices, LKR/Rs. totals, or environment URLs appear in `src/data/projects.ts`, `src/data/caseStudies.ts`, or `src/app/page.tsx`.
   - **PASS** — Visual inspection of `public/images/ud-camera-dashboard-sanitized.png` (`1818×865`) confirms the top-right user badge and all four KPI numbers are blurred, the 30-day revenue chart has no data plotted/visible, and `Top Selling Products` / `Low Stock Alerts` are cropped above any rows.
2. **Tracked markdown hygiene warning (`sachintha-portfolio/docs/content-facts.md:7`):**
   - `docs/content-facts.md` (which is tracked in git in the public `sachintha-portfolio` repo!) contains an internal security reminder at line 7: *"Review the plaintext password logging in `scripts/create-user.mjs` and remove it before operational distribution."* While it exposes no credentials or repo link, publishing internal security review notes about a private codebase inside a public portfolio repo is poor hygiene—worth cleaning up once approved in a later phase.
3. **Visual scope cap (Brief §3):**
   - Because `ud-camera-dashboard-sanitized.png` is the **only** approved screenshot (and is mostly dark chrome + blurred KPIs), UD Camera's visual presentation will be capped to that single screenshot + a clean transactional architecture flow diagram from `study.flow`. No mock POS screens or synthetic UI recreations will be built.
