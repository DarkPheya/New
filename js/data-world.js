/* Поля, мобы, медведи, снаряжение, яйца и гайды.
   Источник: Bee Swarm Simulator Wiki (Fandom), CC BY-SA. */

/* id: [EN, RU, цвет, сколько пчёл нужно, нектар, размер, цветков, [белые, красные, синие] в долях или null, где находится, что выпадает] */
const FIELDS = {
  sunflower: ['Sunflower Field','Подсолнуховое поле','Белое',0,'Satisfying','20 × 33',660,[.7,.15,.15],'Стартовая зона, прямо у ульев. Мобов нет, поэтому отсюда удобно начинать.','Sunflower Seed (20%), Oil, Magic Bean, билеты'],
  dandelion: ['Dandelion Field','Одуванчиковое поле','Белое',0,'Comforting','18 × 36',648,[.85,.05,.1],'Стартовая зона. Мобов нет.','Treat (20%), Glue, Glitter, Magic Bean, билеты'],
  mushroom: ['Mushroom Field','Грибное поле','Красное',0,'Motivating','32 × 23',736,[.3,.7,0],'Стартовая зона. Первое красное поле в игре.','Strawberry (8,33%), Treat (5%), Bitterberry, Red Extract, Royal Jelly, Magic Bean'],
  blueflower: ['Blue Flower Field','Поле синих цветов','Синее',0,'Refreshing','17 × 43',731,[.3,0,.7],'Стартовая зона, рядом Blue HQ. Первое синее поле. В стене есть панель с синим цветком: это вход в логово King Beetle.','Blueberry (12,5%), Blue Extract, Neonberry, Magic Bean'],
  clover: ['Clover Field','Клеверное поле','Смешанное',0,'Invigorating','26 × 29',754,[.333,.333,.333],'Стартовая зона. Рядом стоит Brown Bear.','Treat, Royal Jelly, Star Jelly, Magic Bean, очень редко Gold и Diamond Egg'],
  strawberry: ['Strawberry Field','Клубничное поле','Красное',5,'Refreshing','22 × 26',572,[.25,.75,0],'За Basic Bee Gate, слева от Spider Field.','Strawberry, Red Extract, Bitterberry, Royal Jelly, билеты'],
  spider: ['Spider Field','Паучье поле','Белое',5,'Motivating','26 × 28',728,[1,0,0],'За Basic Bee Gate, между Strawberry Field и Bamboo Field. Все цветы здесь белые.','Bitterberry, Treat, Enzymes, Magic Bean, билеты'],
  bamboo: ['Bamboo Field','Бамбуковое поле','Синее',5,'Comforting','18 × 39',702,[.25,0,.75],'За Basic Bee Gate, справа от Spider Field. Рядом стоит Panda Bear.','Blueberry, Blue Extract, Magic Bean, билеты'],
  pineapple: ['Pineapple Patch','Ананасовое поле','Белое',10,'Satisfying','33 × 23',759,[.9,.05,.05],'За Brave Bee Gate, справа от Pro Shop.','Pineapple, Bitterberry, Neonberry, Enzymes, Glue, Glitter, Magic Bean'],
  stump: ['Stump Field','Поле на пне','Синее',10,'Motivating','круглое',563,null,'За Brave Bee Gate, рядом с Pineapple Patch и магазином Dapper Bear. Все цветы тройные.','Treat, Gumdrops, Glue, Blue Extract, Magic Bean'],
  cactus: ['Cactus Field','Кактусовое поле','Смешанное',15,'Invigorating','33 × 18',594,null,'За Honey Bee Gate, рядом с Pumpkin Patch.','Treat, Strawberry, Blueberry, Bitterberry, Stinger, Magic Bean'],
  pumpkin: ['Pumpkin Patch','Тыквенное поле','Смешанное',15,'Satisfying','33 × 17',561,[.6,.2,.2],'За Honey Bee Gate, рядом с Cactus Field.','Treat, Glue, Magic Bean, билеты'],
  pine: ['Pine Tree Forest','Сосновый лес','Синее',15,'Comforting','23 × 31',713,[.15,0,.85],'За Honey Bee Gate, рядом с Badge Bearer’s Guild. Одно из главных полей для синего улья.','Blueberry, Blue Extract, Neonberry, Magic Bean, билеты'],
  rose: ['Rose Field','Розовое поле','Красное',15,'Motivating','20 × 31',620,[.15,.85,0],'За Honey Bee Gate, рядом с Red HQ.','Strawberry, Red Extract, Bitterberry, Magic Bean'],
  ant: ['Ant Field','Муравьиное поле','Смешанное',20,'Invigorating','12 × 32',384,null,'За Ant Gate. Попасть можно только через испытание Ant Challenge, плантаторы ставить нельзя.','Мёд и билеты'],
  hub: ['Hub Field','Поле в хабе','Смешанное',20,'Comforting','особая форма',697,[.333,.333,.333],'В Hive Hub, портал обмена за Ant Gate. Вся пыльца сразу превращается в мёд.','Blueberry, Pineapple, Strawberry, Sunflower Seed, Treat, Magic Bean'],
  mountain: ['Mountain Top Field','Поле на вершине','Красно-синее',25,'Invigorating','24 × 28',672,null,'За Lion Bee Gate. Белых цветов нет: только красные и синие, все тройные.','Bitterberry, Neonberry, Magic Bean, билеты'],
  pepper: ['Pepper Patch','Перечное поле','Красное',35,'Invigorating','21 × 27',567,[.15,.85,0],'За Windy Bee Gate, рядом с Wind Shrine. Мобов нет, все цветы тройные.','Strawberry, Bitterberry, Royal Jelly, Red Extract, Magic Bean'],
  coconut: ['Coconut Field','Кокосовое поле','Белое',35,'Refreshing','30 × 21',630,[.85,.08,.04],'За Windy Bee Gate, рядом со Spirit Bear. Все цветы тройные.','Treat, Coconut, Tropical Drink, Magic Bean, билеты'],
};

