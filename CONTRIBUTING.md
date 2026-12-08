# Contributing

This is a personal portfolio, so feature requests are unlikely to be accepted. Bug reports and small fixes are welcome.

## Setup

Follow [Getting started](README.md#getting-started).

## Workflow

1. Branch from `main`: `fix/…`, `feat/…`, `refactor/…`, `chore/…` or `docs/…`.
2. Keep each commit to one logical change.
3. Run `npm run check` before pushing.
4. Open a pull request and fill in the template.

Merge with a merge commit or rebase, not squash, so the individual commits stay in the history.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/), and explain why in the body:

```
fix(api): use explicit .js extension so the contact function can load

The package is ESM, so an extensionless relative import fails at runtime.
```

## Code guidelines

- Site copy belongs in `src/content/`, not in components.
- Add or update a test in `tests/` for behaviour changes. Do not put tests under `api/`.
- Keep pages usable by keyboard and respect `prefers-reduced-motion`.
- Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before touching prerendering or the contact function.

## Content and assets

The MIT License covers the code. Please do not reuse the personal text, project descriptions or images as your own.
