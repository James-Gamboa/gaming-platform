# Design — Jamesplay

Jamesplay — gaming news, live trends, releases and deals, curated by James. A gaming discovery and news platform (IGDB catalog, Steam news, soon live Twitch trends, deals, and free games).
Every page reads this file before visual changes. Extend here; do not reinvent per route.

## Genre

**Editorial** — dense data surfaces, critic/community scores, cinematic dark chrome, magazine rhythm.

## Macrostructure family

| Surface     | Macrostructure                      | Variation                                                                                                                             |
| ----------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Home        | **Stat-led + long-document hybrid** | Sticky nav with instant catalog search → marquee hero → new releases workbench → trending index → featured diptych → news footer rail |
| Explore     | **Catalogue / discovery hub**       | Desk masthead → filter sidebar + adaptive feed grid (no repeated card-only rows)                                                      |
| News        | **Long-document editorial**         | Featured headline hero → category index → dense article grid + IGDB rail                                                              |
| Game detail | **Specimen + workbench**            | Cinematic hero → score strip → HLTB duration panel → sticky facts + tabbed experience                                                 |

Sections must **not** share identical grid density, alignment, or card chrome. Alternate: full-bleed, split diptych, stat strip, hanging index numbers.

## Identity

- **Name:** Jamesplay (wordmark is lowercase "jamesplay", "play" in the lime accent)
- **Positioning:** gaming news, live trends, releases and deals, curated by James (keeps the "player's wire" tone)
- **Logo:** inline SVG glyph (`JamesplayMark`) — a bold "J" whose hook cradles a rounded play triangle, with a coral accent dot; icon at `app/icon.svg`

## Theme (ink + lime)

- Ink: background `#0a0b0d`, surface `#121418`, raised `#1a1d23`
- Lime accent: electric lime `#c8ff2e` (hover `#b3eb12`, deep `#8fc400`); text on lime is always ink `#0a0b0d`
- Signal accent: hot coral `#ff5a36` (`--color-signal`); cyan `#3dd6c6` for data viz (`--color-data-accent`)
- Rules: hairline borders at 25–35% opacity
- Atmosphere: layered gradients (`--gradient-hero-cinematic`, `--gradient-section-atmosphere`)

## Typography

- **Display:** Bricolage Grotesque (`--font-display`) — headings, desk titles, wordmark
- **UI / body:** Geist (`--font-sans`) — paragraphs, nav, filters, cards
- **Data:** Geist Mono (`--font-mono`) with tabular nums — scores, stats, durations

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