/* id: [EN, RU, уровень, возрождение, здоровье или '', поля, где (если не поле), описание, рисунок] */
const MOBS = {
  ladybug: ['Ladybug','Божья коровка','1–3','5 минут','12–28',['mushroom','clover','strawberry'],'','Один из первых мобов, которых встретишь. Охраняет красные поля и Clover Field.'],
  'rhino-beetle': ['Rhino Beetle','Жук-носорог','1–3 и 5','5 минут','10–34',['blueflower','clover','bamboo','pineapple'],'','Самый частый моб в игре: у него пять точек появления.'],
  'spider-mob': ['Spider','Паук','4','30 минут','100',['spider'],'','Хозяин Spider Field.'],
  mantis: ['Mantis','Богомол','4–6','20 минут','115–165',['pineapple','pine'],'','В Pine Tree Forest их сразу два. С крошечным шансом роняет Silver Egg.'],
  scorpion: ['Scorpion','Скорпион','5–6','20 минут','170–200',['rose'],'','Rose Field охраняют два скорпиона: 5 и 6 уровня.'],
  werewolf: ['Werewolf','Оборотень','7','1 час','250',['cactus','pumpkin','pine'],'','Один оборотень на три соседних поля. Очень редко роняет Gifted Silver Egg.'],
  'stump-snail': ['Stump Snail','Улитка на пне','6','4 дня','30 000 000',['stump'],'','Больше всего здоровья в игре. Ползает по кругу вдоль края поля и сама не нападает, но касание снимает 30 здоровья. Снятое здоровье сохраняется, поэтому её добивают в несколько заходов.'],
  'rogue-vicious': ['Rogue Vicious Bee','Дикая Vicious Bee','1–12','10–30 минут','растёт с уровнем',['clover','spider','cactus','rose','mountain','pepper'],'','Атакует шипами из-под земли. Чаще появляется ночью, а Night Bell вызывает её наверняка. С неё падают жала (Stinger) для Vicious Bee.'],
  'wild-windy': ['Wild Windy Bee','Дикая Windy Bee','от 1, без предела','раз в два игровых дня','от 500',['dandelion','pineapple','pumpkin','mountain','coconut'],'','Прячется в облаке над полем: коснись его, и начнётся бой. После каждой победы перелетает на другое поле и оставляет награду всё лучше. На всё есть 5 минут. Можно вызвать подношением в Wind Shrine.'],
  'commando-chick': ['Commando Chick','Цыплёнок-коммандос','3–25','30 минут','от 150 до 10 000 000',[],'Убежище рядом с Brown Bear. Лозы на входе режут Clippers, Scissors или коса','В начале боя кидает гранаты, потом закрывается яйцом. С каждой победой становится сильнее, здоровье сохраняется.'],
  snowbear: ['Snowbear','Снежный медведь','от 1, без предела','1 час 30 минут','растёт с уровнем',['spider'],'','Был доступен только во время зимнего события Beesmas. На победу даётся одна минута.'],
  'king-beetle': ['King Beetle','Король жуков','7','1 день','2 500',[],'Логово King Beetle, вход через стену у Blue Flower Field','Первый босс для многих игроков. Может уронить Silver и Diamond Egg.'],
  'tunnel-bear': ['Tunnel Bear','Туннельный медведь','9','2 дня','10 000',[],'White Tunnel','Убивает с одного касания, так что держи дистанцию. Первая победа гарантирует gifted-яйцо.'],
  'mondo-chick': ['Mondo Chick','Мондо-цыплёнок','8','каждый час','300 000',['mountain'],'','Общий босс сервера, появляется в начале каждого часа. Сам теряет 333 здоровья в секунду, а через 15 минут убегает. Чем быстрее победа, тем лучше награда.'],
  'coconut-crab': ['Coconut Crab','Кокосовый краб','12','1 день 12 часов','250 000',['coconut'],'','Кидает кокосы и бьёт клешнёй. На бой даётся 2 часа. Если уйти с поля, здоровье краба восстановится.'],
  'stick-bug': ['Stick Bug','Палочник','от 1, без предела','по вызову','растёт с уровнем',['sunflower','clover','strawberry','bamboo','pineapple','cactus','pumpkin','mountain'],'','Стоит на самом высоком грибе Mushroom Field и запускает Stick Bug Challenge: бесплатно раз в 36 часов или за 50 билетов. Для разговора нужен Translator. Бой всегда начинается на Sunflower Field, потом палочник прыгает по другим полям.'],
};

