# Inconsistency register — www.wknd-trendsetters.site replica

Everything not listed here is frozen; any design delta found by the gate is a defect, not an improvement.

## R1 — header overflows the viewport at ≤ 479 px

- **Evidence:** `measure.mjs` on the live home page @360: `root scrollWidth 421 > viewport 360 (OVERFLOW +61px)`; `#nav-toggle` at x 381 (off-screen). Logo 182 px + 32 px gap + Subscribe 119 px + 32 px gap + toggle 40 px inside a 328 px content box. Source: `.nav-inner{gap:var(--space-xl)}`, `.button{padding:.75rem 1.5rem}`, `.nav-mobile-menu-button{padding:var(--space-xs)}`.
- **Minimal change:** at `max-width: 479px` only — header bar gap 8 px, Subscribe padding-inline 12 px, toggle padding 4 px (325 px ≤ 328 px). Nothing else in the header changes.
- **Why:** the gate's horizontal-overflow assert is never waived; the replica does not mirror an overflow defect (gate doc § hardening).
- **Status:** applied (prototype `stardust/prototypes/index-proposed.css`, `@media (max-width: 479px)`).
