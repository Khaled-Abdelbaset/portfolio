# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite 7, React 19, TypeScript, Tailwind CSS 4, React Router, React Hook Form + Zod, next-themes. Content in `src/content/portfolio.ts`. Deploy target: static build (Netlify-compatible contact form).

## Users

- **Primary:** Hiring managers and tech leads evaluating Khaled Abdelbaset for frontend / software engineer roles.
- **Secondary:** Recruiters scanning projects, stack, and contact details quickly.

## Product Purpose

Single-page portfolio that surfaces experience, featured work, skills, and a contact path. Success = clear positioning (frontend-focused engineer with backend fundamentals), credible project depth, fast scan, accessible UI, and working CV + contact flows.

## Positioning

Software engineer focused on frontend; backend integration and shipping experience. Featured work emphasizes BI (ZakaaDash), sports analytics (Al-Zulfi), and production fintech/commerce.

## Constraints

- All marketing copy lives in `src/content/portfolio.ts` (Zod-validated).
- Visual system in `DESIGN.md` and `src/index.css` (Warm Workshop world).
- CV hosted on Google Drive; theme toggle with optional crossfade.
- Contact form posts to a Vercel function (`api/contact.ts`); honeypot field present.

## Accessibility

Target WCAG AA for contrast and keyboard navigation; `prefers-reduced-motion` honored; skip link and section landmarks on main page.

## Open decisions

- Error tracking (Sentry) not configured.
- OG image URL empty in site meta until a 1200×630 asset is provided.