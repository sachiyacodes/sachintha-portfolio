# Phase 5 audit

Audit date: 18 November 2026

## Verified locally

- `npm ci`: passed on the user's Windows PowerShell 5.1 terminal; npm reported 0 vulnerabilities.
- `npm run typecheck`: passed after clean install.
- `npm test`: all 4 tests passed after clean install.
- `NEXT_BUILD_DIR=.next-release npm run build`: passed with Next.js 16.4.6; all 15 static pages were generated. Build emits a metadata-base warning until `SITE_URL` is set.
- A `package-lock.json` and GitHub Actions workflow are present. Earlier automated install/build attempts hit Windows `EPERM` locks; the user's clean install and build have now passed.
- Production server for this build started on `127.0.0.1:3011`. `/`, `/work`, all six case-study routes, `/opengraph-image`, `/robots.txt`, and `/sitemap.xml` returned HTTP 200. The Open Graph image response was `image/png`.
- Every file under `public/images` returned HTTP 200 from the production server.
- Responsive browser checks at 360, 390, 768, 1024, 1440 and 1920 px showed no horizontal overflow after the navigation target-size adjustment.
- The privacy-redacted UD Camera screenshot was opened at full size. Account identity and displayed business figures are visibly obscured. Keep the original capture private.
- Earlier browser checks covered theme persistence, reduced motion and visible keyboard focus. The project data tests and this audit do not replace a complete automated accessibility audit.

## Still blocked or not measured

- `SITE_URL` is unset because no public origin has been selected. The sitemap currently returns an empty URL set; canonical metadata is omitted, and Next.js warns that it must use localhost as the Open Graph metadata base during the build.
- ESLint is not installed or configured. No lint result is claimed.
- The project directory is not a Git repository and has no remote, so the prepared GitHub Actions workflow has not run and Vercel preview/production deployment is not configured.
- No performance metrics (LCP, CLS, INP) or full axe/WCAG audit were collected.
- A motion recording has not been captured.

## User screen steps needed for hosting

1. In GitHub Settings → Emails, enable private email and copy the exact no-reply address. Set it for this repository and amend the local commit before a public push; the current commit author uses a non-no-reply address.
2. Create an empty public GitHub repository, then add its remote to this local Git repository and push `main`.
3. In Vercel, import that repository and authorize the GitHub connection when prompted.
4. Set `SITE_URL` in Vercel to the exact HTTPS Vercel domain or confirmed custom domain, then redeploy and share the URL for a final production-browser review.

Do not publish until the package lock is present and the final deployment has been checked. The private UD Camera repository must remain private.
