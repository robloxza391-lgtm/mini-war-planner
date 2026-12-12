# Сверка каталога Mini War Planner с Mini War Grid Planner

Снимок источника проверен 12 декабря 2026 года. Сверка охватывает все 221 позиции RC16. Размеры в колонке Mini War Planner взяты из редактора. Цена, эффекты и остальные характеристики взяты из нашего каталога и его архива Wiki. У Clone Facility дополнительно учтено ранее зафиксированное игровое наблюдение. Новых игровых замеров в этом аудите не было. [Сторонний планировщик](https://miniwargridplanner.netlify.app/) · [Наш каталог](catalog.js) · [Известные ограничения](KNOWN_ISSUES.md)

## Итог

| Показатель | Количество |
|---|---:|
| Позиций в нашем каталоге | 221 |
| Встроенных записей на внешнем сайте | 122 |
| Точных совпадений по названию | 114 |
| Наших записей без точного совпадения | 107 |
| Внешних записей без точного совпадения | 8 |
| Совпавших записей с явно указанным внешним размером | 13 |
| Из них одинаковый порядок сторон | 8 |
| Из них те же стороны в другом порядке | 1 |
| Из них разные стороны | 4 |
| Совпавших записей с внешним размером по умолчанию | 101 |

Сопоставление учитывает регистр и точное имя, чтобы не объединять разные версии построек. Три вероятных варианта названия вынесены отдельно. Внешний планировщик подставляет **8×8**, если размера нет в данных. Это значение не сравнивается как замер. Совпадение 4×4 у трёх статуй также не подтверждает контур. На внешнем сайте можно менять числа и загружать локальные иконки. В сверку вошли только встроенные записи. Сайт служит вторичным источником без подтверждённых игровых замеров, поэтому каталог RC16 и формат сохранений не изменены.

## Что проверить в игре в первую очередь

1. **Размеры.** Снять полный контур Prototype Helipad, General Residence, Shopping Center, Builder Control и Clans Hub в режиме размещения сверху. Зафиксировать размер до и после поворота на 90°. Для Air Fortress проверить исходное направление сторон. Для Air Base повторный замер пока отложен. Любой подтверждённый новый размер прогнать через проверку границ и пересечений старых сохранений. [Команда проверки](README.md#проверка-нового-размера-постройки)
2. **Экономика.** Снять карточки покупки Corn Farm и Wood Plant. Записать базовое время стройки Oil Rig, Mega Drill, Prototype Facility и Supernova Accelerator. Секундные расхождения у ранних фабрик проверить по базовому времени, поскольку отсчёт на экране может начаться до первого кадра. Для Bank, Area 51 Lab, Quantum Core Generator и Supernova Accelerator записать прирост ресурса за несколько циклов с 0, 1 и полным числом обычных работников. Super Workers и бонусы учитывать отдельно.
3. **Clone Facility.** Повторить наблюдение цены и валюты в карточке покупки. Зафиксировать, какой ресурс копируется, сколько обычных и Super Workers назначено и на сколько меняется запас за цикл. Размер 10×10 уже измерен. Prototype Facility сверить отдельно.
4. **Жильё.** Проверить +12 или +13 у Helix Tower. Записать, что означают числа Super Workers на карточках шести зданий, и измерить изменение лимитов до и после размещения. Проверить редкость Alien Skyscraper и прибавку населения Anomaly Skyscraper.
5. **Статуи и мутации.** У Soldier Statue сравнить урон с бонусом и без него. Для Worker Statue, Worker Statue V2 и Manager Statue проверить интервал и выход отдельно. Повторить с двумя перекрывающимися зонами. Для радиуса поставить одинаковые фабрики так, чтобы у одной зона пересекала край, а центр оставался снаружи. Проверить радиус без исследования Statue Radius и с ним. У UFO Research Lab и Anomaly Laboratory измерить радиус и действие на несколько циклов, сверить условие события.
6. **Военные и способы получения.** У Border Tower, Sniper Tower и Laser Drone Hive отдельно записать число слотов, одновременно активных юнитов и число появившихся за цикл. У War Machine Facility сверить HP и Strength как разные поля. Проверить точные названия кейсов для Military Cloner V2 и Pentagon и способы получения Worker Statue V2 и Construction Yard.
7. **Внешние позиции.** Найти в игре восемь записей без точного совпадения. Для трёх возможных вариантов названия и похожих построек сверить карточку, контур и эффект перед объединением или добавлением.

Для доказательства сохранять дату или версию игры, название постройки и снимок карточки либо короткое видео. Для производства записывать запас до и после, число работников, активные бонусы и длительность замера.

## Размеры с явно указанными внешними значениями

| ID | Постройка | RC16 | Внешний размер | Статус |
|---:|---|---|---|---|
| 56 | The Manor | 8×8 | 8×8 | Совпадает |
| 82 | Anomaly Facility | 14×14 | 14×14 | Совпадает |
| 84 | Anomaly Helipad | 10×10 | 10×10 | Совпадает |
| 90 | Anomaly Skyscraper | 10×10 | 10×10 | Совпадает |
| 107 | Air Fortress | 20×13 | 13×20 | Стороны переставлены; проверить начальный поворот |
| 121 | Prototype Facility | 10×10 | 10×10 | Совпадает |
| 144 | Worker Statue | 4×4 | 4×4 | Совпадает с условным размером RC16 |
| 145 | Worker Statue V2 | 4×4 | 4×4 | Совпадает с условным размером RC16 |
| 150 | Manager Statue | 4×4 | 4×4 | Совпадает с условным размером RC16 |
| 184 | Clans Hub | 4×4 | 8×10 | Расхождение; внешний сайт ссылается на старый планировщик |
| 185 | General Residence | 4×4 | 13×17 | Расхождение; внешний сайт ссылается на старый планировщик |
| 186 | Shopping Center | 4×4 | 11×11 | Расхождение; внешний сайт ссылается на старый планировщик |
| 188 | Builder Control | 4×4 | 8×12 | Расхождение; внешний сайт ссылается на старый планировщик |

## Сопоставимые числовые поля

Длительности нормализованы до секунд, денежные суммы сверены в одинаковой валюте, выпуск сравнивается за 10 секунд. Числа отражают значения двух источников. Условия исходных замеров неизвестны.

| Постройка | Поле | RC16 | Внешний сайт | Что проверить |
|---|---|---|---|---|
| Coal Cave | Базовая стройка | 14s | 13s | Базовое время без ускорений. |
| Corn Farm | Цена | $250 | $150 | Карточка покупки: сумма и валюта. |
| Corn Farm | Базовая стройка | 10s | 8s | Базовое время без ускорений. |
| Tree Farm | Базовая стройка | 17s | 16s | Базовое время без ускорений. |
| Wheat Farm | Базовая стройка | 8s | 7s | Базовое время без ускорений. |
| Windmill | Базовая стройка | 20s | 19s | Базовое время без ускорений. |
| Carrot Farm | Базовая стройка | 22s | 21s | Базовое время без ускорений. |
| Library | Базовая стройка | 28s | 27s | Базовое время без ускорений. |
| Oil Rig | Базовая стройка | 5m | 30s | Базовое время без ускорений. |
| Wood Plant | Цена | $15,000 | $1 000 | Карточка покупки: сумма и валюта. |
| Bank | Выпуск за 10 с | 9 | 6 | Прирост ресурса за цикл при известном числе работников. |
| Helix Tower | Гражданские | +12 | 13 | Прирост лимита гражданских при открытии или размещении. |
| Area 51 Lab | Выпуск за 10 с | 24 | 30 | Прирост ресурса за цикл при известном числе работников. |
| Mega Drill | Базовая стройка | 3h | 1h | Базовое время без ускорений. |
| Prototype Facility | Базовая стройка | 24h | 72h | Базовое время без ускорений. |
| Quantum Core Generator | Выпуск за 10 с | 24 | 18 | Прирост ресурса за цикл при известном числе работников. |
| Supernova Accelerator | Базовая стройка | 96h | 72h | Базовое время без ускорений. |
| Supernova Accelerator | Выпуск за 10 с | 16 | 21 | Прирост ресурса за цикл при известном числе работников. |

## Механики, недостающие поля и различия в терминах

| Постройка или группа | RC16 и архив Wiki | Внешний сайт | Что проверить |
|---|---|---|---|
| Helix Tower, The Manor, Hotel, Giant Skyscraper, Double Turbo Tower, Grand Hotel | Числа обычных гражданских; отдельных значений Super Workers в карточках нет | Super Workers соответственно 3, 4, 5, 7, 10, 12 | Значение этих чисел и условие начисления, отдельно от обычных гражданских |
| Alien Skyscraper | Cosmic, Alien Case Chest Only | Alien, Alien Case | Точная редкость и название источника в актуальном интерфейсе |
| Anomaly Skyscraper | +55 гражданских | Число неизвестно | Реальный прирост лимита |
| Soldier Statue | +20% к урону военных юнитов | +10% к урону ближайших юнитов | Базовый и усиленный урон одного типа юнита, радиус и условие |
| Worker Statue, Worker Statue V2 | +10% и +20% к скорости работника; у V2 указаны награды KOTH | В карточках −10% и −20% ко времени производства; у V2 указан Raid Crate. Расчёт самого сайта умножает выпуск в час на 1,10 и 1,20 при отсутствии других бонусов | Снимать интервал и объём отдельно. Снижение времени на 10% даёт примерно +11,1% к частоте; снижение на 20% даёт +25%. Сверить источник V2 |
| Manager Statue | Радиус 15, скорость +25% | Радиус 15,5, скорость +25%; формула сайта округляет радиус вниз | Единицы и реальная граница действия |
| Покрытие и сложение | Модель RC16 показывает покрытие по центру цели и отдельные гипотетические сценарии | Проверяется пересечение зоны с краем цели, берётся максимальный бонус | Проверить границу для крупной фабрики и перекрытие двух статуй |
| Statue | +30% к скорости, +20% к атаке | Помечена как декор | Эффекты на карточке и в игре, точное имя экземпляра |
| UFO Research Lab, Anomaly Laboratory | Радиус 25 и сканирование каждые 60 с; для Anomaly Laboratory указан шанс +25% | Радиус 25 у обеих и возможность мутаций; условие Alien Event для UFO Research Lab | Совпадает числовой радиус. Нужны единицы, эффект, вероятность, интервал и условие события |
| Workshop, Storage Center | +1 строитель; автосбор, лимит 5 000 и радиус 10 | +1 строитель; автосбор с лимитом 5 000 | Эти свойства совпали. Из внешней записи радиус не следует |
| Construction Yard | Black Market, первые покупки за 300, 1 000 и 2 500 Gems | Nuclear Crate | Возможны разные пути получения; проверить карточку магазина и содержимое кейса |
| Border Tower, Sniper Tower, Laser Drone Hive | Слоты и/или выпуск за цикл | Краткие описания: один солдат, один снайпер, Laser Drone | Активные юниты, вместимость и выпуск за цикл сопоставлять раздельно |
| War Machine Facility | Strength 50 000 | HP 25 000 | Сверить разные характеристики; прямое числовое расхождение пока не установлено |
| Pentagon, Military Cloner V2 | Veteran Case Only; Elite Robot Boss Case Only | Veteran Crate; Elite Robot Case | Полное название кейса и источник получения. Case и Crate могут быть терминологическим отличием |
| Prototype Facility | 2 500 Gems, 4 обычных слота, 10 с, +50% на рабочего, требует Clone Facility V2 | 2 500 Gems, клонирует лучшую фабрику, выпуск не указан | Цена совпадает. Время стройки вынесено выше. Нужны условие открытия, единицы и выпуск за цикл |
| Clone Facility | Снимок игры: 100M за покупку, ×70 на рабочего, цикл 10 с, 4 обычных слота. Архив Wiki: 950 Gems, +27,5% на рабочего | Точной записи нет | Повторить измерение покупки и цикла. Prototype Facility и военные клонеры остаются отдельными записями |

Варианты названий ресурсов также сверены с нашим калькулятором: Carrot / Carrots, Diamond / Diamonds, Uranium Ore / Uran Ore, Stable Uranium / Stable Uran, Robo Heads / Robo Head и Anomaly Cores / Anomaly Core. Это варианты написания до проверки игровых названий. Группы событий на внешнем сайте, например Anomaly Event, не сравнивались с редкостью RC16.

## Восемь внешних записей без точного совпадения

| Внешнее название | Похожие записи у нас | Что проверить |
|---|---|---|
| Gamma Ray Accelerator | Gamma Ray Generator | Вероятный вариант имени. Оба описывают Gamma Ray и цену $50T. Сверить название, базовую стройку (120h и 72h) и выпуск (16 и 21 за 10 с) |
| Special Force | Special Forces, отдельно Special Forces Hangar | Вероятный вариант имени. Сравнить карточку и тип, слоты и число элитных пехотинцев |
| Curved Asphalt Road | Road Curve | Вероятный вариант имени. Сверить модель дороги и повороты |
| Crafting | Точного аналога не найдено | Проверить, является ли это размещаемым объектом. Источник указывает 8×9 со ссылкой на старый планировщик |
| Gold Beast Statue | Golden Pumpkin Boss Statue | Совпадение не подтверждено. Внешняя запись даёт 4×4, скорость +50%, радиус 20. У нашего объекта указаны урон и HP +40%, радиус 14 |
| Gem Deep Mine | Gem Mine | Совпадение не подтверждено. Снаружи 15×15 и 8 Gems за 15 минут; у Gem Mine в нашем архиве +4 за 30 минут. Сверить название, место покупки, размер и цикл |
| Anomaly Research Center | Anomaly Laboratory | На внешнем сайте есть обе записи. У Research Center указаны 6×6 и предварительный радиус 50. Проверить существование отдельного объекта, размер и эффект |
| Silver Beast Statue | Silver Pumpkin Boss Statue | Совпадение не подтверждено. Снаружи 4×4, скорость +30%, радиус 21; у нашего объекта указаны урон и HP +20%, радиус 14 |

## Полная сверка по 221 позиции RC16

Знак «≈» обозначает условный размер нашего каталога. Для отсутствующих внешних карточек проверку предлагается начать с названия и источника получения, а характеристики измерить по мере доступа к зданию. Текст в столбце внешнего сайта отражает его встроенные данные; знак «—» означает отсутствие поля или сведений.

| ID | Постройка и категория RC16 | Размер RC16 | Внешняя запись и явный размер | Ключевые данные RC16 | Данные внешнего сайта | Что проверить |
|---:|---|---|---|---|---|---|
| 0 | Barracks · Military | 8×8 | m1 · размер не задан | Cost: $750; Build Time: 18s; Military Slots: 2; Units Per Spawn: 2; Spawn Time: 10s | 2 Soldiers | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 1 | Border Tower · Military | 6×6 | m0 · размер не задан | Cost: $150; Build Time: 10s; Military Slots: 1; Units Per Spawn: 2; Spawn Time: 10s | 1 Soldier | Активные юниты, лимит слотов и число юнитов за один цикл считать отдельно. |
| 2 | Coal Cave · Factories | 8×8 | f2 · размер не задан | Cost: $500; Build Time: 14s; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $500; стройка 13s; ресурс Coal; выход 6/10 с | Сверить базовая стройка. |
| 3 | Corn Farm · Factories | 4×4 | f1 · размер не задан | Cost: $250; Build Time: 10s; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $150; стройка 8s; ресурс Corn; выход 6/10 с | Сверить цена, базовая стройка. |
| 4 | Farm House · Houses | 4×4 | h0 · размер не задан | Cost: $150; Build Time: 5s; Civilian Slots: +2 | $150; гражд. 2; редкость Common | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 5 | House · Houses | 6×4 | h2 · размер не задан | Cost: $700; Build Time: 16s; Civilian Slots: +4 | $700; гражд. 4; редкость Common | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 6 | Small House · Houses | 4×4 | h1 · размер не задан | Cost: $300; Build Time: 10s; Civilian Slots: +3 | $300; гражд. 3; редкость Common | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 7 | Tree Farm · Factories | 8×8 | f3 · размер не задан | Cost: $1,000; Build Time: 17s; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $1 000; стройка 16s; ресурс Wood; выход 6/10 с | Сверить базовая стройка. |
| 8 | Wheat Farm · Factories | 4×4 | f0 · размер не задан | Cost: $150; Build Time: 8s; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $150; стройка 7s; ресурс Wheat; выход 6/10 с | Сверить базовая стройка. |
| 9 | Windmill · Factories | 6×6 | f4 · размер не задан | Cost: $1,800; Build Time: 20s; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $1 800; стройка 19s; ресурс Flour; выход 6/10 с | Сверить базовая стройка. |
| 10 | Apartment Building · Houses | 8×6 | h4 · размер не задан | Cost: $7,500; Build Time: 28s; Civilian Slots: +6 | $7 500; гражд. 6; редкость Uncommon | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 11 | Carrot Farm · Factories | 4×4 | f5 · размер не задан | Cost: $6,500; Build Time: 22s; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $6 500; стройка 21s; ресурс Carrot; выход 6/10 с | Сверить базовая стройка. |
| 12 | Library · Factories | 8×8 | f6 · размер не задан | Cost: $9,000; Build Time: 28s; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $9 000; стройка 27s; ресурс Books; выход 6/10 с | Сверить базовая стройка. |
| 13 | Oil Rig · Factories | 6×6 | f7 · размер не задан | Cost: $13,000; Build Time: 5m; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $13 000; стройка 30s; ресурс Oil; выход 6/10 с | Сверить базовая стройка. |
| 14 | Sniper Tower · Military | 6×6 | m2 · размер не задан | Cost: $4,000; Build Time: 22s; Military Slots: 2; Units Per Spawn: 2; Spawn Time: 10s | 1 Sniper | Активные юниты, лимит слотов и число юнитов за один цикл считать отдельно. |
| 15 | Vehicle Base · Military | 8×8 | m3 · размер не задан | Cost: $8,000; Build Time: 28s; Military Slots: 2; Units Per Spawn: 2; Spawn Time: 10s | 2 Light Vehicles | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 16 | Villa · Houses | 8×8 | h3 · размер не задан | Cost: $3,000; Build Time: 22s; Civilian Slots: +5 | $3 000; гражд. 5; редкость Uncommon | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 17 | Wood Plant · Factories | 12×8 | f8 · размер не задан | Cost: $15,000; Build Time: 5m; Production: +20/10s (2.0/s); Civilian Slots: 2; Resources Per Grow: 10; Grow Time: 10s | $1 000; стройка 5m; ресурс Wood; выход 20/10 с; Listed $1,000 – low next to neighbours, verify | Сверить цена. |
| 18 | Cement Plant · Factories | 9×9 | f10 · размер не задан | Cost: $180,000; Build Time: 30m; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $180 000; стройка 30m; ресурс Cement; выход 6/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 19 | Elite Base · Military | 10×10 | Нет точной записи | Cost: 50 Gems; Build Time: 1h; Military Slots: 3; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 20 | Helipad · Military | 9×9 | m5 · размер не задан | Cost: $140,000; Build Time: 15m; Military Slots: 3; Units Per Spawn: 2; Spawn Time: 10s | 2 Heavy + 1 Light Heli | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 21 | Iron Cave · Factories | 8×8 | f9 · размер не задан | Cost: $80,000; Build Time: 20m; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $80 000; стройка 20m; ресурс Iron; выход 6/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 22 | Modern Block · Houses | 8×6 | h5 · размер не задан | Cost: $40,000; Build Time: 10m; Civilian Slots: +8 | $40 000; гражд. 8; редкость Rare | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 23 | Tank Base · Military | 9×9 | m4 · размер не задан | Cost: $25,000; Build Time: 5m; Military Slots: 2; Units Per Spawn: 2; Spawn Time: 10s | 2 Tanks | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 24 | Bank · Factories | 12×12 | f12 · размер не задан | Cost: $1,000,000; Build Time: 1h; Production: +9/10s (0.9/s); Civilian Slots: 3; Resources Per Grow: 3; Grow Time: 10s | $1 000 000; стройка 1h; ресурс Coin Bag; выход 6/10 с | Сверить выпуск за 10 с. |
| 25 | Communication Center · Military | 12×12 | Нет точной записи | Cost: Crafting Only; Build Time: 48h; Cooldown: 600s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 26 | Drone Facility · Military | 14×14 | m9 · размер не задан | Cost: $1,500,000; Build Time: 1h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 12s | Drones | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 27 | Gold Cave · Factories | 8×8 | f11 · размер не задан | Cost: $450,000; Build Time: 45m; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $450 000; стройка 45m; ресурс Gold; выход 6/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 28 | Hangar · Military | 12×12 | m8 · размер не задан | Cost: $1,200,000; Build Time: 40m; Military Slots: 3; Units Per Spawn: 2; Spawn Time: 10s | 3 Fighter Jets | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 29 | Missile Hangar · Military | 9×9 | m7 · размер не задан | Cost: $600,000; Build Time: 30m; Military Slots: 3; Units Per Spawn: 2; Spawn Time: 10s | 2 Rocket Trucks + 1 Rocket Unit | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 30 | Skyscraper · Houses | 8×8 | h6 · размер не задан | Cost: $400,000; Build Time: 20m; Civilian Slots: +10 | $400 000; гражд. 10; редкость Epic | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 31 | Special Forces · Military | 9×9 | Возможное имя: Special Force | Cost: $300,000; Build Time: 20m; Military Slots: 3; Units Per Spawn: 2; Spawn Time: 10s | 4 elite infantry | Сверить идентичность по карточке и контуру; см. таблицу внешних записей. |
| 32 | Special Forces Hangar · Military | 18×12 | Нет точной записи | Cost: 150 Gems; Build Time: 4h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 33 | Advanced Heli Pad · Military | 18×18 | Нет точной записи | Cost: 600 Gems; Build Time: 6h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 34 | Big Hangar · Military | 12×12 | m10 · размер не задан | Cost: $3,000,000; Build Time: 1h; Military Slots: 4; Units Per Spawn: 2; Spawn Time: 10s | 4 Fighter Jets | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 35 | Big Tank Base · Military | 9×9 | m11 · размер не задан | Cost: $2,400,000; Build Time: 50m; Military Slots: 4; Units Per Spawn: 2; Spawn Time: 10s | 4 Modern Tanks | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 36 | Camo Tank Base · Military | 14×14 | Нет точной записи | Cost: 750 Gems; Build Time: 2h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 37 | Commander Headquarters · Military | 18×13 | Нет точной записи | Cost: 1,000 Gems; Build Time: 12h; Military Slots: 1; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 38 | Diamond Cave · Factories | 8×8 | f14 · размер не задан | Cost: $7,500,000; Build Time: 1h 30m; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $7 500 000; стройка 1h30m; ресурс Diamond; выход 6/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 39 | Helix Tower · Houses | 8×8 | h7 · размер не задан | Cost: $2,500,000; Build Time: 45m; Civilian Slots: +12 | $2 500 000; гражд. 13; Super 3; редкость Legendary | Сверить гражданские. |
| 40 | Military Hospital · Military | 10×10 | m13 · размер не задан | Cost: $7,500,000; Build Time: 18m; Military Slots: 1; Units Per Spawn: 1; Spawn Time: 10s | Ambulance | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 41 | Missile Launcher · Military | 9×9 | m12 · размер не задан | Cost: $4,500,000; Build Time: 1h; Cooldown: 90s | Missile system | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 42 | Prototype Barracks · Military | 11×10 | m14 · размер не задан | Cost: Invasion Case Only; Build Time: 6h; Military Slots: 3; Units Per Spawn: 2; Spawn Time: 10s | Invasion Case | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 43 | Research Lab · Factories | 9×9 | f13 · размер не задан | Cost: $5,000,000; Build Time: 1h 15m; Production: +6/10s (0.6/s); Civilian Slots: 2; Resources Per Grow: 3; Grow Time: 10s | $5 000 000; стройка 1h15m; ресурс Research; выход 6/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 44 | Rocket Pad · Military | 10×10 | Нет точной записи | Cost: 400 Gems; Build Time: 1h; Cooldown: 90s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 45 | Shield Generator · Military | 8×8 | Нет точной записи | Cost: Crafting Only; Build Time: 24h; Cooldown: 300s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 46 | Air Base · Military | 17×13 | m17 · размер не задан | Cost: $50,000,000; Build Time: 1.5h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | 2 Black Hawks | Вопрос размера уже открыт; повторный замер отложен. |
| 47 | Artillery Depot · Military | 10×10 | m18 · размер не задан | Cost: $250,000,000; Build Time: 2h 3m 20s; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | 2 Rocket Tanks | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 48 | Bio Rocket · Military | 12×12 | m15 · размер не задан | Cost: $8,000,000; Build Time: 1.5h; Cooldown: 120s | Rocket every 120s | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 49 | Clone Facility · Factories | 10×10 | Нет точной записи | Cost: 950 Gems; Build Time: 6h; Civilian Slots: 4; Grow Time: 10s; Clone Rate: +27.5% per civilian | — | Цена и валюта покупки, единица ×70, выбранный ресурс, обычные и Super Workers; размер 10×10 уже измерен. |
| 50 | Data Center · Factories | 12×12 | f17 · размер не задан | Cost: $50,000,000; Build Time: 3h; Production: +16/10s (1.6/s); Civilian Slots: 4; Resources Per Grow: 4; Grow Time: 10s | $50 000 000; стройка 3h; ресурс Data Cube; выход 16/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 51 | General's Base · Military | 9×9 | m16 · размер не задан | Cost: $10,000,000; Build Time: 1.5h; Military Slots: 5; Units Per Spawn: 2; Spawn Time: 10s | 5 B2 Bombers | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 52 | Hotel · Houses | 14×14 | h9 · размер не задан | Cost: $50,000,000; Build Time: 6h; Civilian Slots: +20 | $50 000 000; гражд. 20; Super 5; редкость Mythic | Подтвердить отдельное значение Super Workers. |
| 53 | Laser Drone Hive · Military | 14×10 | m19 · размер не задан | Cost: $1,000,000,000; Build Time: 6h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 14s | Laser Drone | Проверить фактическое число активных дронов и выпуск за цикл. |
| 54 | Nuclear Reactor · Factories | 13×13 | f16 · размер не задан | Cost: $20,000,000; Build Time: 3h; Production: +12/10s (1.2/s); Civilian Slots: 4; Resources Per Grow: 3; Grow Time: 10s | $20 000 000; стройка 3h; ресурс Stable Uranium; выход 12/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 55 | Prototype Helipad · Military | 5×10 | m20 · размер не задан | Cost: Invasion Case Only; Build Time: 12h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 12s | Invasion Case | Контур в клетках, направление до и после поворота, карточка источника получения. |
| 56 | The Manor · Houses | 8×8 | h8 · 8×8 | Cost: $10,000,000; Build Time: 1h; Civilian Slots: +14 | $10 000 000; гражд. 14; Super 4; редкость Mythic | Подтвердить отдельное значение Super Workers. |
| 57 | Uranium Cave · Factories | 8×8 | f15 · размер не задан | Cost: $10,000,000; Build Time: 2h; Production: +15/10s (1.5/s); Civilian Slots: 5; Resources Per Grow: 3; Grow Time: 10s | $10 000 000; стройка 2h; ресурс Uranium Ore; выход 15/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 58 | Antimatter Reactor · Factories | 10×10 | f20 · размер не задан | Cost: $50,000,000,000; Build Time: 48h; Production: +16/10s (1.6/s); Civilian Slots: 4; Resources Per Grow: 4; Grow Time: 10s | $50 000 000 000; стройка 48h; ресурс Antimatter; выход 16/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 59 | Area 51 Lab · Factories | 16×16 | f19 · размер не задан | Cost: $7,500,000,000; Build Time: 48h; Production: +24/10s (2.4/s); Civilian Slots: 6; Resources Per Grow: 4; Grow Time: 10s | $7 500 000 000; стройка 48h; ресурс Alien Essence; выход 30/10 с | Сверить выпуск за 10 с. |
| 60 | Blackhole Generator · Factories | 12×12 | f18 · размер не задан | Cost: $1,000,000,000; Build Time: 24h; Production: +48/10s (4.8/s); Civilian Slots: 6; Resources Per Grow: 8; Grow Time: 10s | $1 000 000 000; стройка 24h; ресурс Dark Matter; выход 48/10 с | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 61 | Clone Facility V2 · Factories | 10×10 | Нет точной записи | Cost: 1,200 Gems; Build Time: 6h; Civilian Slots: 4; Grow Time: 10s; Clone Rate: +35% per civilian | — | Отдельная карточка покупки и цикл клонирования; не объединять с Prototype Facility. |
| 62 | Double Turbo Tower · Houses | 17×12 | h11 · размер не задан | Cost: $25,000,000,000; Build Time: 48h; Civilian Slots: +55 | $25 000 000 000; гражд. 55; Super 10; редкость Secret | Подтвердить отдельное значение Super Workers. |
| 63 | Giant Skyscraper · Houses | 14×14 | h10 · размер не задан | Cost: $1,000,000,000; Build Time: 24h; Civilian Slots: +30 | $1 000 000 000; гражд. 30; Super 7; редкость Secret | Подтвердить отдельное значение Super Workers. |
| 64 | Mech Station · Military | 12×12 | m22 · размер не задан | Cost: $25,000,000,000; Build Time: 48h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | 2 Mechs | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 65 | Mega Drill · Factories | 9×9 | f25 · размер не задан | Cost: Veteran Case Only; Build Time: 3h; Production: +256/10s (25.6/s); Civilian Slots: 8; Resources Per Grow: 32; Grow Time: 10s | стройка 1h; ресурс Oil; выход 256/10 с; Veteran Crate (daily/Robux) | Сверить базовая стройка. |
| 66 | Military Cloner · Military | 22×15 | m26 · размер не задан | Cost: Classified Case Only; Build Time: 12h; Military Slots: 5; Units Per Spawn: 5; Spawn Time: 10s | Classified Crate | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 67 | Pentagon · Military | 15×15 | m24 · размер не задан | Cost: Veteran Case Only; Build Time: 1.5h; Military Slots: 3; Units Per Spawn: 1; Spawn Time: 10s | Veteran Crate | Название и содержимое кейса. |
| 68 | Prototype Citadel · Military | 5×11 | m27 · размер не задан | Cost: Invasion Case Only; Build Time: 24h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 12s | Invasion Case | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 69 | Robo Lab · Factories | 12×10 | f26 · размер не задан | Cost: Prototype Case Only; Build Time: 6h; Production: +9/10s (0.9/s); Civilian Slots: 3; Resources Per Grow: 3; Grow Time: 10s | стройка 6h; ресурс Robo Heads; выход 9/10 с; Prototype Crate | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 70 | Rocket Bunker · Military | 12×12 | m21 · размер не задан | Cost: $5,000,000,000; Build Time: 24h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | 2 Elite Artillery | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 71 | Sci-Fi Tank Hangar · Military | 10×10 | m25 · размер не задан | Cost: Prototype Case Only; Build Time: 48h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | Prototype Crate | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 72 | Spider Base · Military | 18×12 | m23 · размер не задан | Cost: $75,000,000,000; Build Time: 72h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | 2 Spider Mechs | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 73 | Alien Communication Center · Military | 8×8 | Нет точной записи | Cost: Alien Case Chest Only; Build Time: 24h; Cooldown: 600s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 74 | Alien Construction Yard · Military | 12×12 | Нет точной записи | Cost: Alien Case Chest Only; Build Time: 12h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 75 | Alien Garrison · Military | 8×8 | Нет точной записи | Cost: 100 Alien Cores; Build Time: 3h; Military Slots: 3; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 76 | Alien Hangar · Military | 12×14 | Нет точной записи | Cost: 1,000 Alien Cores; Build Time: 6h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 77 | Alien Hive · Military | 18×18 | Нет точной записи | Cost: 75,000 Alien Cores; Build Time: 30h; Military Slots: 1; Units Per Spawn: 1; Spawn Time: 600s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 78 | Alien Skyscraper · Houses | 12×12 | h13 · размер не задан | Cost: Alien Case Chest Only; Build Time: 60h; Civilian Slots: +60 | гражд. 60; редкость Alien; Alien Case only (event) | Точная редкость в карточке, название кейса. |
| 79 | Alien Starport · Military | 8×8 | Нет точной записи | Cost: 4,000 Alien Cores; Build Time: 12h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 80 | Planet Destroyer · Military | 8×19 | Нет точной записи | Cost: 40,000 Alien Cores; Build Time: 24h; Cooldown: 180s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 81 | Anomaly Communication Center · Military | 10×8 | m45 · размер не задан | Cost: $2,500,000,000; Build Time: 48h; Cooldown: 600s | Anomaly reinforcements | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 82 | Anomaly Facility · Factories | 14×14 | f24 · 14×14 | Cost: $100,000,000,000,000; Build Time: 120h; Production: +32/10s (3.2/s); Civilian Slots: 4; Resources Per Grow: 8; Grow Time: 10s | $100 000 000 000 000; стройка 120h; ресурс Anomaly Cores; выход 32/10 с | Явные размеры совпали; подтвердить по игре при следующем замере. |
| 83 | Anomaly Garrison · Military | 8×8 | Нет точной записи | Cost: 250 Anomaly Essence; Build Time: 30m; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 84 | Anomaly Helipad · Military | 10×10 | n2 · 10×10 | Cost: 25,000 Anomaly Essence; Build Time: 24h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | Anomaly Helicopters | Явные размеры совпали; подтвердить по игре при следующем замере. |
| 85 | Anomaly Mech Titan Factory · Military | 14×10 | Нет точной записи | Cost: 750,000 Anomaly Essence; Build Time: 48h; Military Slots: 0 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 86 | Anomaly Orbital Cannon · Military | 10×10 | Нет точной записи | Cost: 175,000 Anomaly Essence; Build Time: 36h; Military Slots: 0 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 87 | Anomaly Reinforcements Hub · Military | 6×6 | Нет точной записи | Cost: $2,500,000,000; Build Time: 48h; Cooldown: 600s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 88 | Anomaly Rocket Hangar · Military | 4×4 | Нет точной записи | Cost: 250,000 Anomaly Essence; Build Time: 36h; Military Slots: 2; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 89 | Anomaly Rocket Launcher · Military | 12×12 | Нет точной записи | Cost: 7,500 Anomaly Essence; Build Time: 3h; Military Slots: 0 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 90 | Anomaly Skyscraper · Houses | 10×10 | n1 · 10×10 | Cost: 12,500 Anomaly Essence; Build Time: 6h; Civilian Slots: +55 | Civilians unknown | Прибавка обычных гражданских, отдельно Super Workers. |
| 91 | Anomaly Tank Hangar · Military | 10×10 | Нет точной записи | Cost: 1,500 Anomaly Essence; Build Time: 1h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 92 | Anomaly Titan Carrier Hangar · Military | 12×12 | Нет точной записи | Cost: $50,000,000,000; Build Time: 48h; Military Slots: 2; Units Per Spawn: 1 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 93 | Apocalypse Construction Yard · Military | 12×12 | Нет точной записи | Cost: $100,000,000; Build Time: 43,200s (12 hours) | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 94 | Apocalypse Mega Cannon Hangar · Military | 4×4 | Нет точной записи | Cost: $10,000,000,000; Build Time: 172,800s (2 days); Military Slots: TBD; Spawn Time: 600s (10 min) | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 95 | Apocalypse Reinforcements Center · Military | 4×4 | Нет точной записи | Cost: $5,000,000,000; Build Time: 172,800s (2 days) | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 96 | Armaggedon Mortar · Military | 16×16 | Нет точной записи | Cost: $50,000,000,000; Build Time: 48h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 97 | Elite Anomaly Hangar · Military | 10×8 | Нет точной записи | Cost: 20,000 Anomaly Essence; Build Time: 12h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 98 | Fusion Generator · Factories | 4×4 | Нет точной записи | Cost: $1,000,000,000,000,000; Build Time: 518,400s (6 days); Production: Fusion Core ($843,750 each); Civilian Slots: 4; Resources Per Grow: 8; Grow Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 99 | Fusion Tank Hangar · Military | 16×12 | Нет точной записи | Cost: $100,000,000,000,000; Build Time: 432,000s (5 days); Military Slots: 2; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 100 | Halloween Spider Base · Military | 4×4 | Нет точной записи | Cost: 2,500,000 Anomaly Essence; Build Time: 48h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 101 | Plane Carrier Hangar · Military | 16×16 | Нет точной записи | Cost: $3,000,000,000; Build Time: 48h; Spawn Time: 300s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 102 | Pumpkin Boss Facility · Military | 4×4 | Нет точной записи | Cost: Null Chest Only; Build Time: 48h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 103 | Super Tank Hangar · Military | 4×4 | Нет точной записи | Cost: 90,000 Anomaly Essence; Build Time: 24h; Military Slots: 2; Spawn Time: 10s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 104 | Teleport Center · Military | 16×7 | m44 · размер не задан | Cost: 1,500 Gems; Build Time: 30m | Teleports an army | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 105 | Void Colossus Facility · Military | 12×12 | m42 · размер не задан | Cost: $5,000,000; Build Time: 30h | Military Mech | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 106 | War Machine Facility · Military | 18×11 | m43 · размер не задан | Cost: $5,000,000,000,000; Build Time: 96h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | 25,000 HP | Уточнить, к чему относится HP 25 000, отдельно от Strength. |
| 107 | Air Fortress · Military | 20×13 | m28 · 13×20 | Cost: $150,000,000,000; Build Time: 72h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | 2 Night Captors | Ориентация при первом размещении и после поворота. |
| 108 | Aircraft Communication Center · Military | 14×14 | m40 · размер не задан | Cost: Battlepass Only; Build Time: 48h; Cooldown: 600s | Battlepass | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 109 | Drone Carrier Hangar · Military | 22×15 | m37 · размер не задан | Cost: Chaos Chest Only; Build Time: 48h | Chaos Chest | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 110 | Drone Communication Center · Military | 14×10 | m39 · размер не задан | Cost: Battlepass Only; Build Time: 48h; Cooldown: 600s | Battlepass | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 111 | Drone Control Center · Military | 14×14 | m38 · размер не задан | Cost: Chaos Chest Only; Build Time: 30h; Cooldown: 240s | Chaos Chest | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 112 | EMP Cannon · Military | 9×9 | Нет точной записи | Cost: 1,500 Gems; Build Time: 30m; Cooldown: 180s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 113 | Gamma Ray Generator · Factories | 16×16 | Возможное имя: Gamma Ray Accelerator | Cost: $50,000,000,000,000; Build Time: 120h; Production: +16/10s (1.6/s); Civilian Slots: 4; Resources Per Grow: 4; Grow Time: 10s | $50 000 000 000 000; стройка 72h; ресурс Gamma Ray; выход 21/10 с | Сверить идентичность по карточке и контуру; см. таблицу внешних записей. |
| 114 | Grand Hotel · Houses | 20×15 | h12 · размер не задан | Cost: $125,000,000,000; Build Time: 72h; Civilian Slots: +75 | $125 000 000 000; гражд. 75; Super 12; редкость Divine | Подтвердить отдельное значение Super Workers. |
| 115 | Military Cloner V2 · Military | 14×10 | m41 · размер не задан | Cost: Elite Robot Boss Case Only; Build Time: 48h; Military Slots: 3; Units Per Spawn: 3; Spawn Time: 10s | Elite Robot Case | Полное название кейса в игре. |
| 116 | Nuclear Warhead · Military | 16×16 | m31 · размер не задан | Cost: Nuclear Case Only; Build Time: 1h; Cooldown: 120s | Nuclear Case | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 117 | Nuke Cannon · Military | 16×16 | m34 · размер не задан | Cost: Doomsday Chest Only; Build Time: 36h; Cooldown: 180s | Doomsday Chest | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 118 | Orbital Strike · Military | 22×16 | Нет точной записи | Cost: Classified Case Only; Build Time: 24h; Cooldown: 210s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 119 | Plasma Hangar · Military | 16×16 | m30 · размер не задан | Cost: $500,000,000,000; Build Time: 96h; Military Slots: 2; Units Per Spawn: 1; Spawn Time: 10s | — | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 120 | Plasma Rocket · Military | 12×12 | m29 · размер не задан | Cost: $250,000,000,000; Build Time: 72h; Cooldown: 90s | Rocket every 90s | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 121 | Prototype Facility · Factories | 10×10 | f27 · 10×10 | Cost: 2,500 Gems; Build Time: 24h; Civilian Slots: 4; Grow Time: 10s; Clone Rate: +50% per civilian | 2,500 Gems; стройка 72h; Clones best factory; output unknown | Базовое время строительства, условие открытия и один цикл клонирования. |
| 122 | Quantum Core Generator · Factories | 10×10 | f21 · размер не задан | Cost: $250,000,000,000; Build Time: 72h; Production: +24/10s (2.4/s); Civilian Slots: 6; Resources Per Grow: 4; Grow Time: 10s | $250 000 000 000; стройка 72h; ресурс Quantum Core; выход 18/10 с | Сверить выпуск за 10 с. |
| 123 | Siege Artillery · Military | 16×18 | m33 · размер не задан | Cost: Titan Case Only; Build Time: 30h; Cooldown: 270s | Titan Case | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 124 | Supernova Accelerator · Factories | 18×18 | f22 · размер не задан | Cost: $1,000,000,000,000; Build Time: 96h; Production: +16/10s (1.6/s); Civilian Slots: 4; Resources Per Grow: 4; Grow Time: 10s | $1 000 000 000 000; стройка 72h; ресурс Supernova Charge; выход 21/10 с | Сверить базовая стройка, выпуск за 10 с. |
| 125 | Tank Carrier Hangar · Military | 21×21 | m35 · размер не задан | Cost: Doomsday Chest Only; Build Time: 48h; Military Slots: 2; Units Per Spawn: 1 | Doomsday Chest | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 126 | Titan Assembly · Military | 15×15 | m32 · размер не задан | Cost: Titan Case Only; Build Time: 30h | Titan Case | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 127 | Titan Construction Yard · Military | 12×12 | Нет точной записи | Cost: 1,000 Gems; Build Time: 24h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 128 | Titan Replicator · Military | 14×10 | m36 · размер не задан | Cost: Chaos Chest Only; Build Time: 48h; Military Slots: 3; Units Per Spawn: 3; Spawn Time: 10s | Chaos Chest | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 129 | Arctic Carrier Hangar · Winter | 4×4 | Нет точной записи | Cost: 1,000,000; Build Time: 2d | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 130 | Arctic Mech Factory · Winter | 16×12 | Нет точной записи | Cost: 1,000,000; Build Time: 1d 12h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 131 | Arctic Rocket Base · Winter | 4×4 | Нет точной записи | Cost: 1,000,000; Build Time: 1d | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 132 | Nuclear Mech Yard · Winter | 4×4 | Нет точной записи | Cost: 5,000,000; Build Time: 2d | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 133 | Polar Spider Base · Winter | 4×4 | Нет точной записи | Cost: 5,000,000; Build Time: 3d | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 134 | Siege Titan Cannon · Winter | 4×4 | Нет точной записи | Cost: 1,000,000; Build Time: 2d | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 135 | Winter Artillery Depot · Winter | 4×4 | Нет точной записи | Cost: 750,000; Build Time: 30m | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 136 | Winter Garrison · Winter | 4×4 | Нет точной записи | Cost: 250,000; Build Time: 5m | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 137 | Winter Heavy Airfield · Winter | 4×4 | Нет точной записи | Cost: 350,000; Build Time: 9h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 138 | Winter Heavy Hangar · Winter | 4×4 | Нет точной записи | Cost: 1,000,000; Build Time: 6h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 139 | Winter Heavy Helipad · Winter | 4×4 | Нет точной записи | Cost: 1,000,000; Build Time: 12h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 140 | Winter Jet Hangar · Winter | 4×4 | Нет точной записи | Cost: 1,000,000; Build Time: 3h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 141 | Winter Scooter Hangar · Winter | 4×4 | Нет точной записи | Cost: 500,000; Build Time: 15m | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 142 | Winter Small Hangar · Winter | 4×4 | Нет точной записи | Cost: 500,000; Build Time: 1h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 143 | Soldier Statue · Statues | ≈4×4 | x2 · размер не задан | Cost: $100,000; Build Time: 8m; Effect: +20% Military Unit Damage; Radius: 15 | +10% unit damage nearby | Урон одного и того же юнита со статуей и без неё, условия покрытия. |
| 144 | Worker Statue · Statues | ≈4×4 | x3 · 4×4 | Cost: $100,000; Build Time: 8m; Effect: +10% Worker Speed; Radius: 10 | радиус 10; -10% production time nearby | Интервал и выпуск с одной статуей и без неё, граница покрытия. |
| 145 | Worker Statue V2 · Statues | ≈4×4 | x4 · 4×4 | Cost: KOTH Rewards Only; Build Time: 8m; Effect: +20% Worker Speed; Radius: 20 | радиус 20; -20% production time nearby (Raid Crate) | Интервал и выпуск, граница покрытия и актуальный способ получения. |
| 146 | Tank Statue · Statues | ≈4×4 | Нет точной записи | Cost: $50,000,000; Build Time: 1,800s (30m); Radius: 15 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 147 | Helicopter Statue · Statues | ≈4×4 | Нет точной записи | Cost: $50,000,000; Build Time: 1,800s (30m); Radius: 15 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 148 | Saluting Statue · Statues | ≈4×4 | x20 · размер не задан | — | Decoration | Сверить точное имя и наличие эффекта; карточка архива пуста. |
| 149 | Statue · Statues | ≈4×4 | x21 · размер не задан | Cost: $20,000; Build Time: Instant; Worker Speed Boost: +30%; Attack Boost: +20% | Decoration | Есть ли у объекта бонусы. Сверить точное имя и внешний вид. |
| 150 | Manager Statue · Statues | ≈4×4 | n5 · 4×4 | Cost: $25,000,000; Build Time: 3,600s (1h); Radius: 15; Worker Speed Boost: +25% | радиус 15.5; +25% speed | Клетка на границе радиуса и длительность цикла. |
| 151 | Minigun Statue · Statues | ≈4×4 | Нет точной записи | Cost: $250,000; Build Time: 480s (8m); Radius: 15; Damage & HP Boost: +35% / +35% | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 152 | Super Worker Statue · Statues | ≈4×4 | Нет точной записи | — | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 153 | Halloween Statue · Statues | ≈4×4 | Нет точной записи | Cost: Pumpkin Hunt Reward; Build Time: 7,200s (2h); Radius: 20 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 154 | Silver Halloween Statue · Statues | ≈4×4 | Нет точной записи | Cost: Pumpkin Hunt Reward; Build Time: 14,400s (4h); Radius: 20 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 155 | Golden Halloween Statue · Statues | ≈4×4 | Нет точной записи | Cost: Pumpkin Hunt Reward; Build Time: 28,800s (8h); Radius: 20 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 156 | Silver Pumpkin Boss Statue · Statues | ≈4×4 | Нет точной записи | Cost: Event Reward; Build Time: 14,400s (4h); Radius: 14; Damage & HP Boost: +20% / +20% | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 157 | Golden Pumpkin Boss Statue · Statues | ≈4×4 | Нет точной записи | Cost: Event Reward; Build Time: 28,800s (8h); Radius: 14; Damage & HP Boost: +40% / +40% | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 158 | Alien Statue · Statues | ≈4×4 | Нет точной записи | Cost: 250 Alien Cores; Build Time: 7,200s (2h); Radius: 40 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 159 | Statue Of Snow · Statues | ≈4×4 | Нет точной записи | Cost: Advent Calendar Day 6 Reward; Radius: 20 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 160 | Player Statue · Statues | ≈4×4 | Нет точной записи | Cost: 100 Gems; Build Time: Instant; Effect: Custom Player Statue | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 161 | Grass · Special | ≈4×4 | x8 · размер не задан | Cost: $200; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 162 | Road · Special | ≈4×4 | x9 · размер не задан | Cost: $300; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 163 | Rocks · Special | ≈4×4 | x10 · размер не задан | Cost: $400; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 164 | Striped Road · Special | ≈4×4 | x11 · размер не задан | Cost: $500; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 165 | Sidewalk · Special | ≈4×4 | Нет точной записи | Cost: $600; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 166 | Road Curve · Special | ≈4×4 | Возможное имя: Curved Asphalt Road | Cost: $750; Build Time: Instant | Decoration | Сверить идентичность по карточке и контуру; см. таблицу внешних записей. |
| 167 | Water · Special | ≈4×4 | Нет точной записи | Cost: $900; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 168 | Street Lamp · Special | ≈4×4 | x13 · размер не задан | Cost: $1,000; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 169 | Pine Tree · Special | ≈4×4 | x14 · размер не задан | Cost: $1,300; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 170 | Lamp · Special | ≈4×4 | x15 · размер не задан | Cost: $1,700; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 171 | Wall · Special | ≈4×4 | Нет точной записи | Cost: $2,000; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 172 | Tree · Special | ≈4×4 | x16 · размер не задан | Cost: $2,500; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 173 | Workshop · Special | ≈4×4 | x0 · размер не задан | Cost: $10,000; Build Time: 15s; Civilian Slots: 1; Effect: +1 Builder | +1 builder | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 174 | Storage Center · Special | ≈4×4 | x1 · размер не задан | Cost: $50,000; Build Time: 3m; Effect: Auto-collects nearby production; Radius: 10 | Auto-collects nearby factories (5,000 cap) | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 175 | Car · Special | ≈4×4 | Нет точной записи | Cost: $3,000; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 176 | Flowers · Special | ≈4×4 | x17 · размер не задан | Cost: $4,000; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 177 | Empty Parking · Special | ≈4×4 | Нет точной записи | Cost: $5,000; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 178 | Full Parking · Special | ≈4×4 | Нет точной записи | Cost: $5,000; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 179 | Bench · Special | ≈4×4 | x18 · размер не задан | Cost: $6,000; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 180 | Traffic Lights · Special | ≈4×4 | Нет точной записи | Cost: $7,500; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 181 | Fountain · Special | ≈4×4 | x19 · размер не задан | Cost: $10,000; Build Time: Instant | Decoration | Внешний источник не подтверждает размеры. При необходимости измерить контур. |
| 182 | Cross Intersection · Special | ≈4×4 | Нет точной записи | Cost: $15,000; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 183 | T-Intersection · Special | ≈4×4 | Нет точной записи | Cost: $17,500; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 184 | Clans Hub · Special | ≈4×4 | s4 · 8×10 | Cost: $250,000; Build Time: 1h | From old planner | Замер 8×10 по контуру и направление; затем проверка старых схем. |
| 185 | General Residence · Special | ≈4×4 | s0 · 13×17 | Cost: $1,000,000; Build Time: 30m | From old planner | Замер 13×17 по контуру; затем проверка пересечений в старых схемах. |
| 186 | Shopping Center · Special | ≈4×4 | s2 · 11×11 | Cost: $5,000,000; Build Time: 30m | From old planner | Замер 11×11 по контуру; затем проверка пересечений в старых схемах. |
| 187 | Roundabout · Special | ≈4×4 | Нет точной записи | Cost: $25,000; Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 188 | Builder Control · Special | ≈4×4 | s3 · 8×12 | Cost: $25,000,000; Build Time: 24h | From old planner | Замер 8×12 по контуру и направление; затем проверка старых схем. |
| 189 | Command Center · Special | ≈4×4 | Нет точной записи | Cost: $10,000,000; Build Time: 24h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 190 | Drone Research Station · Special | ≈4×4 | Нет точной записи | Cost: $500,000,000; Build Time: 12h; Radius: 25; Scan Interval: 60s | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 191 | Drone Hub · Special | ≈4×4 | Нет точной записи | Cost: Battlepass Only; Build Time: 6h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 192 | Colossus Workshop · Special | ≈4×4 | Нет точной записи | Cost: Void Crate Only; Build Time: 4h; Civilian Slots: 1 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 193 | Anomaly Laboratory · Special | ≈4×4 | x7 · размер не задан | Cost: $1,000,000; Build Time: 12h; Radius: 25; Supercharge Chance: +25%; Scan Interval: 60s | радиус 25; Nearby buildings may get positive mutations | Эффект, шанс, размер области и интервал сканирования. |
| 194 | Titan Workshop · Special | ≈4×4 | Нет точной записи | Cost: Titan Crate Only; Build Time: 4h; Civilian Slots: 1 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 195 | Anomaly Builder Workshop · Special | ≈4×4 | Нет точной записи | Cost: Null Chest Only; Build Time: 48h; Civilian Slots: 1 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 196 | UFO Research Lab · Special | ≈4×4 | x6 · размер не задан | Cost: $15,000,000; Build Time: 12h; Radius: 25; Scan Interval: 60s | радиус 25; Alien event only; nearby buildings may get positive mutations | Эффект, условие события, размер области и интервал сканирования. |
| 197 | Christmas Tank · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 198 | Snow · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 199 | Ice · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 200 | Candy Cane · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 201 | Soldier Snowman · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 202 | Christmas Tree · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 203 | Christmas Booth · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 204 | Winter Gate · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 205 | Winter Wall · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 206 | Winter Corner Wall · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 207 | Snowy Tree · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 208 | Snowy Pine Tree · Special | ≈4×4 | Нет точной записи | Build Time: Instant | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 209 | Fireworks Barrel · BlackMarket | ≈4×4 | Нет точной записи | Cost: 10 Gems; Build Time: Instant; Effect: Fireworks | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 210 | Flag Pole · BlackMarket | ≈4×4 | Нет точной записи | Cost: 25 Gems; Build Time: Instant; Effect: Displays Flag | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 211 | Gem Mine · BlackMarket | ≈4×4 | Нет точной записи | Base Cost: 220 Gems; Build Time: 8m; Production: +4 / 30m; Civilian Slots: 4; Output: Gems | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 212 | Big Magnet · BlackMarket | ≈4×4 | Нет точной записи | Cost: 75 Gems; Build Time: 3h; Effect: 2x Storage Capacity; Radius: 25 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 213 | Reflector · BlackMarket | ≈4×4 | Нет точной записи | Cost: 35 Gems; Build Time: Instant; Effect: Searchlight | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 214 | Billboard · BlackMarket | ≈4×4 | Нет точной записи | Cost: 40 Gems; Build Time: Instant; Effect: Random Image | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 215 | Ferris Wheel · BlackMarket | ≈4×4 | Нет точной записи | Cost: 50 Gems; Build Time: Instant; Effect: Animated Decoration | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 216 | Research Booster · BlackMarket | ≈4×4 | Нет точной записи | Cost: 125 Gems; Build Time: 6h; Civilian Slots: 4 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 217 | Transport Pad · BlackMarket | ≈4×4 | Нет точной записи | Cost: 180 Gems; Build Time: 1h | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 218 | Logistics Center · BlackMarket | ≈4×4 | Нет точной записи | Cost: 300 Gems; Build Time: 12h; Effect: 4x Storage Capacity; Radius: 30 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
| 219 | Construction Yard · BlackMarket | ≈4×4 | x5 · размер не задан | 1st Cost: 300 Gems; Build Time: 12h; Effect: Territory Defense | Nuclear Crate | Покупка в Black Market за Gems или получение из Nuclear Crate. Проверить оба канала. |
| 220 | Upgraded Workshop · BlackMarket | ≈4×4 | Нет точной записи | 1st Cost: 500 Gems; Build Time: 4h; Civilian Slots: 1 | — | При доступе к объекту сверить имя, получение и параметры карточки. |
