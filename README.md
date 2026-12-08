# Khaled Abdelbaset — Portfolio

[![CI](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Khaled-Abdelbaset/portfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Personal portfolio of a frontend-focused software engineer: experience, projects, skills, case studies and a working contact form.

**[View the live site →](https://portfolio-tau-bay-23.vercel.app/)**

![Home page](docs/screenshot.png)

## Highlights

- **Static HTML for every route**, hydrated by React, with per-page meta, structured data and a sitemap
- **Typed content layer**: all copy lives in TypeScript and is validated with Zod
- **Contact form** backed by a serverless function and [Resend](https://resend.com/), sharing one schema with the browser
- **Accessibility**: skip link, landmarks, keyboard support, reduced-motion handling, light and dark themes
- **Security headers** including a Content Security Policy that is verified at build time

## Tech stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · React Router 7 · React Hook Form · Zod 4 · shadcn/ui · Vitest · Vercel

## Getting started

Requires Node.js 22 (see [.nvmrc](.nvmrc); 20.19 is the minimum).

```sh
git clone https://github.com/Khaled-Abdelbaset/portfolio.git
cd portfolio
npm ci
npm run dev        # http://localhost:8080
```

The dev server does not run the contact function. To test the form locally, copy [.env.example](.env.example) to `.env.local`, fill it in and run `npx vercel dev`.

## Scripts

| Command             | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server                                    |
| `npm run build`     | Type check, build and prerender into `dist/`                 |
| `npm run preview`   | Serve the built site                                         |
| `npm test`          | Run the Vitest suite                                         |
| `npm run lint`      | Run ESLint                                                   |
| `npm run format`    | Format with Prettier                                         |
| `npm run typecheck` | Type check every project                                     |
| `npm run check`     | Everything CI runs: types, format, lint, tests and build     |

## Project structure

```
api/            Vercel functions (_lib/ holds code that is not a route)
shared/         Code used by both the browser and api/
src/
  content/      All site copy and data, validated by portfolio.ts
  components/   layout/, sections/, shared/, ui/, icons/
  pages/        One component per route
  lib/, hooks/  Helpers and React hooks
scripts/        Build-time prerendering
tests/          Vitest tests
docs/           Architecture notes and CV source
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for how the pieces fit together.

## Editing content

| To change                        | Edit                             |
| -------------------------------- | -------------------------------- |
| Name, headline, summary, CV link | `src/content/site.ts`            |
| Email, phone, location           | `src/content/contact-details.ts` |
| Jobs                             | `src/content/experience.ts`      |
| Projects and case studies        | `src/content/projects.ts`        |
| Skills                           | `src/content/skills.ts`          |
| Social links                     | `src/content/links.ts`           |

A new case study gets its page, meta tags and sitemap entry automatically.

## Deployment

The site deploys to Vercel; [vercel.json](vercel.json) holds the build settings and headers. Set these environment variables in the project settings, then redeploy:

| Variable             | Purpose                                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`     | Resend API key. Never prefix it with `VITE_`, which would expose it to the browser                                             |
| `CONTACT_TO_EMAIL`   | Inbox that receives messages                                                                                                  |
| `CONTACT_FROM_EMAIL` | Verified Resend sender. The sandbox sender `onboarding@resend.dev` only delivers to the Resend account owner's address |

If you change the domain, update `liveUrl` in `src/content/site.ts` and the sitemap line in `public/robots.txt`.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
- [Security policy](SECURITY.md)
- [Product goals](PRODUCT.md) and [design system](DESIGN.md)

## License

The code is released under the [MIT License](LICENSE) © Khaled Abdelbaset.
