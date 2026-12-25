/* Стикеры. Строка: название | по-русски | бонус у Sticker Stack | предмет у Sticker Stack | где взять.
   Способы через « ; », в конце способа ^редкость: u нередко, r редко, v очень редко, e крайне редко, n почти невозможно, b невероятно редко, f немыслимо редко.
   Буквы способов разобраны в WAYS ниже. Поля и пчёлы пишутся коротким id: rad = rad-bee, *rad = gifted, ~rad = с мутацией, !h = очень довольна, !u = расстроена.
   Тексты «рус=eng» двуязычные, словарь js/en.js им не нужен. */
const STICKER_ROWS = {
  'sk-hive': `
Basic Red Hive Skin|Красный улей|+1% Honey At Hive|5 Ticket|Z:Выполнить 64 квеста Riley Bee=Complete 64 Riley Bee quests ; D:king-beetle ; Q ; L@rose,pepper ; P:B,S,G,D
Basic Blue Hive Skin|Синий улей|+1% Honey At Hive|5 Ticket|Z:Выполнить 64 квеста Bucko Bee=Complete 64 Bucko Bee quests ; D:king-beetle ; Q ; L@blueflower,bamboo ; P:B,S,G,D
Basic Pink Hive Skin|Розовый улей|+1% Honey At Hive|5 Ticket|Y:100 по токенам Haste=by Haste Tokens ; D:mondo-chick ; Q ; L@strawberry,pineapple ; P:B,S,G,D
Basic Green Hive Skin|Зелёный улей|+1% Honey At Hive|5 Ticket|Y:100 по токенам с ростков=by Sprout Tokens ; D:stump-snail ; Q ; L@clover,cactus ; P:B,S,G,D
Basic White Hive Skin|Белый улей|+1% Honey At Hive|5 Ticket|Y:25 по белой пыльце=by White Pollen ; D:coconut-crab ; Q ; L@dandelion,coconut ; P:B,G,D
Basic Black Hive Skin|Чёрный улей|+1% Honey At Hive|5 Ticket|Y:25 по пыльце Buzz Bomb=by Buzz Bomb Pollen ; D:tunnel-bear ; Q ; L@sunflower,stump ; P:B,G,D
Wavy Yellow Hive Skin|Волнистый жёлтый улей|+1% Honey At Hive|5 Ticket|Z:Золотой Cogmower в Robo Bear Challenge=Golden Cogmower in the Robo Bear Challenge ; Z:Эпические и более редкие грибы на Sunflower Field и Pineapple Patch=Epic or rarer puffshrooms in the Sunflower Field and Pineapple Patch ; P:G
Wavy Cyan Hive Skin|Волнистый голубой улей|+1% Honey At Hive|5 Ticket|Z:Алмазная тля=Diamond Aphid ; Y:5 по тле=by aphids ; Z:Легендарные и более редкие грибы на синих полях=Legendary or rarer puffshrooms in blue fields ; P:D
Wavy Purple Hive Skin|Волнистый пурпурный улей|+1% Honey At Hive|5 Ticket|Z:Мифические грибы=Mythic puffshrooms ; P:M
Wavy Festive Hive Skin|Волнистый праздничный улей|+1% Honey At Hive|5 Ticket|C:
Wavy Doodle Hive Skin|Волнистый рисованный улей|+10,000 Capacity|5 Ticket|Z:Был в наборе за Robux летом 2024 года=Was in a Robux bundle in summer 2024
Icy Crowned Hive Skin|Ледяной улей с короной|+10,000 Capacity|5 Ticket|Z:Был в наборе Royal Winter Wonder Haul зимой 2024/25=Was in the Royal Winter Wonder Haul, winter 2024/25`,
  'sk-cub': `
Brown Cub|Бурый медвежонок|+1% Pollen|10 Ticket|Z:Выполнить 300 квестов Brown Bear=Complete 300 Brown Bear quests
Robo Cub|Робо-медвежонок|+1% Duped Ability Pollen|10 Ticket|Y:10 в Robo Bear Challenge=in the Robo Bear Challenge ; Z:Первая победа в 25 раунде Robo Bear Challenge=First win of round 25 in the Robo Bear Challenge ; Z:250 000 шестерёнок (Cogs)=250,000 Cogs
Stick Cub|Медвежонок-палочник|+1% Bee Attack|10 Ticket|Y:25 по Stick Bug=against the Stick Bug ; D:stick-bug ; Z:Награда Stick Bug Challenge=Stick Bug Challenge reward
Star Cub|Звёздный медвежонок|+1% Gifted Bee Pollen|10 Ticket|Z:Отдать все 12 знаков звёзд в Sticker Stack=Put all 12 Star Signs in the Sticker Stack ; Z:Алмазный генератор Star Amulet: шанс 1 к 1 000 000=Diamond Star Amulet Generator: 1 in 1,000,000 ; P:*,GS,GG,GD,GM
Noob Cub|Медвежонок-нуб|+10,000 Capacity|10 Ticket|Z:Был в наборе Cub Buddy Launch Pack=Was in the Cub Buddy Launch Pack
Bee Cub|Медвежонок-пчела|+10,000 Capacity|10 Ticket|Z:Был финальной наградой Bee Bear в 2019 году=Was the final Bee Bear reward in 2019
Gingerbread Cub|Пряничный медвежонок|+10,000 Capacity|10 Ticket|Z:Был в каталоге Bee Bear 2020 года за 250 Gingerbread Bears=Was in the 2020 Bee Bear’s Catalog for 250 Gingerbread Bears
Snow Cub|Снежный медвежонок|+10,000 Capacity|10 Ticket|Z:Выдавали в марте 2022 года=Was available in March 2022
Peppermint Robo Cub|Мятный робо-медвежонок|+10,000 Capacity|10 Ticket|Z:Выдавали в апреле 2023 года=Was available in April 2023
Doodle Cub|Рисованный медвежонок|+10,000 Capacity|10 Ticket|Z:Выдавали летом 2024 года=Was available in summer 2024
Gloomy Cub|Мрачный медвежонок|+10,000 Capacity|10 Ticket|Z:Выдавали в марте 2025 года=Was available in March 2025
Petal Cub|Лепестковый медвежонок|+10,000 Capacity|10 Ticket|Z:Награда за последние 5 квестов Bee Bear, апрель и май 2026 года=Reward for the last 5 Bee Bear quests, April and May 2026`,
  'sk-vouch': `
Bear Bee Voucher|Ваучер на Медвежью пчелу|+0.5% Pollen|10 Ticket|Z:800 Robux=800 Robux ; R:retro-challenge^n ; D:tunnel-bear^n|Меняется на яйцо Bear Bee. Один раз на аккаунт.=Can be redeemed for a Bear Bee Egg. Once per account.
Cub Buddy Voucher|Ваучер на медвежонка|+2% Honey From Tokens|3 Micro-Converter|Z:15-й квест Bee Bear, если медвежонок уже есть=Bee Bear’s 15th quest, if you already own a Cub Buddy ; Z:600 Robux, если медвежонок уже есть=600 Robux, if you already own a Cub Buddy ; R:robo-challenge^f|Меняется на Cub Buddy, если его у тебя ещё нет.=Can be redeemed for a Cub Buddy if you don’t have one yet.
x2 Bee Gather Voucher|Ваучер на x2 сбор пчёл|+2% Bee Gather Pollen|1 Glue|Z:400 Robux=400 Robux ; R:retro-challenge^n ; D:wild-windy^n|Включает удвоенный сбор пчёл (x2 Bee Gather). Один раз на аккаунт.=Activates x2 Bee Gather. Once per account.
x2 Convert Speed Voucher|Ваучер на x2 конвертацию|+10% Convert Rate|1 Enzymes|Z:250 Robux=250 Robux ; R:retro-challenge^n ; R:ant-challenge^n|Включает удвоенную скорость конвертации (x2 Convert Speed). Один раз на аккаунт.=Activates x2 Convert Speed. Once per account.
Offline Voucher|Ваучер на работу без игрока|+5% Epic Bee Pollen|1 Nectar Shower Vial|Z:Набор Seasonal Slumber Special=Seasonal Slumber Special pack ; X:Restful ; R:stick-bug-challenge^f ; R:robo-challenge^f ; L^f|Навсегда разрешает плантаторам и Blender работать, пока ты не в игре: до 24 часов за раз.=Permanently lets Planters and the Blender progress offline, up to 24 hours at a time.
Ticket Voucher|Ваучер на билеты|+1% Ticket Chance|1 Ticket Planter|Z:400 Robux=400 Robux ; Z:Наборы и квесты Beesmas=Beesmas bundles and quests ; Z:Выполнить 250 квестов Sticker-Seeker=Complete 250 Sticker-Seeker quests ; Y:100 в Ant, Stick Bug, Robo Bear и Retro Swarm Challenge или по урону одному грибу=in the Ant, Stick Bug, Robo Bear and Retro Swarm Challenges or by damage to a single puffshroom ; O:ticket^f|Меняется на 100 билетов. Не больше одного в день.=Can be redeemed for 100 Tickets. One per day at most.`,
  'sk-rest': `
#bee Пчёлы=Bees
Flying Rad Bee|Летящая Rad Bee|+2% Red Pollen|1 Red Extract|F:rad!h^e ; P:S10 ; L^e ; T^b
Flying Ninja Bee|Летящая Ninja Bee|+0.25% Bee Movespeed|1 Blue Extract|F:ninja!h^e ; P:D10 ; L^e ; T^b
Flying Brave Bee|Летящая Brave Bee|+2 Rare Bee Attack|3 Stinger|F:brave!h^e ; P:S10 ; L^e ; T^b
Flying Photon Bee|Летящая Photon Bee|+5% Instant Event Bee Conversion|1 Oil|F:photon!h^e ; T^b ; L^b
Drooping Stubborn Bee|Поникшая Stubborn Bee|+1% Ability Token Lifespan|1 Oil|F:stubborn!u^e ; N:stubborn=1000 ; L^e
Wobbly Looker Bee|Шаткая Looker Bee|+1% Critical Power|3 Neonberry|F:looker!h^e ; N:looker=1000
Blob Bumble Bee|Растёкшаяся Bumble Bee|+5% Blue Bomb Pollen|1 Blue Extract|F:~bumble@sunflower^v ; N:bumble=1000 ; P:S972,GS18 ; L^b ; C:2500
Round Rascal Bee|Круглая Rascal Bee|+5% Red Bomb Pollen|1 Red Extract|F:~rascal@sunflower^v ; N:rascal=1000 ; P:S972,GS18 ; L^b
Round Basic Bee|Круглая Basic Bee|x3 Common Bee Pollen|1 Basic Egg|F:~basic@pumpkin^n ; Z:Скормить Neonberry пчеле Basic Bee: шанс от 1 к 250 000 до 1 к 25 000, растёт с уровнем=Feed a Neonberry to a Basic Bee: from 1 in 250,000 to 1 in 25,000, better with level ; L^f ; P:B112121
Diamond Diamond Bee|Алмазная Diamond Bee|+5% Mutated Bee Convert Rate|10 Ticket|F:*diamond@mountain^b ; N:diamond=2500 ; L^b ; P:GD10
4-Pronged Vector Bee|Четырёхконечная Vector Bee|+1% Mark Ability Pollen|10 Ticket|Q^e ; N:vector=2500 ; P:M28,GM19 ; X:Mythic
Shocked Hive Slot|Ячейка с Shocked Bee|+1% White Pollen|50 Pineapple|F:shocked@mushroom^v ; N:shocked=1000 ; L^e
Bear Bee Offer|Предложение Bear Bee|+2% Event Bee Pollen|10 Ticket|F:*bear@pineapple^e ; Z:Скормить Star Treat уже gifted Bear Bee: шанс 1 к 3=Feed a Star Treat to an already Gifted Bear Bee: 1 in 3 ; L^b ; T^b
Tabby Scratch|Царапина Tabby Bee|+10% Scratch Pollen|10 Ticket|Z:Собрать Tabby Love при полной связи, пока действует Stinger: шанс от 1 к 10 000 до 1 к 100, растёт с уровнем Tabby Bee=Collect Tabby Love at max stacks while a Stinger is active: from 1 in 10,000 to 1 in 100, better with Tabby Bee’s level
Tabby From Behind|Tabby Bee со спины|+1% Critical Power|10 Ticket|Z:Скормить Moon Charm пчеле Tabby Bee при полной Tabby Love: шанс от 1 к 100 000 до 1 к 10 000, растёт с уровнем=Feed a Moon Charm to a Tabby Bee at max Tabby Love: from 1 in 100,000 to 1 in 10,000, better with level ; P:G1318,GG72 ; L^b
Fuzz Bomb|Пушистая бомба|+5% Buzz Bomb Pollen|1 Oil|F:fuzzy@bamboo^e ; Z:Взрывать Fuzz Bomb на Bamboo Field: шанс 1 к 10 000=Pop Fuzz Bombs in the Bamboo Field: 1 in 10,000 ; P:M11
Precise Eye|Точный глаз|+1% Super Crit Power|1 Hard Wax|Z:Активировать все 3 мишени Target Practice на Clover Field: шанс 1 к 3 333=Activate all 3 Target Practice targets in the Clover Field: 1 in 3,333 ; P:M6 ; X:Mythic
#bear Медведи=Bears
Chef Hat Polar Bear|Polar Bear в колпаке повара|+5% Instant Colorless Bee Conversion|10 Ticket|Z:Квесты Polar Bear: шанс 1 к 100=Polar Bear quests: 1 in 100
Honey Bee Bear|Медовый медведь-пчела|+2% Honey From Tokens|1 Enzymes|F:honey@mountain^e ; L^e ; P:G132,GG7
Bomber Bee Bear|Медведь-бомбардир|+5% Buzz Bomb Pollen|1 Loaded Dice|F:bomber@mountain^e ; L^e ; P:S10
Uplooking Bear|Медведь смотрит вверх|+1% Critical Power|5 Ticket|K^v ; T^v ; P:G13
Sitting Green Shirt Bear|Медведь в зелёной футболке|+10,000 Capacity|5 Ticket|F:bubble@clover^u ; O:tacky@clover^v ; P:G13 ; T^e
Shy Brown Bear|Стеснительный Brown Bear|+0.25% Bee Ability Pollen|5 Royal Jelly|Z:Выполнить 123 квеста Brown Bear=Complete 123 Brown Bear quests ; P:G132
Sitting Mother Bear|Сидящая Mother Bear|+0.5% Gifted Bee Pollen|10 Ticket|K@sunflower^e ; O:hydroponic@sunflower^e ; P:G132
Squashed Head Bear|Медведь со сплюснутой головой|+1% Super Crit Power|25 Bitterberry|M^e ; Q^e ; L^e ; K^n
Stretched Head Bear|Медведь с вытянутой головой|+1% Super Crit Power|25 Bitterberry|D:wild-windy^e ; Q^e ; L^e ; K^n
Panicked Science Bear|Паникующий Science Bear|+5% Mutated Bee Convert Rate|1 Enzymes|Z:Пчёлы с мутацией Radioactive находят на Pineapple Patch=Found by Radioactive bees in the Pineapple Patch ; Z:Использовать Micro-Converter в Hive Hub: шанс 1 к 500=Use a Micro-Converter in the Hive Hub: 1 in 500 ; T^e
Dapper From Above|Dapper Bear сверху|+0.5% Pollen|1 Ticket Planter|A:Сажать Tacky Planter подряд на пяти полях и собирать при 100%: Clover, Coconut, Stump, Pepper, Mountain Top=Plant a Tacky Planter in five fields in a row and harvest at 100%: Clover, Coconut, Stump, Pepper, Mountain Top ; Y:5 по нектару=by Nectar ; Q^b
Sideways Spirit Bear|Spirit Bear на боку|+10% Instant Tool Conversion|1 Glitter|Z:Extreme Memory Match, крайне редко=Extreme Memory Match, extremely rare ; U:petal-wand@hub^b ; Z:Использовать Glitter на Hub Field: шанс 1 к 500=Use Glitter in the Hub Field: 1 in 500
Glowering Gummy Bear|Хмурый Gummy Bear|+1% Honey Per Goo|1 Glue|Y:1 среди солдат Gummy Bear=among Gummy Soldiers ; Z:Давали за квест Gummy Bear на летнем Beesmas 2024=Was a reward for Gummy Bear’s quest in Beesmas summer 2024
Stranded Sun Bear|Застрявший Sun Bear|+10,000 Capacity|10 Jelly Beans|Z:Давали за все 6 квестов «Waiting With Sun Bear» осенью 2024 года=Was a reward for all 6 “Waiting With Sun Bear” quests, fall 2024
Royal Bear|Королевский медведь|+1% Super Crit Power|1 Purple Potion|Q^e ; P:M11,GM19 ; X:Mythic
#mob Мобы=Mobs
Menacing Mantis|Грозный богомол|+5% Pineapple Patch Pollen|1 Blue Extract|D:mantis^e ; F:rage@pine^v
Little Scorpion|Маленький скорпион|+5% Rose Field Pollen|1 Red Extract|D:scorpion^e ; F:basic@rose^v
Left Facing Ant|Муравей, смотрит влево|+1 Legendary Bee Attack|1 Ant Pass|R:ant-challenge^v ; F:lion@ant
Walking Stick Nymph|Идущий палочник-нимфа|+1% Bee Attack|3 Stinger|D:stick-nymph^e
Forward Facing Spider|Паук, смотрит прямо|+10% Spider Field Capacity|1 Enzymes|D:spider-mob^e ; K@spider^e ; F:demon@spider^v
Forward Facing Aphid|Тля, смотрит прямо|+1% Bee Attack|1 Magic Bean|D:aphid^r
Right Facing Stump Snail|Улитка, смотрит вправо|+5% Stump Field Pollen|1 Glue|D:stump-snail^r
Standing Bean Bug|Стоящий бобовый жук|+2% Pollen From Tools|5 Jelly Beans|D:bean-bugs^v ; Q^e
Small Blue Chick|Маленький синий цыплёнок|+2% Blue Pollen|1 Blue Extract|D:mondo-chick^v ; L^e ; P:G13
#animal Животные=Animals
Tadpole|Головастик|+3% Bubble Pollen|1 Blue Extract|Z:Лопнуть пузырь: шанс 1 к 1 000 000=Pop a bubble: 1 in 1,000,000 ; F:tadpole@mushroom^v
Happy Fish|Довольная рыбка|+3% Bubble Pollen|3 Ticket|K^v ; L^v ; T ; P:G26
Coiled Snake|Свернувшаяся змея|+1 Epic Bee Attack|3 Stinger|Q^r ; L^v ; T^u ; X:Sweet-n-Sour
Standing Caterpillar|Стоящая гусеница|+10% Rare Bee Pollen|1 Enzymes|U:super-scooper@pineapple^u ; L@pineapple ; H ; X:Sweet-n-Sour
Round Green Critter|Круглый зелёный зверёк|+2% Bee Gathering Pollen|1 Magic Bean|W@clover^v ; K@clover^v ; X:Woodland
Flying Magenta Critter|Летающий розовый зверёк|+2% Bee Gathering Pollen|1 Magic Bean|W@dandelion^v ; K@dandelion^v ; X:Woodland
Blue Triangle Critter|Синий треугольный зверёк|+2% Bee Gathering Pollen|1 Magic Bean|W@blueflower^v ; K@blueflower^v ; X:Woodland
Purple Pointed Critter|Фиолетовый остроухий зверёк|+2% Bee Gathering Pollen|1 Magic Bean|W@cactus^v ; K@cactus^v ; X:Woodland
Orange Leg Critter|Оранжевый зверёк с ножками|+2% Bee Gathering Pollen|1 Magic Bean|W@pumpkin^v ; K@pumpkin^v ; X:Woodland
#sign Знаки и надписи=Signs and symbols
Green Plus Sign|Зелёный плюс|+10,000 Capacity|3 Ticket|K ; Q ; L ; H ; T ; P:B10 ; X:Chartreuse
Green Check Mark|Зелёная галочка|+10,000 Capacity|3 Ticket|K ; Q ; L ; H ; T ; P:B10 ; X:Chartreuse
Red X|Красный крестик|+10% Convert Rate|1 Red Extract|K^u ; L^r ; H^u ; P:B15
Alert Icon|Восклицательный знак|+5% Red Bomb Pollen|3 Micro-Converter|K^r ; L^e ; T^v ; P:G26
Yellow Right Arrow|Жёлтая стрелка вправо|+5% Instant Bee Gather Conversion|3 Ticket|Q ; K ; X:Marigold
Yellow Left Arrow|Жёлтая стрелка влево|+5% Instant Bee Gather Conversion|3 Ticket|Q ; K ; X:Marigold
Green SELL|Зелёное «SELL»|+10% Convert Rate At Hive|5 Ticket|K@z0,hub^r ; L^v ; P:B32 ; X:Chartreuse
Yellow Hi|Жёлтое «Hi»|+10% Convert Rate|1 Enzymes|K^u ; H^r ; L^r ; P:B15
AFK|AFK|+10% Convert Rate At Hive|1 Red Extract|Z:Каждые 24 часа, проведённые в Hive Hub=After every 24 hours spent in the Hive Hub ; T^e ; L^b
Triple Exclamation|Три восклицательных знака|+1% Critical Power|1 Loaded Dice|Z:Выбросить одно и то же поле 3 раза подряд кубиком Field Dice=Roll the same field 3 times in a row with Field Dice ; L^b
Eighth Note|Восьмая нота|+1% Critical Power|5 Ticket|F:music!h^v ; P:B225 ; L^b
Barcode|Штрихкод|+10% Convert Rate|3 Soft Wax|F:digital!h^r ; K@z5^r ; H^v ; P:S10
Atom Symbol|Атом|+5% Instant Bomb Conversion|5 Neonberry|U:pulsar^e ; Z:Находят пчёлы с мутацией Radioactive, очень редко=Found by Radioactive bees, very rare ; O:pesticide^b ; P:GS9
Green Circle|Зелёный круг|+1% Critical Power|3 Ticket|F:commander!h^u ; T^u ; L^r ; P:B225,S19,G26 ; H ; X:Chartreuse
Blue Square|Синий квадрат|+2% Critical Power|5 Ticket|F:bumble!h^r ; L^v ; P:B897,S49,G66 ; H
Black Diamond|Чёрный ромб|+3% Critical Power|1 Caustic Wax|D:tunnel-bear^b ; F:diamond!u^e ; L^b
Pale Heart|Бледное сердце|+2% Bee Gathering Pollen|50 Strawberry|F:*baby!h^v ; F:puppy!h^u ; O:petal@strawberry^v ; C:300
Mythic M|Мифическая М|+1% Mythic Bee Pollen|10 Ticket|Y:25 по пыльце мифических пчёл=by Mythic Bee Pollen ; P:M11,GM19 ; X:Mythic
Royal Symbol|Королевский символ|+1% Super Crit Power|1 Purple Potion|M^b ; P:GM8
Satisfying Nectar Icon|Значок Satisfying-нектара|+2% White Pollen|1 Satisfying Vial|J:satisfying
Refreshing Nectar Icon|Значок Refreshing-нектара|+1% Unique Instant Conversion|1 Refreshing Vial|J:refreshing
Motivating Nectar Icon|Значок Motivating-нектара|+0.25% Bee Ability Rate|1 Motivating Vial|J:motivating
Invigorating Nectar Icon|Значок Invigorating-нектара|+2% Red Pollen|1 Invigorating Vial|J:invigorating
Comforting Nectar Icon|Значок Comforting-нектара|+2% Blue Pollen|1 Comforting Vial|J:comforting
#thing Вещи=Things
Pink Cupcake|Розовый капкейк|+0.5% Honey Per Goo|50 Strawberry|F:*stubborn@strawberry^r ; K@strawberry^e ; O:candy@strawberry^e ; P:G26 ; C:600 ; X:Sweet-n-Sour
Rubber Duck|Резиновая уточка|+10% Rare Bee Pollen|3 Ticket|K ; H ; L ; P:B10 ; C:30 ; X:Marigold
Baseball Swing|Бейсболист|+2% Pollen From Tools|5 Jelly Beans|K@z0^u ; L ; T^u ; P:B15 ; X:Marigold
Yellow Coffee Mug|Жёлтая кружка|+10% Convert Rate|1 Oil|K ; H ; L ; P:B9
Launching Rocket|Взлетающая ракета|+15,000 Capacity|10 Whirligig|F:gummy@clover ; L ; H^u ; T^u ; P:B32
Thumbs Up Hand|Большой палец вверх|+10,000 Capacity|5 Ticket|Q ; F:*cool@stump^r ; T^v
Peace Sign Hand|Рука «мир»|+10% Convert Rate|5 Ticket|Q ; F:*cool@pepper^r ; T^v
Traffic Light|Светофор|+10,000 Capacity|3 Neonberry|F:shocked!h ; T^u ; C:300
Window|Окно|+1% Honey At Hive|3 Soft Wax|L^u ; P:B225,G13 ; T^r
Simple Skyscraper|Небоскрёб|+1% Honey At Hive|3 Micro-Converter|K@mountain^r ; L^u ; P:B225 ; T^r
Colorful Buttons|Цветные кнопки|+10% Convert Rate|5 Jelly Beans|L ; O:tacky^r ; H^u ; P:B32
Giraffe|Жираф|+10% Convert Rate|5 Ticket|K@z15 ; H^u ; L^u ; P:B32,G13 ; T
Silly Tongue|Высунутый язык|+2% Honey From Tokens|25 Gumdrops|F:rascal@pineapple^u ; O:candy@pineapple^v ; X:Sweet-n-Sour
White Flag|Белый флаг|+2% White Pollen|1 Oil|U:rake@spider^r ; L@spider^r ; H
Pyramid|Пирамида|+19% Cactus Field Capacity|5 Ticket|F:lion@cactus^r ; H^v ; P:G13
Tiny House|Крошечный домик|+10% Convert Rate At Hive|50 Sunflower Seed|K@z0 ; T
TNT|TNT|+2% Bomb Pollen|3 Soft Wax|F:demo!h^u ; Z:Выстрелить из любой пушки: шанс 1 к 25 000=Use any Cannon: 1 in 25,000
Wishbone|Косточка желаний|+1% Critical Power|5 Field Dice|U:scythe@cactus^v ; H^u ; L^u ; P:B32
Yellow Umbrella|Жёлтый зонт|+10% Instant Rare Bee Conversion|1 Cloud Vial|Q ; T ; L
Red Palm Hand|Красная ладонь|+2% Red Field Capacity|1 Hard Wax|F:rage@stump^u ; K^e ; L^e ; P:B972,GG7
Yellow Sticky Hand|Жёлтая липкая рука|+0.5% Honey Per Goo|1 Glue|F:gummy@sunflower^v ; Z:Использовать Glue в Hive Hub: шанс 1 к 100=Use Glue in the Hive Hub: 1 in 100 ; T^e ; K^b ; P:B897,G132
Yellow Walking Wiggly Person|Жёлтый шагающий человечек|+5% Movement Collection Pollen|25 Gumdrops|A:Наступить в Basic Boots на особый цветок: у каждого игрока он свой. Ищи в стартовой зоне (кроме Mushroom Field), зоне 5 или 10 пчёл=Step on a special flower in Basic Boots: it differs for each player. Look in the starter zone (except the Mushroom Field), 5 Bee Zone or 10 Bee Zone
Auryn|Аурин|+3% Capacity|1 Swirled Wax|A:Быть в игре 7 дней подряд, перерыв не больше 15 минут=Stay in the game for 7 days straight, breaks of up to 15 minutes ; Q^b ; L^f
Pink Chair|Розовый стул|+0.25% Bee Ability Pollen|10 Ticket|Q^v ; F:shy!h^e ; L^e ; P:G13177,*6
Doodle S|Буква S из тетради|+10,000 Capacity|5 Ticket|Q^u ; K@spider^r ; H^u
Eviction|Выселение|+20,000 Capacity|1 Hard Wax|Z:Выбросить стикер: шанс 1 к 5 000=Discard a sticker: 1 in 5,000 ; Z:Выбросить Beequip: шанс 1 к 2 500=Discard a Beequip: 1 in 2,500
Fork And Knife|Вилка и нож|+2% White Field Capacity|500 Treat|Z:Квесты Polar Bear: шанс 1 к 500=Polar Bear quests: 1 in 500 ; P:S10
Shining Halo|Сияющий нимб|+0.5% Pollen|1 Glitter|Q^v ; L^e ; T^e
Jack-O-Lantern|Тыквенный фонарь|+19% Pumpkin Patch Capacity|3 Soft Wax|F:rascal@pumpkin^e ; K@pumpkin^v ; O:heat@pumpkin^r
Small Shield|Маленький щит|+0.5% Dodge Chance|1 Hard Wax|Z:Бронированная тля, крайне редко=Armored Aphid, extremely rare ; R:robo-challenge^v
Robot Head|Голова робота|+1% Duped Ability Pollen|1 Robo Pass|R:robo-challenge^e ; Z:Использовать Micro-Converter в Hive Hub: шанс 1 к 2 500=Use a Micro-Converter in the Hive Hub: 1 in 2,500 ; T^e
Cyan Hilted Sword|Меч с голубой рукоятью|+2% Bee Attack|10 Stinger|Y:25 по скорости победы над Coconut Crab=for the fastest Coconut Crab kill ; D:coconut-crab^b
Cool Backpack|Крутой рюкзак|+1% Capacity|1 Blue Extract|M^e ; O:blue-clay@mountain^e
Standing Beekeeper|Стоящий пчеловод|+2% White Pollen|1 Oil|A:Надеть определённые вещи из Mountain Top Shop и подождать=Equip certain gear from the Mountain Top Shop, then wait a while ; L^b
Red Wailing Cry|Красный плач|+2% Instant Red Bee Conversion|3 Stinger|A:Потратить 100 000 Royal Jelly подряд и не получить мифическую пчелу=Use 100,000 Royal Jelly in a row without getting a Mythic Bee ; Z:Яростная тля (Rage Aphid), крайне редко=Rage Aphid, extremely rare
Hourglass|Песочные часы|+20,000 Capacity|5 Ticket|Z:Wealth Clock: шанс 1 к 250=Wealth Clock: 1 in 250 ; O:plenty@clover^v ; P:G132 ; X:Glass
Wall Crack|Трещина в стене|+10% Colorless Bee Convert Rate|10 Ticket|Q^e ; H^b ; P:B2242
#nature Природа и небо=Nature and sky
Simple Sun|Солнышко|+10% Convert Rate|5 Ticket|K ; H ; L ; P:B10,G13 ; C:100 ; X:Marigold
Simple Mountain|Гора|+19% Mountain Top Field Capacity|10 Whirligig|F:basic@mountain^r ; I@mountain^r ; L@mountain^r ; K@mountain^r ; C:250
Rhubarb|Ревень|+2% Bee Gathering Pollen|50 Pineapple|U:petal-wand@pineapple^r ; V@pineapple^e ; P:B897,G26 ; X:Sweet-n-Sour
Sprout|Росток|+1% Capacity|1 Magic Bean|W^v ; X:Chartreuse
Palm Tree|Пальма|+19% Coconut Field Capacity|10 Coconut|K@coconut^v ; O@coconut^v ; Z:Набор Tropical Bundle в каталоге Bee Bear=Tropical Bundle in Bee Bear’s Catalog
Lightning|Молния|+1% Tool Swing Speed|3 Micro-Converter|Q ; U:spark-staff^r ; L^v
Simple Cloud|Облако|+1% White Pollen|1 Cloud Vial|Q ; D:wild-windy ; P:B32
Grey Raining Cloud|Дождевая туча|+2% Blue Pollen|3 Cloud Vial|Z:Использовать Cloud Vial на Clover Field: шанс 1 к 250=Use a Cloud Vial in the Clover Field: 1 in 250 ; D:wild-windy^v
Tornado|Торнадо|+10% Tornado Pollen|3 Cloud Vial|D:wild-windy^e ; Y:5 по токенам Wild Windy Bee=by Wild Windy Bee tokens
Small Flame|Огонёк|+3% Flame Pollen|1 Red Extract|F:fire!u^u ; U:scythe@blueflower^v
Dark Flame|Тёмное пламя|+3% Flame Pollen|5 Stinger|F:demon!u^e ; O:heat@pine^r ; X:Mythic
Waxing Crescent Moon|Растущий месяц|+1% Capacity|10 Moon Charm|E ; C:400
Glowing Smile|Светящаяся улыбка|+2% Capacity|1 Glitter|Y:25 по светлячкам=by fireflies ; E^e
Saturn|Сатурн|+1% Mark Ability Pollen|5 Ticket|A:Соединить 10 меток (Marks) одновременно=Connect 10 Marks at once ; T^b
Black Star|Чёрная звезда|+3% Bomb Pollen|1 Black Balloon|D:tunnel-bear^b ; Q^e ; Z:Бронзовый генератор Star Amulet: шанс 1 к 100 000=Bronze Star Amulet Generator: 1 in 100,000 ; P:GS15 ; C:10000
Cyan Star|Голубая звезда|+3% Instant Gifted Bee Conversion|10 Ticket|E^n ; Z:Алмазный генератор Star Amulet: шанс 1 к 10 000=Diamond Star Amulet Generator: 1 in 10,000 ; P:*6,GS15,GG14,GD10 ; C:10000
Shining Star|Сияющая звезда|+0.5% Gifted Bee Pollen|10 Ticket|Z:Находят очень довольные gifted-пчёлы, почти невозможно=Found by very happy Gifted Bees, nearly impossible ; E^n ; Z:Золотой генератор Star Amulet: шанс 1 к 100 000=Gold Star Amulet Generator: 1 in 100,000 ; P:*6,GS15,GG14,GD10 ; C:10000
Small Tickseed|Кореопсис|+5% Sunflower Field Pollen|10 Honeysuckle|U:clippers,scissors@sunflower,pumpkin^r ; F:bucko@sunflower,pumpkin^u ; O@sunflower^v
Small White Daisy|Белая ромашка|+1% White Pollen|10 Honeysuckle|U:clippers,scissors@spider,pineapple^r ; F:hasty@spider,pineapple^u ; O@spider^v
Small Pink Tulip|Розовый тюльпан|+5% Mushroom Field Pollen|10 Honeysuckle|U:clippers,scissors@mushroom,strawberry^r ; F:riley@mushroom,strawberry^u ; O@strawberry^v
Small Dandelion|Одуванчик|+5% Dandelion Field Pollen|10 Honeysuckle|U:clippers,scissors@dandelion,clover^r ; F:frosty@dandelion,clover^u ; O@dandelion^v
Purple 4-Point Flower|Фиолетовый цветок|+1% Super Crit Power|10 Ticket|U:clippers,scissors@hub^b ; Z:Использовать Purple Potion в Hive Hub: шанс 1 к 250=Use a Purple Potion in the Hive Hub: 1 in 250 ; P:M57 ; X:Mythic
#game Игры Roblox=Roblox games
Grey Diamond Logo|Серый ромб|+2% Event Bee Pollen|3 Micro-Converter|Q^r ; T^e ; P:S10
Orphan Dog|Бездомный пёс|+2% Bee Gathering Pollen|3 Ticket|K ; H ; T^r
Pizza Delivery Man|Доставщик пиццы|+10% Red Bee Convert Rate|3 Ticket|K^r ; H ; T
Interrobang Block|Блок «?!»|+1% Critical Power|3 Ticket|K ; H ; T^r
Theatrical Intruder|Театральный злодей|+1% Bee Attack|3 Ticket|K^r ; H ; T^r
Desperate Booth|Палатка «помогите»|+2% Honey From Tokens|3 Ticket|K^r ; H ; T^r
Built Ship|Собранный корабль|+2% Blue Field Capacity|3 Ticket|K^r ; H ; T^v
Grey Shape Companion|Серый питомец|+2% Honey From Tokens|3 Ticket|K^r ; H ; T^r
Evil Pig|Злая свинка|+1 Epic Bee Attack|3 Ticket|K ; H ; T^r
Waving Townsperson|Горожанин машет рукой|+10% Blue Bee Convert Rate|3 Ticket|K^r ; H ; T^r
Cop And Robber|Полицейский и вор|+0.5 Blue Bee Attack|3 Ticket|K^r ; H
#art Рисунки и искусство=Drawings and art
Tough Potato|Крутая картошка|+1% Bee Attack|3 Stinger|Q^u ; H^u ; T^r
Young Elf|Юный эльф|+2% Ungifted Bee Pollen|5 Paper Planter|K@cactus^v ; L@cactus^u ; H
Shrugging Heart|Сердце пожимает плечами|+2% Red Pollen|1 Red Extract|K@rose^v ; H^v
Classic Killroy|Килрой|+1% White Pollen|5 Ticket|H
Killroy With Hair|Килрой с волосами|+10% Convert Rate|5 Ticket|H^v
Taunting Doodle Person|Дразнящийся человечек|+1% Critical Power|1 Enzymes|Q^e ; K@z15^b ; H^b ; T^b
Prehistoric Hand|Первобытная ладонь|+20% Convert Rate|1 Hard Wax|Q^e ; K@z35^v ; L@z35^v ; H^e ; P:GG7
Prehistoric Boar|Первобытный кабан|+2% Capacity|1 Hard Wax|Q^e ; K@z35^v ; L@z35^v ; H^e ; P:GG7
Red Doodle Person|Красный человечек|+2% Red Field Capacity|1 Red Extract|O:red-clay^b ; Z:Использовать Red Extract в Hive Hub: шанс 1 к 1 000=Use a Red Extract in the Hive Hub: 1 in 1,000 ; H^v
Pearl Girl|Девушка с жемчужиной|+2% White Field Capacity|1 Swirled Wax|Q^e ; L^b ; T^f ; P:G13177,*6
Abstract Color Painting|Абстрактная картина|+20,000 Capacity|1 Purple Potion|Q^e ; K@hub^b ; L^b ; T^f
Prism Painting|Картина с призмой|+5% Legendary Bee Pollen|10 Ticket|Q^v ; T^e
Banana Painting|Картина с бананом|+5% Legendary Bee Pollen|10 Ticket|Q^v ; T^e
Moai|Моаи|+2% Capacity|10 Ticket|F:exhausted!h^b ; H^b ; P:S97,GS9
Nessie|Несси|+2% Event Bee Pollen|10 Ticket|H^f ; Q^f
#deco Украшения=Decorations
Ionic Column Top|Верх ионической колонны|+20,000 Capacity|1 Hard Wax|Q^v ; L@z15^b
Ionic Column Middle|Середина ионической колонны|+20,000 Capacity|1 Hard Wax|Q^r ; L@z5^e
Ionic Column Base|Основание ионической колонны|+20,000 Capacity|1 Hard Wax|Q^v ; L@z0^b
Orange Step Array|Оранжевые ступеньки|+5 Convert Amount|1 Enzymes|Q^v ; F:hasty!h^v ; K@sunflower,pumpkin^e ; L^e ; P:G44
Orange Green Tri Deco|Оранжево-зелёный узор|+5 Convert Amount|1 Enzymes|Q^v ; K@dandelion,pumpkin^e ; I@pumpkin^e ; L^e ; P:G44
Orange Swirled Marble|Оранжевый шарик|+3% Flame Pollen|3 Smooth Dice|Q^v ; K^b ; K@hub^e ; P:S24,D10 ; L^b ; X:Glass
Blue And Green Marble|Сине-зелёный шарик|+2% Blue Pollen|3 Smooth Dice|Q^v ; K^b ; K@hub^e ; P:S24,D10 ; L^b ; X:Glass
Yellow Swirled Marble|Жёлтый шарик|+0.5% Honey Per Pollen|3 Smooth Dice|Q^v ; K^b ; K@hub^e ; P:S24,D10 ; L^b ; X:Glass
Diamond Cluster|Россыпь алмазов|+15% Convert Rate|10 Ticket|F:diamond@mountain^e ; F:*diamond^b ; Z:Алмазная тля, очень редко=Diamond Aphid, very rare ; P:D10,GD10 ; H ; X:Glass
Diamond Trim|Алмазная кромка|+0.5% Honey Per Pollen|10 Ticket|Z:Алмазная тля, нередко=Diamond Aphid, uncommon ; P:D20,GD10 ; X:Glass
Cyan Decorative Border|Голубая кромка|+0.5% Honey Per Pollen|10 Ticket|Z:Mega Memory Match, крайне редко=Mega Memory Match, extremely rare ; L^b ; P:D20,GS9,GD10
Left Gold Swirl Fleuron|Золотой завиток, левый|+0.5% Honey Per Pollen|10 Ticket|Y:100 по мёду=by honey ; D:stump-snail^f ; P:G1186,GG114
Right Gold Swirl Fleuron|Золотой завиток, правый|+0.5% Honey Per Pollen|10 Ticket|Y:100 по мёду=by honey ; D:stump-snail^f ; P:G1186,GG114
Left Shining Diamond Fleuron|Алмазный завиток, левый|+0.5% Honey Per Pollen|10 Ticket|Y:100 по синей пыльце=by Blue Pollen ; P:D200,GD97
Right Shining Diamond Fleuron|Алмазный завиток, правый|+0.5% Honey Per Pollen|10 Ticket|Y:100 по синей пыльце=by Blue Pollen ; P:D200,GD97
Left Mythic Gem Fleuron|Мифический завиток, левый|+0.5% Honey Per Pollen|10 Ticket|Y:100 по красной пыльце=by Red Pollen ; P:M57,GM26
Right Mythic Gem Fleuron|Мифический завиток, правый|+0.5% Honey Per Pollen|10 Ticket|Y:100 по красной пыльце=by Red Pollen ; P:M56,GM26
Purple Fleuron|Пурпурный завиток|+1% Super Crit Power|1 Purple Potion|P:M6,GM19 ; L^b ; X:Mythic
#fungus Грибы=Mushrooms
Spore Covered Puffshroom|Гриб в спорах|+2% Pollen From Tools|3 Soft Wax|I ; C:1200
White Button Mushroom|Шампиньон|+25% Common Bee Pollen|3 Soft Wax|I@z5 ; L@z5^v
Fly Agaric Mushroom|Мухомор|+10% Rare Bee Pollen|3 Soft Wax|I@z0 ; L@z0^v
Porcini Mushroom|Белый гриб|+5% Epic Bee Pollen|3 Soft Wax|I@z15 ; L@z15^v
Oiler Mushroom|Маслёнок|+5% Epic Bee Pollen|3 Soft Wax|I@z10 ; L@z10^v
Morel Mushroom|Сморчок|+10% Rare Bee Pollen|3 Soft Wax|I@mountain ; L@mountain^e
Chanterelle Mushroom|Лисичка|+5% Epic Bee Pollen|3 Soft Wax|I@z35 ; L@z35^v
Shiitake Mushroom|Шиитаке|+1% Event Bee Pollen|1 Hard Wax|I@z0,z10^v ; L@z0,z10^e
Black Truffle Mushroom|Чёрный трюфель|+5% Legendary Bee Pollen|1 Hard Wax|Y:10 по урону одному грибу=by damage to a single puffshroom ; Z:Эпические и более редкие грибы, невероятно редко=Epic or rarer puffshrooms, unbelievably rare
Prismatic Mushroom|Радужный гриб|+1% Mythic Bee Pollen|1 Caustic Wax|Z:Отдать все остальные стикеры с грибами в Sticker Stack=Put all other mushroom stickers in the Sticker Stack ; Z:Мифические грибы, невероятно редко=Mythic puffshrooms, unbelievably rare
#leaf Листья=Leaves
Blowing Leaf|Летящий лист|+1% White Pollen|3 Cloud Vial|V^e ; D:wild-windy^r
Cordate Leaf|Сердцевидный лист|+1% Capacity|5 Ticket|V@sunflower,rose ; L@sunflower,rose^v
Cunate Leaf|Клиновидный лист|+1% Capacity|5 Ticket|V@strawberry,pumpkin ; L@strawberry,pumpkin^v
Elliptic Leaf|Эллиптический лист|+1% Capacity|5 Ticket|V@blueflower,pine ; L@blueflower,pine^v
Hastate Leaf|Копьевидный лист|+1% Capacity|5 Ticket|V@spider,pepper ; L@spider,pepper^v
Lanceolate Leaf|Ланцетный лист|+1% Capacity|5 Ticket|V@dandelion,bamboo ; L@dandelion,bamboo^v
Lyrate Leaf|Лировидный лист|+1% Capacity|5 Ticket|V@clover,mountain ; L@clover,mountain^v
Oblique Leaf|Косой лист|+1% Capacity|5 Ticket|V@hub,coconut ; L@coconut^v
Rhomboid Leaf|Ромбовидный лист|+1% Capacity|5 Ticket|V@cactus,stump ; L@cactus,stump^v
Reniform Leaf|Почковидный лист|+1% Capacity|5 Ticket|V@mushroom,stump ; L@mushroom,stump^v
Spatulate Leaf|Лопатчатый лист|+1% Capacity|5 Ticket|V@pineapple,pine,pumpkin ; L@pineapple,pine^v
#tool Инструменты=Tools
Scooper|Совок|+2% Pollen From Tools|3 Ticket|U:scooper^e ; U:scooper@mountain,hub+
Rake|Грабли|+2% Pollen From Tools|3 Ticket|U:rake^e ; U:rake@coconut,hub+
Clippers|Секатор|+2% Pollen From Tools|3 Ticket|U:clippers^e ; U:clippers@pine,hub+
Magnet|Магнит|+2% Pollen From Tools|3 Ticket|U:magnet^e ; U:magnet@pineapple,hub+
Vacuum|Пылесос|+2% Pollen From Tools|3 Ticket|U:vacuum^e ; U:vacuum@rose,hub+
Super-Scooper|Супер-совок|+2% Pollen From Tools|3 Ticket|U:super-scooper^e ; U:super-scooper@clover,hub+
Pulsar|Пульсар|+2% Pollen From Tools|3 Neonberry|U:pulsar^e ; U:pulsar@spider,hub+
Electro-Magnet|Электромагнит|+2% Pollen From Tools|3 Ticket|U:electro-magnet^e ; U:electro-magnet@stump,hub+
Scissors|Ножницы|+2% Pollen From Tools|3 Ticket|U:scissors^e ; U:scissors@pumpkin,hub+
Honey Dipper|Медовая ложка|+2% Pollen From Tools|3 Ticket|U:honey-dipper^e ; U:honey-dipper@pepper,hub+
Bubble Wand|Пузырьковая палочка|+2% Pollen From Tools|1 Blue Extract|U:bubble-wand^e ; U:bubble-wand@strawberry,hub+
Scythe|Коса|+2% Pollen From Tools|1 Red Extract|U:scythe^e ; U:scythe@bamboo,hub+
Golden Rake|Золотые грабли|+2% Pollen From Tools|3 Ticket|U:golden-rake^e ; U:golden-rake@cactus,hub+
Spark Staff|Искровой посох|+2% Pollen From Tools|3 Micro-Converter|U:spark-staff^e ; U:spark-staff@mountain,hub+
Porcelain Dipper|Фарфоровая ложка|+2% Pollen From Tools|3 Soft Wax|U:porcelain-dipper^e ; U:porcelain-dipper@sunflower,hub+
Petal Wand|Лепестковый жезл|+2% Pollen From Tools|10 Moon Charm|U:petal-wand^e ; U:petal-wand@dandelion,hub+
Tide Popper|Приливный трезубец|+2% Pollen From Tools|1 Blue Extract|U:tide-popper^f ; U:tide-popper@mushroom,hub+
Dark Scythe|Тёмная коса|+2% Pollen From Tools|1 Red Extract|U:dark-scythe^f ; U:dark-scythe@blueflower,hub+
Gummyballer|Гаммиболлер|+2% Pollen From Tools|25 Gumdrops|U:gummyballer^f ; U:gummyballer@clover,hub+
#mas Beesmas=Beesmas
Green Beesmas Light|Зелёная гирлянда|+1% Critical Power|3 Neonberry|G:зелёный=green
Blue Beesmas Light|Синяя гирлянда|+2% Blue Pollen|3 Neonberry|G:синий=blue
Red Beesmas Light|Красная гирлянда|+2% Red Pollen|3 Neonberry|G:красный=red
Yellow Beesmas Light|Жёлтая гирлянда|+10% Convert Rate|3 Neonberry|G:жёлтый=yellow
Critter In A Stocking|Зверёк в носке|+2% Bee Gathering Pollen|1 Magic Bean|Z:Носки Brown Bear, крайне редко=Brown Bear’s Stockings, extremely rare ; Z:Набор Critter Comforts Pack в каталоге Bee Bear=Critter Comforts Pack in Bee Bear’s Catalog
Flying Festive Bee|Летящая Festive Bee|+10% Red Bee Convert Rate|1 Red Extract|Z:Подарки и венки Festive Bee на красных полях, невероятно редко, с уровнем чаще=Festive Gifts and Festive Wreaths in red fields, unbelievably rare, better with level ; C:
Flying Bee Bear|Летящий Bee Bear|+1% Event Bee Pollen|10 Ticket|Z:Праздничные ростки, редко=Festive Sprouts, rare ; O:festive^r
Party Robo Bear|Robo Bear на празднике|+1% Duped Ability Pollen|1 Robo Pass|Z:32-й ранг Robo Party Cake=Rank 32 of the Robo Party Cake ; Z:Праздничный Mega Mechsquito, невероятно редко=Party Mega Mechsquito, unbelievably rare
Festive Pufferfish|Праздничная рыба-ёж|+2% Bomb Pollen|10 Ticket|Z:Была в подарочной коробке Pokey Gift Box 2024 года=Was in the 2024 Pokey Gift Box ; Z:Давали за 17-й квест Bee Bear зимой 2024/25=Was a reward for Bee Bear’s 17th quest, winter 2024/25
Festive Pea|Праздничная горошина|+1% Gifted Bee Attack|1 Magic Bean|Z:Верховные ростки во время Beesmas=Supreme Sprouts during Beesmas
BBM From Below|BBM снизу|x1.01 Pollen|1 Box-O-Frogs|X:Mondo
#staff Выдают люди=Given by people
Play Button|Кнопка Play|+10,000 Capacity|10 Ticket|Z:Раздают некоторые авторы видео=Given out by certain video creators
Gamer Chat Icon|Значок игрового чата|+10,000 Capacity|10 Ticket|Z:Выдаёт команда официального Discord игры=Given out by staff of the official Discord`,
};

