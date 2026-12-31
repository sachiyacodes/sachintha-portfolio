# Sachintha Wijekoon's portfolio

The code behind [sachinthawijekoon.vercel.app](https://sachinthawijekoon.vercel.app): nine data, machine learning and software projects, each with its results and its limits. You can reuse the code for your own site.

[![The homepage: "Hi, I'm Sachintha. I turn messy data into tested models and working apps."](docs/images/home.png)](https://sachinthawijekoon.vercel.app)

## Worth a look

- **[Beat my model](https://sachinthawijekoon.vercel.app/#play).** Guess five real Premier League results against my football model's saved predictions.
- **[Case studies](https://sachinthawijekoon.vercel.app/work).** What each project does, how it was tested, and what it does not do.
- **Motion that stays out of the way.** Animations switch off when your device asks for reduced motion, and every page can be read without JavaScript.

## Run it

You need Node.js 22 or newer. The same commands work on Windows, Mac and Linux.

```bash
git clone https://github.com/sachiyacodes/sachintha-portfolio.git
cd sachintha-portfolio
npm ci
npm run dev
```

Open <http://127.0.0.1:3000>.

Before you change anything important, run the same checks as GitHub does:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Stop the development server before you build.

## Where things are

| Folder | What is in it |
|---|---|
| `src/app/` | Pages: home, `/work`, `/work/[slug]`, `/resume`, `/contact` and the 404 page |
| `src/components/` | Sections, the match game and the project demos |
| `src/data/` | All text and numbers: projects, case studies and résumé |
| `tests/` | Checks on facts, links and styles, and that no private details reach the résumé |
| `scripts/` | Builds the résumé PDF from the same data as the résumé page (`npm run resume:pdf`, needs Chrome) |

To make it your own, start with `src/data/`, then replace the images in `public/images/`.

Built with Next.js, React, TypeScript, Tailwind CSS, Motion and GSAP. When you deploy, set `SITE_URL` to your own address so that link previews and the sitemap are right.

## About the project pages

- CommerceLab and the RetailPulse dashboard pictures use made-up data, and say so.
- UD Camera is a private project. Its screenshot has the account and all business figures hidden.
- Touchline is historical research, not betting advice.
- Academic Advisor was built by a university group.

## Licence

The code is under the [MIT licence](LICENSE). My photo, résumé, writing and project screenshots are not: see [what is not covered](CONTENT-LICENSE.md).
