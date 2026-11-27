# SlideCraft Studio

React 19 + Vite 8 + Tailwind CSS 4 + TypeScript. See README.md for commands and PROJECT_STATE.md for status.

## Rules

- This is a migration of an existing Figma Make design. **Do not redesign**: keep typography (DM Serif Display / Instrument Sans), colors (#0a0a0a, #2563eb, #f5f5f5), spacing and copy unless asked.
- After any UI change run `pnpm typecheck && pnpm build && pnpm smoke`, and compare screenshots with `scripts/shots.mjs` + `scripts/diff.mjs`.
- Keep `base: './'` and hash routing so GitHub Pages / custom domain / Cloudflare Pages all work.
- Tailwind v4 via `@tailwindcss/vite`; theme tokens live in `src/index.css`; no tailwind/postcss config.
- Use double quotes for strings with apostrophes; default-export components.
- Do not claim the contact form sends anything; it has no backend.
- Never commit `*.bundle`, `.env*`, `dist/`, `.artifacts/`.
