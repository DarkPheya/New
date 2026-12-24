/* Инвентарь, плантаторы и нектар. Источник: русская вики Bee Swarm Simulator (bee-swarm-simulator.fandom.com/ru), CC BY-SA. */

/* ITEMS: [англ., рус., что делает, рецепт "id:количество", где взять].
   Плантаторы, которые дают предмет, и вещи, для которых он нужен, страница находит сама. */
const ITEMS = {
  'i-treat': ['Treat', 'Печенье', 'Даёт пчеле 10 связи. Самое простое угощение.', '', ['Treat Shop за мёд', 'Treat Dispenser раз в час', 'Токены на полях']],
  'i-seed': ['Sunflower Seed', 'Семечка подсолнечника', 'Даёт 25 связи. Есть пчёлы, для которых это любимое угощение.', '', ['Токены на полях', 'Добыча с мобов', 'Награды за квесты']],
  'i-strawberry': ['Strawberry', 'Клубника', 'Даёт 25 связи. Есть пчёлы, для которых это любимое угощение.', '', ['Strawberry Dispenser раз в 4 часа', 'Токены на полях', 'Добыча с мобов']],
  'i-blueberry': ['Blueberry', 'Черника', 'Даёт 25 связи. Есть пчёлы, для которых это любимое угощение.', '', ['Blueberry Dispenser раз в 4 часа', 'Токены на полях', 'Добыча с мобов']],
  'i-pineapple': ['Pineapple', 'Ананас', 'Даёт 25 связи. Есть пчёлы, для которых это любимое угощение.', '', ['Treat Dispenser раз в час', 'Токены на полях', 'Добыча с мобов']],
  'i-bitterberry': ['Bitterberry', 'Горькая ягода', 'Даёт 100 связи и с небольшим шансом вызывает мутацию.', '', []],
  'i-neonberry': ['Neonberry', 'Неоновая ягода', 'Даёт 500 связи и на время делает пчелу радиоактивной.', '', []],
  'i-atomic': ['Atomic Treat', 'Атомное печенье', 'Всегда вызывает случайную мутацию. Мутация даёт пчеле ещё одну бонусную характеристику.', '', []],

  'i-red-extract': ['Red Extract', 'Красный экстракт', '×1,25 к красной пыльце на 10 минут.', 'i-strawberry:50 royal-jelly:10', []],
  'i-blue-extract': ['Blue Extract', 'Синий экстракт', '×1,25 к синей пыльце на 10 минут.', 'i-blueberry:50 royal-jelly:10', []],
  'i-enzymes': ['Enzymes', 'Ферменты', '+10% к мгновенной конвертации и ×1,25 к скорости конвертации на 10 минут.', 'i-pineapple:50 royal-jelly:10', []],
  'i-oil': ['Oil', 'Масло', '×1,2 к скорости пчёл и игрока на 10 минут.', 'i-seed:50 royal-jelly:10', []],
  'i-glue': ['Glue', 'Клей', '×1,25 к пыльце от пчёл и инструментов на 10 минут.', 'i-gumdrops:50 royal-jelly:10', ['Glue Dispenser раз в 22 часа']],
  'i-tropical': ['Tropical Drink', 'Тропический напиток', '×1,25 к белой пыльце и +5% к шансу крита на 10 минут.', 'i-coconut:10 i-enzymes:2 i-oil:2', []],
  'i-purple-potion': ['Purple Potion', 'Пурпурное зелье', '×1,25 к вместимости и улучшенное действие Red Extract, Blue Extract и Glue сразу. Длится 15 минут.', 'i-neonberry:3 i-red-extract:3 i-blue-extract:3 i-glue:3', []],
  'i-super-smoothie': ['Super Smoothie', 'Супер Смузи', 'Усиленное действие многих расходников в одном стакане. Длится 20 минут.', 'i-neonberry:3 star-jelly:3 i-purple-potion:3 i-tropical:6', []],
  'i-gumdrops': ['Gumdrops', 'Мармелад', 'Покрывает цветы вокруг тебя липкой конфетой (goo). Она даёт дополнительный мёд.', 'i-strawberry:3 i-blueberry:3 i-pineapple:3', ['Gumdrop Shop за билеты']],
  'i-moon': ['Moon Charm', 'Лунное очарование', 'Угощение: даёт 250 связи. Из ста штук создаётся Moon Amulet.', 'i-pineapple:15 i-gumdrops:5 royal-jelly:1', ['Круг светлячков ночью', 'Лунный росток', 'King Beetle и Tunnel Bear']],
  'i-glitter': ['Glitter', 'Лунные блёстки', 'Усиливает поле, на котором стоишь: +100% пыльцы на 15 минут.', 'i-moon:25 i-magic-bean:1', ['Лунный росток', 'Редко: круг светлячков ночью']],
  'i-soft-wax': ['Soft Wax', 'Мягкий воск', 'Слегка улучшает экипировку пчелы. Срабатывает всегда.', 'i-honeysuckle:5 i-oil:1 i-enzymes:1 royal-jelly:10', []],
  'i-hard-wax': ['Hard Wax', 'Твёрдый воск', 'Улучшает экипировку пчелы с шансом 60%.', 'i-soft-wax:3 i-enzymes:3 i-bitterberry:33 royal-jelly:33', []],
  'i-swirled-wax': ['Swirled Wax', 'Закрученный воск', 'Перебрасывает характеристики экипировки заново. Чем выше потенциал вещи, тем лучше они могут выпасть.', 'i-hard-wax:3 i-soft-wax:9 i-purple-potion:6 royal-jelly:3333', []],
  'i-caustic-wax': ['Caustic Wax', 'Каустический воск', 'С шансом 25% сильно улучшает экипировку. С шансом 75% уничтожает её.', 'i-hard-wax:5 i-enzymes:5 i-neonberry:15 royal-jelly:5252', []],
  'i-turpentine': ['Turpentine', 'Скипидар', 'Снимает с экипировки весь воск.', 'i-super-smoothie:10 i-caustic-wax:10 star-jelly:100 i-honeysuckle:1000', []],
  'i-field-dice': ['Field Dice', 'Полевые игральные кости', 'Усиливает одно случайное поле: +100% пыльцы на 15 минут.', 'i-soft-wax:1 i-whirligig:1 i-red-extract:1 i-blue-extract:1', []],
  'i-smooth-dice': ['Smooth Dice', 'Гладкие игральные кости', 'Усиливает два случайных поля: +200% пыльцы на 15 минут.', 'i-field-dice:3 i-soft-wax:3 i-whirligig:3 i-oil:3', []],
  'i-loaded-dice': ['Loaded Dice', 'Заряженные игральные кости', 'Усиливает три случайных поля: +300% пыльцы на 15 минут. С шансом 25% выберет и то поле, на котором стоишь.', 'i-smooth-dice:3 i-hard-wax:3 i-oil:3 i-glue:1', []],

  'i-stinger': ['Stinger', 'Жало', 'Увеличивает атаку пчёл на 30 секунд. Нужно и для многих вещей.', '', ['Stinger Shop за билеты']],
  'i-magic-bean': ['Magic Bean', 'Магический боб', 'Сажает случайный росток на поле, где стоишь. Нужен и для покупки плантаторов.', '', ['Magic Bean Shop за билеты']],
  'i-night-bell': ['Night Bell', 'Ночной колокол', 'Вызывает ночь. Лунный росток и Rogue Vicious Bee появятся обязательно.', '', ['Memory Match', 'Редко: круг светлячков ночью']],
  'i-micro': ['Micro-Converter', 'Микро-конвертер', 'Сразу превращает всю пыльцу в рюкзаке в мёд.', '', ['Memory Match']],
  'i-marshmallow': ['Marshmallow Bee', 'Маршмэллоу-пчела', 'Усиливает белую пыльцу, вместимость и скорость конвертации на 15 минут.', '', ['Только промокоды']],
  'i-jelly-beans': ['Jelly Beans', 'Желе-бобы', 'Разбрасывает вокруг разные бобы с баффами. Лучше всего работают, когда ими делятся.', '', ['Ant Challenge', 'Bean Bugs на полях']],
  'i-coconut': ['Coconut', 'Кокос', 'Бросает на поле огромный кокос. Если он попадёт в тебя, пыльца превратится в токены мёда.', '', ['Coconut Crab', 'Coconut Dispenser раз в 4 часа']],
  'i-frogs': ['Box-O-Frogs', 'Коробка лягушек', 'Призывает трёх лягушек на 3 минуты.', '', ['Постоянного способа нет']],
  'i-cloud': ['Cloud Vial', 'Флакон с облаком', 'Призывает облако на поле, где стоишь, на 3 минуты.', '', ['Wild Windy Bee']],
  'i-whirligig': ['Whirligig', 'Вертушка', 'Быстро переносит тебя и пчёл обратно к улью.', '', ['Плантаторы']],
  'i-honeysuckle': ['Honeysuckle', 'Жимолость', 'Когда рюкзак заполнен, пчёлы сами мгновенно превращают часть пыльцы в мёд.', '', ['Плантаторы']],
  'i-balloons': ['Balloons', 'Воздушные шарики', 'У шарика своё место для пыльцы. Красный хорошо работает с красными цветами, белый с белыми. Чёрный увеличивает пыльцу внутри, а розовый удваивает её и летит к улью.', '', ['Редкая добыча с мобов']],

  'i-ticket': ['Ticket', 'Билет', 'Особая валюта. За билеты запускают машины, ускоряют крафт и покупают яйца и ивентовых пчёл.', '', ['Ticket Shop за мёд', 'Значки и квесты', 'Honeystorm']],
  'i-ant-pass': ['Ant Pass', 'Муравьиный билет', 'Вход в Ant Challenge, одна попытка.', '', ['Бесплатный автомат раз в 2 часа', 'Второй автомат за 10 билетов']],
  'i-robo-pass': ['Robo Pass', 'Робо-билет', 'Вход в Robo Bear Challenge, одна попытка.', '', ['Бесплатный автомат раз в 22 часа', 'Второй автомат за 50 билетов', 'Добыча с мобов']],
  'i-cog': ['Cog', 'Шестерёнка', 'Валюта внутри Robo Bear Challenge. Пропадает, когда испытание заканчивается.', '', ['За пройденные раунды']],
  'i-drives': ['Drives', 'Накопители', 'Четыре вида: White, Red, Blue и Glitched. Каждый усиливает пыльцу своего цвета, вместимость и атаку на один раунд Robo Bear Challenge. Glitched усиливает любую пыльцу.', '', ['Robo Bear’s Shop', 'Награда за Robo Bear Challenge']],
  'i-beequip-case': ['Beequip Case', 'Сумка экипировки пчёл', 'В ней лежит экипировка, которую можно надеть на пчёл. Сначала в сумке 5 мест.', '', ['Цепочка квестов Bee Bear']],
  'i-translator': ['Translator', 'Переводчик', 'Расшифровывает языки, которых не понимаешь. Без него не начать Stick Bug Challenge.', '', ['Цепочка квестов Science Bear']],
  'i-spirit-petal': ['Spirit Petal', 'Лепесток Духа', 'Нежный лепесток для ритуалов. Нужен для лучших вещей из Petal Shop.', '', ['Цепочка квестов Spirit Bear']],
  'i-present': ['Present', 'Подарок', 'Праздничная посылка. Отдай её персонажу и получишь приз.', '', ['Beesmas: цепочка квестов Bee Bear']],
  'i-snowflake': ['Snowflake', 'Снежинка', 'Посылает прохладный ветерок всем игрокам на сервере. После Beesmas снежинки тают.', '', ['Ивент Beesmas']],
  'i-gingerbread': ['Gingerbread Bear', 'Пряничный Медведь', 'Угощение: даёт 250 связи и с шансом 1% делает пчелу gifted. Если хранить его больше года, он станет состаренным: 500 связи и шанс 1,1%.', '', ['Ивент Beesmas']],
  'i-festive-bean': ['Festive Bean', 'Праздничный боб', 'Сажает праздничный росток на поле, где стоишь.', '', ['Ивент Beesmas']],

  'i-vial-refreshing': ['Refreshing Vial', 'Флакон с Освежающим нектаром', 'Даёт 4 часа Refreshing Nectar.', '', ['Nectar Condenser: 12 часов этого нектара']],
  'i-vial-comforting': ['Comforting Vial', 'Флакон с Успокаивающим нектаром', 'Даёт 4 часа Comforting Nectar.', '', ['Nectar Condenser: 12 часов этого нектара']],
  'i-vial-satisfying': ['Satisfying Vial', 'Флакон с Удовлетворяющим нектаром', 'Даёт 4 часа Satisfying Nectar.', '', ['Nectar Condenser: 12 часов этого нектара']],
  'i-vial-motivating': ['Motivating Vial', 'Флакон с Мотивирующим нектаром', 'Даёт 4 часа Motivating Nectar.', '', ['Nectar Condenser: 12 часов этого нектара']],
  'i-vial-invigorating': ['Invigorating Vial', 'Флакон с Бодрящим нектаром', 'Даёт 4 часа Invigorating Nectar.', '', ['Nectar Condenser: 12 часов этого нектара']],
};

