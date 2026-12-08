# Architecture

A statically prerendered React application with one serverless function. There is no database or CMS.

## Routes

| Path          | Component                                   |
| ------------- | ------------------------------------------- |
| `/`           | `pages/Index.tsx`                           |
| `/work/:slug` | `pages/CaseStudy.tsx`                       |
| `/privacy`    | `pages/Privacy.tsx`                         |
| `/terms`      | `pages/Terms.tsx`                           |
| anything else | `pages/NotFound.tsx` (served as `404.html`) |

Routes are declared in `src/AppShell.tsx`. The shell takes the router as a prop so the browser (`App.tsx`) and the build (`entry-server.tsx`) can share it.

## Content flow

```
content/{site,skills,experience,projects,links}.ts
        └─> content/portfolio.ts   (Zod validation against schemas.ts)
                └─> components and pages
```

`portfolio.ts` is the only content module the app imports. Invalid content fails the tests and the build.

## Build and prerendering

`npm run build` runs four steps:

1. `tsc -b` type checks the app, server, test and tooling projects.
2. `vite build` produces the client bundle.
3. `vite build --ssr src/entry-server.tsx` produces a temporary server bundle.
4. `scripts/prerender.mjs` renders each path in `ROUTE_PATHS` to HTML, injects meta tags, and writes `404.html` and `sitemap.xml`.

In the browser, `main.tsx` hydrates the prerendered markup. The dev server has an empty root and renders from scratch.

Two rules keep this working:

- **Server and first client render must match.** Read browser-only state (media queries, storage) through `useSyncExternalStore` or an effect, as `useReducedMotion` does. `tests/hydration.test.tsx` checks every route.
- **Route meta comes from `lib/route-meta.ts`.** Both the prerender step and `PageMeta` use it, and `ROUTE_PATHS` drives the sitemap. A new static route must be added there.

## Contact form

```
Contact.tsx ─> lib/submit-contact-form.ts ─> POST /api/contact
                                                  │
        api/_lib/request.ts   origin, content type, size
        api/_lib/contact.ts   honeypot, validation, Resend
```

`shared/contact-schema.ts` defines the validation rules for both sides.

| Status | Meaning                                      |
| ------ | -------------------------------------------- |
| 200    | Sent, or silently dropped by the honeypot    |
| 400    | Invalid JSON or fields (`fields` lists them) |
| 403    | Request came from another origin             |
| 405    | Method other than `POST`                     |
| 413    | Body over 32 KB                              |
| 415    | Not `application/json`                       |
| 502    | Resend rejected the message                  |
| 503    | Environment variables are missing            |

### Serverless constraints

- The package is ESM, so relative imports under `api/` and `shared/` need a `.js` extension. `tsconfig.server.json` enforces this.
- Every file under `api/` becomes a public endpoint unless a path segment starts with `_`.

## Security headers

`vercel.json` sets the Content Security Policy and related headers. The only inline script is the theme script from `next-themes`, allowed by its SHA-256 hash. If it changes (usually after upgrading `next-themes`), the build fails and prints the new hash.

## Known limits

- No rate limiting on `/api/contact`. A Vercel Firewall rule is the intended fix.
- The client ships as a single JavaScript bundle; routes are not code split.
- No error tracking or analytics.
