# EDS conversion log

## Foundation (unit C0)

Source of truth: `stardust/prototypes/index-proposed.{html,css,js}` (pixel-gated at 1440/360).
Runtime probed into `stardust/runtime-contract.json` (vanilla aem-boilerplate: `.block` wrapper,
formatted-only buttonization into `p.button-wrapper`, fragments run `decorateMain`).

Files:
- `styles/styles.css` — prototype `:root` tokens, global border-box/margin reset, base type
  (h1–h3 Syncopate 700 uppercase), section bands (`main > .section` = `.container` + `.band`
  rhythm 4/5/8rem), section styles `tint` / `inverse`, buttons on the EDS convention
  (strong = primary black, em = secondary white, white on `inverse`), EW edit-mode repaint (a)/(b),
  metric-matched `instrument-sans-fallback` / `syncopate-fallback` faces (Liberation Sans/Arimo
  first — Linux gate), `--nav-height: 83.4px`, sticky `body > header` reservation.
  Desktop-first prototype queries converted mobile-first: 479/767/991 → 480/768/992.
- `styles/fonts.css` + `fonts/` — Syncopate 400/700, Instrument Sans variable (SIL OFL; no
  licensing alert needed). Roboto boilerplate fonts removed.
- `favicon.svg` + one `head.html` link; boilerplate `favicon.ico` removed.
- `icons/` — logo, mega-target, mega-circle, mega-doc, facebook, instagram, twitter-x, linkedin,
  youtube (all `fill="currentColor"`; footer inverts them to white).
- `blocks/header/header.{js,css}` — template-slotted; `/nav` = brand / nav list / tools.
  A top-level item whose sub-list holds sub-lists → hover mega menu (3 columns + promo card);
  other sub-lists → hover dropdown; hamburger toggles the full-screen panel below 992px
  (Escape closes; resets on crossing 992px). R1 (≤479px bar tightening) kept as the mobile base.
  Skip link added. Delivered `li > p > a` shape unwrapped.
- `blocks/footer/footer.{js,css}` — template-slotted; `/footer` = brand + social list (icon links,
  `title` → aria-label), then one section per link column (h2 + list).
- `content/nav.html`, `content/footer.html` — DA docs, each with `Robots | noindex` metadata.
  Non-home links stay absolute to https://www.wknd-trendsetters.site (repoint later); brand → `/`.
- `package.json` — `lint:breakpoints` wired into `lint`; `.eslintignore` excludes `stardust/`
  tooling; `.hlxignore` excludes `content/`; `scripts/consent-check.js` comment rewrapped (max-len).
- Martech scaffold untouched (scripts.js unchanged; all martech disabled).

Decode tier: header = template-slotted, footer = template-slotted. Authored nodes are moved,
never rebuilt; the chrome documents are edited as their own pages (default content), so the
decorated chrome hosts no editor (EW1–EW10 satisfied trivially; mega-column labels and the promo
title are moved into generated `h3`/`span` wrappers).

Deploy: nav + footer PUT → preview → live via `deploy-batch.mjs`
(ledger `stardust/deploy/ledger-foundation.json`); `/nav.plain.html` and `/footer.plain.html`
200 on aem.live.

Verification (local `aem up`, prototype vs EDS, fonts loaded): header band 0% diff at 1440 and
360 (brand/button/toggle rects identical); footer 0.32% (1440) / 0.53% (360), glyph
anti-aliasing only; mega hover, Support hover, 360 hamburger and 360 hamburger+mega states 0%.

Lint: `npm run lint` clean (eslint, stylelint, breakpoint-lint: 13 switches, all mobile-first).

## Decision — PUBLISH (hands-off, recorded 2026-11-24)

Every delivered page (`/` = index), the redirects sheet (if any) and the chrome documents
(`/nav`, `/footer`) go live on aem.live: `deploy-batch.mjs` WITHOUT `--no-publish`
(PUT → preview → live). Live origin: https://main--5daa99d3--aemcoder.aem.live/.

## Archetype — index (landing)

Page `/` (content `content/index.html`, DA `/index`) — PUT → preview → live via `deploy-batch.mjs`
(ledger `stardust/deploy/ledger-landing.json`). Live: https://main--5daa99d3--aemcoder.aem.live/.
Schema: `stardust/eds-schema/index.json` (6 sections; the hero is the prototype `header.hero`, outside
the schema's `section` scan — matched by `.hero` in block-roundtrip). Media: 19 avif uploaded to
`media/home/` (`da-media-upload.mjs`), authored as content.da.live `<img>` with alt; delivered
`.plain.html` 25 img, 0 about:error, 0 `/img/`.

| section | block | style | decode tier | notes |
|---|---|---|---|---|
| hero | `hero` (boilerplate block replaced) | tint | template-slotted | h1, lede, strong/em CTAs → `.actions`, 3 images → `.hero-media` |
| feature | `feature` | — | template-slotted | crumbs authored as one `<ul>` (EW5), chevron separators CSS-only; byline `By <strong>Author</strong>` + one meta line (proto's 3 spans joined: roundtrip 🟡 only) |
| gallery | `gallery` | tint | reconstructive | intro + one cell per image (8) |
| testimonials | `testimonials` | — | reconstructive | one row per person (photo, avatar, name/role/quote); 4 panels + 4 `button[role=tab]`, arrows/Home/End; tab name/role are stripped presentational clones (EW4/EW7) |
| articles | `articles` | tint | reconstructive | segmented on the h3; card-as-link, inner anchor unwrapped (EW6) |
| faq | `faq` | — | reconstructive | question\|answer rows; question text in `div.faq-question`, chevron-only `button[aria-expanded]` toggle, whole row clickable (EW7 — no `<summary>` hosting text) |
| cta | `cta` | inverse | template-slotted | first image = background, shade + body bottom-left |

Links: other source pages stay absolute to https://www.wknd-trendsetters.site (localize-links
rewrote nothing; `--check` PASS). Gates: delivery-lint 0 P0/P1 (3 P2 cross-origin advisories,
media-reconcile 19 hosted); davids-model-lint PASS 0 🔴 (🟡 D1 gallery = image grid, D3 intro row
in articles/faq — intentional); block-roundtrip `--ew` per block + whole page exit 0, EW editable
49/49, dead 0, duplicated 0; `npm run lint` clean.

Visual gate (local code via `aem up --url <preview>` from a code-only probe dir — the repo's
`content/` folder otherwise shadows the preview and its media 401s locally; content = preview):
- eds1 @1440: pixel 0.01 %, Δh 0 px (5667), clipped 0, overflow ok, content-diff 0 🔴.
- eds2 @360: pixel 0.19 %, Δh 0 px (10074), clipped 0, overflow ok, content-diff 0 🔴.
- 1 round per width, no fixes needed. Chrome-parity: header 2 advisory deltas (Subscribe button
  pairs to the source's inner `<div>`; skip link has no live source) — foundation, frozen;
  footer parity ✓. Tabs/FAQ driven in Playwright (ArrowRight/End/click, row click, Enter): OK, 0 pageerror.
