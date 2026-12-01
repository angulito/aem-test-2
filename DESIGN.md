---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-24T14:49:38Z
  mode: bounded-single
  synthesizedFrom:
    - stardust/current/pages/index.json
    - stardust/replica/lifted-tokens.json
---

# Design — WKND Trendsetters (captured, preserved verbatim)

Descriptive target: the live design of https://www.wknd-trendsetters.site/ as measured. No value here is new; every token comes from the source's `:root` custom properties (`stardust/current/pages/index.json#customProps`) or its stylesheet (`stardust/current/assets/css/site.css`).

## Colors
White #ffffff, black #000000 (text, buttons, inverse footer), yellow #f4fe8b, lavender #cbd4ff, purple #f4e5fc (tag accents); grays 100 #f5f5f5 · 200 #e8e8e8 · 300 #d4d4d4 · 500 #666666 · 700 #404040 · 900 #171717.

## Typography
Headings: Syncopate 700, uppercase, line-height 1.1 (h1 3.5rem / -0.02em, h2 2.5rem, h3 2rem, h4 1.5rem, h5 1.25rem, h6 .875rem). Body: Instrument Sans 400–700, base 1rem, line-height 1.6. Self-hosted woff2 files (OFL).

## Layout
Container max 1200px, padding 1.5rem; full-bleed sections with capped content (cap-probe: contentMaxWidth 1200px, shell fluid). Source media queries: max-width 991px, 767px, 479px (kept).

## Shape and elevation
Radius sm .375rem, md .5rem, lg 1rem, card 1.25rem, full 9999px. Button: black pill, 2px black border, hard offset shadow 4px 4px 0 #000 (hover lifts −2px with a 6px shadow). Card shadow 0 2px 8px rgba(0,0,0,.08).

## Motion
Transitions .15s / .3s ease; reduced-motion honoured.
