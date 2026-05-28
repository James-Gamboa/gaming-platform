# Design — JamesXP Gaming Discovery

Locked design system for the Metacritic × HowLongToBeat–inspired evolution.
Every page reads this file before visual changes. Extend here; do not reinvent per route.

## Genre

**Editorial** — dense data surfaces, critic/community scores, cinematic dark chrome, magazine rhythm.

## Macrostructure family

| Surface     | Macrostructure                      | Variation                                                                                                                             |
| ----------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Home        | **Stat-led + long-document hybrid** | Sticky nav with instant catalog search → marquee hero → new releases workbench → trending index → featured diptych → news footer rail |
| Explore     | **Catalogue / discovery hub**       | Desk masthead → filter sidebar + adaptive feed grid (no repeated card-only rows)                                                      |
| News        | **Long-document editorial**         | Featured headline hero → category index → dense article grid + RAWG rail                                                              |
| Game detail | **Specimen + workbench**            | Cinematic hero → score strip → HLTB duration panel → sticky facts + tabbed experience                                                 |

Sections must **not** share identical grid density, alignment, or card chrome. Alternate: full-bleed, split diptych, stat strip, hanging index numbers.

## Theme (cinematic catalog)

- Paper / surface: near-black warm (`--color-background-surface`, `--color-surface-elevated`)
- Ink: high-contrast white primary text, muted neutral secondary
- Accent: warm orange brand (Metacritic-adjacent energy) + cool cyan for data viz (`--color-data-accent`)
- Rules: hairline borders at 25–35% opacity
- Atmosphere: layered gradients (`--gradient-hero-cinematic`, `--gradient-section-atmosphere`)

## Typography

- **Display:** Syne — heroes, desk titles, score numerals
- **UI / body:** DM Sans — paragraphs, nav, filters, cards
- **Data:** tabular nums on metrics and duration charts

## Motion

- GSAP + Lenis (existing stack); no Framer Motion dependency
- ScrollReveal for section entrances; stagger on feeds
- Hover: subtle lift + border accent, never identical scale on every card
- Respect `prefers-reduced-motion`

## Component voice

- **Scores:** Metacritic-style tiles + distribution chart
- **Duration:** HowLongToBeat horizontal bars, community-estimate disclaimer
- **Discovery:** Steam-like density with editorial mastheads per desk
- **News:** IGN-style headline hierarchy, not uniform cards

## Anti-slop

- No invented metrics or fake review counts
- No repeated hero → 3-col grid → CTA rhythm across pages
- Token-only colours (`var(--*)`), no mid-render hex
