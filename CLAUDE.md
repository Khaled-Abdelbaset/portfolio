# CLAUDE.md

Personal portfolio: React 19, TypeScript, Vite 7, Tailwind 4, prerendered to static HTML, deployed on Vercel with one serverless function. Design rationale is in @docs/ARCHITECTURE.md.

## Commands

- `npm run dev` — port 8080; does not serve `/api` (use `npx vercel dev`)
- `npm run check` — the full CI gate; run it before every commit
- `npx vitest run tests/<file>` — one test file

## Where things go

- Copy and data: `src/content/` only. `portfolio.ts` is the single import point.
- Tests: `tests/`. Never under `api/`, where files become public endpoints.
- Product intent: `PRODUCT.md`. Visual system: `DESIGN.md` and `src/index.css`.

## Rules that are easy to break

- Relative imports in `api/` and `shared/` need a `.js` extension. Omitting it once took the contact form down in production.
- Pages are prerendered, so the first client render must match the server. No `window`, `matchMedia` or `localStorage` during render.
- Page titles and descriptions come from `src/lib/route-meta.ts`. Add new static routes there.
- The CSP in `vercel.json` allows one inline script by hash. If the build reports a new hash, check why the script changed before updating it.
- Contact validation lives in `shared/contact-schema.ts`; do not duplicate it.
- Secrets are server-only. Never prefix them with `VITE_`.

## Git workflow

- One branch per change (`fix/`, `feat/`, `refactor/`, `chore/`, `docs/`), small Conventional Commits with the reason in the body.
- Push the branch and let the owner review. Merge only when asked, with `git merge --no-ff`; no squashing, no history rewrites on `main`.
- A merge to `main` deploys to production. Verify the live site afterwards.
- `gh` is not installed on the owner's machine; give the compare URL and PR text instead.

## Windows notes

- In Git Bash, `cd D:/portfolio` (capital drive letter); Vitest can fail to find its runner otherwise.
- Inline scripts in heredocs may lose backslashes. Use the file editing tools for code containing regexes or escapes.
