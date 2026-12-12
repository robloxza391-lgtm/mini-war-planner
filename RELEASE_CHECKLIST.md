# 3.0 Beta release checklist

## User-confirmed functional checks
- [x] Placement
- [x] Movement
- [x] Rotation/deletion
- [x] Undo/redo
- [x] Zoom
- [x] Economy
- [x] Research and generals (RC3 fix)
- [x] Shield radius
- [x] Optimizer
- [x] Gallery
- [x] Save/load
- [x] RU/EN

## Remaining before stable release
- [ ] Verify game formulas and dimensions against game evidence.
- [ ] Review redistribution rights for each third-party image; remove or replace assets lacking permission.
- [ ] Confirm beta deployment.
- [ ] Repeat browser smoke tests after any functional changes.

RC3 automated checks and deployment succeeded. User checks are functional smoke tests, not proof of game accuracy.

## 3.2 RC2 release-candidate checks
- [x] Display imported source file in building details and reference-only records.
- [x] Preserve editor footprints and saved-object IDs while flagging conflicts.
- [ ] Verify conflicting footprints in-game (Air Base, Clone Facility).
- [ ] Confirm updated GitHub Actions regression workflow and deployment after merge.
- [ ] Repeat 3.1 browser acceptance on real desktop and narrow screens.

## 3.2 RC3
- [x] Confirm regression CI and deployment (RC3).
- [ ] Browser-test valid legacy import, invalid/oversized import, gallery load and undo.

## 3.2 RC4
- [ ] Confirm Chromium CI and deployment.
- [ ] Complete remaining manual acceptance and game-data/asset review.

