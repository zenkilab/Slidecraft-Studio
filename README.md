# SlideCraft Studio

Marketing site for a presentation-design studio, migrated from Figma Make with its visual design unchanged.

- Live (GitHub Pages): https://zenkilab.github.io/Slidecraft-Studio/
- Repo: https://github.com/zenkilab/Slidecraft-Studio
- Original design: [Figma Make](https://www.figma.com/make/IlvlcokevTaIu9K65kLJIB/Generate-Website-Design)
- **Status: design preview, not a production business site** — see [PROJECT_STATE.md](PROJECT_STATE.md) for placeholder content.

Stack: React 19, TypeScript 5.9, Tailwind CSS 4, Vite 8, pnpm 10.34.3 (Node 22+).

## Commands

```bash
corepack pnpm@10.34.3 install --frozen-lockfile   # or `pnpm install --frozen-lockfile` if pnpm is on PATH
pnpm dev          # http://localhost:8443  (PORT=xxxx to change)
pnpm typecheck
pnpm build        # -> dist/
pnpm preview
pnpm smoke        # needs a build first; Playwright (system Edge, or BROWSER_CHANNEL=chrome)
pnpm shots <url> <dir>; node scripts/diff.mjs <dirA> <dirB>   # screenshot + pixel diff
```

## Deployment

Push to `main` -> `.github/workflows/deploy-pages.yml` runs install (frozen lockfile), typecheck, build, then deploys `dist/` to GitHub Pages. Pages source must be "GitHub Actions" (Settings -> Pages).

Hosting-portable by design: `base: './'` and hash routing (`#/pricing`), so the same build works under `/Slidecraft-Studio/`, a custom domain, or Cloudflare Pages with no server rewrites.

## Notes

- Routing is a small hash router in `src/App.tsx` (original used React state only).
- Fonts (Google Fonts) and images (Unsplash) are hotlinked, as in the original.
- `.figma/make/` and the Figma-only Vite plugins are kept from the export; they are dev-only and harmless.
- The original Figma Make git bundle is kept locally (git-ignored) and the baseline is tagged `figma-make-original`.