/* id: [EN, RU, сколько пчёл, где, про что квесты, награды, [шерсть, морда, одежда]] */
const BEARS = {
  'black-bear': ['Black Bear','Чёрный медведь',0,'Между Red Cannon и Special Sprout Summoner, рядом с Sunflower Field','Сбор пыльцы. Первый квестодатель в игре, начни с него.','Мёд, Royal Jelly, Silver, Gold и Diamond Egg, Star Jelly и в конце Mythic Egg',['#2d3235','#7b6941']],
  'mother-bear': ['Mother Bear','Мама-медведица',0,'В дальнем конце Sunflower Field, под навесом у Treat Shop','Прокачка пчёл и угощения. Подскажет, что любит каждая пчела.','Star Egg ближе к концу цепочки и Star Treat в финале',['#a5954d','#d0c68e']],
  'brown-bear': ['Brown Bear','Бурый медведь',0,'За Clover Field, рядом с Wealth Clock','Пыльца со случайных полей. Новый квест каждый час, и они не заканчиваются.','Silver Egg за 25-й квест, Diamond Egg за 75-й, Gifted Diamond Egg за 425-й',['#785d3d','#c8a77f']],
  'panda-bear': ['Panda Bear','Панда',5,'На холмике между Blue Flower Field и Bamboo Field','Победы над мобами.','Silver Egg, Gifted Silver Egg и Diamond Egg',['#e4e4e0','#c9c9c4']],
  'science-bear': ['Science Bear','Учёный медведь',10,'Рядом с Yellow Cannon, под красным телепортом','Исследования: пыльца, способности и токены. Квест с белым накопителем для Robo Bear тоже у него.','Детали для Robo Bear и бонусы за исследования',['#835c17','#b59a5c']],
  'dapper-bear': ['Dapper Bear','Элегантный медведь',10,'В своём магазине рядом со Stump Field','Плантаторы и бартер. В магазине продаёт плантаторы и экипировку пчёл (Beequip).','Сразу даёт 3 Ticket Planter и Beequip Case, за 10-й квест Diamond Egg',['#92735e','#3e3835']],
  'polar-bear': ['Polar Bear','Полярный медведь',15,'На подъёме от Honey Bee Gate к Lion Bee Gate, над Cactus Field','Сбор пыльцы и мобы: готовит для тебя блюда.','Временный бонус Polar Power',['#e9edf0','#9fabb5']],
  'robo-bear': ['Robo Bear','Робо-медведь',15,'За Rose Field, между Red HQ и Badge Bearer’s Guild','Испытание Robo Bear Challenge, одна попытка стоит 1 Robo Pass. Сначала собери четыре накопителя: красный, белый, синий и глючный.','Драйвы, шестерёнки, редко Gold и Diamond Egg',['#364854','#0d571c']],
  'spirit-bear': ['Spirit Bear','Медведица-дух',35,'Между Coconut Field и Pepper Patch','30 больших квестов для сильных ульев.','Spirit Petal за каждые 10 квестов: для Windy Bee, Petal Wand и Petal Belt',['#7d7e78','#393a35']],
};

