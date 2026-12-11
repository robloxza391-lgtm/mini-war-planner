# Roadmap
- 2.6 (implemented, testing pending): optimizer with budget, space, workforce, preview and undo.
- 2.7 (implemented, testing pending): gallery and templates.
- 2.8 (automated checks added; browser testing pending): testing and fixes.
- 2.9 (partial UI localization implemented): RU/EN localization.
- 3.0 RC1 (candidate): release after validation and asset rights review.


## 3.0 Beta status
All 12 user functional checks reported passing. Stable release remains blocked by game-data validation and asset rights review. See RELEASE_CHECKLIST.md.

## 3.1 Beta
Interface refresh, catalog, building details, construction tools and preferences implemented. Browser acceptance pending. Next: 3.2 game data audit and source verification.

## 3.2 RC2 — data provenance (candidate)
- Imported source provenance visible in details and reference-only entries; two known footprint conflicts flagged, not automatically changed.
- Automated source coverage checks and pull-request regression workflow added.
- Next: verify Air Base and Clone Facility footprints in-game, complete browser acceptance and asset rights review before stable release.

## 3.2 RC3
Import validation hardened; next: browser acceptance, live game-data validation and asset rights review.

## 3.2 RC4
Chromium smoke tests added; CI results pending. Next: broader manual acceptance, game-data and asset rights verification.

## 3.2 RC5
Extended browser tests added. Next: confirm CI, manual acceptance, game-data and asset rights review.

## 3.2 Beta
RC5 CI and deployment passed. Consolidated beta pending CI/deployment. Next: mobile and cross-browser acceptance, verify game dimensions/formulas against evidence, review asset redistribution rights before stable release.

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
RU/EN labels, dialogs, catalog search and number formatting now cover the editor and its panels. The Calc summary stays visible after editing. Remaining stable-release work includes manual Safari and physical-device testing, in-game validation and asset rights review.
