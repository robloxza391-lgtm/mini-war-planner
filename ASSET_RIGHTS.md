# Происхождение изображений и права

## Иллюстрации для RC16

Каталог, карточки и карта используют 221 оригинальную иллюстрацию из `artwork/`. Они нарисованы средствами Pillow из геометрических фигур и цветов. Скрипт использует только названия и категории построек. Исходные картинки, скриншоты, модели, логотипы и сторонние шрифты при отрисовке не используются. Иллюстрации описывают тип постройки и служат условными обозначениями на карте. [Скрипт отрисовки](scripts/draw-building-art.py)

Сборка для GitHub Pages включает только иллюстрации из `artwork/`. Проверка сборки подтверждает, что в её каталоге отсутствует `assets/`. Эта замена касается изображений сайта. Права на архивные материалы и обозначения игры требуют отдельного рассмотрения перед их распространением.

Чтобы перерисовать иллюстрации, запустите `python3 scripts/draw-building-art.py` с установленными Pillow и Node.js. Имена файлов соответствуют идентификаторам каталога.

## Архив для сверки

В репозитории есть 143 изображения WebP из архива Wiki. У каждой копии ниже проверен идентификатор Roblox и соответствие записи в архиве. В репозитории нет документа о разрешении на распространение, привязанного к одному из этих файлов. Статус всех строк на этом этапе — **разрешение не подтверждено**.

Для подтверждения нужно установить правообладателя и получить документ или ссылку на лицензию, разрешающую распространять конкретное изображение. Для файлов без такого подтверждения перед стабильным выпуском предусмотрены текстовые заглушки или собственные изображения. Идентификаторы построек при замене сохраняются.

В сборке RC14 вместо этих изображений используются текстовые метки. GitHub Pages получает только файлы редактора из каталога сборки. Файлы WebP остаются в репозитории как материалы аудита до решения об их дальнейшем хранении. Это изменение ограничивает состав сборки сайта.

Для приватной сверки со старыми картинками используйте команду `node scripts/stage-pages.cjs <новый-каталог> --preview-artwork`. В GitHub Actions используется сборка без этого флага.

Источники сопоставления: [каталог](catalog.js) · [архив Wiki](wiki-data.json).