/* id: [EN, RU, цена, магазин, узор, цветков, время, база, [×белый, ×красный, ×синий], описание] */
const TOOLS = {
  scooper: ['Scooper','Совок','бесплатно','Noob Shop','line',2,'0,8 с','2',null,'Выдаётся каждому новичку. 5 пыльцы в секунду.'],
  rake: ['Rake','Грабли','800','Noob Shop','line',3,'0,7 с','2',null,'8,6 пыльцы в секунду.'],
  clippers: ['Clippers','Секатор','2 200','Noob Shop','single',1,'0,6 с','9',null,'Бьёт в один цветок, зато сильно: 15 пыльцы в секунду.'],
  magnet: ['Magnet','Магнит','5 500','Noob Shop','around',9,'0,8 с','2',null,'Первый инструмент, который собирает вокруг тебя. 22,5 пыльцы в секунду.'],
  vacuum: ['Vacuum','Пылесос','14 000','Noob Shop','around',13,'0,8 с','2',null,'Лучший инструмент в Noob Shop: 32,5 пыльцы в секунду.'],
  'super-scooper': ['Super-Scooper','Супер-совок','40 000','Pro Shop','line',5,'0,5 с','4',null,'40 пыльцы в секунду.'],
  pulsar: ['Pulsar','Пульсар','125 000','Pro Shop','around',29,'1 с','2',null,'58 пыльцы в секунду.'],
  'electro-magnet': ['Electro-Magnet','Электромагнит','300 000','Pro Shop','around',9,'0,5 с','4',null,'72 пыльцы в секунду.'],
  scissors: ['Scissors','Ножницы','850 000','Pro Shop','single',1,'0,5 с','вся',null,'Забирает всю пыльцу с одного цветка. Чем больше цветок, тем лучше: от 60 до 180 пыльцы в секунду.'],
  'honey-dipper': ['Honey Dipper','Медовая ложка','1 500 000','Pro Shop','around',49,'0,9 с','2',null,'Лучшая в Pro Shop для любого цвета: около 109 пыльцы в секунду.'],
  'bubble-wand': ['Bubble Wand','Пузырьковая палочка','3 500 000','Blue HQ','ring',16,'0,8 с','6',[1,1,2],'Для синего улья. Каждый 10-й взмах создаёт пузырь.'],
  scythe: ['Scythe','Коса','3 500 000','Red HQ','line',7,'0,47 с','7',[1,2,1],'Для красного улья. Каждый 20-й взмах создаёт огонь.'],
  'sticker-seeker': ['Sticker-Seeker','Искатель наклеек','7 000 000 + материалы','Hub Field Shop','around',13,'1 с','10',null,'Находит наклейки на полях и открывает отдельные квесты за них.'],
  'golden-rake': ['Golden Rake','Золотые грабли','20 000 000','Mountain Top Shop','rake',16,'0,75 с','7',null,'4 полосы по 4 цветка. Каждый 5-й взмах заряжен: полосы вырастают до 12 цветков.'],
  'spark-staff': ['Spark Staff','Искровой посох','60 000 000','Mountain Top Shop','three',3,'0,5 с','вся',[1.2,1.2,1.2],'Сам находит 3 самых полных цветка рядом и собирает с них всю пыльцу.'],
  'porcelain-dipper': ['Porcelain Dipper','Фарфоровая ложка','150 000 000','Mountain Top Shop','around',49,'0,7 с','3',[1.5,1,1],'Для белых полей. Каждый 10-й взмах вызывает столб света.'],
  'petal-wand': ['Petal Wand','Лепестковый жезл','1,5 млрд + материалы','Petal Shop','around',37,'0,7 с','6',[2,2,2],'Нужен Spirit Petal. Каждый 3-й взмах запускает сюрикен: пчёлы, которых он задел, сразу конвертируют пыльцу.'],
  'tide-popper': ['Tide Popper','Приливный трезубец','2,5 трлн + материалы','Blue HQ','wave',22,'1 с','5',[1.2,1,2.5],'Вершина синего улья. Лопай пузыри, чтобы накопить Tide Power и выпустить волны. Нужны 250 квестов Gifted Bucko Bee.'],
  'dark-scythe': ['Dark Scythe','Тёмная коса','2,5 трлн + материалы','Red HQ','crescent',33,'0,5 с','13',null,'Вершина красного улья. Превращает огонь в тёмное пламя, которое усиливает супер-криты. Собирает с 30–36 цветков. Нужны 250 квестов Gifted Riley Bee.'],
  gummyballer: ['Gummyballer','Гаммиболлер','10 трлн + материалы','Gummy Bear’s Lair','around',29,'1 с','9',[2.5,2.5,2.5],'Самый дорогой инструмент. Впитывает слизь с цветов и запускает огромный мармеладный шар.'],
};

