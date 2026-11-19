# Khaled Abdelbaset — Software Engineer Portfolio

[![CI](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/github/license/Khaled-Abdelbaset/portfolio)](https://github.com/Khaled-Abdelbaset/portfolio/blob/main/LICENSE)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss&logoColor=white)

Personal portfolio site for **Khaled Abdelbaset** — Software Engineer focused on frontend with backend fundamentals (3+ years), shipping with React, Vue, Nuxt, Angular, and modern web technologies. Token-based theming, strict TypeScript, accessible UI, and a lean component architecture.

## Links

| | |
|---|---|
| **Source** | [github.com/Khaled-Abdelbaset/portfolio](https://github.com/Khaled-Abdelbaset/portfolio) |
| **CV** | [Resume PDF on Google Drive](https://drive.google.com/file/d/1--o3wF_pm7-4udIBfiD5SH-4YSoViTHj/view?usp=sharing) |
| **LinkedIn** | [khaled-abdelbaset](https://www.linkedin.com/in/khaled-abdelbaset/) |

> Add your production URL to `siteMeta.liveUrl` in `src/content/portfolio.ts` and link it here when deployed.

## Features

- **Design tokens** — Light/dark themes via CSS variables in `src/index.css` (`:root` / `.dark`); change primary/accent in one place
- **Content layer** — Copy validated with Zod in `src/content/portfolio.ts`; product context in `PRODUCT.md`, visual system in `DESIGN.md` (Impeccable)
- **Accessible navigation** — Skip link, mobile menu ARIA, reduced-motion–safe hero typewriter
- **Contact form** — React Hook Form + Zod; Netlify Forms–compatible POST
- **CI** — Lint, typecheck, and production build on every push

## Tech stack

| Layer | Tools |
|-------|--------|
| UI | React 19, shadcn/ui (Radix primitives), Lucide icons |
| Styling | Tailwind CSS 4, CSS variables, `@theme inline` |
| Forms | React Hook Form, Zod |
| Routing | React Router 7 (SPA + hash section nav) |
| Build | Vite 7, TypeScript 5.9, ESLint 9 |

## Getting started

**Requirements:** Node.js **20+**

```sh
git clone https://github.com/Khaled-Abdelbaset/portfolio.git
cd portfolio
npm install
npm run dev
```

App runs at [http://localhost:8080](http://localhost:8080).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Typecheck + production build → `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc -b --noEmit` |
| `npm run check` | `typecheck` + `lint` + `build` |

## Project structure

```
src/
  content/          # portfolio.ts + Zod schemas (single source of truth)
  components/
    layout/         # Navbar, Footer
    sections/       # Hero, Skills, Experience, Projects, Contact
    shared/         # Section, ThemeToggle, SocialLinks, …
    ui/             # shadcn primitives (button, form, input, …)
  hooks/            # useTypewriter, useScrollSpy
  lib/              # utils, constants, form schema
  pages/            # Index, NotFound
```

## SEO & accessibility

- **`DocumentMeta`** syncs title, description, Open Graph, Twitter, and canonical URL from `src/content/portfolio.ts` (`siteMeta`).
- Set **`siteMeta.liveUrl`** (canonical / `og:url`) and optional **`siteMeta.ogImageUrl`** (1200×630 social preview) when deployed.
- **JSON-LD** `Person` schema is injected on the home page for search engines.
- Built-in: skip link, focus-visible rings, `aria-current` nav, mobile menu `inert`, reduced-motion fallbacks, form `autocomplete` + `aria-busy`.

## Theming

Edit brand colors in `src/index.css`:

- **Light theme** → `:root { --primary: …; --accent: …; }`
- **Dark theme** → `.dark { … }`

Tailwind utilities (`bg-primary`, `text-muted-foreground`, etc.) map through `@theme inline`. Custom utilities (`.glass`, `.gradient-text`) live in the same file under `@layer components`.

## Deployment

Typical static host (Netlify, Vercel, Cloudflare Pages):

1. **Build command:** `npm run build`
2. **Publish directory:** `dist`
3. **Contact form:** Static detector at `public/contact.html` — enable Netlify Forms on the site; the React form posts `application/x-www-form-urlencoded` to `/` with `form-name=contact`.

## Updating content

Edit **`src/content/portfolio.ts`** (validated by `src/content/schemas.ts`). Sections import from there — no copy in view files.

## License

[MIT](LICENSE) © Khaled Abdelbaset