| ID каталога | Постройка | Файл в репозитории | Файл в архиве Wiki | Roblox asset ID |
|---:|---|---|---|---:|
| 0 | Barracks | `assets/wiki_robloxasset97507415027464png.webp` | `roblox_asset_97507415027464.png` | `97507415027464` |
| 1 | Border Tower | `assets/wiki_robloxasset85425382750065png.webp` | `roblox_asset_85425382750065.png` | `85425382750065` |
| 2 | Coal Cave | `assets/wiki_robloxasset91937967844447png.webp` | `roblox_asset_91937967844447.png` | `91937967844447` |
| 3 | Corn Farm | `assets/wiki_robloxasset126752780040433png.webp` | `roblox_asset_126752780040433.png` | `126752780040433` |
| 4 | Farm House | `assets/wiki_robloxasset82740434031677png.webp` | `Roblox_asset_82740434031677.png` | `82740434031677` |
| 5 | House | `assets/wiki_robloxasset127179017034437png.webp` | `Roblox_asset_127179017034437.png` | `127179017034437` |
| 6 | Small House | `assets/wiki_robloxasset81696535332835png.webp` | `Roblox_asset_81696535332835.png` | `81696535332835` |
| 7 | Tree Farm | `assets/wiki_robloxasset109630859235738png.webp` | `roblox_asset_109630859235738.png` | `109630859235738` |
| 8 | Wheat Farm | `assets/Roblox_asset_106706971138183.webp` | `roblox_asset_106706971138183.png` | `106706971138183` |
| 9 | Windmill | `assets/wiki_robloxasset113505558919348png.webp` | `roblox_asset_113505558919348.png` | `113505558919348` |
| 10 | Apartment Building | `assets/wiki_robloxasset91284346430605png.webp` | `Roblox_asset_91284346430605.png` | `91284346430605` |
| 11 | Carrot Farm | `assets/Roblox_asset_96806984618046.webp` | `roblox_asset_96806984618046.png` | `96806984618046` |
| 12 | Library | `assets/wiki_robloxasset105342161282946png.webp` | `roblox_asset_105342161282946.png` | `105342161282946` |
| 13 | Oil Rig | `assets/wiki_robloxasset76511020106157png.webp` | `roblox_asset_76511020106157.png` | `76511020106157` |
| 14 | Sniper Tower | `assets/wiki_robloxasset91542518504954png.webp` | `roblox_asset_91542518504954.png` | `91542518504954` |
| 15 | Vehicle Base | `assets/Roblox_asset_92643994481417.webp` | `roblox_asset_92643994481417.png` | `92643994481417` |
| 16 | Villa | `assets/Roblox_asset_132017418100297.webp` | `Roblox_asset_132017418100297.png` | `132017418100297` |
| 17 | Wood Plant | `assets/Roblox_asset_133771928717489.webp` | `roblox_asset_133771928717489.png` | `133771928717489` |
| 18 | Cement Plant | `assets/wiki_robloxasset83478228684326png.webp` | `roblox_asset_83478228684326.png` | `83478228684326` |
| 19 | Elite Base | `assets/Roblox_asset_81741124713684.webp` | `roblox_asset_81741124713684.png` | `81741124713684` |
| 20 | Helipad | `assets/Roblox_asset_121849715124398.webp` | `roblox_asset_121849715124398.png` | `121849715124398` |
| 21 | Iron Cave | `assets/Roblox_asset_86444456515267.webp` | `roblox_asset_86444456515267.png` | `86444456515267` |
| 22 | Modern Block | `assets/Roblox_asset_73098088330577.webp` | `Roblox_asset_73098088330577.png` | `73098088330577` |
| 23 | Tank Base | `assets/Roblox_asset_80592014568039.webp` | `roblox_asset_80592014568039.png` | `80592014568039` |
| 24 | Bank | `assets/Roblox_asset_96475437301675.webp` | `roblox_asset_96475437301675.png` | `96475437301675` |
| 25 | Communication Center | `assets/Roblox_asset_138372949898093.webp` | `roblox_asset_138372949898093.png` | `138372949898093` |
| 26 | Drone Facility | `assets/wiki_robloxasset109073770628153png.webp` | `roblox_asset_109073770628153.png` | `109073770628153` |
| 27 | Gold Cave | `assets/Roblox_asset_73845719360570.webp` | `roblox_asset_73845719360570.png` | `73845719360570` |
| 28 | Hangar | `assets/wiki_robloxasset108070775869659png.webp` | `roblox_asset_108070775869659.png` | `108070775869659` |
| 29 | Missile Hangar | `assets/wiki_robloxasset120151429208210png.webp` | `roblox_asset_120151429208210.png` | `120151429208210` |
| 30 | Skyscraper | `assets/Roblox_asset_117702938963366.webp` | `Roblox_asset_117702938963366.png` | `117702938963366` |
| 31 | Special Forces | `assets/Roblox_asset_98789338515448.webp` | `roblox_asset_98789338515448.png` | `98789338515448` |
| 32 | Special Forces Hangar | `assets/Roblox_asset_135934426266541.webp` | `roblox_asset_135934426266541.png` | `135934426266541` |
| 33 | Advanced Heli Pad | `assets/Roblox_asset_139638447751342.webp` | `roblox_asset_139638447751342.png` | `139638447751342` |
| 34 | Big Hangar | `assets/wiki_robloxasset133945899245107png.webp` | `roblox_asset_133945899245107.png` | `133945899245107` |
| 35 | Big Tank Base | `assets/Roblox_asset_103916322209871.webp` | `roblox_asset_103916322209871.png` | `103916322209871` |
| 36 | Camo Tank Base | `assets/Roblox_asset_110646706539308.webp` | `roblox_asset_110646706539308.png` | `110646706539308` |
| 37 | Commander Headquarters | `assets/Roblox_asset_121279953068403.webp` | `roblox_asset_121279953068403.png` | `121279953068403` |
| 38 | Diamond Cave | `assets/wiki_robloxasset116841821583584png.webp` | `roblox_asset_116841821583584.png` | `116841821583584` |
| 39 | Helix Tower | `assets/wiki_robloxasset137679666297462png.webp` | `Roblox_asset_137679666297462.png` | `137679666297462` |
| 40 | Military Hospital | `assets/wiki_robloxasset97202858406553png.webp` | `roblox_asset_97202858406553.png` | `97202858406553` |
| 41 | Missile Launcher | `assets/Roblox_asset_137183043256722.webp` | `roblox_asset_137183043256722.png` | `137183043256722` |
| 42 | Prototype Barracks | `assets/Roblox_asset_131231372304208.webp` | `roblox_asset_131231372304208.png` | `131231372304208` |
| 43 | Research Lab | `assets/wiki_robloxasset80124915348049png.webp` | `roblox_asset_80124915348049.png` | `80124915348049` |
| 44 | Rocket Pad | `assets/Roblox_asset_71765018839812.webp` | `roblox_asset_71765018839812.png` | `71765018839812` |
| 45 | Shield Generator | `assets/Roblox_asset_107623581025043.webp` | `roblox_asset_107623581025043.png` | `107623581025043` |
| 46 | Air Base | `assets/wiki_robloxasset88592599695298png.webp` | `roblox_asset_88592599695298.png` | `88592599695298` |
| 47 | Artillery Depot | `assets/wiki_robloxasset114635006449451png.webp` | `roblox_asset_114635006449451.png` | `114635006449451` |
| 48 | Bio Rocket | `assets/wiki_robloxasset130828157650348png.webp` | `roblox_asset_130828157650348.png` | `130828157650348` |
| 49 | Clone Facility | `assets/Roblox_asset_104107939142290.webp` | `roblox_asset_104107939142290.png` | `104107939142290` |
| 50 | Data Center | `assets/wiki_robloxasset111705097474983png.webp` | `roblox_asset_111705097474983.png` | `111705097474983` |
| 51 | General's Base | `assets/Roblox_asset_110353354364541.webp` | `roblox_asset_110353354364541.png` | `110353354364541` |
| 52 | Hotel | `assets/wiki_robloxasset105739544709311png.webp` | `Roblox_asset_105739544709311.png` | `105739544709311` |
| 53 | Laser Drone Hive | `assets/Roblox_asset_118718415807661.webp` | `roblox_asset_118718415807661.png` | `118718415807661` |
| 54 | Nuclear Reactor | `assets/Roblox_asset_125655149816802.webp` | `roblox_asset_125655149816802.png` | `125655149816802` |
| 55 | Prototype Helipad | `assets/Roblox_asset_104310338479622.webp` | `roblox_asset_104310338479622.png` | `104310338479622` |
| 56 | The Manor | `assets/Roblox_asset_132539266218899.webp` | `Roblox_asset_132539266218899.png` | `132539266218899` |
| 57 | Uranium Cave | `assets/wiki_robloxasset103376044366378png.webp` | `roblox_asset_103376044366378.png` | `103376044366378` |
| 58 | Antimatter Reactor | `assets/Roblox_asset_82060124046639.webp` | `roblox_asset_82060124046639.png` | `82060124046639` |
| 59 | Area 51 Lab | `assets/Roblox_asset_77390641989533.webp` | `roblox_asset_77390641989533.png` | `77390641989533` |
| 60 | Blackhole Generator | `assets/Roblox_asset_93152492665918.webp` | `roblox_asset_93152492665918.png` | `93152492665918` |
| 61 | Clone Facility V2 | `assets/Roblox_asset_102213925857118.webp` | `roblox_asset_102213925857118.png` | `102213925857118` |
| 62 | Double Turbo Tower | `assets/Roblox_asset_114232636913328.webp` | `Roblox_asset_114232636913328.png` | `114232636913328` |
| 63 | Giant Skyscraper | `assets/Roblox_asset_72874903247631.webp` | `Roblox_asset_72874903247631.png` | `72874903247631` |
| 64 | Mech Station | `assets/Roblox_asset_112049077306667.webp` | `roblox_asset_112049077306667.png` | `112049077306667` |
| 65 | Mega Drill | `assets/Roblox_asset_138645106176935.webp` | `roblox_asset_138645106176935.png` | `138645106176935` |
| 66 | Military Cloner | `assets/Roblox_asset_110673189641938.webp` | `roblox_asset_110673189641938.png` | `110673189641938` |
| 67 | Pentagon | `assets/Roblox_asset_80003867841607.webp` | `roblox_asset_80003867841607.png` | `80003867841607` |
| 68 | Prototype Citadel | `assets/Roblox_asset_132895126269763.webp` | `roblox_asset_132895126269763.png` | `132895126269763` |
| 69 | Robo Lab | `assets/wiki_robloxasset120182642041079png.webp` | `roblox_asset_120182642041079.png` | `120182642041079` |
| 70 | Rocket Bunker | `assets/Roblox_asset_99472566802315.webp` | `roblox_asset_99472566802315.png` | `99472566802315` |
| 71 | Sci-Fi Tank Hangar | `assets/wiki_robloxasset132316861638328png.webp` | `roblox_asset_132316861638328.png` | `132316861638328` |
| 72 | Spider Base | `assets/Roblox_asset_97485025503257.webp` | `roblox_asset_97485025503257.png` | `97485025503257` |
| 73 | Alien Communication Center | `assets/Roblox_asset_136361124694483.webp` | `roblox_asset_136361124694483.png` | `136361124694483` |
| 74 | Alien Construction Yard | `assets/wiki_robloxasset123830419598640png.webp` | `roblox_asset_123830419598640.png` | `123830419598640` |
| 75 | Alien Garrison | `assets/Roblox_asset_113946688419632.webp` | `roblox_asset_113946688419632.png` | `113946688419632` |
| 76 | Alien Hangar | `assets/Roblox_asset_82678021864818.webp` | `roblox_asset_82678021864818.png` | `82678021864818` |
| 77 | Alien Hive | `assets/Roblox_asset_131823782825804.webp` | `roblox_asset_131823782825804.png` | `131823782825804` |
| 78 | Alien Skyscraper | `assets/Roblox_asset_114257341605904.webp` | `Roblox_asset_114257341605904.png` | `114257341605904` |
| 79 | Alien Starport | `assets/Roblox_asset_111237782056752.webp` | `roblox_asset_111237782056752.png` | `111237782056752` |
| 80 | Planet Destroyer | `assets/Roblox_asset_96623344224035.webp` | `roblox_asset_96623344224035.png` | `96623344224035` |
| 81 | Anomaly Communication Center | `assets/Roblox_asset_92038509948580.webp` | `roblox_asset_92038509948580.png` | `92038509948580` |
| 82 | Anomaly Facility | `assets/Roblox_asset_133470528580496.webp` | `roblox_asset_133470528580496.png` | `133470528580496` |
| 83 | Anomaly Garrison | `assets/Roblox_asset_84696390231745.webp` | `roblox_asset_84696390231745.png` | `84696390231745` |
| 84 | Anomaly Helipad | `assets/Roblox_asset_92494198378803.webp` | `roblox_asset_92494198378803.png` | `92494198378803` |
| 85 | Anomaly Mech Titan Factory | `assets/wiki_robloxasset89558166224031png.webp` | `roblox_asset_89558166224031.png` | `89558166224031` |
| 86 | Anomaly Orbital Cannon | `assets/Roblox_asset_71379433071638.webp` | `roblox_asset_71379433071638.png` | `71379433071638` |
| 87 | Anomaly Reinforcements Hub | `assets/Roblox_asset_104475825983057.webp` | `roblox_asset_104475825983057.png` | `104475825983057` |
| 88 | Anomaly Rocket Hangar | `assets/Roblox_asset_71263237800204.webp` | `roblox_asset_71263237800204.png` | `71263237800204` |
| 89 | Anomaly Rocket Launcher | `assets/Roblox_asset_117889209312476.webp` | `roblox_asset_117889209312476.png` | `117889209312476` |
| 90 | Anomaly Skyscraper | `assets/Roblox_asset_98388283775688.webp` | `Roblox_asset_98388283775688.png` | `98388283775688` |
| 91 | Anomaly Tank Hangar | `assets/Roblox_asset_82308834679933.webp` | `roblox_asset_82308834679933.png` | `82308834679933` |
| 92 | Anomaly Titan Carrier Hangar | `assets/Roblox_asset_101214298839304.webp` | `roblox_asset_101214298839304.png` | `101214298839304` |
| 93 | Apocalypse Construction Yard | `assets/Roblox_asset_81593324213044.webp` | `roblox_asset_81593324213044.png` | `81593324213044` |
| 94 | Apocalypse Mega Cannon Hangar | `assets/Roblox_asset_135309508340952.webp` | `roblox_asset_135309508340952.png` | `135309508340952` |
| 95 | Apocalypse Reinforcements Center | `assets/Roblox_asset_73022899114020.webp` | `roblox_asset_73022899114020.png` | `73022899114020` |
| 96 | Armaggedon Mortar | `assets/Roblox_asset_127846827905356.webp` | `roblox_asset_127846827905356.png` | `127846827905356` |
| 97 | Elite Anomaly Hangar | `assets/Roblox_asset_112224124639157.webp` | `roblox_asset_112224124639157.png` | `112224124639157` |
| 98 | Fusion Generator | `assets/Roblox_asset_103066710638392.webp` | `roblox_asset_103066710638392.png` | `103066710638392` |
| 99 | Fusion Tank Hangar | `assets/Roblox_asset_105411078963410.webp` | `roblox_asset_105411078963410.png` | `105411078963410` |
| 100 | Halloween Spider Base | `assets/Roblox_asset_102735093050905.webp` | `roblox_asset_102735093050905.png` | `102735093050905` |
| 101 | Plane Carrier Hangar | `assets/Roblox_asset_90201970500757.webp` | `roblox_asset_90201970500757.png` | `90201970500757` |
| 102 | Pumpkin Boss Facility | `assets/Roblox_asset_108055119153488.webp` | `roblox_asset_108055119153488.png` | `108055119153488` |
| 103 | Super Tank Hangar | `assets/Roblox_asset_134166459812857.webp` | `roblox_asset_134166459812857.png` | `134166459812857` |
| 104 | Teleport Center | `assets/Roblox_asset_122268969789165.webp` | `roblox_asset_122268969789165.png` | `122268969789165` |
| 105 | Void Colossus Facility | `assets/Roblox_asset_90945064617291.webp` | `roblox_asset_90945064617291.png` | `90945064617291` |
| 106 | War Machine Facility | `assets/Roblox_asset_140604066745098.webp` | `roblox_asset_140604066745098.png` | `140604066745098` |
| 107 | Air Fortress | `assets/Roblox_asset_107421871714250.webp` | `roblox_asset_107421871714250.png` | `107421871714250` |
| 108 | Aircraft Communication Center | `assets/Roblox_asset_117730083153423.webp` | `roblox_asset_117730083153423.png` | `117730083153423` |
| 109 | Drone Carrier Hangar | `assets/Roblox_asset_77357395485883.webp` | `roblox_asset_77357395485883.png` | `77357395485883` |
| 110 | Drone Communication Center | `assets/Roblox_asset_108625101011257.webp` | `roblox_asset_108625101011257.png` | `108625101011257` |
| 111 | Drone Control Center | `assets/Roblox_asset_72488783980703.webp` | `roblox_asset_72488783980703.png` | `72488783980703` |
| 112 | EMP Cannon | `assets/Roblox_asset_93821625088877.webp` | `roblox_asset_93821625088877.png` | `93821625088877` |
| 113 | Gamma Ray Generator | `assets/Roblox_asset_78438339517740.webp` | `roblox_asset_78438339517740.png` | `78438339517740` |
| 114 | Grand Hotel | `assets/Roblox_asset_124627867175498.webp` | `Roblox_asset_124627867175498.png` | `124627867175498` |
| 115 | Military Cloner V2 | `assets/Roblox_asset_71274491295105.webp` | `roblox_asset_71274491295105.png` | `71274491295105` |
| 116 | Nuclear Warhead | `assets/Roblox_asset_75488708826240.webp` | `roblox_asset_75488708826240.png` | `75488708826240` |
| 117 | Nuke Cannon | `assets/Roblox_asset_123934321085855.webp` | `roblox_asset_123934321085855.png` | `123934321085855` |
| 118 | Orbital Strike | `assets/Roblox_asset_123920718341246.webp` | `roblox_asset_123920718341246.png` | `123920718341246` |
| 119 | Plasma Hangar | `assets/Roblox_asset_80752462349244.webp` | `roblox_asset_80752462349244.png` | `80752462349244` |
| 120 | Plasma Rocket | `assets/Roblox_asset_103761039768687.webp` | `roblox_asset_103761039768687.png` | `103761039768687` |
| 121 | Prototype Facility | `assets/Roblox_asset_95090204806991.webp` | `roblox_asset_95090204806991.png` | `95090204806991` |
| 122 | Quantum Core Generator | `assets/Roblox_asset_121411927449451.webp` | `roblox_asset_121411927449451.png` | `121411927449451` |
| 123 | Siege Artillery | `assets/Roblox_asset_138530354067179.webp` | `roblox_asset_138530354067179.png` | `138530354067179` |
| 124 | Supernova Accelerator | `assets/Roblox_asset_95973937247092.webp` | `roblox_asset_95973937247092.png` | `95973937247092` |
| 125 | Tank Carrier Hangar | `assets/Roblox_asset_122412940513629.webp` | `roblox_asset_122412940513629.png` | `122412940513629` |
| 126 | Titan Assembly | `assets/Roblox_asset_114895447461561.webp` | `roblox_asset_114895447461561.png` | `114895447461561` |
| 127 | Titan Construction Yard | `assets/Roblox_asset_117161151014343.webp` | `roblox_asset_117161151014343.png` | `117161151014343` |
| 128 | Titan Replicator | `assets/Roblox_asset_77087414502249.webp` | `roblox_asset_77087414502249.png` | `77087414502249` |
| 129 | Arctic Carrier Hangar | `assets/Roblox_asset_131753874864600.webp` | `roblox_asset_131753874864600.png` | `131753874864600` |
| 130 | Arctic Mech Factory | `assets/Roblox_asset_77304053494108.webp` | `roblox_asset_77304053494108.png` | `77304053494108` |
| 131 | Arctic Rocket Base | `assets/Roblox_asset_72062146946771.webp` | `roblox_asset_72062146946771.png` | `72062146946771` |
| 132 | Nuclear Mech Yard | `assets/Roblox_asset_82226591373696.webp` | `roblox_asset_82226591373696.png` | `82226591373696` |
| 133 | Polar Spider Base | `assets/Roblox_asset_124140556722669.webp` | `roblox_asset_124140556722669.png` | `124140556722669` |
| 134 | Siege Titan Cannon | `assets/wiki_robloxasset134286989994825png.webp` | `roblox_asset_134286989994825.png` | `134286989994825` |
| 135 | Winter Artillery Depot | `assets/Roblox_asset_120609337628781.webp` | `roblox_asset_120609337628781.png` | `120609337628781` |
| 136 | Winter Garrison | `assets/Roblox_asset_112320543423473.webp` | `roblox_asset_112320543423473.png` | `112320543423473` |
| 137 | Winter Heavy Airfield | `assets/Roblox_asset_108478261395443.webp` | `roblox_asset_108478261395443.png` | `108478261395443` |
| 138 | Winter Heavy Hangar | `assets/Roblox_asset_138693732273991.webp` | `roblox_asset_138693732273991.png` | `138693732273991` |
| 139 | Winter Heavy Helipad | `assets/Roblox_asset_134968854274287.webp` | `roblox_asset_134968854274287.png` | `134968854274287` |
| 140 | Winter Jet Hangar | `assets/Roblox_asset_75432611440242.webp` | `roblox_asset_75432611440242.png` | `75432611440242` |
| 141 | Winter Scooter Hangar | `assets/Roblox_asset_112218717379782.webp` | `roblox_asset_112218717379782.png` | `112218717379782` |
| 142 | Winter Small Hangar | `assets/Roblox_asset_71640499944338.webp` | `roblox_asset_71640499944338.png` | `71640499944338` |
