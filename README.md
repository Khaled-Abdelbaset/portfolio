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

Both hosts serve the same static build from `dist/`. **Canonical URL** in `siteMeta.liveUrl` points at Netlify for SEO. Use the Netlify deployment if you need the **contact form** ([Netlify Forms](https://docs.netlify.com/forms/setup/) must be enabled there).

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

## Deploy (Netlify or Vercel)

1. **Build command:** `npm run build`
2. **Output directory:** `dist`
3. **Netlify only — forms:** `public/contact.html` is a static form detector; enable Netlify Forms so the React contact POST (`form-name=contact`) is accepted.

**Vercel:** import the repo, use the same build settings; no extra config required for a static SPA.

Keep **`siteMeta.liveUrl`** in `portfolio.ts` set to your primary public URL (currently Netlify) so canonical + `og:url` stay consistent when the app hydrates.

---

## CI

[![CI](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml) — lint, typecheck, and build on push (see `.github/workflows/ci.yml`).

---

## License

[MIT](LICENSE) © Khaled Abdelbaset