/* знаки звёзд: даты (день.месяц), поле, какого gifted-яйца у принтера нет */
const STAR_SIGNS = `Capricorn|Козерог|22.12-19.1|stump|G
Aquarius|Водолей|20.1-18.2|mushroom|G
Pisces|Рыбы|19.2-20.3|pineapple|G
Aries|Овен|21.3-19.4|pepper|D
Taurus|Телец|20.4-20.5|rose|D
Gemini|Близнецы|21.5-20.6|dandelion|D
Cancer|Рак|21.6-22.7|clover|D
Leo|Лев|23.7-22.8|sunflower|D
Virgo|Дева|23.8-22.9|bamboo|D
Libra|Весы|23.9-22.10|blueflower|G
Scorpio|Скорпион|23.10-21.11|spider|G
Sagittarius|Стрелец|22.11-21.12|mountain|G`;

const STICKER_BUFFS = { // бонус по-русски, число стоит впереди
  Pollen: 'пыльцы', 'Red Pollen': 'красной пыльцы', 'Blue Pollen': 'синей пыльцы', 'White Pollen': 'белой пыльцы', 'Bomb Pollen': 'пыльцы бомб', 'Red Bomb Pollen': 'пыльцы красных бомб', 'Blue Bomb Pollen': 'пыльцы синих бомб', 'Buzz Bomb Pollen': 'пыльцы Buzz Bomb', 'Bubble Pollen': 'пыльцы пузырей', 'Flame Pollen': 'пыльцы огня', 'Scratch Pollen': 'пыльцы Scratch', 'Tornado Pollen': 'пыльцы торнадо',
  'Common Bee Pollen': 'пыльцы обычных пчёл', 'Rare Bee Pollen': 'пыльцы редких пчёл', 'Epic Bee Pollen': 'пыльцы эпических пчёл', 'Legendary Bee Pollen': 'пыльцы легендарных пчёл', 'Mythic Bee Pollen': 'пыльцы мифических пчёл', 'Event Bee Pollen': 'пыльцы ивентовых пчёл', 'Gifted Bee Pollen': 'пыльцы gifted-пчёл', 'Ungifted Bee Pollen': 'пыльцы обычных, не gifted, пчёл',
  'Bee Ability Pollen': 'пыльцы способностей пчёл', 'Duped Ability Pollen': 'пыльцы повторённых способностей', 'Mark Ability Pollen': 'пыльцы меток', 'Bee Gathering Pollen': 'пыльцы, которую собирают пчёлы', 'Bee Gather Pollen': 'пыльцы, которую собирают пчёлы', 'Pollen From Tools': 'пыльцы с инструмента', 'Movement Collection Pollen': 'пыльцы на ходу',
  Capacity: 'вместимости', 'Red Field Capacity': 'вместимости на красных полях', 'Blue Field Capacity': 'вместимости на синих полях', 'White Field Capacity': 'вместимости на белых полях',
  'Honey At Hive': 'мёда у улья', 'Honey From Tokens': 'мёда с токенов', 'Honey Per Pollen': 'мёда за пыльцу', 'Honey Per Goo': 'мёда за слизь', 'Convert Rate': 'скорости конвертации', 'Convert Rate At Hive': 'скорости конвертации у улья', 'Convert Amount': 'к конвертации', 'Red Bee Convert Rate': 'конвертации красных пчёл', 'Blue Bee Convert Rate': 'конвертации синих пчёл', 'Colorless Bee Convert Rate': 'конвертации бесцветных пчёл', 'Mutated Bee Convert Rate': 'конвертации пчёл с мутацией',
  'Instant Event Bee Conversion': 'мгновенной конвертации ивентовых пчёл', 'Instant Colorless Bee Conversion': 'мгновенной конвертации бесцветных пчёл', 'Instant Red Bee Conversion': 'мгновенной конвертации красных пчёл', 'Instant Rare Bee Conversion': 'мгновенной конвертации редких пчёл', 'Instant Gifted Bee Conversion': 'мгновенной конвертации gifted-пчёл', 'Instant Bee Gather Conversion': 'мгновенной конвертации сбора пчёл', 'Instant Tool Conversion': 'мгновенной конвертации с инструмента', 'Instant Bomb Conversion': 'мгновенной конвертации с бомб', 'Unique Instant Conversion': 'мгновенной конвертации (отдельный множитель)',
  'Critical Power': 'силы крита', 'Super Crit Power': 'силы супер-крита', 'Bee Attack': 'атаки пчёл', 'Rare Bee Attack': 'к атаке редких пчёл', 'Epic Bee Attack': 'к атаке эпических пчёл', 'Legendary Bee Attack': 'к атаке легендарных пчёл', 'Gifted Bee Attack': 'атаки gifted-пчёл', 'Blue Bee Attack': 'к атаке синих пчёл',
  'Bee Movespeed': 'скорости пчёл', 'Bee Ability Rate': 'частоты способностей', 'Ability Token Lifespan': 'времени жизни токенов способностей', 'Tool Swing Speed': 'скорости инструмента', 'Dodge Chance': 'шанса уклониться', 'Ticket Chance': 'шанса билета',
};
const STICKER_RARE = { u: ['нередко', 'uncommon'], r: ['редко', 'rare'], v: ['очень редко', 'very rare'], e: ['крайне редко', 'extremely rare'], n: ['почти невозможно', 'nearly impossible'], b: ['невероятно редко', 'unbelievably rare'], f: ['немыслимо редко', 'unfathomably rare'] };
const STICKER_ZONES = { z0: ['стартовая зона', 'Starter Zone'], z5: ['зона 5 пчёл', '5 Bee Zone'], z10: ['зона 10 пчёл', '10 Bee Zone'], z15: ['зона 15 пчёл', '15 Bee Zone'], z35: ['зона 35 пчёл', '35 Bee Zone'] };

