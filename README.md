# Khaled Abdelbaset — Portfolio

**Live (Netlify):** [khaled-abdelbaset-portfolio.netlify.app](https://khaled-abdelbaset-portfolio.netlify.app/)  
**Live (Vercel):** [portfolio-tau-bay-23.vercel.app](https://portfolio-tau-bay-23.vercel.app/)

Software engineer portfolio (frontend-focused, backend-aware). One page for experience, projects, skills, and contact; longer **case studies** at `/work/:slug` for selected work.

| | |
|---|---|
| **Live (Netlify)** | https://khaled-abdelbaset-portfolio.netlify.app/ |
| **Live (Vercel)** | https://portfolio-tau-bay-23.vercel.app/ |
| **Repo** | https://github.com/Khaled-Abdelbaset/portfolio |
| **CV (PDF)** | On the live site: `/Khaled_Abdelbaset_Soliman_Resume.pdf` (source: `main.cv.tex`; header portfolio link → [Vercel `/#projects`](https://portfolio-tau-bay-23.vercel.app/#projects)) |
| **LinkedIn** | https://www.linkedin.com/in/khaled-abdelbaset/ |
| **Email** | khaledabdelbaset98@gmail.com |

Both hosts serve the same static build from `dist/`. **Canonical URL** in `siteMeta.liveUrl` points at **Vercel** (primary). **Contact form:** both use `POST /api/contact` → [Resend](https://resend.com/) (server logic in `server/contact/`).

---

## What you’ll find on the site

- **Home** — intro, skills, experience timeline, featured projects, contact
- **Case studies** — e.g. `/work/zakaadash`, `/work/zulfi-portal`, `/work/architecture-compass` (problem, role, approach, impact)
- **Legal** — `/privacy`, `/terms`
- **Theme** — light/dark (Warm Workshop palette; see `DESIGN.md`)

Copy and project data live in **`src/content/portfolio.ts`** (validated with Zod). Change the site without hunting through components.

---

## Run locally

**Node.js 20+**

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
| `npm run check`     | `typecheck` + `lint` + `build`         |
| `npm run lint`      | ESLint                                 |
| `npm run typecheck` | `tsc -b --noEmit`                      |

---

## Stack (this repo)

React 19, TypeScript, Vite 7, Tailwind CSS 4, React Router 7, React Hook Form + Zod, next-themes, shadcn/ui (Radix).

Not a CMS: content is TypeScript + Zod in `src/content/`. SEO helpers in `src/lib/seo.ts`; home meta via `DocumentMeta`, case study meta via `CaseStudyMeta`. Open Graph image: `public/og-image.svg` (`siteMeta.ogImageUrl`).

---

## Repo layout (short)

```
src/content/           portfolio.ts + schemas.ts
src/components/
  layout/              Navbar, Footer
  sections/            Hero, Skills, Experience, Projects, Contact
  shared/              Section, DocumentMeta, HomeSectionLink, …
  ui/                  shadcn primitives
src/pages/             Index, CaseStudy, Privacy, Terms, NotFound
src/hooks/             useTypewriter, useScrollSpy, useScrollHomeHash
```

`PRODUCT.md` — product goals. `DESIGN.md` — visual tokens and patterns.

---

## Deploy (Vercel or Netlify)

1. **Build command:** `npm run build`
2. **Output directory:** `dist`

### Contact form (same on both hosts)

Set these on **Vercel** (Project → Settings → Environment Variables) and **Netlify** (Site → Environment variables):

| Variable | Purpose |
| -------- | ------- |
| `RESEND_API_KEY` | Resend API key — **never** prefix with `VITE_` |
| `CONTACT_TO_EMAIL` | Inbox for messages |
| `CONTACT_FROM_EMAIL` | Verified Resend sender (e.g. `Portfolio <hello@yourdomain.com>`) |

**Netlify important:** For each variable above, scope to **Functions** (and **Runtime** if offered). **Uncheck Build** so secrets are not present during `vite build` and are not compared against `dist/` (your public email already appears in the client bundle from `portfolio.ts`).

Do not import `server/contact/` from any file under `src/`.

- **Vercel:** `api/contact.ts` + `vercel.json` SPA rewrites.
- **Netlify:** `netlify/functions/contact.ts` + redirect `/api/contact` → function (`netlify.toml`).

Shared server logic: `server/contact/process-contact.ts`.

**Local:** `npx vercel dev` or `npx netlify dev` (plain `npm run dev` does not serve `/api/contact`).

Keep **`siteMeta.liveUrl`** in `portfolio.ts` on your primary public URL (Vercel) so canonical + `og:url` stay consistent.

---

## CI

[![CI](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml) — lint, typecheck, and build on push (see `.github/workflows/ci.yml`).

---

## License

[MIT](LICENSE) © Khaled Abdelbaset
