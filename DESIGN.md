---
name: Khaled Abdelbaset Portfolio
description: Experience-mode portfolio — warm workshop palette, amber signal, editorial display type (anti-template).
colors:
  canvas-light: "hsl(43 28% 96%)"
  canvas-dark: "hsl(240 16% 6%)"
  band-light: "hsl(43 22% 93%)"
  ink-light: "hsl(240 28% 11%)"
  signal-light: "hsl(22 88% 44%)"
  signal-dark: "hsl(36 96% 56%)"
  text-muted-light: "hsl(240 10% 38%)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Manrope, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
  code:
    fontFamily: "JetBrains Mono, monospace"
rounded:
  card: "0.875rem"
  control: "0.625rem"
  sm: "0.5rem"
spacing:
  section: "var(--section-py)"
  shell: "var(--content-max)"
  measure: "var(--measure)"
components:
  surface-card:
    backgroundColor: "{colors.surface-raised-light}"
    rounded: "{rounded.card}"
  button-primary:
    backgroundColor: "{colors.signal-light}"
    rounded: "{rounded.control}"
---

## Overview

**World: Warm Workshop.** Parchment + ink in light mode, obsidian + amber signal in dark. Experience-mode portfolio: work leads, UI recedes. Source: `src/index.css`.

## Colors

| Role | Token | Intent |
|------|--------|--------|
| Canvas | `--background` | Page base |
| Band | `--band` | `section-band` alternation |
| Surface | `--card` | Cards, nav |
| Signal | `--primary` | CTA, links, typewriter |
| Muted | `--muted-foreground` | Body secondary (≥4.5:1) |

## Typography

Bricolage Grotesque (display), Manrope (body), JetBrains Mono (code line, tags, monogram). No gradient text.

## Layout

- `content-shell` — max `72rem`, horizontal padding.
- `section-pad` — vertical section rhythm via `--section-py`.
- Hero left-aligned from `md`; Skills + Projects use `section-band`.

## Components

| Pattern | Class / location | Notes |
|---------|------------------|--------|
| Card | `surface-card` | Border + offset shadow |
| Card hover | `card-hover` in `src/index.css` | Lift, stronger shadow, primary-tinted border on hover |
| Section header | `SectionHeader` | Title + subtitle only |
| Tech chip | `tech-tag` | Mono, muted until hover |
| Primary CTA | `Button` default + Hero CV link | Amber signal |

## Do's and Don'ts

**Do:** one signal color; scroll bands; hero as only staged entrance animation.

**Don't:** teal/violet AI palette, glass blobs, gradient headlines, section kickers.