/* STICKERS[id] = [англ. имя, рус. имя, бонус, предмет, способы, что делает].
   STICKER_GROUPS: группы для куп на карте; строки с «#имя Рус=Eng» внутри блока sk-rest открывают группу sk-имя (как ряды в альбоме игры).
   STICKER_KINDS: те же группы списком { id, ru, items } — для списка «соседи» в статье стикера. */
const STICKERS = {}, STICKER_GROUPS = { 'sk-hive': [], 'sk-stamp': [], 'sk-cub': [], 'sk-vouch': [], 'sk-star': [] }, STICKER_KINDS = [];
{
  const E = LANG === 'en', two = s => { const i = s.indexOf('='); return E ? s.slice(i + 1) : s.slice(0, i); };
  const add = (g, en, ru, buff, gift, ways, what) => {
    const id = 'st-' + en.toLowerCase().replace(/[^a-z0-9]+/g, '-'), m = buff.match(/^([+x][\d.,]+%?) (.+)$/), field = m[2].match(/^(.+(?:Field|Patch|Forest)) (Pollen|Capacity)$/);
    const num = E ? m[1] : m[1].replace(/,/g, ' ').replace('.', ',').replace('x', '×');
    const f = field && Object.keys(FIELDS).find(k => FIELDS[k][0] === field[1]);
    if (!f && !STICKER_BUFFS[m[2]]) throw Error('стикер, бонус: ' + buff);
    STICKERS[id] = [en, ru, E ? buff : f ? `${num} ${field[2] === 'Pollen' ? 'пыльцы' : 'вместимости'}: ${FIELDS[f][1]}` : m[2] === 'Bee Attack' && !num.includes('%') ? num : `${num} ${STICKER_BUFFS[m[2]]}`, gift, ways, what && two(what)];
    STICKER_GROUPS[g].push(id); return id;
  };
  let cur;
  for (const g in STICKER_ROWS) for (const l of STICKER_ROWS[g].trim().split('\n')) {
    if (l[0] === '#') { const i = l.indexOf(' '); cur = 'sk-' + l.slice(1, i); STICKER_KINDS.push({ id: cur, ru: two(l.slice(i + 1)), items: STICKER_GROUPS[cur] = [] }); continue; }
    add(g === 'sk-rest' ? cur : g, ...l.split('|'));
  }
  for (const f of Object.keys(FIELDS)) {
    const [en, ru] = FIELDS[f], ant = f === 'ant';
    add('sk-stamp', en + ' Stamp', 'Марка: ' + ru, ant ? '+0.5% Bee Attack' : `+10% ${en} Pollen`, '10 Ticket', ant ? 'Y:25 в Ant Challenge=in the Ant Challenge ; R:ant-challenge^f' : `Y:25 по пыльце на этом поле=by pollen in this field ; K@${f}^f${f === 'hub' ? '' : ` ; O@${f}^f`}`);
  }
  const M = E ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] : ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  for (const l of STAR_SIGNS.split('\n')) {
    const [en, ru, when, f, no] = l.split('|'), day = s => { const [d, m] = s.split('.'); return E ? `${M[m - 1]} ${d}` : `${d} ${M[m - 1]}`; }, [a, b] = when.split('-').map(day);
    const span = E ? `between ${a} and ${b}` : `с ${a} по ${b}`, z = (r, e, q) => `Z:${r} ${span}=${e} ${span}${q || ''}`;
    add('sk-star', en + ' Star Sign', ru, '+2% Capacity', '1 Glitter', [z('Светлячки', 'Chase fireflies', '^b'), z('Мифические метеоры', 'Mythic Meteors', '^b'), E ? `Z:=Use Star Jelly ${span}: 1 in 1,000` : `Z:Использовать Star Jelly ${span}: шанс 1 к 1 000=`, `K@${f}!n^f`, `P:*31,GS45,${no === 'D' ? 'GG72' : 'GD45'},GM39`].join(' ; '));
  }
}

