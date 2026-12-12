## 3.2 RC2 — source provenance / audit safeguards
- Show imported record sources in building details and reference-only catalog entries.
- Flag known Air Base and Clone Facility footprint disagreements without altering editor dimensions or legacy save indices.
- Audit 143 placeable and 78 reference-only records against the included 221-row source snapshot.
- Run regression checks in pull requests, keeping Pages deployment limited to main.
- Game mechanics, browser acceptance and asset rights remain unverified.

# Changelog
## 3.0 RC2
Pointer cancellation rollback, normalized imported objects, minimum fit scale, older browser hit-test compatibility, existing-base overlap regression. RC1 deployment succeeded.

## 3.0 RC1
Bounded undo history, import size guard, optimizer placement cache, gallery preset cache, localization fixes. 2.9 deployment succeeded. Release candidate, not stable.

## 2.9
UI localization layer, saved language preference, stable tab keys and deployment artifact polling. Partial translation; browser testing pending.

## 2.8
Import guards, keyboard undo/redo, optimizer input handling, automated syntax/catalog/optimizer checks. Browser tests pending.

## 2.7
Local gallery, four generated presets, thumbnails, save/load/delete custom templates. Browser testing pending.
## 2.6
Greedy expansion optimizer with budget, housing, preview and undo. Deployment succeeded; browser testing pending.

## 2.5
Economy calculator, estimated market prices, resource production and workforce. GitHub Pages deployment configured and user confirmed site opens.
## Earlier versions (reported in prior development chat)
2.4 military and radius visualization; 2.3 research and bonuses; 2.2 catalog and images; 2.1 editor improvements. Details require source verification.

## 3.0 RC3
Fix Research and Team routing using stable keys and direct rendering independent of translated labels. User reported placeholder panels in RC2. Browser retest required.


## 3.0 Beta status
All 12 user functional checks reported passing. Stable release remains blocked by game-data validation and asset rights review. See RELEASE_CHECKLIST.md.

## 3.1 RC1
Visual refresh: toolbar, catalog cards, statistics, minimap, keyboard focus and responsive panels. No editor logic changes. Browser visual verification pending.

## 3.1 RC2
Catalog rarity filter, multi-word search, global name/area sorting, result count and reset. Added Pages metadata propagation delay. Browser verification pending.

## 3.1 RC3
Building details panel for catalog selection and placed objects; dimensions, rarity, category and existing statistics. Multiple building types show a selection summary. No new game values inferred. Browser verification pending.

## 3.1 RC4
Group alignment, arrow-key movement, Shift+arrow movement by five cells, Ctrl+D duplication in four directions. Atomic collision and bounds validation, undo snapshots, geometry regression checks. Browser testing pending.

## 3.1 RC5
Persistent interface preferences: density, panel visibility, grid, minimap visibility, size and position. Reset defaults and bilingual settings. Preferences normalization tests added; browser verification pending.

## 3.1 BETA
Consolidated RC1–RC5. Fixed minimap navigation coordinates when CSS changes its size. RC5 automated checks and deployment succeeded. Final browser acceptance pending.

## 3.2 RC1
Expose Special and BlackMarket source records as reference-only entries; footprints not present in the saved module data. Existing placement indices unchanged. No guessed dimensions or bonuses.

## 3.2 RC3
Atomic layout validation with occupancy grid, 5 MiB file import limit, bilingual import errors, and regression tests for invalid layouts and legacy JSON.

## 3.2 RC4
Add Playwright Chromium smoke coverage for catalog search, canvas placement, undo/redo, save/reload, legacy import/export, invalid import and language persistence. Gate deployment on browser checks.

## 3.2 RC5
Extend Chromium smoke tests with selection, keyboard movement, rotation, duplication, deletion, preferences persistence/reset and custom gallery save/load/delete. RC5 CI and deployment passed.