/* id: [EN, RU, цена, магазин, вместимость, бонусы, цвет] */
const BAGS = {
  pouch: ['Pouch','Мешочек','бесплатно','Noob Shop',200,[],'#c79a63'],
  jar: ['Jar','Банка','650','Noob Shop',750,[],'#b9e0ee'],
  backpack: ['Backpack','Рюкзак','5 500','Noob Shop',3500,[],'#5b8f4a'],
  canister: ['Canister','Канистра','22 000','Noob Shop',10000,['+30% к скорости конвертации'],'#9aa7b0'],
  'mega-jug': ['Mega-Jug','Мега-кувшин','50 000','Pro Shop',25000,['+40% к скорости конвертации'],'#7db7e8'],
  compressor: ['Compressor','Компрессор','160 000','Pro Shop',50000,['+55% к скорости конвертации'],'#6d7a86'],
  'elite-barrel': ['Elite Barrel','Элитная бочка','650 000','Pro Shop',125000,['+70% к скорости конвертации','Больше пыльцы с некоторых полей'],'#a8683a'],
  'port-o-hive': ['Port-O-Hive','Переносной улей','1 250 000','Pro Shop',250000,['+100% к скорости конвертации','+5% к мгновенной конвертации'],'#f0b52c'],
  'red-port': ['Red Port-O-Hive','Красный улей','12 500 000, 2 Red Extract, 2 Soft Wax','Red HQ',400000,['+150% к скорости конвертации','+10% к красной пыльце','+10% к её мгновенной конвертации'],'#e14a37'],
  'blue-port': ['Blue Port-O-Hive','Синий улей','12 500 000, 2 Blue Extract, 2 Soft Wax','Blue HQ',400000,['+150% к скорости конвертации','+10% к синей пыльце','+10% к её мгновенной конвертации'],'#3f8fd4'],
  'porcelain-port': ['Porcelain Port-O-Hive','Фарфоровый улей','250 000 000, 3 Glitter, 3 Soft Wax, 10 Moon Charm','Mountain Top Shop',600000,['+250% к скорости конвертации','×1,25 к конвертации в улье','+10% к мгновенной конвертации','+50% к белой пыльце'],'#eef2f5'],
  'coconut-canister': ['Coconut Canister','Кокосовая канистра','25 млрд, 250 Coconut, 150 Tropical Drink, 150 Red Extract, 150 Blue Extract, 2 Refreshing Vial','Coconut Cave',1000000,['+400% к скорости конвертации','×1,5 к конвертации в улье','+10% к мгновенной конвертации','+100% к белой пыльце','Щит из кокоса в опасный момент'],'#7a4f33'],
};

