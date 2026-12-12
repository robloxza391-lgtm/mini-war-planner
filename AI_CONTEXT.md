# Mini War Planner — context
Browser-based unofficial Roblox Mini War base planner. Current release candidate: 3.2 RC15. The Prototype Helipad keeps its 5×10 footprint pending in-game measurements. The public bundle uses text markers. Private preview builds can include the archived artwork. Live: https://robloxza391-lgtm.github.io/mini-war-planner/ . Game: https://www.roblox.com/games/131346454575416/Mini-War . Wiki: https://mini-war-roblox.fandom.com/wiki/Home . Owner supplied a Wiki backup and Country Planner reference in prior chat; raw archives are not in this repository. Preserve existing editor, saves, catalog IDs and assets. Next: game-data verification, legacy-save compatibility and asset rights review for the PC release. Manual cross-browser and physical mobile-device testing are deferred. See the current scope in ROADMAP.md. Optimizer and local gallery implemented; RC5 Chromium smoke checks passed, broader acceptance pending. User confirmed site opens; detailed browser tests pending. Do not invent game stats.


## 3.0 Beta status
All 12 user functional checks reported passing. Stable release remains blocked by game-data validation and asset rights review. See RELEASE_CHECKLIST.md.

## 3.2 RC2 handoff
143 placeable records and 78 reference-only Special/BlackMarket records correspond by name and source file to the bundled 221 wiki-data records. This proves snapshot consistency only, not live verification. Air Base and Clone Facility have conflicting footprints (see data-report.json); preserve current editor dimensions and old saves until gameplay evidence resolves discrepancies. PR CI checks provenance alongside existing regressions. Do not mark stable without browser testing, in-game validation, and licensing review.

RC3 validates layouts before mutating editor state; preserves catalog indices and JSON schema. File import limit 5 MiB. Browser acceptance pending.

RC4 adds headless Chromium smoke tests in CI; no game data or save schema changes.

RC5 extends browser coverage; no editor or game-data changes.

## 3.2 Beta handoff
RC5 regression, extended Chromium checks and deployment passed ([run](https://github.com/robloxza391-lgtm/mini-war-planner/actions/runs/48862188685)). Beta consolidates RC1–RC5 without changing game data, assets, catalog indices or save schema. Beta CI/deployment pending. Next: manual cross-browser/mobile acceptance, in-game evidence for footprint conflicts and asset rights inventory.

## 3.2 RC6 — Statue Update
18 statue records appended after original 143 IDs; 161 placeable and 60 reference-only. Explicit 4×4 placeholder footprints, not game measurements. Existing radius preview and limit warnings apply; radius scale and bonus stacking unverified, no automatic bonus calculation. No new third-party images; initials used pending rights review. CI and deployment pending.

## 3.2 RC7 — Statue coverage
RC6 PR checks passed (run 48863914688) and merged; deployment not yet confirmed. RC7 adds gold statue rings, center-based geometric building highlights and Coverage tab listing placed statues and nearby buildings. Unknown radii show no coverage. No automatic bonus eligibility or stacking; footprints remain provisional 4×4. No new images pending rights review. Regression and Chromium checks added; CI pending.

## 3.2 RC8 — Statue effect scenarios
RC6 deployment succeeded (run 48864415152). RC8 extends RC7 with source effect rows and an explicit hypothetical single percentage multiplier calculator. No automatic application to economy, military, mutation chance or stacking. No catalog IDs, footprints or save schema changes. Tests added; RC7 dependency and CI pending.

## 3.2 RC9 — Catalog expansion
RC8 PR checks passed (48865099867) and merged. RC9 appends 48 Special and 12 BlackMarket records, preserving all previous IDs. All 221 snapshot records now placeable; 78 provisional 4×4 footprints total. No new images or verified game mechanics. CI pending.

## 3.2 RC10 — Mobile gestures
RC9 and mobile foundation PR checks passed (48865887776, 48865980626); both merged. RC10 adds deferred touch tap placement, one-finger camera pan and two-finger pinch zoom with placement suppression. Mouse controls unchanged. Chromium CDP pinch regression added. Touch object dragging and area selection gestures not implemented; use construction controls. Physical devices, tablet layouts, Safari and deployment remain unverified. CI pending.

## 3.2 RC11 — Cross-browser verification
RC10 PR checks passed (48866437961) and merged. CI now runs the desktop smoke suite on Chromium, Firefox and WebKit; deployment requires all three. Chromium retains mobile and CDP pinch checks. Actual Safari, physical devices, game-data and asset rights remain unverified. No catalog or save schema changes. RC11 CI pending.

## 3.2 RC12 — Localization & Fixes
Use explicit UI localization bindings in locale.js. Use stable tab keys and keep catalog IDs, Wiki data and save/profile formats intact. Language changes update labels and formatted output in place. The Calc panel uses one render path for initial display and updates. RC11 checks and deployment passed ([run](https://github.com/robloxza391-lgtm/mini-war-planner/actions/runs/48882584199)).

## 3.2 RC13 desktop handoff

The compatibility pass started from main at 76df766. Historical layouts use numeric catalog indices, integer x/y, boolean r, version 2 exports and unversioned local layouts or gallery entries. Profiles may omit sections. Import validates both layout and any supplied profile before changing state. Keep profile normalization for recognized names and limits. Catalog history checks cover the 143-, 161- and 221-entry revisions. See the release checklist for Node commands and pending desktop visual acceptance.

## 3.2 RC14 data provenance

Clone Facility observations appear separately from the bundled snapshot values. The observed price and per-worker display need additional in-game evidence before changing calculations. The six historical footprint differences now appear in building details. The image inventory tracks provenance; redistribution permission remains unconfirmed. See ASSET_RIGHTS.md.

## 3.2 RC16 PC development

The footprint preview marks a cell just outside the map when an expanded footprint crosses the right or bottom edge. Middle-button panning preserves the result. A layout edit clears it. Run the existing smoke suite with `DESKTOP_ONLY=1` for desktop checks only. RC15 is the published release while RC16 is in development.

Standard RC16 builds use original isometric artwork for each catalog ID. Regenerate it with `python3 scripts/draw-building-art.py`. The built-in private comparison flag also includes the archived material. GitHub Pages must use the standard build. See ASSET_RIGHTS.md.

Grid Planner is a read-only secondary catalog of 122 entries, with 114 exact name matches and three possible aliases. The snapshot is local and has no live service dependency. The source defaults to 8×8 for unrecorded footprints. Placement, save IDs and economy calculations continue to use our catalog. See CATALOG_GRID_AUDIT.md.

The board renders full building names on colored footprints. Names wrap within the available space and stay horizontal when a footprint rotates. Artwork remains in the catalog and building cards.
