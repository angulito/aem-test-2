<!-- stardust provenance: skill=stardust:replica (dynamics Phases 1–3) · 2026-11-24 · input stardust/current/_dynamics.json, stardust/dynamics/dynamic-features.generated-plan.md, stardust/current/pages/index.html -->
# Dynamic features — www.wknd-trendsetters.site

## Listings contract
none — the home page's "Latest articles" cards are authored content (4 static cards, no listing feed observed).

## Features
| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | t-unknown-third-party-host-static-cloudflareinsights-com | Cloudflare Web Analytics beacon (+ `/cdn-cgi/rum` POST) | T | 1/1 | embed-passthrough | embed | needs-business-decision | pending (scaffolded off) | consent-gated-tags | owner: enable route `cloudflare-web-analytics` or Cloudflare Web Analytics for the new host | rendered DOM script `beacon.min.js` (edge-injected; absent from origin HTML); xhr POST /cdn-cgi/rum 204 |
| 2 | ui-testimonial-tabs | Testimonial tabs (4 tabs, `role=tablist`) | UI | 1/1 | rebuild-native | block | self | planned | chrome-interaction | — | 4 `button[role=tab]` + 4 `[role=tabpanel]`, inline module script |
| 3 | ui-faq-accordion | FAQ accordion (4 `details/summary`) | UI | 1/1 | rebuild-native | block | self | planned | native details | — | 4 `details.faq-item` |
| 4 | ui-nav-menu | Header nav dropdowns + mobile menu toggle | UI | 1/1 | rebuild-native | runtime | self | planned | chrome-interaction | — | `#nav-toggle[aria-expanded]`, dropdown items "Trends", "Support" |

## Decision batch
- **Tags on the new host** (row 1): the source's only tag is Cloudflare Web Analytics, injected at the edge. Carried over disabled in `stardust/martech-contract.json`; hand-off in `stardust/martech-handoff.md`. No CMP on the source.

## Register (decided-out)
| feature | reason | production statement |
|---|---|---|
| — | — | — |