/* WAYS: буква способа -> текст. [[id]] станет ссылкой на страницу. Разбирает stickerWays() */
const STICKER_BEES = { '!h': ['когда очень довольна', 'while very happy'], '!u': ['когда расстроена', 'while upset'] };
const STICKER_EGGS = { B: 'basic-egg', S: 'silver-egg', G: 'gold-egg', D: 'diamond-egg', M: 'mythic-egg', '*': 'star-egg' };
const WAYS = (() => {
  const L = (r, e) => LANG === 'en' ? e : r, two = s => { const i = s.indexOf('='); return L(s.slice(0, i), s.slice(i + 1)); };
  const n = s => Number(s).toLocaleString(LANG === 'en' ? 'en-US' : 'ru-RU'), one = s => L(`шанс 1 к ${n(s)}`, `1 in ${n(s)}`);
  const spots = s => { // поля и зоны через запятую; hub+ значит «на Hub Field шанс выше»
    const a = s.split(','), more = a.includes('hub+');
    return a.filter(x => x !== 'hub+').map(x => STICKER_ZONES[x] ? L(...STICKER_ZONES[x]) : `[[${x}]]`).join(', ') + (more ? L('; на [[hub]] шанс выше', '; better odds in the [[hub]]') : '');
  };
  const on = s => s ? ': ' + spots(s) : '';
  return {
    Z: two, A: s => L('Достижение: ', 'Achievement: ') + two(s),
    Y: s => { const [, top, r] = s.match(/^(\d+) (.+)$/), x = two(r); return top === '1' ? L('Первое место дня ', 'Daily number 1 ') + x : L(`Топ-${top} дня `, `Daily top ${top} `) + x; },
    D: s => L('Выпадает из моба: ', 'Dropped by ') + `[[${s}]]`, R: s => L('Награда: ', 'Reward from ') + `[[${s}]]`,
    Q: () => L('Квесты [[sticker-seeker]]', '[[sticker-seeker]] quests'), H: () => L('Спрятан на карте (Hidden Sticker)', 'Hidden Sticker on the map'),
    T: () => L('Росток Sticker Sprout в Hive Hub, вырастает раз в 3 часа', 'Sticker Sprout in the Hive Hub, every 3 hours'), M: () => L('Мифические метеоры: [[meteor]]', 'Mythic Meteors: [[meteor]]'),
    K: s => { const [f, night] = (s || '').split('!'); return `[[sticker-seeker]]${f ? on(f) : L(': любое поле', ': any field')}${night ? L(', ночью', ', at night') : ''}`; },
    L: s => '[[pl-sticker]]' + on(s),
    O: s => { const [p, f] = s.split('@'); return (p ? `[[pl-${p}]]` : L('Другие плантаторы', 'Other planters')) + on(f); },
    U: s => { const [k, f] = s.split('@'); return L('Собирать пыльцу: ', 'Collect pollen with ') + k.split(',').map(x => `[[${x}]]`).join(L(' или ', ' or ')) + on(f); },
    F: s => { const [, m, b, mood, f] = s.match(/^([*~]?)([a-z-]+?)(![hu])?(?:@(.+))?$/); return L('Находит ', 'Found by ') + `[[${b}-bee]]` + (m === '*' ? ' (gifted)' : m === '~' ? L(' с мутацией', ' with a mutation') : '') + (mood ? ' ' + L(...STICKER_BEES[mood]) : '') + on(f); },
    N: s => { const [b, k] = s.split('='); return L(`Скормить [[i-neonberry]], пчела: [[${b}-bee]], `, `Feed a [[i-neonberry]] to [[${b}-bee]]: `) + one(k); },
    J: s => `[[p-condenser]], [[n-${s}]]: ` + one(25),
    V: s => L('Листья на полях', 'Leaves on fields') + on(s), I: s => '[[puffshrooms]]' + on(s), W: s => '[[sprouts]]' + on(s), E: () => L('Ловить светлячков ночью', 'Catch fireflies at night'),
    C: s => L('Каталог Bee Bear на Beesmas', 'Bee Bear’s Catalog at Beesmas') + (s ? ': ' + (LANG === 'en' ? `${n(s)} [[i-snowflake]]` : `[[i-snowflake]], ${n(s)} шт.`) : ''),
    X: s => L(`Подарок ${s} Gift Box на Beesmas`, `${s} Gift Box at Beesmas`), G: s => L('Собирать огоньки Beesmas, цвет: ', 'Collect Beesmas lights, color: ') + two(s) + ', ' + one(10000),
    P: s => '[[p-printer]]: ' + s.split(',').map(x => { const [, g, e, k] = x.match(/^(G(?=[SGDM]))?([*BSGDM])(\d*)$/); return `${g ? 'gifted ' : ''}[[${STICKER_EGGS[e]}]]${k ? ` (1 ${L('к', 'in')} ${n(k)})` : ''}`; }).join(', '),
  };
})();
const stickerWays = id => STICKERS[id][4].split(' ; ').map(w => {
  const [, c, a, r] = w.match(/^(.):?(.*?)(?:\^([a-z]))?$/);
  return WAYS[c](c === 'O' ? a : a.replace(/^@/, '')) + (r ? `, <i>${STICKER_RARE[r][LANG === 'en' ? 1 : 0]}</i>` : '');
});