/* id: [EN, RU, шансы [редкость, %] или null, описание, где взять, цвета рисунка] */
const EGGS = {
  'basic-egg': ['Basic Egg','Обычное яйцо',[['common',87],['rare',10],['epic',2.5],['legendary',.5]],'С него начинают все. Каждое следующее стоит дороже.',['Первое даётся бесплатно','Basic Egg Shop: от 1 000 до 10 000 000 мёда'],['#e9d9a8','#c9a75c']],
  'silver-egg': ['Silver Egg','Серебряное яйцо',[['rare',64.9],['epic',30],['legendary',5],['mythic',.1]],'Обычных пчёл здесь уже нет.',['Ticket Tent: 50 билетов','Квесты Black Bear и Panda Bear','25-й квест Brown Bear','Редко с King Beetle и Tunnel Bear'],['#d5dde2','#94a3ad']],
  'gold-egg': ['Gold Egg','Золотое яйцо',[['epic',79],['legendary',20],['mythic',1]],'Минимум эпическая пчела. Пять штук нужно на Honey Mask.',['Ticket Tent: 100 билетов','Пещера оборотня','Квесты Black Bear','Редко в Robo Bear Challenge'],['#f7cb3f','#c98d12']],
  'diamond-egg': ['Diamond Egg','Алмазное яйцо',[['legendary',95],['mythic',5]],'Почти всегда легендарная. Пять штук нужно на Diamond Mask.',['Ticket Tent: 400 билетов','Лежит за Bear Gate, под платформой Onett','Квесты Black Bear, 10-й квест Dapper Bear, 75-й квест Brown Bear','Редко с боссов'],['#9fe6f2','#3aa9c4']],
  'mythic-egg': ['Mythic Egg','Мифическое яйцо',[['mythic',100]],'Всегда мифическая пчела. Есть и Choose-A-Mythic Egg: в нём пчелу выбираешь сам.',['Последняя награда за большие квесты Black Bear'],['#c9a8ff','#7d52cc']],
  'star-egg': ['Star Egg','Звёздное яйцо',null,'Из него всегда вылупляется gifted-пчела, причём того вида, которого у тебя ещё нет в gifted-версии. Ивентовые пчёлы из него не выпадают.',['Ближе к концу квестов Mother Bear'],['#fff1a8','#f0a81c']],
  'royal-jelly': ['Royal Jelly','Королевское желе',[['rare',70],['epic',27],['legendary',3],['mythic',.004]],'Превращает пчелу в случайную редкую, эпическую, легендарную или мифическую. Уровень пчелы сохраняется. Осторожно: редкость может и упасть, а gifted-статус пропадёт. Шанс получить gifted: 0,4%.',['Квесты','Токены на полях','Магазины и автоматы'],['#fff6d8','#f0c14a']],
  'star-jelly': ['Star Jelly','Звёздное желе',[['rare',70],['epic',27],['legendary',3],['mythic',.004]],'То же, что Royal Jelly, с теми же шансами, но пчела всегда получается gifted.',['Blender: 100 Royal Jelly и 3 Glitter','Всегда падает с Stump Snail и Coconut Crab','Квесты Black Bear, Brown Bear, Spirit Bear и Dapper Bear'],['#ffe27a','#e79a12']],
  'star-treat': ['Star Treat','Звёздное печенье',null,'Делает пчелу gifted со 100% шансом и даёт +1 000 к связи. Главный способ сделать gifted ивентовую пчелу.',['Последняя награда Mother Bear'],['#ffd23c','#d98b0c']],
};

