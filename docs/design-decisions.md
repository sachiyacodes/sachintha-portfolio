# Design decisions

## Color direction

Selected by Sachintha during the Phase 1 visual review: **Onyx + Graphite + Verdigris**.

| Token | Light | Dark |
|---|---|---|
| Background | Snow `#fffafb` | Onyx `#131515` |
| Foreground | Onyx `#131515` | Snow `#fffafb` |
| Surface | Pearl Aqua `#e5f9f6` | Graphite `#2b2c28` |
| Muted text | Onyx 600 `#404747` | Pearl Aqua 900 `#a3e0d7` |
| Rule | Onyx 900 `#ced2d2` | Onyx 600 `#404747` |
| Accent | Verdigris `#287c70` | Pearl Aqua `#7de2d1` |
| Accent soft | Pearl Aqua `#e5f9f6` | Verdigris dark `#143d37` |

The same color roles are used for the homepage and theme toggle. The palette comparison page remains available at `/dev/palette` during development; it returns 404 in production.

The light accent was darkened from `#339989` during the Phase 5 contrast review. `#287c70` gives 4.83:1 against the light page background and 4.57:1 against the light surface, meeting WCAG AA contrast for normal text in those combinations.
