---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-24T14:49:45Z
  againstInput: https://www.wknd-trendsetters.site/
  mode: bounded-single
  readArtifacts:
    - stardust/current/pages/index.json
    - stardust/replica/lifted-tokens.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.wknd-trendsetters.site/ (no direct invocation, no creative decisions).

Synthesized (bounded-single): current/pages/index.json + Phase-3 CSS lift → PRODUCT.md · DESIGN.md · DESIGN.json (at 2026-11-24T14:49:45Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md (1 entry — R1 header overflow at ≤ 479 px).

Fidelity: ia verbatim · design verbatim · content verbatim.

## Decision — E2 link audit: scope extension repointed to source (2026-11-24, hands-off)
Page scope is fixed to `/` only. Internal targets outside the declared caps (11 source pages linked from the home page, nav and footer: /case-studies, /fashion-insights, /blog/* and the other nav/footer targets) are SCOPE EXTENSION → kept/repointed as absolute links to https://www.wknd-trendsetters.site/… . `/` stays root-relative. All 12 distinct hrefs GET 200 from the live tree; no 404.
