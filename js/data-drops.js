/* Дроп с мобов. Источник: Bee Swarm Simulator Wiki (Drops у каждой страницы моба), CC BY-SA.
   sure — гарантированные награды, first — только за первое убийство, maybe — возможный дроп.
   Строка: [русское название, английское имя (для ссылки на страницу), сколько, редкость, только на Beesmas].
   «Сколько» — строка ('2%', '1–25') или массив шагов ([1, 5, 10] = по 1, 5 или 10). Редкость — буква из STICKER_RARE. */
const MOB_DROPS = {
  ladybug: {
    note: ['Мёд увеличивается от Honey From Tokens.', 'Honey is increased by Honey From Tokens.'],
    sure: [['Мёд', 'Honey', '75']],
    maybe: [
      ['Билет', 'Ticket', '2%'], ['Клубника', 'Strawberry', [1, 5, 10]], ['Мармелад', 'Gumdrops', [1, 5, 10]], ['Печенье', 'Treat', [1, 50]],
      ['Королевское желе', 'Royal Jelly', '', 'u'], ['Робо-билет', 'Robo Pass', '', 'r'], ['Магический боб', 'Magic Bean', '', 'r'],
      ['Красный экстракт', 'Red Extract', '', 'r'], ['Полевые кости', 'Field Dice', '', 'r'], ['Жимолость', 'Honeysuckle', '', 'r'],
      ['Горькая ягода', 'Bitterberry', [1, 5], 'r'], ['Неоновая ягода', 'Neonberry', '', 'v'], ['Муравьиный билет', 'Ant Pass', '', 'v'],
      ['Колпак эльфа', 'Elf Cap', '', 'r', 1], ['Пряничный Медведь', 'Gingerbread Bear', '', 'r', 1],
      ['Яйцо Rascal Bee', 'Rascal Bee Egg', '', 'e'], ['Розовый шарик', 'Pink Balloon', '', 'n']]
  },
  'rhino-beetle': {
    sure: [['Мёд', 'Honey', '75'], ['Очки боя', 'Battle Points', '1'], ['Снежинка', 'Snowflake', [1, 5, 25], '', 1]],
    maybe: [
      ['Билет', 'Ticket', '2%'], ['Черника', 'Blueberry', [1, 5, 10]], ['Мармелад', 'Gumdrops', [1, 5, 10, 25, 50]], ['Печенье', 'Treat', '1–25'],
      ['Королевское желе', 'Royal Jelly', '', 'r'], ['Синий экстракт', 'Blue Extract', [1, 3], 'r'], ['Робо-билет', 'Robo Pass'],
      ['Вертушка', 'Whirligig', '', 'r'], ['Магический боб', 'Magic Bean', '', 'r'], ['Микро-конвертер', 'Micro-Converter', '', 'r'],
      ['Неоновая ягода', 'Neonberry', '', 'v'], ['Яйцо Bumble Bee', 'Bumble Bee Egg', '', 'e'],
      ['Одинокая варежка', 'Single Mitten', '', 'u', 1], ['Пузырьковая лампочка', 'Bubble Light', '', 'r', 1]]
  },
  'spider-mob': {
    note: ['Мёд увеличивается от Honey From Tokens.', 'Honey is increased by Honey From Tokens.'],
    sure: [['Очки боя', 'Battle Points', '10'], ['Мёд', 'Honey', '1 000']],
    maybe: [
      ['Билет', 'Ticket', '25%'], ['Горькая ягода', 'Bitterberry', [1, 3, 5, 33]], ['Мармелад', 'Gumdrops'], ['Королевское желе', 'Royal Jelly', [1, 5]],
      ['Печенье', 'Treat', [1, 5, 25]], ['Ананас', 'Pineapple', [1, 3, 33, 333]], ['Полевые кости', 'Field Dice', [1, 5]],
      ['Клей', 'Glue', [1, 3, 5, 10]], ['Ферменты', 'Enzymes', [1, 3, 5, 10, 25]], ['Снежинка', 'Snowflake', [3, 33, 333], '', 1],
      ['Магический боб', 'Magic Bean'], ['Робо-билет', 'Robo Pass', '', 'r'], ['Пузырьковая лампочка', 'Bubble Light', '', 'r', 1],
      ['Жало', 'Stinger', [1, 3, 5], 'v'], ['Звёздное желе', 'Star Jelly', '', 'v'], ['Паук, смотрит прямо', 'Forward Facing Spider', '', 'e'],
      ['Снежная тиара', 'Snow Tiara', '', 'e', 1], ['Алмазное яйцо', 'Diamond Egg', '', 'f'], ['Золотое яйцо', 'Gold Egg', '', 'f'],
      ['Белый шарик', 'White Balloon', '', 'e'], ['Чёрный шарик', 'Black Balloon', '', 'n']]
  },
  mantis: {
    note: ['Мёд увеличивается от Honey From Tokens.', 'Honey is increased by Honey From Tokens.'],
    sure: [['Очки боя', 'Battle Points', '5'], ['Мёд', 'Honey', '250']],
    maybe: [
      ['Билет', 'Ticket', '20%'], ['Снежинка', 'Snowflake', [1, 5, 50, 100], '', 1], ['Черника', 'Blueberry', [1, 3, 5, 10, 25, 50, 100]],
      ['Ананас', 'Pineapple', [1, 3, 5, 10, 25, 50, 100]], ['Печенье', 'Treat', [3, 5, 10, 25]], ['Мармелад', 'Gumdrops', [1, 5, 10, 25]],
      ['Лунное очарование', 'Moon Charm', '', 'r'], ['Робо-билет', 'Robo Pass', '', 'r'], ['Королевское желе', 'Royal Jelly', [1, 5, 10]],
      ['Микро-конвертер', 'Micro-Converter', [1, 5]], ['Гладкие кости', 'Smooth Dice', '', 'r'], ['Неоновая ягода', 'Neonberry', '', 'r'],
      ['Вертушка', 'Whirligig', '', 'r'], ['Масло', 'Oil', [1, 5, 10], 'r'], ['Блёстки', 'Glitter', [1, 5], 'r'],
      ['Beesmas Top', 'Beesmas Top', '', 'r', 1], ['Грозный богомол', 'Menacing Mantis', '', 'e'],
      ['Серебряное яйцо', 'Silver Egg', [1, 5], 'e'], ['Алмазное яйцо', 'Diamond Egg', '', 'f'], ['Gifted Gold Egg', 'Gifted Gold Egg', '', 'f'],
      ['Розовый шарик', 'Pink Balloon', '', 'n']]
  },
  scorpion: {
    sure: [['Очки боя', 'Battle Points', '5'], ['Мёд', 'Honey', '1 000']],
    maybe: [
      ['Билет', 'Ticket', '2/15'], ['Мармелад', 'Gumdrops', [1, 5, 10, 25]], ['Королевское желе', 'Royal Jelly'], ['Печенье', 'Treat', [1, 5, 10, 25, 50]],
      ['Клубника', 'Strawberry', [1, 3, 5, 10, 25, 50, 100]], ['Ананас', 'Pineapple', [1, 3, 5, 10, 25, 50, 100]], ['Жало', 'Stinger', [1, 3, 5]],
      ['Красный экстракт', 'Red Extract', [1, 3, 5, 10], 'r'], ['Полевые кости', 'Field Dice', [1, 5]], ['Горькая ягода', 'Bitterberry', [1, 5]],
      ['Блёстки', 'Glitter', '', 'r'], ['Ферменты', 'Enzymes', '', 'r'], ['Пряничный Медведь', 'Gingerbread Bear', [1, 5], 'r', 1],
      ['Робо-билет', 'Robo Pass', '', 'r'], ['Тёплый шарф', 'Warm Scarf', '', 'r', 1], ['Золотое яйцо', 'Gold Egg', '', 'e'],
      ['Маленький скорпион', 'Little Scorpion', '', 'e'], ['Gifted Silver Egg', 'Gifted Silver Egg', '', 'n'], ['Красный шарик', 'Red Balloon', '', 'e']]
  },
  werewolf: {
    note: ['Мёд увеличивается от Honey From Tokens.', 'Honey is increased by Honey From Tokens.'],
    sure: [['Очки боя', 'Battle Points', '50'], ['Мёд', 'Honey', '50 000'], ['Связь', 'Bond', '750']],
    maybe: [
      ['Билет', 'Ticket', '50%'], ['Мармелад', 'Gumdrops', [1, 3, 5, 10, 15]], ['Печенье', 'Treat', [5, 10, 50]],
      ['Семечка подсолнечника', 'Sunflower Seed', [5, 10, 50, 250]], ['Ананас', 'Pineapple', [1, 20]],
      ['Королевское желе', 'Royal Jelly', [1, 5, 10, 25]], ['Микро-конвертер', 'Micro-Converter', [1, 5]],
      ['Клей', 'Glue', [1, 3, 5, 10, 25]], ['Масло', 'Oil'], ['Пряничный Медведь', 'Gingerbread Bear', [1, 5], '', 1],
      ['Робо-билет', 'Robo Pass', '', 'r'], ['Шишка', 'Pinecone', '', 'r', 1], ['Звёздное желе', 'Star Jelly', '', 'v'],
      ['Заряженные кости', 'Loaded Dice', '', 'v'], ['Ночной колокол', 'Night Bell', '', 'e'], ['Алмазное яйцо', 'Diamond Egg', '', 'e'],
      ['Gifted Silver Egg', 'Gifted Silver Egg', '', 'f']]
  },
  'stump-snail': {
    note: ['Ракушечный амулет — не ниже бронзового.', 'Shell Amulet is at least bronze.'],
    sure: [['Ракушечный амулет', 'Shell Amulet'], ['Мёд', 'Honey', '30 000 000'], ['Клей', 'Glue', '1–100'],
           ['Звёздное желе', 'Star Jelly', '1–10'], ['Пряничный Медведь', 'Gingerbread Bear', '5–25', '', 1]],
    maybe: [
      ['Билет', 'Ticket', '50–250'], ['Блёстки', 'Glitter', '1–10'], ['Масло', 'Oil', '1–5'], ['Ферменты', 'Enzymes', '1–10'],
      ['Королевское желе', 'Royal Jelly', '10–1 000'], ['Печенье', 'Treat', '25–10 000'], ['Семечка подсолнечника', 'Sunflower Seed', '10–500'],
      ['Ананас', 'Pineapple', '10–500'], ['Мармелад', 'Gumdrops', '100–2 500'], ['Магический боб', 'Magic Bean', '1–25'],
      ['Неоновая ягода', 'Neonberry', '1–100'], ['Золотое яйцо', 'Gold Egg', '', 'r'], ['Алмазное яйцо', 'Diamond Egg', '', 'r'],
      ['Gifted Silver Egg', 'Gifted Silver Egg', '', 'v'], ['Gifted Gold Egg', 'Gifted Gold Egg', '', 'v'], ['Gifted Diamond Egg', 'Gifted Diamond Egg', '', 'v'],
      ['Звёздное яйцо', 'Star Egg', '', 'n'], ['Мифическое яйцо', 'Mythic Egg', '', 'e'], ['Улитка, смотрит вправо', 'Right Facing Stump Snail', '', 'r'],
      ['Зелёный улей', 'Basic Green Hive Skin', '', 'e'], ['Золотая завитушка', 'Left Gold Swirl Fleuron', '', 'f']]
  },
  'king-beetle': {
    note: ['Амулет Короля Жуков падает с шансом 1/7. Если он выпал, мёд делится на два.', 'King Beetle Amulet drops with a 1/7 chance. If it drops, the honey is halved.'],
    first: [['Очки боя', 'Battle Points', '150'], ['Связь', 'Bond', '500'], ['Мёд', 'Honey', '1 000 000'], ['Печенье', 'Treat', '100'],
            ['Королевское желе', 'Royal Jelly', '1–5'], ['Билет', 'Ticket', '5']],
    sure: [['Очки боя', 'Battle Points', '150'], ['Связь', 'Bond', '500'], ['Мёд', 'Honey', '1 000 000'], ['Мармелад', 'Gumdrops', '5'],
           ['Королевское желе', 'Royal Jelly', '3'], ['Билет', 'Ticket', '5'], ['Лунное очарование', 'Moon Charm', [5, 10, 15, 20, 25, 50, 100]]],
    maybe: [
      ['Амулет Короля Жуков', 'King Beetle Amulet', '1/7'], ['Билет', 'Ticket', '5–25'], ['Королевское желе', 'Royal Jelly', '1–25'],
      ['Муравьиный билет', 'Ant Pass'], ['Робо-билет', 'Robo Pass'], ['Мармелад', 'Gumdrops', '5–250'], ['Печенье', 'Treat', '5–250'],
      ['Семечка подсолнечника', 'Sunflower Seed', [25, 100]], ['Клубника', 'Strawberry', [25, 100]], ['Черника', 'Blueberry', [25, 100]],
      ['Ананас', 'Pineapple', [25, 100]], ['Неоновая ягода', 'Neonberry', [1, 5, 10]], ['Красный экстракт', 'Red Extract', [1, 3, 5, 10]],
      ['Синий экстракт', 'Blue Extract', [1, 3, 5, 10]], ['Клей', 'Glue'], ['Магический боб', 'Magic Bean', '1–10'],
      ['Масло', 'Oil'], ['Блёстки', 'Glitter'], ['Ферменты', 'Enzymes', [1, 5]], ['Гладкие кости', 'Smooth Dice', '', 'r'],
      ['Звёздное желе', 'Star Jelly', '', 'r'], ['Пурпурное зелье', 'Purple Potion', [1, 3], 'r'], ['Ночной колокол', 'Night Bell', '', 'e'],
      ['Серебряное яйцо', 'Silver Egg', '', 'r'], ['Золотое яйцо', 'Gold Egg', '', 'v'], ['Синий улей', 'Basic Blue Hive Skin', '', 'v'],
      ['Красный улей', 'Basic Red Hive Skin', '', 'v'], ['Алмазное яйцо', 'Diamond Egg', '', 'e'], ['Звёздное яйцо', 'Star Egg', '', 'f'],
      ['Мятные антенны', 'Peppermint Antennas', '', '', 1], ['Пряничный Медведь', 'Gingerbread Bear', '', '', 1]]
  },
  'tunnel-bear': {
    note: ['Первое убийство дарит одно из четырёх яиц на выбор: Gifted Silver, Gifted Gold, Gifted Diamond или Star Egg.', 'The first defeat grants one of four eggs: Gifted Silver, Gifted Gold, Gifted Diamond or Star Egg.'],
    first: [['Очки боя', 'Battle Points', '200'], ['Связь', 'Bond', '1 000'], ['Мёд', 'Honey', '5 000 000'],
            ['Gifted Silver Egg', 'Gifted Silver Egg', 'или Gifted Gold, Gifted Diamond, Star Egg']],
    sure: [['Очки боя', 'Battle Points', '200'], ['Связь', 'Bond', '1 000'], ['Мёд', 'Honey', '5 000 000'], ['Королевское желе', 'Royal Jelly', '5'],
           ['Билет', 'Ticket', '10'], ['Лунное очарование', 'Moon Charm', '20'], ['Пряничный Медведь', 'Gingerbread Bear', '', '', 1]],
    maybe: [
      ['Королевское желе', 'Royal Jelly', [5, 10, 20, 50]], ['Билет', 'Ticket', [10, 15, 20, 25, 50, 100]], ['Мармелад', 'Gumdrops', '25–250'],
      ['Печенье', 'Treat', '15–50 000'], ['Семечка подсолнечника', 'Sunflower Seed', '50–500'], ['Ананас', 'Pineapple', '50–500'],
      ['Микро-конвертер', 'Micro-Converter', [1, 5, 10]], ['Горькая ягода', 'Bitterberry'], ['Ферменты', 'Enzymes', [1, 3, 5, 10]],
      ['Масло', 'Oil', [1, 3, 5, 10]], ['Магический боб', 'Magic Bean', [1, 3, 5, 10]], ['Лунное очарование', 'Moon Charm', [5, 20, 40, 100]],
      ['Робо-билет', 'Robo Pass'], ['Муравьиный билет', 'Ant Pass'], ['Блёстки', 'Glitter', [1, 5, 10, 25]], ['Звёздное желе', 'Star Jelly', '', 'r'],
      ['Заряженные кости', 'Loaded Dice', '', 'r'], ['Алмазное яйцо', 'Diamond Egg', '', 'v'], ['Gifted Silver Egg', 'Gifted Silver Egg', '', 'v'],
      ['Gifted Gold Egg', 'Gifted Gold Egg', '', 'v'], ['Baby Bee Egg', 'Baby Bee Egg', '', 'e'], ['Gifted Diamond Egg', 'Gifted Diamond Egg', '', 'e'],
      ['Чёрный шарик', 'Black Balloon', '', 'e'], ['Ночной колокол', 'Night Bell', '', 'e'], ['Пурпурное зелье', 'Purple Potion', '', 'e'],
      ['Чёрный улей', 'Basic Black Hive Skin', '', 'e'], ['Супер Смузи', 'Super Smoothie', '', 'n'], ['Звёздное яйцо', 'Star Egg', '', 'n'],
      ['Пряничный Медведь', 'Gingerbread Bear', [1, 5], '', 1], ['Шляпа Beesmas Ёлки', 'Beesmas Tree Hat', '', '', 1],
      ['Чёрный алмаз', 'Black Diamond', '', 'b'], ['Чёрная звезда', 'Black Star', '', 'b'], ['Bear Bee Voucher', 'Bear Bee Voucher', '', 'n']]
  },
  'mondo-chick': {
    note: ['Чем быстрее пойман, тем больше награда.', 'The faster it is captured, the better the rewards.'],
    maybe: [['Мёд', 'Honey'], ['Печенье', 'Treat'], ['Горькая ягода', 'Bitterberry', 'больше при быстрой победе'],
            ['Неоновая ягода', 'Neonberry', 'до 2'], ['Полевые кости', 'Field Dice'], ['Микро-конвертер', 'Micro-Converter'],
            ['Магический боб', 'Magic Bean'], ['Звёздное желе', 'Star Jelly', '', 'r'], ['Мифическое яйцо', 'Mythic Egg', '', 'e'],
            ['Звёздное печенье', 'Star Treat', '', 'f'], ['Снежинка', 'Snowflake', 'больше при быстрой победе', '', 1],
            ['Снежный шар', 'Snowglobe', '', 'r', 1], ['Маленький синий цыплёнок', 'Small Blue Chick', '', 'v'],
            ['Розовый улей', 'Basic Pink Hive Skin', '', 'e']]
  },
  'coconut-crab': {
    note: ['Количество и качество наград зависят от того, как быстро побеждён краб.', 'The amount and quality of rewards depend on how fast the crab is defeated.'],
    sure: [['Кокос', 'Coconut'], ['Микро-конвертер', 'Micro-Converter'], ['Тропический напиток', 'Tropical Drink'],
           ['Горькая ягода', 'Bitterberry'], ['Звёздное желе', 'Star Jelly'], ['Пряничный Медведь', 'Gingerbread Bear', '', '', 1]],
    maybe: [['Блёстки', 'Glitter'], ['Масло', 'Oil'], ['Магический боб', 'Magic Bean'], ['Клей', 'Glue'],
            ['Робо-билет', 'Robo Pass', '', 'u'], ['Неоновая ягода', 'Neonberry', '', 'u'], ['Серебряное яйцо', 'Silver Egg', '', 'v'],
            ['Алмазное яйцо', 'Diamond Egg', '', 'v'], ['Ночной колокол', 'Night Bell', '', 'v'], ['Атомное печенье', 'Atomic Treat', '', 'v'],
            ['Супер Смузи', 'Super Smoothie', '', 'e'], ['Gifted Gold Egg', 'Gifted Gold Egg', '', 'e'],
            ['Gifted Diamond Egg', 'Gifted Diamond Egg', '', 'e'], ['Мифическое яйцо', 'Mythic Egg', '', 'e'],
            ['Белый улей', 'Basic White Hive Skin', '', 'e'], ['Звёздное печенье', 'Star Treat', '', 'e'],
            ['Меч с голубой рукоятью', 'Cyan Hilted Sword', '', 'b']]
  },
  snowbear: {
    note: ['Связь — от 100 и растёт с уровнем. Билетов столько, каков уровень медведя. Снежинка падает трижды: кольца урона (только у хозяина), кольцо победы (около 20 × уровень) и рассыпанные снежинки для всех. За четверть здоровья медведь роняет снежинку.', 'Bond starts at 100 and grows with level. Tickets equal the level. Snowflakes drop three ways: damage rings (owner only), the defeat ring (about 20 × level) and scattered snowflakes for everyone. Each quarter of health lost drops a snowflake.'],
    levels: [[4, 'Муравьиный билет', 'Ant Pass', '3'], [5, 'Твёрдый воск', 'Hard Wax', '3'], [7, 'Чертёжная кнопка', 'Thumbtack'], [10, 'Флакон с Бодрящим нектаром', 'Invigorating Vial'], [11, 'Робо-билет', 'Robo Pass'], [13, 'Закрученный воск', 'Swirled Wax', '3'],
             [15, 'Сосульки', 'Icicles'], [17, 'Каустический воск', 'Caustic Wax', '3'], [18, 'Робо-билет', 'Robo Pass'], [20, 'Снежная тиара', 'Snow Tiara']]
  },
  'rogue-vicious': {
    note: ['Жала дают любому, кто нанёс урон, даже если ушёл с поля или погиб. За первую дикую Vicious Bee в день дают ещё 5 жал, восстановление 22 часа. Количество жал не зависит от числа игроков.', 'Stingers go to anyone who dealt damage, even if they left the field or died. The first Rogue Vicious Bee of the day grants 5 extra stingers, with a 22-hour cooldown. The number of stingers does not depend on how many players fight.'],
    stingers: [[1, 3, 1, 6], [4, 6, 2, 9], [7, 9, 3, 12], [10, 12, 4, 15]],
    maybe: [['Сосульки', 'Icicles', 'шанс растёт с уровнем', '', 1]]
  },
  'wild-windy': {
    note: ['Награда зависит от нанесённого урона. Слишком много побед за день сильно ослабляет дроп.', 'Rewards depend on damage dealt. Too many victories in a day greatly weaken the drops.'],
    maybe: [['Мёд', 'Honey'], ['Флакон с облаком', 'Cloud Vial'], ['Королевское желе', 'Royal Jelly'],
           ['Семечка подсолнечника', 'Sunflower Seed', 'лимит в день'], ['Билет', 'Ticket', 'до 20 в день'],
           ['Снежинка', 'Snowflake', 'лимит в день', '', 1], ['Полевые кости', 'Field Dice'], ['Масло', 'Oil'],
           ['Магический боб', 'Magic Bean'], ['Блёстки', 'Glitter', '', 'u'], ['Звёздное желе', 'Star Jelly', '', 'u'],
           ['Тропический напиток', 'Tropical Drink', 'чаще на Coconut Field', 'v'], ['Ночной колокол', 'Night Bell', '', 'e'],
           ['Облако', 'Simple Cloud', '', 'u'], ['Летящий лист', 'Blowing Leaf', '', 'r'], ['Дождевая туча', 'Grey Raining Cloud', '', 'v'],
           ['Торнадо', 'Tornado', '', 'e'], ['Медведь с вытянутой головой', 'Stretched Head Bear', '', 'e'],
           ['Ваучер на двойной сбор', 'x2 Bee Gather Voucher', '', 'n']]
  },
  aphid: {
    note: ['Тля бывает четырёх видов, и дроп зависит от вида: обычная, яростная, бронированная и алмазная.', 'Aphids come in four types, and the drops depend on the type: Normal, Rage, Armored and Diamond.'],
    groups: [
      ['Обычная тля', [['Очки боя', 'Battle Points', '10'], ['Мёд', 'Honey'], ['Микро-конвертер', 'Micro-Converter'], ['Магический боб', 'Magic Bean'],
        ['Мармелад', 'Gumdrops'], ['Печенье', 'Treat'], ['Мягкий воск', 'Soft Wax'], ['Полевые кости', 'Field Dice', '', 'r'],
        ['Билет', 'Ticket', '', 'r'], ['Пряничный Медведь', 'Gingerbread Bear', '', '', 1], ['Тля, смотрит прямо', 'Forward Facing Aphid', '', 'r']]],
      ['Яростная тля', [['Очки боя', 'Battle Points', '20'], ['Мёд', 'Honey'], ['Микро-конвертер', 'Micro-Converter'], ['Магический боб', 'Magic Bean'],
        ['Мармелад', 'Gumdrops'], ['Клубника', 'Strawberry'], ['Ананас', 'Pineapple'], ['Горькая ягода', 'Bitterberry'], ['Жало', 'Stinger'],
        ['Красный экстракт', 'Red Extract', '1–5'], ['Ферменты', 'Enzymes'], ['Муравьиный билет', 'Ant Pass'], ['Твёрдый воск', 'Hard Wax'],
        ['Каустический воск', 'Caustic Wax'], ['Пурпурное зелье', 'Purple Potion', '', 'r'], ['Пряничный Медведь', 'Gingerbread Bear', '', '', 1],
        ['Красный плач', 'Red Wailing Cry', '', 'e']]],
      ['Бронированная тля', [['Очки боя', 'Battle Points', '20'], ['Мёд', 'Honey'], ['Печенье', 'Treat'], ['Микро-конвертер', 'Micro-Converter', [1, 5]],
        ['Магический боб', 'Magic Bean'], ['Мармелад', 'Gumdrops', [3]], ['Семечка подсолнечника', 'Sunflower Seed'], ['Жало', 'Stinger'],
        ['Кокос', 'Coconut', [1, 5]], ['Масло', 'Oil', [1, 3]], ['Ферменты', 'Enzymes'], ['Клей', 'Glue'], ['Робо-билет', 'Robo Pass'],
        ['Твёрдый воск', 'Hard Wax'], ['Тропический напиток', 'Tropical Drink', '', 'r'], ['Снежинка', 'Snowflake', '', '', 1],
        ['Пряничный Медведь', 'Gingerbread Bear', '', '', 1], ['Маленький щит', 'Small Shield', '', 'e']]],
      ['Алмазная тля', [['Очки боя', 'Battle Points', '20'], ['Мёд', 'Honey'], ['Печенье', 'Treat'], ['Микро-конвертер', 'Micro-Converter'],
        ['Полевые кости', 'Field Dice'], ['Магический боб', 'Magic Bean'], ['Мармелад', 'Gumdrops'], ['Синий экстракт', 'Blue Extract'],
        ['Черника', 'Blueberry'], ['Твёрдый воск', 'Hard Wax'], ['Лунное очарование', 'Moon Charm'], ['Билет', 'Ticket'],
        ['Блёстки', 'Glitter', '', 'r'], ['Закрученный воск', 'Swirled Wax', '', 'r'], ['Пурпурное зелье', 'Purple Potion', '', 'r'],
        ['Алмазное яйцо', 'Diamond Egg', '', 'r'], ['Супер Смузи', 'Super Smoothie', '', 'v'], ['Снежинка', 'Snowflake', '', '', 1],
        ['Алмазная кромка', 'Diamond Trim', '', 'u'], ['Алмазное скопление', 'Diamond Cluster', '', 'v'],
        ['Волнистый голубой улей', 'Wavy Cyan Hive Skin', '', 'b']]]
    ]
  },
  'bean-bugs': {
    note: ['Бобовые жуки безобидны: их нельзя ранить, и они не нападают. Они плюются желе-бобами, которые усиливают сбор.', 'Bean Bugs are harmless: they cannot be damaged and do not attack. They spit jelly beans that boost collecting.'],
    sure: [['Желе-бобы', 'Jelly Beans', '1–3 за залп']],
    maybe: [['Стоящий бобовый жук', 'Standing Bean Bug', '', 'v']]
  },
  'cave-monster': {
    maybe: [['Яйцо медовой пчелы', 'Honey Bee Egg', '', 'u']]
  },
  'stick-nymph': {
    note: ['За победу выпадает 5 случайных токенов пятиугольником.', 'A defeat drops 5 random tokens in a pentagon.'],
    sure: [['Мёд', 'Honey', '200 × уровень']],
    maybe: [['Мармелад', 'Gumdrops'], ['Ананас', 'Pineapple'], ['Семечка подсолнечника', 'Sunflower Seed'], ['Печенье', 'Treat'],
      ['Королевское желе', 'Royal Jelly'], ['Масло', 'Oil', '', 'r'], ['Магический боб', 'Magic Bean', '', 'r'], ['Ферменты', 'Enzymes', '', 'r'],
      ['Звёздное желе', 'Star Jelly', '', 'v'], ['Идущий палочник', 'Walking Stick Nymph', '', 'e']]
  },
  'commando-chick': {
    note: ['Loot Luck не влияет на дроп. Часть наград гарантирована после нескольких поимок.', 'Loot Luck does not affect the drops. Some rewards are guaranteed after several captures.'],
    steps: [[5, 'Клей', 'Glue'], [10, 'Золотое яйцо', 'Gold Egg'], [15, 'Звёздное желе', 'Star Jelly'], [20, 'Синий экстракт', 'Blue Extract', '3'], [25, 'Билет', 'Ticket', '100'], [30, 'Жало', 'Stinger', '10'],
            [40, 'Муравьиный билет', 'Ant Pass', '10'], [40, 'Жало', 'Stinger', '10'], [50, 'Мифическое яйцо', 'Mythic Egg'], [100, 'Звёздное печенье', 'Star Treat'], [200, 'Яйцо Commander Bee', 'Commander Bee Egg']]
  }
};

/* кто роняет предмет: английское имя -> мобы */
const DROPPED_BY = {};
for (const [m, d] of Object.entries(MOB_DROPS)) for (const k of ['sure', 'maybe', 'first']) for (const x of d[k] || []) (DROPPED_BY[x[1].toLowerCase()] ??= []).push(m);
