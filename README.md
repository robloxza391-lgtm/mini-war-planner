# Mini War Planner 3.2 RC8

Unofficial browser-based planner for Roblox Mini War.

[Open planner](https://robloxza391-lgtm.github.io/mini-war-planner/)

## Features
161 catalog entries, interactive editor, economy estimates, research and territory bonuses, shield radius preview, optimizer, local gallery, JSON import/export and RU/EN interface.

## 3.1 features
Refreshed interface, rarity and category filters, name and area sorting, building details, group alignment and duplication, keyboard movement, persistent display preferences.

## 3.2 source audit
Building details display the imported source file. Air Base and Clone Facility show conflicting-footprint warnings without changing existing editor dimensions or saved layout indices. 60 additional records remain reference-only until footprints are verified. Automated provenance checks compare 221 records with the included snapshot, not with live game behavior.

## Status
All 12 functional groups were reported working by the user in 3.0 RC3. RC5 regression and extended Chromium tests and Pages deployment passed. Beta consolidates RC1–RC5; beta CI and deployment are pending. Manual cross-browser acceptance and in-game validation remain pending. Game accuracy and asset redistribution rights are not verified; this is a beta, not a certified stable release.

## Data and privacy
Saved layouts and preferences are stored in the browser. Export JSON backups before clearing browser data. No account or paid backend is required.

## Sources
[Mini War game](https://www.roblox.com/games/131346454575416/Mini-War) and [community Wiki](https://mini-war-roblox.fandom.com/wiki/Home). Not affiliated with Roblox or the game developers. Third-party assets remain subject to their respective rights.

See RELEASE_CHECKLIST.md, AI_CONTEXT.md, AGENTS.md, ROADMAP.md, CHANGELOG.md and KNOWN_ISSUES.md.

RC3 validates imported layouts before replacing the current base and limits JSON file imports to 5 MiB. Existing save format is unchanged.

RC4 adds headless Chromium smoke tests in CI; manual acceptance and game-data verification remain separate.

RC5 extends Chromium coverage to construction tools, settings persistence and custom gallery templates.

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
