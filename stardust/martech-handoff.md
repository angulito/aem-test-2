# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.wknd-trendsetters.site` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** none detected
- **Model `owner-decision`:** no evidence of consent gating inside the tag manager. Keep the source behaviour (route `category` null), or set a route `category` to a consent group id to load that tag manager only once the group is granted.
- **Categories:** no CMP configuration read — run `spec-martech.mjs` first, or decide categories with the owner.

## Routes

No tag-manager loader seen on the probed pages.

## Rewrite before go-live

Nothing found (or no tag-manager library read).

## Carried over (added from the rendered capture)

- **Cloudflare Web Analytics** (`static.cloudflareinsights.com/beacon.min.js`, `data-cf-beacon` site token `aff84d1a…`) — on the source it is injected by Cloudflare at the edge, not by the site's code. Route `cloudflare-web-analytics`, **disabled**. To keep it on the new host either enable the route (the scaffold loads the beacon; the token is in the route's `attributes`) or enable Web Analytics for the new hostname in the Cloudflare dashboard. No consent gating was seen on the source (no CMP).
