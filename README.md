# Khaled Abdelbaset — Portfolio

**Live:** [portfolio-tau-bay-23.vercel.app](https://portfolio-tau-bay-23.vercel.app/)

Software engineer portfolio (frontend-focused). One page for experience, projects, skills, and contact; longer **case studies** at `/work/:slug` for selected work.

| | |
|---|---|
| **Repo** | https://github.com/Khaled-Abdelbaset/portfolio |
| **CV** | Google Drive link in `siteMeta.cvDownloadUrl` (LaTeX source: `docs/cv/main.cv.tex`) |
| **LinkedIn** | https://www.linkedin.com/in/khaled-abdelbaset/ |
| **Email** | khaledabdelbaset98@gmail.com |

Hosted on **Vercel**; `siteMeta.liveUrl` is the canonical URL. The contact form sends `POST /api/contact` → [Resend](https://resend.com/).

---

## What you’ll find on the site

- **Home** — intro, skills, experience timeline, featured projects, contact
- **Case studies** — e.g. `/work/zakaadash`, `/work/zulfi-portal`, `/work/architecture-compass` (problem, role, approach, impact)
- **Legal** — `/privacy`, `/terms`
- **Theme** — light/dark (Warm Workshop palette; see `DESIGN.md`)

Copy and project data live in **`src/content/`** (validated with Zod). Change the site without hunting through components.

---

## Run locally

**Node.js 22** (see `.nvmrc`; 20.19 is the minimum)

```sh
git clone https://github.com/Khaled-Abdelbaset/portfolio.git
cd portfolio
npm install
npm run dev
```

Dev server: **http://localhost:8080** (see `vite.config.ts`).

| Script              | What it does                           |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Vite dev server                        |
| `npm run build`     | Typecheck + production build → `dist/` |
| `npm run preview`   | Serve `dist/` locally                  |
| `npm run check`     | typecheck, format check, lint, tests, build |
| `npm test`          | Vitest (`tests/`)                      |
| `npm run format`    | Prettier                               |
| `npm run lint`      | ESLint                                 |
| `npm run typecheck` | `tsc -b --noEmit`                      |

---

## Stack (this repo)

React 19, TypeScript, Vite 7, Tailwind CSS 4, React Router 7, React Hook Form + Zod, next-themes, shadcn/ui (Radix).

Not a CMS: content is TypeScript + Zod in `src/content/`. SEO helpers in `src/lib/seo.ts`; per-page meta via `PageMeta`. Open Graph image: `public/og-image.svg` (`siteMeta.ogImageUrl`).

---

## Repo layout (short)

```
src/content/           site, skills, experience, projects, links; portfolio.ts validates them
src/components/
  layout/              Navbar, Footer
  sections/            Hero, Skills, Experience, Projects, Contact
  shared/              Section, PageMeta, HomeSectionLink, …
  ui/                  shadcn primitives
src/pages/             Index, CaseStudy, Privacy, Terms, NotFound
src/hooks/             useTypewriter, useScrollSpy, useScrollHomeHash
api/                   Vercel functions (_lib/ holds non-route code)
shared/                code used by both the browser and api/
```

`PRODUCT.md` — product goals. `DESIGN.md` — visual tokens and patterns.

---

## Deploy (Vercel)

Build command `npm run build`, output directory `dist` (see `vercel.json`).

### Contact form

Set these under Project → Settings → Environment Variables, then redeploy:

| Variable | Purpose |
| -------- | ------- |
| `RESEND_API_KEY` | Resend API key — **never** prefix with `VITE_` |
| `CONTACT_TO_EMAIL` | Inbox for messages |
| `CONTACT_FROM_EMAIL` | Verified Resend sender. With the sandbox sender `onboarding@resend.dev`, Resend only delivers to the account owner's address |

The endpoint accepts same-origin JSON up to 32 KB and has a honeypot field. It has **no rate limiting** yet; add a Vercel Firewall rate-limit rule for `/api/contact` if spam appears.

**Local:** `npx vercel dev` (plain `npm run dev` does not serve `/api/contact`).

---

## CI

[![CI](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml) — runs `npm run check` on pushes and pull requests (see `.github/workflows/ci.yml`).

---

## License

[MIT](LICENSE) © Khaled Abdelbaset