/* PLANTERS: [англ., рус., часы роста, пыльца, шанс гриба, цена, магазин, материалы, поля быстрого роста, нектары с бонусом, бонусные предметы, особенности] */
const ALL_NECTAR = ['refreshing', 'comforting', 'satisfying', 'motivating', 'invigorating'];
const PLANTERS = {
  'pl-paper': ['Paper Planter', 'Бумажный плантатор', 1, 5e4, '3,3%', 25000, 's-pro', 'i-seed:1', [], [], '', ['Одноразовый, в инвентаре помещается 100', 'Любого нектара на 25% меньше']],
  'pl-ticket': ['Ticket Planter', 'Билетный плантатор', 2, 5e4, '100%', 0, '', '', [], ALL_NECTAR, 'i-ticket', ['Одноразовый', 'Гриб появляется всегда', 'Любого нектара вдвое больше']],
  'pl-sticker': ['Sticker Planter', 'Плантатор наклеек', 3, 2e5, '100%', 0, 'Магазин за робуксы, 100 R$', '', [], ALL_NECTAR, '', ['Одноразовый', 'Всегда даёт несколько наклеек', 'Гриб появляется всегда, редкий или лучше']],
  'pl-festive': ['Festive Planter', 'Праздничный плантатор', 4, 25e4, '10%', 0, 'Ивент Beesmas', '', [], ALL_NECTAR, 'i-gingerbread i-night-bell i-festive-bean', ['Одноразовый', 'Любого нектара втрое больше']],
  'pl-plastic': ['Plastic Planter', 'Пластиковый плантатор', 2, 25e4, '10%', 750000, 's-dapper', 'i-magic-bean:3 i-soft-wax:1', [], [], '', ['Самый дешёвый из многоразовых', 'Бонуса к нектару нет']],
  'pl-candy': ['Candy Planter', 'Конфетный плантатор', 4, 1e6, '10%', 5000000, 's-dapper', 'i-magic-bean:5 i-gumdrops:30 i-jelly-beans:3 i-soft-wax:5', ['strawberry', 'pineapple', 'coconut'], ['motivating'], 'i-gumdrops i-jelly-beans', ['На 25% быстрее на своих полях', '+10% белой пыльцы при сборе', '+20% нектара Motivating']],
  'pl-red-clay': ['Red Clay Planter', 'Плантатор из красной глины', 6, 3e6, '12,5%', 10000000, 's-red', 'i-magic-bean:5 i-red-extract:15 i-soft-wax:20', ['mushroom', 'strawberry', 'rose', 'pepper'], ['invigorating', 'satisfying'], 'i-red-extract i-soft-wax i-hard-wax i-swirled-wax i-caustic-wax', ['На 25% быстрее рядом с красными цветами', '+50% красной пыльцы при сборе', 'Красные пчёлы на 25% чаще пьют из него', '+20% нектара Invigorating и Satisfying']],
  'pl-blue-clay': ['Blue Clay Planter', 'Плантатор из синей глины', 6, 3e6, '10%', 10000000, 's-blue', 'i-magic-bean:5 i-blue-extract:15 i-soft-wax:20', ['blueflower', 'bamboo', 'pine', 'stump'], ['refreshing', 'comforting'], 'i-blue-extract i-micro i-honeysuckle', ['На 25% быстрее рядом с синими цветами', '+50% синей пыльцы при сборе', 'Синие пчёлы на 25% чаще пьют из него', '+20% нектара Refreshing и Comforting']],
  'pl-tacky': ['Tacky Planter', 'Вульгарный плантатор', 8, 15e6, '14%', 50000000, 's-dapper', 'i-magic-bean:10 i-purple-potion:1 i-hard-wax:5 i-soft-wax:20', ['sunflower', 'dandelion', 'blueflower', 'mushroom', 'clover'], ['comforting', 'satisfying'], 'i-seed i-field-dice', ['В стартовой зоне растёт на 25% быстрее', 'Там же даёт +100% пыльцы при сборе', '+25% нектара Comforting и Satisfying']],
  'pl-pesticide': ['Pesticide Planter', 'Пестицидный плантатор', 10, 2e8, '15%', 750000000, 's-dapper', 'i-magic-bean:25 i-neonberry:25 i-glue:15 i-caustic-wax:3 i-hard-wax:10', ['strawberry', 'spider', 'bamboo'], ['motivating', 'satisfying'], 'i-neonberry i-bitterberry', ['В зоне 5 пчёл растёт на 30% быстрее', 'Там же даёт +50% пыльцы при сборе', 'Пчёлы с мутациями на 25% чаще пьют из него', '+30% нектара Motivating и Satisfying. В таблице нектаров на вики указано +25%']],
  'pl-heat': ['Heat-Treated Planter', 'Термообработанный плантатор', 12, 1e10, '17%', 750e9, 's-red', 'i-magic-bean:75 i-red-extract:750 i-hard-wax:150 i-swirled-wax:25 i-turpentine:1', ['mushroom', 'strawberry', 'rose', 'pepper'], ['invigorating', 'motivating'], 'i-red-extract i-enzymes', ['Открывается после 150 квестов Gifted Riley Bee', 'На 40% быстрее рядом с красными цветами', '+50% красной пыльцы при сборе', 'Красные пчёлы пьют из него на 50% чаще, синие на 50% реже', '+40% нектара Invigorating и Motivating']],
  'pl-hydroponic': ['Hydroponic Planter', 'Гидропонный плантатор', 12, 1e10, '17%', 750e9, 's-blue', 'i-magic-bean:75 i-blue-extract:750 i-soft-wax:500 i-caustic-wax:25 i-turpentine:1', ['blueflower', 'bamboo', 'pine', 'stump'], ['refreshing', 'comforting'], 'i-blue-extract i-oil', ['Открывается после 150 квестов Gifted Bucko Bee', 'На 50% быстрее рядом с синими цветами', '+50% синей пыльцы при сборе', 'Синие пчёлы пьют из него на 50% чаще, красные на 50% реже', '+40% нектара Refreshing и Comforting']],
  'pl-petal': ['Petal Planter', 'Лепестковый плантатор', 14, 1e11, '20%', 5e12, 's-petal', 'i-magic-bean:100 i-glitter:100 i-soft-wax:250 i-swirled-wax:50 i-super-smoothie:25', ['sunflower', 'dandelion', 'spider', 'pineapple', 'pumpkin', 'coconut'], ['comforting', 'satisfying'], 'i-jelly-beans i-field-dice i-glitter', ['На 50% быстрее рядом с белыми цветами', '+33% белой пыльцы при сборе', 'Бесцветные пчёлы на 50% чаще пьют из него', '+50% нектара Comforting и Satisfying']],
  'pl-plenty': ['The Planter Of Plenty', 'Изобильный плантатор', 16, 1e12, '25%', 1e14, 's-dapper', 'i-magic-bean:500 i-super-smoothie:100 i-swirled-wax:100 i-caustic-wax:100 i-turpentine:25', ['pepper', 'stump', 'coconut', 'mountain'], ALL_NECTAR, 'i-neonberry i-soft-wax i-hard-wax i-swirled-wax i-caustic-wax i-turpentine', ['На своих полях растёт на 50% быстрее и даёт на 50% больше пыльцы', 'Gifted-пчёлы на 50% чаще пьют из него', '+50% любого нектара']],
};

