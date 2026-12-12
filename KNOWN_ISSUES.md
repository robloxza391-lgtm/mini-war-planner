# Known issues
- Detailed browser regression testing pending.
- Market prices are estimates, not live prices; revenue is not net profit.
- Bonus stacking, clone facilities, super workers and statue radius mechanics require verification.
- Radius-to-grid scale and some building dimensions require in-game validation.
- Research prerequisites and full localization incomplete.
- Asset licensing needs review.

- Gallery is local only; presets are illustrative. Optimizer is greedy and ignores unlocks and bonuses. Browser tests pending.

- 2.8 automated checks added; full browser regression still pending.

- Some dynamic messages and Wiki data remain untranslated. 2.8 automated checks passed; browser checks pending.

- Stable release blocked on browser regression, game-data validation and asset rights review.

- RC2 still requires real browser interaction checks and game-data/asset review.


## 3.0 Beta status
All 12 user functional checks reported passing. Stable release remains blocked by game-data validation and asset rights review. See RELEASE_CHECKLIST.md.

## 3.1 Beta
RC5 automated checks passed. Browser checks of new features and old save compatibility remain pending. Minimap navigation scaling corrected in 3.1 Beta; verify all sizes.

## 3.2 RC2 open verification
- **Air Base:** editor 17×13; conflicting measurement 10×10. Unresolved — do not silently change existing layouts.
- **Clone Facility:** editor 12×12 at RC2; conflicting measurement 10×10. Resolved in RC13.
- 78 Special/BlackMarket source entries remain reference-only without verified footprints.
- Automated consistency checks cover the bundled historical snapshot, not live game verification. Browser regression and asset permissions are still outstanding.

## 3.2 RC3
Import guard and occupancy validation added; real-browser import, gallery and undo acceptance pending. Game data and licensing blockers remain.

## 3.2 RC4
Chromium smoke coverage is limited; mobile, other browsers, gallery, settings and full editor acceptance remain pending.

## 3.2 RC5
Extended Chromium checks passed; mobile and other browsers, game-data and asset rights remain unverified.

## 3.2 Beta
RC5 Pages deployment and automated checks passed. Beta deployment pending. Remaining blockers: live game-data verification, asset rights, broader browser/mobile acceptance and incomplete localization. No footprint conflict resolved by this release.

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
Original Wiki excerpts, source values and game item names retain their source language. Research prerequisites still require manual verification. The two footprint discrepancies and 78 provisional footprints remain open, along with in-game formula, Safari, physical-device and asset rights verification.

## 3.2 RC13 — Clone Facility observation

A user-supplied in-game screenshot shows Clone Facility (Mythic) with a 100M cash price, a 10-second production interval, ×70 per worker, 4 worker slots, a separate 0/4 Super counter, and a 6-hour base build time. Oil was the currently cloned resource in this example. The screenshot agrees with the bundled 10-second interval, 4 worker slots and 6-hour base build time.

The bundled Wiki snapshot lists 950 Gems and +27.5% per civilian. The observed price and per-worker display need follow-up before updating catalog stats or using them in calculations. A second screenshot in placement mode shows a 10×10 contour on the grid, matching the bundled snapshot. The editor now uses 10×10. The smaller footprint keeps version 2 saves valid with their original object IDs, positions and rotations. Air Base still needs a grid measurement. [Data report](data-report.json)

## Аудит снимка каталога для RC13 · 11 декабря 2026 UTC

