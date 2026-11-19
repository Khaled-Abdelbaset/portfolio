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

Both hosts serve the same static build from `dist/`. **Canonical URL** in `siteMeta.liveUrl` points at **Vercel** (primary). **Contact form:** Vercel uses `POST /api/contact` (Resend email); Netlify uses [Netlify Forms](https://docs.netlify.com/forms/setup/) via `netlify.toml` (`VITE_CONTACT_FORM_PROVIDER=netlify`).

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

## Deploy (Vercel primary, Netlify optional)

1. **Build command:** `npm run build`
2. **Output directory:** `dist`

### Vercel (default — contact form)

- `vercel.json` is included (SPA rewrites + `api/` serverless functions).
- Set **environment variables** on the Vercel project:
  - `RESEND_API_KEY` — from [Resend](https://resend.com/) (verify your sending domain for production `from` address).
  - `CONTACT_TO_EMAIL` — inbox for messages (default: site email in `portfolio.ts`).
  - `CONTACT_FROM_EMAIL` — e.g. `Portfolio <hello@yourdomain.com>` (must be allowed in Resend).
- Default build uses `VITE_CONTACT_FORM_PROVIDER=vercel` (no override needed).
- Local full-stack test: `npx vercel dev` (plain `npm run dev` does not serve `/api/contact`).

### Netlify (legacy / backup)

- `netlify.toml` sets `VITE_CONTACT_FORM_PROVIDER=netlify`.
- Enable **Netlify Forms**; `public/contact.html` registers the `contact` form at build time.

Keep **`siteMeta.liveUrl`** in `portfolio.ts` on your primary public URL (Vercel) so canonical + `og:url` stay consistent.

---

## CI

[![CI](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml) — lint, typecheck, and build on push (see `.github/workflows/ci.yml`).

---

## License

[MIT](LICENSE) © Khaled Abdelbaset
