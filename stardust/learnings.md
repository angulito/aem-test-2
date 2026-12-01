
## 2026-11-24 — replica handoff, single-page (wknd-trendsetters home)
- gate.sh `--marker` is checked against the served HTML; on EDS, text that only arrives with the nav fragment ("Fashion Blog") cannot match — use a string in the served page (title).
- `aem up` ignores previewed content when the repo has a `content/` folder; iterate block CSS from a code-only symlink folder with `--url <preview>`.
- Code reaches the preview only after the runner's checkpoint push; gate on the published origin after each boundary.
