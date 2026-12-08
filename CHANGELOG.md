# Changelog

Notable changes to this project, following [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added

- Prerendered HTML, per-page meta, structured data, sitemap and a real 404 page
- Content Security Policy and other security headers
- Vitest suite, Prettier, accessibility linting and a fuller CI check
- PNG share image and touch icon
- Architecture, contributing and security documentation

### Changed

- The theme now follows the system preference by default
- Fonts are self-hosted
- Content is split into one module per topic
- Upgraded to Zod 4
- The contact form and API share one validation schema

### Fixed

- The contact form failed in production with a server error
- Invalid WhatsApp link and nested interactive elements
- Legal and 404 pages kept the previous page's title

### Removed

- Netlify deployment, the bundled CV PDF (now on Google Drive) and unused code

### Security

- The contact endpoint rejects cross-origin, non-JSON and oversized requests
- Resolved a Zod memory exhaustion advisory
