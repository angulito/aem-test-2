# Replica run journal — https://www.wknd-trendsetters.site/

## Phase 1 — EXTRACT (2026-11-24)
- Bounded entry: `crawl.mjs --max 1 --dynamics` (technique chrome, 200, waitMode medium 2500 ms). One page: `index` → `/`.
- Vision check: ok (header nav w/ dropdowns, hero collage, feature article, 8-image gallery, tabbed testimonial, 4 article cards, FAQ accordion, dark CTA band, footer).
- Style census 1440 + 360 → `stardust/current/_computed-styles.json`.
- Dynamic reach: 1 same-site data endpoint, no search form, not hydrated.
- state.json: flow replica (user-phrase), handsOff, page `index` typed `landing`.

## Phase 2 — PRESERVE DIRECTION (2026-11-24)
- Bounded promotion (provenance `bounded-single`): PRODUCT.md, DESIGN.md, DESIGN.json synthesized from `current/pages/index.json` customProps + `replica/lifted-tokens.json` (source CSS `assets/css/site.css`, fonts Syncopate 400/700 + Instrument Sans, OFL, self-hosted). cap-probe: contentMaxWidth 1200px, shell fluid, probe 2560.
- Register: empty — pure replica.
- Dynamics: detect → 1 finding (Cloudflare Web Analytics, edge-injected). Curated 4 rows (tabs, FAQ accordion, nav = rebuild-native self; beacon = embed-passthrough, off). Martech: spec-martech (no CMP, no tag manager), contract + handoff, `scripts/martech.js` scaffolded with 0 routes enabled.

## Phase 3 — RECREATE (2026-11-24)
- source-spec capture 1440 + 360 (8 bands; 5667 / 10074 px). Prototype `stardust/prototypes/index-proposed.html` (+ .css, .js) authored clean: BEM classes, tokens and rules lifted from the source sheet and its scoped Astro styles, content verbatim from the capture; inline SVG icons reused as assets; fonts self-hosted.
- `source-spec compare`: 1440 → 0 deltas (5667 = 5667); 360 → 0 deltas (10074 = 10074).
- Tabs + mobile menu behaviour re-implemented (index-proposed.js); FAQ is native details/summary.

## Phase 4 — SOURCE-FIDELITY GATE (2026-11-24)
- iter1 (--full): pixel 0.01% / 0.03%, Δh 0; fails: 360 overflow +64 px (live itself overflows +61 px → register R1), chrome-parity text-wrapper/tag deltas + header wordmark face, clip 4 (FAQ answers behind `overflow:hidden` details).
- iter2: fixes applied; 1440 clean except header contract NOT RECORDED → chrome-explore (root .navbar / .site-header) + chrome-compare: 0 errors, PASS.
- iter3: 1440 PASS (0.00 %, all probes clean, header contract PASS). 360 pixel 0.10 %, overflow ok, clipped 0; only chrome-parity delta = R1 → `rounds.mjs decide accept-residual`.
- cap-probe PASS at 2560; motion 11 parity / 0 missing / 0 extra; gate-all prototype 1440 + 360: 1 PASS each. Approved (hands-off).

## Phase 5 — HANDOFF (2026-11-24)

## plan — archetype-only migrate plan (2026-11-24)
One page in scope: `index` (landing) → `index.html`, Path A (approved, gated archetype). No siblings. 0 path collisions.

## render — index rendered to stardust/migrated (2026-11-24)
`migrate.mjs render index --canon-css stardust/prototypes/index-proposed.css` (no stardust/canon/ in the replica flow; the gated prototype CSS is the canon). 25 assets bundled, 7 sections. 21 internal links point at uncaptured, out-of-scope pages (flagged broken; repointed to the source host at E2).

## assets — robots.txt + sitemap.xml (2026-11-24)
Single-page sitemap and permissive robots.txt written beside the migrated tree.

## state-and-report — index advanced to migrated (2026-11-24)
`state.mjs advance index --to migrated --migrated stardust/migrated/index.html`. Migrate summary: rendered 1, refused 0. Next: rollout A→I with deploy per page.

## A-inventory — 1 page, 1 template (2026-11-24)
inventory.mjs: index (landing) pending; rollout.json site.da = aemcoder/5daa99d3@main, liveHost main--5daa99d3--aemcoder.aem.live; modules set on the sidecar.

## B-block — 7 blocks planned (2026-11-24)
blocks.mjs + plan.mjs: hero, feature, gallery, testimonials, articles, faq, cta — each converts once on index (representative).