## 3.2 RC5
- [x] Confirm extended Chromium checks and deployment ([RC5 run](https://github.com/robloxza391-lgtm/mini-war-planner/actions/runs/48862188685)).
- [ ] Complete remaining manual acceptance, game-data and asset review.

## 3.2 Beta
- [x] RC5 regression and extended Chromium checks passed.
- [x] RC5 Pages deployment succeeded.
- [ ] Beta CI and deployment.
- [ ] Manual desktop/mobile and cross-browser acceptance.
- [ ] Resolve footprint conflicts and validate game formulas using evidence.
- [ ] Review asset redistribution rights.

## 3.2 RC6 — Statue Update
18 statue records appended after original 143 IDs; 161 placeable and 60 reference-only. Explicit 4×4 placeholder footprints, not game measurements. Existing radius preview and limit warnings apply; radius scale and bonus stacking unverified, no automatic bonus calculation. No new third-party images; initials used pending rights review. CI and deployment pending.

## 3.2 RC7 — Statue coverage
RC6 PR checks passed (run 48863914688) and merged; deployment not yet confirmed. RC7 adds gold statue rings, center-based geometric building highlights and Coverage tab listing placed statues and nearby buildings. Unknown radii show no coverage. No automatic bonus eligibility or stacking; footprints remain provisional 4×4. No new images pending rights review. Regression and Chromium checks added; CI pending.

## 3.2 RC8 — Statue effect scenarios
RC6 deployment succeeded (run 48864415152). RC8 extends RC7 with source effect rows and an explicit hypothetical single percentage multiplier calculator. No automatic application to economy, military, mutation chance or stacking. No catalog IDs, footprints or save schema changes. Tests added; RC7 dependency and CI pending.

## 3.2 RC9 — Catalog expansion
221 placeable records; 78 provisional 4×4 footprints. CI pending.

## 3.2 RC10 — Mobile gestures
RC9 and mobile foundation PR checks passed (48865887776, 48865980626); both merged. RC10 adds deferred touch tap placement, one-finger camera pan and two-finger pinch zoom with placement suppression. Mouse controls unchanged. Chromium CDP pinch regression added. Touch object dragging and area selection gestures not implemented; use construction controls. Physical devices, tablet layouts, Safari and deployment remain unverified. CI pending.

## 3.2 RC11 — Cross-browser verification
RC10 PR checks passed (48866437961) and merged. CI now runs the desktop smoke suite on Chromium, Firefox and WebKit; deployment requires all three. Chromium retains mobile and CDP pinch checks. Actual Safari, physical devices, game-data and asset rights remain unverified. No catalog or save schema changes. RC11 CI pending.

## 3.2 RC12 — Localization & Fixes
- [x] Verify RC11 browser CI and Pages deployment ([run](https://github.com/robloxza391-lgtm/mini-war-planner/actions/runs/48882584199)).
- [x] Verify RC12 Chromium, Firefox and WebKit CI results and Pages after merging ([run](https://github.com/robloxza391-lgtm/mini-war-planner/actions/runs/48885921877)).

## 3.2 RC13 and stable release for PC

- [x] Measure Clone Facility on the placement grid and check layouts saved with its previous 12×12 footprint.
- [ ] Measure Air Base on the placement grid and check affected legacy layouts before changing its footprint.
- [x] Verify version 2 export and re-import, legacy local layouts, profiles and templates in Node.js. Include rotated edge placements and rejected imports with both undo and redo history.
- [x] Audit the 221 catalog records, historical indices, image IDs and footprint differences against the bundled Wiki snapshot.
- [x] User approved the desktop redesign in the RC13 preview.
- [ ] At 1280×720 and larger, check the toolbar and View menu, filter labels and card wrapping, the visible map area, selection actions, panel scrolling, and focus/disabled styles in RU and EN. Check normal, compact and large interface sizes and panel visibility settings.
- [ ] Complete the game mechanics and asset redistribution rights review.
- [x] Confirm RC13 CI and GitHub Pages deployment ([run](https://github.com/robloxza391-lgtm/mini-war-planner/actions/runs/48955054968)).

Manual cross-browser acceptance and testing on phones and tablets are deferred. See the [roadmap](ROADMAP.md) for the current desktop scope.

### RC13 Node.js verification

- `node tests/regression.cjs` covers syntax, data consistency, construction, optimizer, preferences, export/re-import and atomic rejection. Test layouts contain synthetic data.
- `node tests/source-audit.cjs --history` compares the catalog with Git revisions `693f918`, `0ca2fb6` and `09eaf1d`. Run with repository history available.
- `node tests/catalog-performance.cjs` compares search against `76df766`. On Node.js v24.22.3, the median of seven samples for 3,000 filters over 221 entries was 641.7 ms before and 18.5 ms after. The placement-selection check counted 442 tile creations before and zero after. This measurement covers filtering and simulated DOM node creation, with browser rendering outside its scope.
- A separate Node DOM check loaded the actual HTML and scripts. It exercised RU/EN search, focus on a selected tile, rotation, view settings, keyboard movement, delete, undo and redo. It also checked the generated Wiki paths for all records in scope.

## 3.2 RC14 — Data provenance

- [x] Show the Clone Facility observation separately from archived stats.
- [x] Expose the six unmatched legacy footprints and verify the warnings against the source audit.
- [x] Match 143 WebP files to their Wiki snapshot entries and Roblox asset IDs. [Image inventory](ASSET_RIGHTS.md)
- [ ] Verify the Clone Facility purchase price and per-worker display in game.
- [ ] Measure the six legacy footprints on the placement grid.
- [x] Add a read-only save compatibility check for proposed dimensions. The checker shares the editor’s layout validation.
- [x] Replace the unverified images on the RC14 site with text markers and stage Pages without the archived WebP files.
- [ ] Review the status of archived files in the repository. See the [image inventory](ASSET_RIGHTS.md).
- [x] Verify that the optional private preview includes the artwork and the default Pages bundle excludes it.
- [x] Verify the footprint filter against all catalog records and combine it with search and category.
- [x] Verify in Node that the footprint form identifies overlaps and out-of-bounds placements and leaves the layout and history intact.
- [x] Confirm RC14 browser CI and GitHub Pages deployment. Verify that the public bundle uses text markers and the private preview serves all 143 images. [Deployment run](https://github.com/robloxza391-lgtm/mini-war-planner/actions/runs/48959699685)
- [ ] Review the new building details on desktop. For the map check, place Clone Facility (10×10) against Barracks, try width 11 and use **Show on map**. Then enter 10 and confirm the warning clears.

## 3.2 RC15 — Prototype Helipad

- [x] Verify catalog ID 55, inherited editor size 5×10 and the Wiki snapshot string `11.5x10`.
- [x] Check rotated edge and adjacent-building fixtures with illustrative 11×10 and 12×10 sizes.
- [ ] Measure the full placement outline in-game and verify the rotated footprint.
- [ ] Check affected legacy saves against the measured footprint before any catalog update.
