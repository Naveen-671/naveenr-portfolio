---
name: portfolio-anti-slop
description: Enforces editorial typography, token-driven surfaces, anti-card spatial rhythm, proof-first case studies, restrained motion, and WCAG accessibility audits for Naveen R's portfolio.
---

# Portfolio Anti-Slop Skill

## Visual & Token Discipline
- Ban purple/indigo SaaS gradients, glowing mesh orbs, neon accents, frosted glassmorphism, and stacked rounded cards everywhere.
- Use CSS custom properties for palette, typography, spacing, and radii (`--bg`, `--bg-subtle`, `--ink`, `--ink-secondary`, `--ink-muted`, `--rule`, `--accent`).
- Default to one dominant neutral ground with hairline dividers, tonal surface shifts, and a single high-contrast accent used intentionally.
- Keep `border-radius` consistent and purposeful (`0px`–`4px` for architectural restraint).

## Editorial Typography & Hierarchy
- Pair a distinctive display serif (`Newsreader`) with a technical sans (`IBM Plex Sans`) and monospace (`IBM Plex Mono`).
- Apply tight display tracking, clear body measure (`60–75ch`), and `font-variant-numeric: tabular-nums` for dates, metrics, and indices.
- Avoid generic single-font AI defaults and buzzword hero copy.

## Case-Study Information Architecture
- Every flagship project leads with: 1-line outcome, stack, architecture diagram (SVG) or real screenshot, trade-off, failure modes / verified metrics, and live/repo link.
- Never invent unverified latency, revenue, or cost figures. Label benchmark citations and qualitative engineering constraints clearly.
- Replace badge clouds and uniform card walls with hairline ledgers, specification matrices, and filterable index tables.

## Interaction, Motion & Accessibility Audit
- Instant first paint: no splash/loading screens or typewriter headline delays.
- SVG-only iconography (`lucide-react` and custom architectural SVGs); zero emoji UI icons.
- Respect `prefers-reduced-motion: reduce`; keep transitions restrained (`150–240ms`, smooth ease-out curve).
- Include skip-to-content link, `:focus-visible` accent outlines, keyboard-dismissible modals/drawers, WCAG AA contrast (`>= 4.5:1`), semantic landmarks, and zero mobile horizontal overflow.