## B2-dynamic — dynamic surface re-verified (2026-11-24)
Fresh dynamics-detect on `/`: 1 finding (Cloudflare Web Analytics beacon, 3rd-party) — owner-decided: kept disabled via the martech contract. Tabs, FAQ accordion and nav menus are rebuild-native per stardust/dynamic-features.md. No forms, APIs or client-rendered content.

## C-deliver — home page delivered and published (2026-11-24)
Units (stardust/rollout/progress.json): foundation (styles, fonts, favicon, header/footer blocks, /nav + /footer published; frozen 16 files) → archetype-landing (7 blocks hero/feature/gallery/testimonials/articles/faq/cta; content/index.html PUT → preview → live) → landing cluster (archetype only, gate-all --only index on preview: 1440 0.01% / 360 0.19%) → gate-all on the PUBLISHED origin (gate.sh pub1: 1440 0.01% Δh 0, 360 0.19% Δh 0, clip 0, no overflow, content-diff 0 structural; gate-all 1/1 PASS both widths; wide 2560 PASS) → final (freeze unchanged, 0 foundation requests, update-coverage --gate both widths, header chrome-compare on the live host 0 errors, DA block library published).
Note: the `--marker "Fashion Blog"` identity check cannot match on EDS (that string only arrives with the client-loaded nav fragment, not in the served HTML); the published gate used `--marker "WKND Trendsetters"` (page title). gate.sh's inline chrome-parity reports 2 advisory header deltas (Subscribe label pairs with an inner div on the source; an added visually-hidden skip link); the header-contract chrome-compare is clean.

## D-site — sitemap served 1 = assembled 1 (2026-11-24)
Source root serves the home page (200), so `/` is delivered as the `index` document; no redirects sheet needed (no stardust/redirects.tsv, no source redirects in scope). `curl -sIL` preview `/` → 200. /nav and /footer published with `Robots | noindex`. `assemble.mjs --verify-origin` exit 0.

## D2-dynamic — dynamic parity 7/7 PASS on the live origin (2026-11-24)
stardust/dynamics/parity.json: testimonials tabs, FAQ accordion, header menus (rebuild-native) + martech (Cloudflare Web Analytics route, disabled). `dynamics-check.mjs --origin https://main--5daa99d3--aemcoder.aem.live` exit 0: 7 checks PASS, no tag host requested. scripts/martech.js, scripts/scripts.js, consented.js, consent-check.js committed.

## E-full-site — 1/1 verified (2026-11-24)
verify.mjs --base https://main--5daa99d3--aemcoder.aem.live --all: 1 verified, 0 failed; headless render on the published origin covered by the gate captures (fonts loaded, 0 page errors, tabs/FAQ replayed). Coverage re-applied from gates/all-1440 + all-360 summaries.

## E2-link-audit — 12/12 hrefs 200, scope extension repointed (2026-11-24)
Page, /nav and /footer hrefs: 12 distinct, all GET 200. Only `/` is in scope; 11 out-of-scope internal targets stay absolute to the source site (decision recorded in stardust/direction.md). `localize-links.mjs --check` PASS.

## F-optimize — health 100, 0 open P1/P2/P3 (2026-11-24)
optimize.mjs on the live origin: 0 open findings; 1 informational source-parity P2 (no JSON-LD, the source has none either). Gate: no open P1.

## G-aem — nothing to autofix (2026-11-24)
autofix-aem.mjs --dry-run: 0 candidates (no open fixable findings); no re-deploy needed.

## H-report — rollout summary (2026-11-24)
Pages 1/1 live + verified (`/`). Templates 1 (landing). Blocks 7 body + header/footer. Quality: published gate 1440 0.01% Δh 0, 360 0.19% Δh 0; header parity 0; dynamic parity 7/7; optimize health 100, 0 open findings. To deliver: none (scope fixed to `/`).

## I-dashboard — dashboard written (2026-11-24)
stardust/rollout/dashboard/index.html + data.json: 1 page identified, prototyped, deployed, optimised.

## handoff — Phase 5 HANDOFF complete (2026-11-24)
Home page `/` (index, landing) migrated → deployed as EDS blocks → published live at https://main--5daa99d3--aemcoder.aem.live/ (with /nav, /footer; no redirects needed). Published-origin gate: 1440 pixel 0.01% Δh 0, 360 pixel 0.19% Δh 0, clipped 0, content present, no overflow. Register R1 kept. Runner done-check: complete, 0 gaps.
