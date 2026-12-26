# Founder directory — implementation handoff

**Route:** `/builds` · **Canonical after deployment:** `https://buildwithjospeed.vercel.app/builds`. Verification below was against a production build served in preview, not a production deployment or an actual X post.

## What changed

The directory lists ten distinct builds: four featured founder-led ventures and six other projects. Joseph is the **founder and solo builder** of Borynx (In Development), [Crowline](https://crowline.site) (Live) and MODELEAP (Building). Quivellox retains its **Founder & Builder** credit and In Development stage. Crowline links to its job-search product and its published founder note, without an unconfirmed stack, repository or case study. Revive Touch remains client work, not a founder venture.

The existing homepage, archive, gallery and case URLs remain in place. Builds is reachable from both navigation layouts, the footer, the homepage’s solo-venture count, and Selected Work. The new page has native links, section and project fragments, case-study return links, static HTML, canonical and Open Graph tags, an X large-image card, and a sitemap entry. The count, groups and structured list come from the directory records. See [Update the work](../README.md#update-the-work) to add another entry.

## File inventory

| | Files |
| --- | --- |
| Created — directory | `src/data/builds.js`, `src/pages/Builds.jsx`, `src/styles/builds.css` |
| Created — artwork | `public/projects/builds/author.webp`, `public/projects/builds/casting-study.webp`, `public/projects/builds/crowline-path.svg`, `public/share/builds.jpg`, `scripts/render-builds-card.js` |
| Created — verification and handoff | `tests/builds.test.js`, `tests/e2e/builds.spec.js`, `docs/builds-directory.md` |
| Updated — Borynx credit | `src/data/projects.js`, `public/resume/joseph-onifade-resume.pdf` |
| Updated — routes and navigation | `src/App.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/sections/Projects.jsx`, `src/pages/CaseStudy.jsx`, `src/styles/portfolio.css`, `src/utils/portfolioAnalytics.js` |
| Updated — publication and maintenance | `src/seo/pageHead.js`, `scripts/generate-seo.js`, `public/llms.txt`, `package.json`, `README.md` |
| Updated — regression tests | `tests/e2e/static-pages.spec.js`, `tests/e2e/sharing.spec.js`, `tests/e2e/portfolio.spec.js`, `tests/e2e/support/network.js` |

## Verification at handoff

- `npm run build`: 22 prerendered pages, 20 canonical sitemap URLs. A direct GET and refresh of `/builds` succeeded; the full directory and share metadata were present with JavaScript disabled. The clean-URL redirect retained its query string.
- `npm run test:builds` and `npm run test:blog`: 3/3 each. Full Playwright suite: 66/66 across desktop and mobile, including the existing portfolio journeys.
- `npm run lint`: no errors; two existing unused-symbol warnings in `CoverflowGallery.jsx`. Linting the changed JavaScript/JSX alone produced no warnings. No separate typecheck script or project `tsconfig` exists.
- Nine viewport widths from 320 to 1440 px, with and without JavaScript: no detected horizontal overflow or overlapping navigation/venture content. Axe’s WCAG 2 A/AA and 2.1 A/AA rules reported no violations on the directory at 1440 px or at 390 px with the menu closed and open.
- All 32 distinct local page/asset destinations checked returned HTTP 200, including all eight cases. `npm run share:images` reproduced the new 1200×630 JPEG; the preview served it as `image/jpeg`.
- The MODELEAP site and both featured GitHub repositories resolved. Browser tests exercise the external links’ actual hit targets and new-tab behavior using intercepted destinations. Existing footer links are unchanged: GitHub resolved, X and LinkedIn profiles could not be independently verified by the fetcher, and Discord led to sign-in.

## Optional inputs, not blockers

- An approved MODELEAP logo, screenshot or technology list can replace the clearly captioned casting-studio illustration or supplement the entry. No official logo, product screen or stack was invented. Borynx and Quivellox use existing product captures with sample data; Crowline’s cover is a labeled application-path diagram, not a screenshot.
- No live product URLs were confirmed for QUIVELLOX or BORYNX. They link to their cases and public repositories. The old Fiverr Scout repo returned 404 and the Boldcaster homepage does not clearly identify the coaching MVP, so those directory entries use their case studies instead.
- Supply lifecycle stages for the six projects with unpublished status when known. Until then, their entries say “Status not listed,” not “Live,” “Paused” or “Archived.”
