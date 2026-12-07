# Phase 0 Deliverable 6: Dependency & TypeScript Compatibility Report

**Test environment:** Isolated disposable scratch project (`scratch/dep-compat`) outside the repository; zero modifications to `sachintha-portfolio/package.json` or `package-lock.json`.  
**Node / npm runtime:** `Node.js v24.15.0`, `npm 11.12.1` on Windows x64.

---

## 1. Existing Manifest & Lockfile Baseline (`sachintha-portfolio`)

Read directly from `package.json:13-24` and `package-lock.json`:

| Package | `package.json` Range | Resolved Lockfile Version | Declared `peerDependencies` |
|---|---|---|---|
| `next` | `"16.4.6"` | `16.4.6` | `react: "^18.2.0 \|\| ^19.0.0"`, `react-dom: "^18.2.0 \|\| ^19.0.0"` |
| `react` | `"19.3.1"` | `19.3.1` | — |
| `react-dom` | `"19.3.1"` | `19.3.1` | `react: "^19.3.1"` |
| `typescript` | `"7.0.2"` | `7.0.2` (native Go-based `tsgo` / TS 7 compiler) | — |
| `@types/node` | `"26.6.6"` | `26.6.6` | — |
| `@types/react` | `"19.3.0"` | `19.3.0` | — |
| `@types/react-dom` | `"19.3.0"` | `19.3.0` | — |
| `sharp` | `"^0.35.6"` | `0.35.6` | — |
| `@biomejs/biome` | `"^2.6.10"` | `2.6.10` | — |

---

## 2. Candidate Redesign Packages Tested (Exact Versions & Peer Ranges)

Queried via `npm view <pkg> version peerDependencies --json` and installed together with **`npm install` (no `--force`, no `--legacy-peer-deps`)**:

| Package | Phase Needed | Tested Exact Version | `peerDependencies` | Clean `npm install` (TS 7.0.2 + Next 16.4.6 + React 19.3.1)? |
|---|---|---|---|---|
| `tailwindcss` | Phase 1 (P0) | `4.3.5` | none | **PASS** |
| `@tailwindcss/postcss` | Phase 1 (P0) | `4.3.5` | none | **PASS** |
| `postcss` | Phase 1 (P0) | `8.5.34` | none | **PASS** |
| `geist` *(or `next/font/google` Geist)* | Phase 1 (P0) | `1.9.2` | `next: ">=13.2.0"` | **PASS** *(Note: Next.js 16 also ships `Geist` & `Geist_Mono` natively in `next/font/google`; `geist@1.9.2` bundles local WOFF2 files with zero network dependency during offline builds—recommended)* |
| `motion` (`motion/react`) | Phase 1 (P0) | `15.0.1` | `react: "^18.0.0 \|\| ^19.0.0"`, `react-dom: "^18.0.0 \|\| ^19.0.0"` (optional `remix`) | **PASS** |
| `@radix-ui/react-dialog` | Phase 1/3 (P0 — mobile nav & lightbox) | `1.3.3` | `react: "^16.8 \|\| ... \|\| ^19.0"`, `react-dom: "... \|\| ^19.0"` | **PASS** |
| `@radix-ui/react-tabs` | Phase 3 (P0 — case-study tabs) | `1.2.3` | `react: "... \|\| ^19.0"`, `react-dom: "... \|\| ^19.0"` | **PASS** |
| `@radix-ui/react-collapsible` | Phase 3 (P0 — "Honest boundaries" panel) | `1.2.3` | `react: "... \|\| ^19.0"`, `react-dom: "... \|\| ^19.0"` | **PASS** |
| `@radix-ui/react-tooltip` | Phase 1/2 (P0) | `1.4.3` | `react: "... \|\| ^19.0"`, `react-dom: "... \|\| ^19.0"` | **PASS** |
| `lucide-react` | Phase 1 (P0 — crisp UI icons) | `1.88.0` | `react: "... \|\| ^19.0.0"` | **PASS** |
| `shiki` | Phase 3 (P0 — server-rendered SQL/code blocks) | `4.6.1` | none | **PASS** (zero client JS when rendered inside RSC) |
| `cmdk` | Phase 6 only (P1 — ⌘K palette) | `1.1.1` | `react: "^18 \|\| ^19"`, `react-dom: "^18 \|\| ^19"` | **PASS** *(defer install until Phase 6 per Brief §10)* |
| `@next/mdx` | Phase 6 only (P2 — Notes) | `16.5.0` (pin `16.4.6` to match `next` if ever used) | `@mdx-js/loader: ">=0.15.0"`, `@mdx-js/react: ">=0.15.0"` | **Defer until Phase 6** |
| *(Known incompatible)* `typescript-eslint` | Not needed (Biome `2.6.10` already active) | `8.74.0` | `typescript: ">=4.8.4 <6.1.0"` | **REJECTED** (`ERESOLVE` conflict with `typescript@7.0.2`; keep `@biomejs/biome@2.6.10`) |

