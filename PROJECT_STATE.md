# Project state

Last updated: 2026-11-27.

## Done
- Restored Figma Make bundle (5 commits, `main`); baseline tag `figma-make-original` = `53bba8a`. Bundle kept locally, git-ignored.
- Standalone dev/build verified; hash routing; honest form notice; relative base; page title; empty favicon (stops /favicon.ico 404); `typecheck`/`smoke`/`shots` scripts; Pages workflow.

## Validation (2026-11-27, local)
| Check | Result |
|---|---|
| `git fsck --full` | PASS |
| `pnpm install --frozen-lockfile` | PASS |
| `tsc --noEmit` | PASS |
| `vite build` (245 KB JS / 32 KB CSS, 72 KB gz JS) | PASS |
| Playwright smoke (`pnpm smoke`, Edge, desktop+mobile): 6 routes direct+refresh, no h-overflow, nav, back/forward, Tab focus, portfolio filter, form notice, no console errors, no localhost refs | PASS 39/39 |
| Visual diff original dev server vs production build (6 pages x 4 viewports) | PASS: 20/24 identical, 4 home pages differ by 1-2 px (antialiasing) |
| Gitleaks 8.30.1 (history + working tree) | PASS, no leaks |
| External assets (9 Unsplash images, Google Fonts CSS) | PASS, HTTP 200 |
| Live site https://zenkilab.github.io/Slidecraft-Studio/ (GitHub Actions run 46042759884): HTTP 200, JS/CSS 200, robots noindex; 6 pages x desktop+mobile load, 0 broken images, fonts loaded, 0 page/HTTP errors; mobile + desktop nav and back verified | PASS |
| Lint / unit tests | SKIPPED: none exist in the project |
| Comparison with live Figma Make preview | SKIPPED: requires Figma login; recovered source used as baseline |

## Placeholder content / launch readiness (NOT production-ready)
Preserved unchanged for design review; replace before any real launch. Site is `noindex` (`.figma/make/site.json`).
- Testimonials (Home): Sarah Chen/NovaTech, Marcus Williams/Apex Corp, Priya Sharma/Luminary, with invented results ("raised $4M", "win rate +40%").
- "Trusted by teams at" Accenture, McKinsey, Deloitte, KPMG, PwC, Bain, BCG, EY (Home): unverified real-company claims.
- Stats "200+ projects", "98% satisfaction", "48h rush", "200+ companies".
- Portfolio: 9 example projects with generic client names, including "MIT Sloan" (unverified); Unsplash stock photos stand in for work.
- Contact: form has no backend (now shows "Preview only"); file-drop box is non-functional UI; "2 business hours" response claim; `hello@slidecraft.studio` (domain not confirmed owned); generic `https://calendly.com` link.
- Footer: social links and Privacy/Terms/Cookie links are `href="#"`; "(c) 2026 SlideCraft Studio".
- Pricing ($299/$699/$1,499) and turnaround/revision terms are unverified; "Sign in" button just opens Contact.
- Fonts/images are hotlinked (third-party availability, Google Fonts request exposes visitor IP to Google).

## Limitations / next steps
1. Replace placeholder content above with real content (or remove claims).
2. Connect a form backend (e.g. Formspree/Web3Forms free tier, or mailto) and a real booking link — needs owner approval.
3. Self-host fonts and images if reliability/privacy matters.
4. Add a real domain + canonical URL/OG tags when known.
5. Nav items are `<button>`s (original); converting to `<a href="#/page">` would improve semantics without visual change.