/* NECTARS: [англ., рус., цвет, бонусы]. Поля берутся из FIELDS. */
const NECTARS = {
  'n-refreshing': ['Refreshing Nectar', 'Освежающий нектар', '#84b77a', ['×1,2–2 к скорости конвертации синих пчёл', '×1,1–1,5 к красной пыльце', '+5–20% к уникальной мгновенной конвертации']],
  'n-comforting': ['Comforting Nectar', 'Успокаивающий нектар', '#829fb7', ['×1,2–2 к конвертации в улье', '×1,1–1,5 к синей пыльце', '×1,2–2 к скорости конвертации бесцветных пчёл']],
  'n-satisfying': ['Satisfying Nectar', 'Удовлетворяющий нектар', '#c39bb1', ['×1,2–2 к скорости конвертации красных пчёл', '×1,05–1,5 к мёду в улье', '×1,2–2 к белой пыльце']],
  'n-motivating': ['Motivating Nectar', 'Мотивирующий нектар', '#9781b7', ['×1,1–1,5 к скорости конвертации', '×1,1–1,5 к синей пыльце', '+1–5% к частоте способностей']],
  'n-invigorating': ['Invigorating Nectar', 'Бодрящий нектар', '#d06f64', ['×1,1–1,5 к скорости конвертации', '×1,1–1,5 к красной пыльце', '×1,02–1,1 к атаке пчёл']],
};