## 3.2 BETA
Consolidate RC1–RC5: 78 reference-only records, source provenance and footprint warnings, atomic layout validation and 5 MiB import guard, Chromium regression coverage for editor, saves, language, construction, preferences and gallery. RC5 CI and deployment passed ([run](https://github.com/robloxza391-lgtm/mini-war-planner/actions/runs/48862188685)); beta CI and deployment pending. No new game values or save format changes.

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
- Localize editor controls, catalog categories and rarities, tooltips, dialogs and panel labels in Russian and English.
- Keep searches, inputs and open sections during language changes. Format derived values in the chosen locale.
- Keep the Calc summary visible after edits and hide the empty reference catalog.
- Preserve version 2 JSON, local templates and profiles, and all 221 catalog IDs.

## 3.2 RC13 — Clone Facility footprint
- Use a 10×10 editor footprint for Clone Facility based on a top-down placement-grid screenshot. Existing version 2 layouts retain catalog IDs, coordinates and rotations.
- Keep the Air Base footprint warning open.

## 3.2 RC13 — catalog and save compatibility
- Restore the Winter rarity for 14 entries using the bundled Wiki snapshot. Existing catalog IDs and footprints are preserved.
- Validate an imported profile before replacing the current layout. A rejected import leaves the layout, profile and undo history intact.
- Extend the Node regression suite to cover version 2 import/export, legacy local layouts, gallery templates and rejected profile imports.

## 3.2 RC13 — проверка сохранений и рабочий экран ПК

- Импорт принимает экспорт JSON версии 2 и прежние схемы без поля версии. Неподдерживаемая версия и неверные типы полей профиля отклоняются до обновления схемы, выделения, профиля или истории.
- Галерея показывает ошибку на карточке повреждённого шаблона. Такой шаблон можно удалить, соседние карточки доступны для загрузки.
- Верхняя панель компактнее, а сетка, мини-карта и радиусы собраны в меню «Вид». Сохранение, импорт, отмена и повтор доступны с панели. Фильтры и число результатов закреплены над компактным каталогом. Правая панель начинается с выделения и его действий.
- Поиск использует заранее подготовленный текст карточек на RU/EN. При выборе постройки обновляются кнопки размещения без пересоздания списка.
- Дополнен аудит каталога. Сохранены игровые значения, размеры, индексы и порядок записей. [Отчёт по данным](data-report.json)

## 3.2 RC14 — источники игровых данных

- В карточке Clone Facility приведены значения с игрового скриншота. Денежная сводка указывает источник цен, а экономика поясняет, какие данные Clone Facility нужно проверить.
- В карточках шести построек показаны расхождения размеров между редактором и архивом Wiki. Размеры каталога и совместимость сохранений сохранены.
- Добавлен реестр источников и статуса прав для 143 изображений. [Реестр](ASSET_RIGHTS.md)
- Карточки, область карты и панель постройки используют цвет и текстовые обозначения. Сборка GitHub Pages включает только файлы редактора.
- Добавлен фильтр размеров в каталоге. Он выделяет спорные и условные размеры и записи, где размер отсутствует в архиве Wiki.
- Добавлена проверка, которая заранее выявляет пересечения и выход за край карты при замене размера в старых схемах. Она использует валидатор редактора и оставляет файлы сохранений без изменений.
- В карточке спорной или условной постройки можно ввести размер и проверить его на открытой схеме. Форма показывает выход за край или координаты пересечения без изменения схемы.
- Кнопка «Показать на карте» наводит камеру на конфликт при проверке размера и выделяет предполагаемый контур постройки и клетку пересечения.

## 3.2 RC15 — Prototype Helipad

- Documented the difference between the 5×10 editor footprint and `11.5x10` in the bundled Wiki snapshot.
- Added legacy-save compatibility checks for a rotated Helipad at the map edge and a Helipad adjacent to another building.
- Preserved the editor footprint and catalog ID pending a measurement of the in-game placement grid.

## 3.2 RC16 — проверка размещения на ПК

- «Показать на карте» выделяет клетку за границей карты при проверке предложенного размера, учитывая поворот постройки.
- Перемещение карты средней кнопкой мыши сохраняет результат проверки и её подсветку.
- Оригинальные иллюстрации для 221 позиции отображаются в каталоге и карточках. Архивные изображения исключены из сборки GitHub Pages.
- Добавлен внешний справочник из 122 записей Mini War Grid Planner. Карточки позволяют сверять доступные параметры с RC16. Справочник показывает отдельные записи без точного совпадения с каталогом редактора.
- Клетки на карте подписаны полными названиями построек. Текст переносится и остаётся горизонтальным после поворота. При сильном отдалении тесные подписи скрываются до увеличения масштаба.