/* id: [заголовок, подзаголовок, [абзацы и списки], ссылки] */
const GUIDES = {
  start: ['Как начать','Первые шаги новичка',[
    'В начале у тебя есть Scooper, Pouch и одно Basic Egg. Поставь яйцо в улей: почти всегда вылупится Basic Bee.',
    ['Собирай пыльцу на Sunflower Field и Dandelion Field: там нет мобов.','Возвращайся в улей, чтобы превратить пыльцу в мёд.','Возьми квесты у Black Bear, Mother Bear и Brown Bear: все трое стоят в стартовой зоне.','Сначала покупай яйца, потом рюкзак побольше, потом инструмент.','Набери 5 пчёл, и откроются первые ворота.'],
    'Инструмент можно не кликать каждый раз: просто держи кнопку мыши или палец на экране.'],['sunflower','dandelion','black-bear','mother-bear','brown-bear','basic-egg']],
  gates: ['Ворота','Сколько пчёл нужно для каждой зоны',[
    'Карта открывается по числу пчёл в улье. Чем больше пчёл, тем дальше можно пройти.',
    ['5 пчёл: Basic Bee Gate. Strawberry, Spider и Bamboo Field.','10 пчёл: Brave Bee Gate. Pineapple Patch, Stump Field и Pro Shop.','15 пчёл: Honey Bee Gate. Cactus, Pumpkin, Pine Tree и Rose.','20 пчёл: Ant Gate. Ant Challenge и Hive Hub.','25 пчёл: Lion Bee Gate. Mountain Top Field и Mountain Top Shop.','30 пчёл: Bear Gate. Onett и автоматы Robo Pass.','35 пчёл: Windy Bee Gate. Coconut Field, Pepper Patch и Spirit Bear.'],
    'Сначала в улье 25 ячеек. Ещё 25 продаёт Mountain Top Shop: первая стоит 3 млн мёда, последняя 2,17 трлн.'],['strawberry','pineapple','cactus','ant','mountain','coconut']],
  bond: ['Связь и уровни','Как прокачивать пчёл',[
    'Связь (Bond) и есть опыт пчелы. Максимальный уровень: 25.',
    'За каждый уровень выше первого пчела получает:',
    ['+5% к сбору пыльцы','+10% к конвертации','+5% к энергии','+3% к скорости'],
    'Связь растёт от сбора пыльцы, побед над мобами и угощений. На любимом поле она растёт быстрее, на нелюбимом еле-еле. Любимое угощение даёт вдвое больше связи.',
    'Уровень важен и в бою. Если пчела на 1 уровень ниже моба, она попадает в 50% случаев, на 2 уровня ниже: в 25%.'],['mother-bear','star-treat','puppy-bee']],
  gifted: ['Gifted-пчёлы','Звёздные версии и бонусы для всего улья',[
    'Gifted-пчела в 1,5 раза лучше собирает пыльцу, конвертирует и атакует. А ещё она даёт бонус всему улью. Две одинаковые gifted-пчелы бонус не удваивают, поэтому выгодно собирать разные виды.',
    'Как получить:',
    ['Star Treat: 100% шанс.','Star Egg, Star Jelly и gifted-яйца: пчела сразу gifted.','Обычное яйцо или Royal Jelly: 0,4%, то есть 1 из 250.','Любимое угощение: от 1 из 8 000 для редких пчёл до 1 из 24 000 для мифических, за каждую штуку.'],
    'Royal Jelly на gifted-пчеле сбросит её статус. Ивентовые пчёлы становятся gifted от Star Treat, а ещё с шансом 1% от Gingerbread Bear.'],['star-treat','star-jelly','star-egg','basic-bee','vicious-bee']],
  hives: ['Цвет улья','Красный, синий или белый',[
    'Пчёлы бывают красные, синие и бесцветные. На поздних этапах улей собирают вокруг одного цвета, чтобы бонусы усиливали друг друга.',
    ['Синий: пузыри, шары и большая вместимость. Основа: Buoyant Bee и Tadpole Bee.','Красный: огонь, криты и атака. Основа: Spicy Bee и Precise Bee.','Белый: метки, мёд и слизь. Основа: Fuzzy Bee, Vector Bee и Gummy Bee.'],
    'В начале игры о цвете можно не думать. Ставь самых редких пчёл и собирай разные gifted-бонусы.'],['buoyant-bee','tadpole-bee','spicy-bee','precise-bee','fuzzy-bee','vector-bee']],
  planters: ['Плантаторы и нектар','Что куда ставить и сколько ждать',[
    'Ставить можно до трёх плантаторов одновременно, на одном поле — только один, и по одному каждого вида. Растут они только пока ты в игре, а Offline Voucher продолжает рост ещё 24 часа после выхода.',
    'Рост ускоряют Glitter на поле (+25% до сбора), облака (+8% за каждое, максимум +20%), «родные» поля плантатора и пчёлы, которые пьют из него нектар.',
    'На 95% роста плантатор может задымиться. Дым означает, что при сборе появится гриб: его уровень и шанс зависят от вида плантатора.',
    { h: 'Сравнение плантаторов' }, { t: [
      ['Плантатор','Растёт','Шанс гриба'],
      ['Бумажный плантатор','1 ч','1/10 (10%)'],
      ['Пластиковый плантатор','2 ч','1/7 (14,28%)'],
      ['Билетный плантатор','2 ч','100%'],
      ['Плантатор наклеек','3 ч','100%'],
      ['Праздничный плантатор','4 ч','1/10 (10%)'],
      ['Конфетный плантатор','4 ч','1/7 (14,28%)'],
      ['Плантатор из красной глины','6 ч','1/6 (16,67%)'],
      ['Плантатор из синей глины','6 ч','1/6 (16,67%)'],
      ['Вульгарный плантатор','8 ч','1/5 (20%)'],
      ['Пестицидный плантатор','10 ч','1/5 (20%)'],
      ['Термообработанный плантатор','12 ч','2/9 (22,22%)'],
      ['Гидропонный плантатор','12 ч','2/9 (22,22%)'],
      ['Лепестковый плантатор','14 ч','1/4 (25%)'],
      ['Изобильный плантатор','16 ч','1/3 (33,33%)'],
    ] },
    { h: 'Нектар' },
    'Нектар дают плантаторы за сбор и пчёлы, которые пьют из них. Вид нектара зависит от поля, на котором стоит плантатор.',
    'Нектар копится до 24 часов, и бонусы растут вместе с остатком времени. Любой нектар даёт ×1,01–1,05 к мёду за пыльцу.',
    '12 часов нектара можно превратить во флакон в Nectar Condenser (зона 35 пчёл). Nectar Pot в зоне 30 пчёл хранит нектар за 5 билетов; без него нектар тратится, даже когда ты офлайн.',
    { h: 'Воск из плантаторов' },
    'Мягкий и твёрдый воск падают из плантаторов часто, закрученный и каустический — реже, скипидар — очень редко. На некоторых полях отдельные плантаторы дают воск гарантированно, но не чаще раза в 36 дней.',
  ],['pl-paper','n-refreshing','puffshrooms','i-soft-wax']],
};