---

## 3. Commands Executed & Empirical Results in Scratch Project

1. **Dependency resolution & install (`npm install --no-audit --no-fund`):**
   - Installed all 142 transitive packages in `scratch/dep-compat` alongside `next@16.4.6`, `react@19.3.1`, `react-dom@19.3.1`, and `typescript@7.0.2` with **exit code `0`**, zero `ERESOLVE` errors, and no `--force` / `--legacy-peer-deps`.
2. **Important TypeScript 7.0.2 finding (`skipLibCheck` + `next-env.d.ts`):**
   - **Experiment 1 (without `skipLibCheck: true` and without `next-env.d.ts`):** `npx tsc --noEmit` failed with:
     - `TS2320` in `node_modules/framer-motion/dist/index.d.ts(165,11)`: `Interface 'MotionStyle' cannot simultaneously extend ... Named property 'pathLength' ... not identical` (upstream `framer-motion` `.d.ts` strictness check under TS 7).
     - `TS2882` on `import "./globals.css"` when `next-env.d.ts` (`/// <reference types="next" />`) is absent.
   - **Experiment 2 (using the repository's actual `tsconfig.json:10,32` which already sets `"skipLibCheck": true` and includes `"next-env.d.ts"`):**
     - `npx tsc --noEmit` on a test app importing `GeistSans`/`GeistMono`, `motion/react`, `@radix-ui/react-dialog`, `@radix-ui/react-tabs`, `@radix-ui/react-collapsible`, `cmdk`, `lucide-react`, `shiki` (`codeToHtml`), and Tailwind v4 `@theme` tokens passed with **exit code `0`** (`378–450 ms`).
3. **Next.js 16.4.6 Production Build (`Turbopack` vs `--webpack`):**
   - `next build` (Next 16 default Turbopack): compiled in **`2.6 s`**, ran TypeScript 7 in **`433 ms`**, prerendered static pages in **`928 ms`**, emitted `5 KB` CSS containing `@theme` token `#09090b` — **exit code `0`**.
   - `next build --webpack` (clean `.next` directory): compiled in **`7.1 s`**, ran TypeScript 7 in **`378 ms`**, prerendered static pages in **`1,064 ms`** — **exit code `0`**. *(Note: if `.next` contains corrupted partial state from a prior failed build on Windows, Webpack can hit a native crash `-1073740791`; cleaning `.next` or switching `package.json` `"build"` from `build --webpack` to Next 16's default Turbopack `build` eliminates this and cuts build time by ~63%.)*

---

## 4. Recommendation on TypeScript Version

- **Keep `typescript@7.0.2` (no downgrade to `5.9.3` needed for Phase 1–4):** Every P0 package (`tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`, `postcss@8.5.34`, `geist@1.9.2`, `motion@15.0.1`, `@radix-ui/react-dialog@1.3.3`, `@radix-ui/react-tabs@1.2.3`, `@radix-ui/react-collapsible@1.2.3`, `@radix-ui/react-tooltip@1.4.3`, `lucide-react@1.88.0`, `shiki@4.6.1`) installs cleanly without `--force` and passes `tsc --noEmit` + `next build` under the repo's existing `tsconfig.json` (`"skipLibCheck": true`).
- **`typescript@5.9.3` remains our documented fallback** only if a future package declares an explicit peer ceiling `<6.1.0`; none of the P0/P1 UI, animation, or syntax-highlighting libraries do.