- Совпадение всех 221 записей по исходному модулю, редкости и характеристикам подтверждено по снимку Wiki в репозитории. Сопоставлены 143 локальных WebP и их Roblox asset ID. Остальные 78 записей используют инициалы и условную площадь 4×4. Выделение 18 статуй в отдельную категорию редактора было введено в RC6. У 18 старых записей в снимке нет поля размера, у четырёх размер указан как `TBD`. [Снимок Wiki](wiki-data.json) · [Отчёт](data-report.json)
- У Prototype Barracks, Prototype Helipad, Prototype Citadel, Alien Communication Center, Planet Destroyer и Teleport Center размеры из снимка отличаются от сетки редактора. Размеры редактора унаследованы из первой доступной версии. Уверенность в сравнении записей высокая. Точные игровые размеры и причина исходного выбора размеров требуют замеров. [История исходного каталога](https://github.com/robloxza391-lgtm/mini-war-planner/blob/693f918/catalog.js) · [Отчёт](data-report.json)
- Проверено локальное формирование адресов карточек Wiki и отображение имён модулей. Сетевой доступ к Fandom из рабочего окружения вернул HTTP 403. Доступность страниц, точность данных в текущей игре и разрешения на распространение изображений требуют отдельной проверки. Air Base исключена из повторной проверки размеров. [Wiki](https://mini-war-roblox.fandom.com/wiki/Home)

## 3.2 RC14 — проверка в игре

- Clone Facility: нужна карточка покупки, чтобы сопоставить валюту и цену при одинаковых условиях. Для `×70` нужен цикл с известным ресурсом и числом обычных и Super Workers. Зафиксируйте запас ресурса до и после цикла, чтобы сверить единицы и учесть возможные бонусы.
- Для шести исторических расхождений размеров нужен вид сверху с полным контуром размещения на сетке. Размеры в архиве могут описывать модель в studs. Редактору нужны границы размещения.
- Права на 143 изображения пока не подтверждены. Источники и идентификаторы сверены. [Реестр](ASSET_RIGHTS.md)

## 3.2 RC15 — Prototype Helipad

- Prototype Helipad имеет ID 55. Размер редактора 5×10 сохраняется с первого каталога. В архивном модуле `958_Module_BuildingData_Military.txt` поле `Size` содержит `11.5x10` без указания единиц. По этой записи нельзя установить границы размещения на сетке. Страница Wiki и API вернули HTTP 402 при проверке из облачной среды. [Первый каталог](https://github.com/robloxza391-lgtm/mini-war-planner/blob/693f918/catalog.js) · [Снимок Wiki](wiki-data.json)
- Моделирование на тестовых схемах показало, что варианты 11×10 и 12×10 пересекаются с соседней казармой и выводят повёрнутую постройку за нижний край карты. Обе схемы открываются при текущем размере 5×10. Эти варианты использованы только для проверки риска. [Сценарии теста](tests/check-footprint-change.cjs)
- Для замера нужен вид сверху в режиме размещения, где виден полный контур и шаг сетки по обеим осям. Если контур неясен, проверьте границу допустимого размещения с соседней постройкой. Повторите замер после поворота на 90°. Сверьте результат со старыми схемами перед изменением каталога.

## Дополнительный источник · Mini War Grid Planner

Сторонний планировщик просмотрен 12 декабря 2026 года. На сайте есть редактируемый каталог, а при отсутствии размеров используется значение 8×8. Источник можно использовать для поиска расхождений перед проверкой в игре. [Mini War Grid Planner](https://miniwargridplanner.netlify.app/)

Полная сверка охватывает все 221 позиции RC16. Отчёт включает совпадения, возможные варианты названий, числовые расхождения и порядок проверки в игре. [Сверка каталогов](CATALOG_GRID_AUDIT.md)

- **Prototype Helipad.** Источник указывает Invasion Case, что совпадает с архивом Wiki. Отдельно заданного размера для этой постройки нет. Отображаемые 8×8 являются значением по умолчанию сайта.
- **Clone Facility.** Записи с таким названием нет. Сайт отдельно описывает Prototype Facility как постройку, копирующую лучшую фабрику. Эти данные относятся к отдельной записи.
- **General Residence.** Сайт приводит 13×17 с пометкой «From old planner». В Mini War Planner используется условный размер 4×4. Нужен замер полной границы размещения перед проверкой совместимости старых схем.
- **Worker Statue и Worker Statue V2.** Сайт описывает эффекты через сокращение времени производства на 10% и 20%. В архиве Mini War Planner указано увеличение скорости работников на 10% и 20%. Для выбора формулы нужен замер длительности цикла с каждой статуей и без неё.