/* Само дерево: ветки → подветки → листья */
const TREE = [
  { id: 'guides', ru: 'Новичку', text: 'Короткие гайды: с чего начать и как всё устроено.', groups: [{ id: 'g-guides', ru: 'Гайды', kind: 'guide', items: Object.keys(GUIDES) }] },
  { id: 'fields', ru: 'Поля', text: '19 полей, сгруппированных по воротам. Чем больше пчёл в улье, тем дальше пускают.', groups: [
    { id: 'z0', ru: 'Старт', kind: 'field', text: 'Пять полей, открытых с самого начала.', items: ['sunflower','dandelion','mushroom','blueflower','clover'] },
    { id: 'z5', ru: '5 пчёл', kind: 'field', text: 'За Basic Bee Gate.', items: ['strawberry','spider','bamboo'] },
    { id: 'z10', ru: '10 пчёл', kind: 'field', text: 'За Brave Bee Gate.', items: ['pineapple','stump'] },
    { id: 'z15', ru: '15 пчёл', kind: 'field', text: 'За Honey Bee Gate.', items: ['cactus','pumpkin','pine','rose'] },
    { id: 'z20', ru: '20–35 пчёл', kind: 'field', text: 'Дальние поля за Ant Gate, Lion Bee Gate и Windy Bee Gate.', items: ['ant','hub','mountain','pepper','coconut'] } ] },
  { id: 'bees', ru: 'Пчёлы', text: 'Все 46 пчёл по редкостям. Нажми на пчелу, чтобы узнать способности, любимые поля и gifted-бонус.', groups:
    Object.entries(RARITIES).map(([k, r]) => ({ id: 'r-' + k, ru: r.ru, en: r.en, kind: 'bee', text: r.text, items: Object.keys(BEES).filter(b => BEES[b][2] === k) })) },
  { id: 'mobs', ru: 'Мобы', text: 'Кто охраняет поля, сколько ждать возрождения и что с них падает.', groups: [
    { id: 'm-reg', ru: 'Обычные', kind: 'mob', text: 'Живут на полях и нападают, если зайти.', items: ['ladybug','rhino-beetle','spider-mob','mantis','scorpion','werewolf'] },
    { id: 'm-mini', ru: 'Мини-боссы', kind: 'mob', text: 'Сильнее обычных мобов, у каждого своя особенность.', items: ['stump-snail','rogue-vicious','wild-windy','commando-chick','snowbear'] },
    { id: 'm-boss', ru: 'Боссы', kind: 'mob', text: 'Большое здоровье, долгое возрождение и редкая добыча.', items: ['king-beetle','tunnel-bear','mondo-chick','coconut-crab','stick-bug'] } ] },
  { id: 'gear', ru: 'Снаряжение', text: 'Чем собирать пыльцу и куда её складывать. Цены в мёде.', groups: [
    { id: 't-noob', ru: 'Noob Shop', kind: 'tool', text: 'Первые инструменты, до 14 000 мёда.', items: ['scooper','rake','clippers','magnet','vacuum'] },
    { id: 't-pro', ru: 'Pro Shop', kind: 'tool', text: 'Инструменты середины игры. Магазин за Brave Bee Gate.', items: ['super-scooper','pulsar','electro-magnet','scissors','honey-dipper'] },
    { id: 't-top', ru: 'Топовые', kind: 'tool', text: 'Дорогие инструменты для собранного улья.', items: ['bubble-wand','scythe','sticker-seeker','golden-rake','spark-staff','porcelain-dipper','petal-wand','tide-popper','dark-scythe','gummyballer'] },
    { id: 't-bags', ru: 'Рюкзаки', kind: 'bag', text: 'Чем больше рюкзак, тем реже бегать к улью.', items: Object.keys(BAGS) } ] },
  { id: 'eggs', ru: 'Яйца', text: 'Откуда берутся пчёлы и как менять их вид.', groups: [{ id: 'e-eggs', ru: 'Яйца и желе', kind: 'egg', items: Object.keys(EGGS) }] },
  { id: 'bears', ru: 'Медведи', text: 'Девять медведей с квестами. За квесты дают самые ценные награды.', groups: [{ id: 'b-bears', ru: 'Квесты', kind: 'bear', items: Object.keys(BEARS) }] },
];
