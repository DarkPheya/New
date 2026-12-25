/* Корни: разделы под деревом. Тексты сразу на двух языках: L(рус, eng). [[id]] в тексте станет ссылкой на страницу.
   Страница: [англ. имя, рус. имя, строка под именем, рисунок, блоки, связанные страницы]. Рисунок: SVG 100×100 или [вид, id] чужой картинки.
   Блоки: строка = абзац, массив = список, { h } = заголовок, { t } = таблица (первая строка: шапка). */
const ROOT_PAGES = {}, ROOTS = [];
{
  const L = (r, e) => LANG === 'en' ? e : r;
  const TEST = L('Тестовая версия, в основной игре ещё нет', 'Test version, not in the main game yet');
  const ink = 'stroke="#1b2a35" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const six = (x, y, r, f) => `<path d="M${[0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 6 + i * Math.PI / 3; return (x + r * Math.cos(a)).toFixed(1) + ' ' + (y + r * Math.sin(a)).toFixed(1); }).join('L')}Z" fill="${f}" ${ink}/>`;
  const day = (d, m, c) => `<rect x="10" y="14" width="80" height="76" rx="12" fill="#fff" ${ink}/><path d="M10 40V26a12 12 0 0 1 12-12H78a12 12 0 0 1 12 12V40Z" fill="${c}" ${ink}/><text x="50" y="34" text-anchor="middle" style="font:650 17px Rubik,sans-serif;fill:#fff">${m}</text><text x="50" y="80" text-anchor="middle" style="font:400 36px 'Russo One',sans-serif;fill:#1b2a35">${d}</text>`;
  const flower = Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return `<circle cx="${(50 + 26 * Math.sin(a)).toFixed(1)}" cy="${(50 - 26 * Math.cos(a)).toFixed(1)}" r="17" fill="${i & 1 ? '#f58fbd' : '#e76aa5'}" ${ink}/>`; }).join('') + `<circle cx="50" cy="50" r="15" fill="#ffd447" ${ink}/>`;
  const FULL = (r, e, u) => `${r}: <a href="https://bssmeta.org/guides/${u}" target="_blank" rel="noopener">${e}</a>.`;

  /* ---------- стикеры ---------- */
  Object.assign(ROOT_PAGES, {
    'st-guide': ['How stickers work', 'Как работают стикеры', L('Альбом, Sticker Stack, принтер', 'Sticker Book, Sticker Stack, Printer'), ['place', 'p-stack'], [
      L('Стикеры (наклейки) можно клеить на улей, отдавать в [[p-stack]], менять с игроками и сдавать в квестах. На улье это просто украшение: бонус появляется только после Sticker Stack.', 'Stickers decorate your hive, go into the [[p-stack]], get traded and are used in quests. On the hive they are only decoration: the bonus comes from the Sticker Stack.'),
      { h: 'Sticker Stack' }, [
        L('Каждый стикер, скин или ваучер можно отдать один раз. Его бонус останется в стопке навсегда, а ты сразу получишь предмет.', 'Each sticker, skin or voucher can be stacked once. Its bonus stays in the stack forever, and you get an item right away.'),
        L('Усиление длится 15 минут и ещё 10 секунд за каждый отданный стикер, самое большее 1 час.', 'The boost lasts 15 minutes plus 10 seconds for every sticker stacked, up to 1 hour.'),
        L('Нового стикера нет? Запусти усиление за 25 [[i-ticket]].', 'No new sticker? Start the boost for 25 [[i-ticket]].'),
        L('Все 12 знаков звёзд дают [[st-star-cub]], а 8 разных грибов дают [[st-prismatic-mushroom]].', 'All 12 Star Signs give the [[st-star-cub]], and 8 different mushrooms give the [[st-prismatic-mushroom]].')],
      { h: L('Где искать', 'Where to look') }, [
        L('Спрятанные стикеры: новые появляются на карте каждый день и лежат 7 дней. Нажми на стикер, получишь его и 1 билет. Чем больше у тебя пчёл, тем больше их лежит сразу: от 1 до 7.', 'Hidden stickers: new ones appear around the map daily and stay for 7 days. Click one to get it plus 1 ticket. The more bees you have, the more are out at once: from 1 to 7.'),
        L('[[p-printer]]: одно яйцо в час. Нужны 25 пчёл, вступление в группу Bee Swarm Simulator Club и аккаунт Roblox старше 7 дней.', '[[p-printer]]: one egg per hour. You need 25 bees, the Bee Swarm Simulator Club group and a Roblox account at least 7 days old.'),
        L('[[sticker-seeker]] и его квесты в Hive Hub.', 'The [[sticker-seeker]] and its quests in the Hive Hub.'),
        L('[[pl-sticker]] и другие плантаторы, грибы, листья на полях и пчёлы, которые собирают пыльцу.', 'The [[pl-sticker]] and other planters, puffshrooms, leaves on fields and gathering bees.')],
      { h: L('Альбом стикеров', 'Sticker Book') }, [
        L('В начале 16 мест. Каждое расширение даёт ещё 8: первое стоит 20 билетов, дальше дороже, до 1000. Всего бывает 400 мест.', 'You start with 16 slots. Each upgrade adds 8: the first costs 20 tickets, the price rises to 1,000. The limit is 400 slots.'),
        L('Если места нет, стикер ждёт во входящих 48 часов, а потом пропадает.', 'If the book is full, a sticker waits in the inbox for 48 hours, then disappears.'),
        L('На улей помещается 50 стикеров.', 'Up to 50 stickers fit on a hive.')]],
      ['p-stack', 'p-printer', 'sticker-seeker', 'pl-sticker', 's-sticker']]
  });

/* ---------- механики ---------- */
  Object.assign(ROOT_PAGES, {
    'mx-blooms': ['Blooms', 'Blooms', L('Есть в игре с 25 декабря 2025 года', 'In the game since December 25, 2025'), flower, [
      L('Большие цветы на полях. Собери пыльцу вокруг цветка, он лопнет и разбросает лепестки. Лепестки дают мёд и усиление.', 'Big flowers on fields. Collect pollen around one, it pops and scatters petals. Petals give honey and a boost.'),
      { h: L('Как это работает', 'How it works') }, [
        L('Blooms растут сами или от Bloom Shaker: он ставит 3 цветка, перезарядка 3 минуты.', 'Blooms grow by themselves or from a Bloom Shaker: it spawns 3 blooms, 3 minute cooldown.'),
        L('На первый цветок даётся 20 секунд. После взрыва на его месте растёт новый, уровнем выше. Так продолжается минуту.', 'You have 20 seconds for the first bloom. When it pops, a new one of a higher level grows in its place. This goes on for one minute.'),
        L('С уровнем растёт число лепестков: от 3 до 11 на 20 уровне.', 'Higher levels have more petals: from 3 up to 11 at level 20.'),
        L('Лепестки надо поймать самому. За каждый дают мёд: половину здоровья цветка, но не меньше 50.', 'You have to catch the petals yourself. Each gives honey: half the bloom’s health, at least 50.'),
        L('Petal Shuriken от [[petal-wand]] или [[petal-belt]] выбивает лишний лепесток и сразу снимает часть здоровья.', 'A Petal Shuriken from the [[petal-wand]] or [[petal-belt]] knocks out an extra petal and takes off some health.'),
        L('На Sunflower Field первому цветку хватает 30 пыльцы, на Coconut Field и Pepper Patch нужно уже 25 тыс.', 'In the Sunflower Field the first bloom needs only 30 pollen, in the Coconut Field and Pepper Patch already 25,000.')],
      { h: L('Что дают лепестки', 'What petals give') },
      L('Каждый лепесток действует 10 секунд, вместе складывается до 100. Все, кроме Merigold, дают ещё 40–60% мгновенной конвертации.', 'Each petal lasts 10 seconds and stacks up to 100. All except Merigold also give 40–60% unique instant conversion.'),
      { t: [[L('Лепесток', 'Petal'), L('Бонус', 'Boost'), L('Где чаще', 'Where')],
        ['Red', L('×1,25–2 красной пыльцы', 'x1.25–2 Red Pollen'), 'Rose, Strawberry, Mushroom, Pepper'],
        ['Blue', L('×1,25–2 синей пыльцы', 'x1.25–2 Blue Pollen'), 'Blue Flower, Bamboo, Stump, Pine Tree'],
        ['White', L('×1,25–2 белой пыльцы', 'x1.25–2 White Pollen'), 'Dandelion, Clover, Spider, Coconut'],
        ['Scarlet', L('×2–3 пыльцы огня', 'x2–3 Flame Pollen'), 'Pepper'],
        ['Cyan', L('×2–3 пыльцы пузырей', 'x2–3 Bubble Pollen'), 'Bamboo, Stump, Pumpkin, Pineapple'],
        ['Black', L('×2–3 пыльцы бомб', 'x2–3 Bomb Pollen'), 'Spider, Cactus'],
        ['Yellow', L('×2–3 пыльцы с инструмента', 'x2–3 Tool Pollen'), 'Sunflower, Blue Flower, Pineapple, Pumpkin'],
        ['Pink', L('×2–3 сбора пчёл', 'x2–3 Bee Gather Pollen'), 'Strawberry'],
        ['Grey', L('×2–3 пыльцы меток', 'x2–3 Mark Pollen'), 'Coconut'],
        ['Green', L('+1–10% шанса крита', '+1–10% Critical Chance'), 'Clover, Cactus, Pineapple, Pumpkin'],
        ['Violet', L('+5–10% шанса супер-крита', '+5–10% Super-Crit Chance'), 'Rose'],
        ['Merigold', L('+70–90% мгновенной конвертации', '+70–90% unique instant conversion'), L('Sunflower, редко', 'Sunflower, rare')],
        ['Periwinkle', L('×1,25–1,5 пыльцы мифических пчёл', 'x1.25–1.5 Mythic Bee Pollen'), L('Stump, очень редко', 'Stump, very rare')]] }],
      ['petal-wand', 'petal-belt', 'st-petal-cub', 'up-2512']],
    'mx-combos': ['Hive Combos', 'Hive Combos', TEST, six(50, 28, 22, '#f5c518') + six(31, 61, 22, '#c98a3a') + six(69, 61, 22, '#f5c518'), [
      L('Поставь нужных пчёл рядом в улье, повтори форму из рецепта, и весь улей получит бонус. В тестовой версии 204 таких рецепта. Всё ниже может поменяться к выходу.', 'Put the right bees next to each other in the hive in the shape of a recipe and you get a bonus. The test version has 204 recipes. Everything below may change before release.'),
      { h: L('Правила', 'Rules') }, [
        L('Важно, какая пчела где стоит. Уровень пчёл не важен.', 'It matters which bee stands where. Bee level does not matter.'),
        L('Части рецептов нужны gifted-пчёлы или мутации. Ещё 104 рецепта собираются из обычных пчёл.', 'Some recipes need gifted bees or mutations. Another 104 work with regular bees.'),
        L('Бонус работает, пока пчёлы стоят на местах. Одновременно могут работать несколько комбо.', 'The bonus works while the bees stay in place. Several combos can be active at once.'),
        L('Одна пчела, похоже, считается только в одном комбо.', 'One bee seems to count toward only one combo.'),
        L('За каждое новое комбо один раз дают награду: чаще всего [[i-stinger]], бывают [[star-jelly]] и [[i-atomic]].', 'Each new combo gives a one-time reward: most often [[i-stinger]], sometimes [[star-jelly]] or [[i-atomic]].'),
        L('Открытые комбо растят значок Hive Combo. Он нужен для [[mx-runes]].', 'Discovered combos level up the Hive Combo badge. You need it for [[mx-runes]].')],
      { h: L('Что хвалят игроки', 'What players recommend') },
      { t: [[L('Комбо', 'Combo'), L('Что даёт', 'Bonus')],
        ['The Three Kings', L('3 Lion Bee: +10% пыльцы и +10% вместимости', '3 Lion Bees: +10% Pollen and +10% Capacity')],
        ['Microboosters', L('+5% пыльцы, подходит новичкам', '+5% Pollen, good for new players')],
        ['Fertile Fields', L('Поле можно усилить до ×5 вместо ×4', 'A field can be boosted to x5 instead of x4')],
        ['Flames of Fury', L('Красный улей: +10% пыльцы огня, Inferno бросает Rage', 'Red hive: +10% Flame Pollen, Inferno lobs Rage')],
        ['Red Faction', L('Красный улей: Red Boost до 11 раз вместо 10', 'Red hive: Red Boost up to 11 stacks instead of 10')],
        ['Emboldening Song', L('Синий улей: Melody даёт ещё 25% вместимости', 'Blue hive: Melody also gives 25% Capacity')],
        ['True Blue', L('Синий улей: +10% синей пыльцы, синих бомб и вместимости на синих полях', 'Blue hive: +10% Blue Pollen, Blue Bomb Pollen and Blue Field Capacity')],
        ['Safari', L('Белый улей: +10% пыльцы', 'White hive: +10% Pollen')],
        ['The Undyed', L('Белый улей: +10% белой пыльцы', 'White hive: +10% White Pollen')],
        ['Ray Of Light', L('2 Fuzzy Bee и gifted Photon Bee между ними: Beamstorm опыляет цветы полностью', '2 Fuzzy Bees with a gifted Photon Bee between them: Beamstorm fully pollinates flowers')]] },
      L('Слово lob в описаниях значит, что бонус летит вторым токеном, и его надо поймать, пока он не упал.', 'The word lob in the descriptions means the bonus flies out as a second token, and you must catch it before it lands.'),
      FULL(L('Полный список с формами и наградами', 'Full list with shapes and rewards'), 'BSSMeta', 'hive-combos')],
      ['mx-runes', 'mx-anomalies', 'mutations', 'gifted', 'up-2612']],
    'mx-anomalies': ['Anomalies', 'Аномалии', TEST, `<path d="M50 6 92 82H8Z" fill="#7a5cd6" ${ink}/><path d="M50 34V56" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="70" r="6" fill="#fff"/>`, [
      L('Мини-игры, которые на пару минут занимают целое поле. Запускаются через [[mx-runes]]. Пока их три, ещё обещают добавить во время Beesmas.', 'Minigames that take over a field for a few minutes. You start them with [[mx-runes]]. There are three so far, and more are promised during Beesmas.'),
      { h: 'Bamboo Shoots' }, L('[[bamboo]]. Собирай пыльцу, пока побеги не станут твёрдыми, и прыгай по ним вверх. На первом уровне дают [[royal-jelly]], выше может попасться [[mythic-egg]].', '[[bamboo]]. Collect pollen until the shoots turn solid, then jump up them. Level 1 gives [[royal-jelly]], higher levels can give a [[mythic-egg]].'),
      { h: 'Sunflower Beams' }, L('[[sunflower]]. Около 3 минут стой в белом луче и не заходи в красный: он бьёт. Награды: [[i-seed]], [[i-oil]], [[i-enzymes]], [[i-glitter]], воск и Slot Swapper.', '[[sunflower]]. For about 3 minutes stay in the white beam and avoid the red one: it hurts. Rewards: [[i-seed]], [[i-oil]], [[i-enzymes]], [[i-glitter]], wax and Slot Swappers.'),
      { h: 'Rose Bud Brambles' }, L('[[rose]]. Около 3 минут защищай бутон в середине: собирай пыльцу с колючек, чтобы они не дошли до него. Награды: [[i-stinger]], мёд и Slot Swapper. [[vicious-bee]] даёт больше жал. Вместе с другими игроками намного легче.', '[[rose]]. For about 3 minutes defend the bud in the middle: collect pollen from the brambles so they don’t reach it. Rewards: [[i-stinger]], honey and Slot Swappers. The [[vicious-bee]] gives more Stingers. It is much easier with other players.'),
      { h: 'Slot Swapper' }, L('Новый предмет: меняет двух пчёл в улье местами. Уровень, мутация и экипировка остаются. Его дают за аномалии и продают за билеты.', 'A new item: it swaps two bees in the hive. Level, mutation and beequips stay. You get it from anomalies or buy it for tickets.'),
      FULL(L('Подробный гайд на английском', 'Detailed guide'), 'BSSMeta', 'anomalies')],
      ['mx-runes', 'mx-combos', 'up-2612']],
    'mx-runes': ['Runes', 'Руны', TEST, `<path d="M50 4 86 50 50 96 14 50Z" fill="#7a5cd6" ${ink}/><path d="M36 64 50 30 64 64M42 52H58" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`, [
      L('Руна висит на стене рядом с полем и показывает форму. Поставь в улей любое комбо такой же формы, и руна запустит аномалию.', 'A rune is on a wall near a field and shows a shape. Put any combo of the same shape in your hive, and the rune starts an anomaly.'),
      [L('Форма меняется примерно раз в 2 часа. После запуска руна отдыхает около 30 минут.', 'The shape changes about every 2 hours. After use the rune rests for about 30 minutes.'),
        L('Когда форма подходит, игра издаёт звук.', 'The game plays a sound when the shape matches.'),
        L('Новый предмет Rune Shards запускает аномалию без формы. Где его брать, пока неизвестно.', 'A new item, Rune Shards, starts an anomaly without a shape. How to get it is not known yet.')],
      { h: L('Какой значок нужен', 'Which badge you need') }, { t: [[L('Поле', 'Field'), L('Значок Hive Combo', 'Hive Combo badge')], ['Bamboo Field', 'Cadet'], ['Sunflower Field', 'Hotshot'], ['Rose Field', 'Ace']] }],
      ['mx-anomalies', 'mx-combos', 'bamboo', 'sunflower', 'rose']],
    'mx-golf': ['Mini Golf', 'Мини-гольф', TEST, `<ellipse cx="50" cy="84" rx="40" ry="11" fill="#6cc04a" ${ink}/><path d="M44 82V10" ${ink}/><path d="M46 11 84 26 46 41Z" fill="#d8453a" ${ink}/><circle cx="68" cy="77" r="8" fill="#fff" ${ink}/>`, [
      L('Поле для гольфа уже стоит в тестовой версии, но сыграть пока нельзя. Что дадут за игру, неизвестно.', 'The golf course is already in the test version, but you can’t play yet. The rewards are not known.'),
      L('Похожая игра уже была на Beesmas зимой 2024 года у [[sun-bear]]. Допишем страницу, когда гольф откроют.', 'A similar game was run by [[sun-bear]] at Beesmas in winter 2024. We will fill in this page when golf opens.')],
      ['sun-bear', 'beesmas', 'up-2612']],
    'up-2612': ['Beesmas 2026', 'Beesmas 2026', L('Вышло 25 декабря 2026 года', 'Released December 25, 2026'), day(25, L('дек', 'Dec'), '#d8453a'), [
      L('Большое зимнее обновление. Игроки видели его в тестовой версии; что из этого есть в игре, разбираем в статье [[bm-2026]].', 'The big winter update. Players saw it in the test version; what made it into the game is covered in the [[bm-2026]] article.'),
      [L('[[mx-combos]]: бонусы за форму, в которой стоят пчёлы.', '[[mx-combos]]: bonuses for the shape your bees stand in.'), L('[[mx-anomalies]] на трёх полях и [[mx-runes]], которые их запускают.', '[[mx-anomalies]] in three fields and the [[mx-runes]] that start them.'), L('Slot Swapper: меняет двух пчёл местами.', 'Slot Swapper: swaps two bees.'), '[[mx-golf]].',
        L('Always Pin: квесты сами закрепляются на экране.', 'Always Pin: quests pin themselves on the screen.'), L('Таблицы лидеров для каждой аномалии.', 'A leaderboard for each anomaly.')],
      L('Праздничная часть обновления — автоматы, квесты и снег — собрана в корне «Beesmas» внизу.', 'The holiday part of the update, the machines, quests and snow, is gathered in the “Beesmas” root below.')],
      ['bm-2026', 'beesmas', 'snowstorm', 'bee-bear', 'mx-combos', 'mx-anomalies']],
    'up-2611': ['November 21, 2026', '21 ноября 2026', L('Мелкие удобства', 'Quality of life'), day(21, L('ноя', 'Nov'), '#3f86e0'), [[
      L('В [[s-treat]], [[s-jelly]], [[p-blender]] и [[p-wind-shrine]] можно вписать число самому.', 'You can type an amount in the [[s-treat]], [[s-jelly]], [[p-blender]] and [[p-wind-shrine]].'),
      L('В Blender кнопку можно держать, и число растёт само.', 'You can hold the Blender’s button and the amount goes up by itself.'),
      L('Авто-[[royal-jelly]] умеет крутить до нужной пчелы: настройка Until Bee Type.', 'Auto [[royal-jelly]] can roll until the bee you want: the Until Bee Type setting.'),
      L('У яиц и желе в магазине за Robux видно шанс каждой пчелы.', 'Eggs and jelly in the Robux Shop show the chance of every bee.')]], ['p-blender', 'p-wind-shrine', 'royal-jelly']],
    'up-2606': ['June 8, 2026', '8 июня 2026', L('Beesmas 2025 закончился', 'Beesmas 2025 ended'), day(8, L('июн', 'Jun'), '#3f86e0'), [[
      L('Убрали Beesmas 2025.', 'Beesmas 2025 was removed.'), L('Кто прошёл все квесты [[bee-bear]] 2025 года, получил BBM’s Apology.', 'Players who finished all of [[bee-bear]]’s 2025 quests received BBM’s Apology.'),
      L('Платформу под зоной 30 пчёл, которая вела к подаркам, оставили.', 'The platform under the 30 Bee Zone that led to the gift boxes was left in place.')]], ['beesmas', 'bee-bear']],
    'up-2604': ['April 23, 2026', '23 апреля 2026', L('Последние квесты Bee Bear', 'The last Bee Bear quests'), day(23, L('апр', 'Apr'), '#3f86e0'), [[
      L('Добавили последние 5 квестов [[bee-bear]]. Награда за них [[st-petal-cub]].', 'The last 5 [[bee-bear]] quests were added. They reward the [[st-petal-cub]].'), L('Beesmas продлили до конца мая.', 'Beesmas was extended to the end of May.'), L('14-й квест Bee Bear стал легче.', 'Bee Bear’s 14th quest got easier.')]], ['bee-bear', 'st-petal-cub']],
    'up-2601': ['January 2026', 'Январь 2026', L('16, 29 и 30 января', 'January 16, 29 and 30'), day('16', L('янв', 'Jan'), '#3f86e0'), [
      { h: L('16 января', 'January 16') }, [L('Ещё 5 квестов [[bee-bear]], 16-й квест [[dapper-bear]] и квесты на лепестки.', '5 more [[bee-bear]] quests, the 16th [[dapper-bear]] quest and petal quests.'),
        L('Petal Shuriken теперь выбивает лепесток из [[mx-blooms]].', 'A Petal Shuriken now knocks a petal out of [[mx-blooms]].'), L('Gifted-бонус [[carpenter-bee]] стал ×1,25 пыльцы с инструмента, раньше было +25%.', 'The gifted bonus of [[carpenter-bee]] became x1.25 Pollen From Tools, it was +25%.'),
        L('В каталоге Bee Bear появились стикеры со звёздами по 10 000 [[i-snowflake]].', 'Star stickers appeared in Bee Bear’s Catalog for 10,000 [[i-snowflake]] each.')],
      { h: L('29 и 30 января', 'January 29 and 30') }, [L('[[p-printer]] закрыли от ботов: нужны группа Bee Swarm Simulator Club, аккаунт старше 7 дней и значки.', '[[p-printer]] was closed to bots: it needs the Bee Swarm Simulator Club group, an account at least 7 days old and badges.'), L('Починили застывших лягушек и вылеты из игры.', 'Frozen frogs and kicks from the game were fixed.')]], ['mx-blooms', 'p-printer', 'carpenter-bee', 'st-black-star']],
    'up-2712': ['December 27, 2025', '27 декабря 2025', L('Квесты Bee Bear', 'Bee Bear quests'), day(27, L('дек', 'Dec'), '#3f86e0'), [[
      L('Открылись квесты [[bee-bear]] 2025 года.', '[[bee-bear]]’s 2025 quests opened.'), L('48 часов ×2 пыльцы и ×2 конвертации каждому, кто зашёл в игру.', '48 hours of x2 Pollen and x2 Convert Rate for everyone who joined.'), L('По карте спрятали праздничные токены.', 'Festive tokens were hidden around the map.')]], ['bee-bear', 'beesmas']],
    'up-2512': ['December 25, 2025', '25 декабря 2025', L('Beesmas 2025 и Blooms', 'Beesmas 2025 and Blooms'), day(25, L('дек', 'Dec'), '#3f86e0'), [[
      L('Начался Beesmas 2025.', 'Beesmas 2025 started.'), L('Появились [[mx-blooms]] и предмет Bloom Shaker.', '[[mx-blooms]] and the Bloom Shaker item were added.'), L('Новые ваучеры: [[st-offline-voucher]] и [[st-ticket-voucher]].', 'New vouchers: [[st-offline-voucher]] and [[st-ticket-voucher]].'),
      L('В меню пчёл видно, каких gifted ты уже открывал.', 'The bee menu shows which gifted bees you have discovered.')]], ['mx-blooms', 'st-offline-voucher', 'st-ticket-voucher', 'beesmas']],
  });

  /* ---------- хелпер-акки ---------- */
  Object.assign(ROOT_PAGES, {
    'alt-why': ['Why use helper accounts', 'Зачем нужны хелперы', L('Второй аккаунт в помощь основе', 'A second account that helps your main'), ['bee', 'fuzzy-bee'], [
      L('Хелпер это твой второй аккаунт на том же сервере. Мёд ему почти не важен: он усиливает поле, на котором собирает основа.', 'A helper is your second account on the same server. Its own honey hardly matters: it boosts the field where your main collects.'),
      { h: L('Какие бывают', 'Types') }, [
        L('Fuzzy: много [[fuzzy-bee]]. Они опыляют поле, и цветы дают больше пыльцы. Для красного и белого улья.', 'Fuzzy: many [[fuzzy-bee]]. They pollinate the field, so flowers give more pollen. For red and white hives.'),
        L('Tadpole: много [[tadpole-bee]]. Лягушки пускают пузыри, основа их лопает и растит Pop Star. Для синего улья.', 'Tadpole: many [[tadpole-bee]]. Frogs blow bubbles, your main pops them and grows Pop Star. For a blue hive.'),
        L('Guiding: нужен амулет [[star-amulet]] с Guiding Star. Он зажигает звезду, и всем на поле дают ×1,25 пыльцы и вместимости.', 'Guiding: needs a [[star-amulet]] with Guiding Star. It lights a star that gives everyone in the field x1.25 pollen and capacity.'),
        L('Gumdrops: кидает [[i-gumdrops]], чтобы поле было в слизи. Для белого улья.', 'Gumdrops: throws [[i-gumdrops]] to cover the field in goo. For a white hive.')],
      { h: L('Сколько брать', 'How many') }, { t: [[L('Улей основы', 'Main hive'), L('Хелперы', 'Helpers')], [L('Синий', 'Blue'), L('1–2 Tadpole, потом Guiding', '1–2 Tadpole, then a Guiding')], [L('Красный', 'Red'), L('1–3 Fuzzy с Guiding Star', '1–3 Fuzzy with Guiding Star')], [L('Белый', 'White'), L('2 Fuzzy с Guiding Star и 1–2 на Gumdrops', '2 Fuzzy with Guiding Star and 1–2 for Gumdrops')]] },
      { h: L('Когда начинать', 'When to start') }, L('Когда у основы уже 50 пчёл и хорошие вещи. Раньше выгоднее качать саму основу. И помни: много аккаунтов сразу грузят компьютер и сервер.', 'When your main already has 50 bees and good gear. Before that it pays more to grow the main itself. And remember: many accounts at once load your computer and the server.')],
      ['fuzzy-bee', 'tadpole-bee', 'star-amulet', 'i-gumdrops', 'hives']],
    'alt-hive': ['Helper hive', 'Какой улей хелперу', L('Разновидности улья хелперу: Tadpole, Fuzzy, Guiding и гибрид', 'Helper hive varieties: Tadpole, Fuzzy, Guiding and the hybrid'), ['bee', 'tadpole-bee'], [
      L('Это примеры, которые советуют игроки. Начни с того, что есть, и меняй пчёл постепенно.', 'These are examples that players recommend. Start with what you have and swap bees over time.'),
      L('Есть несколько разновидностей улья хелпера: синий на Tadpole, белый на Fuzzy, Guiding и смешанный (гибрид).', 'There are several varieties of helper hive: a blue one on Tadpole, a white one on Fuzzy, a Guiding one and a mixed (hybrid) one.'),
      { h: 'Tadpole' }, { t: [[L('Пчела', 'Bee'), L('Сколько', 'Count')], ['Tadpole Bee', L('всё, что осталось', 'the rest of the hive')], ['Fuzzy Bee', '6'], ['Buoyant Bee', '4'], ['Shocked Bee', '4'], ['Bucko Bee', '2'], ['Hasty, Stubborn, Rage, Ninja', L('по 1', '1 each')], ['Festive, Gummy, Digital', L('по 1; Digital если есть', '1 each; Digital if you have it')]] },
      L('Зачем они: Festive дарит подарки (Festive Gift), Gummy держит слизь на поле, чтобы работал и копился бонус Gummy Mask, Digital ставь, если она уже есть.', 'Why them: Festive hands out gifts (Festive Gift), Gummy keeps goo on the field so the Gummy Mask bonus works and stacks, and Digital goes in if you already have it.'),
      { h: 'Fuzzy' }, [L('Около 15 [[fuzzy-bee]], лучше gifted.', 'About 15 [[fuzzy-bee]], gifted if possible.'), L('8–10 [[buoyant-bee]] и 5–8 [[tadpole-bee]].', '8–10 [[buoyant-bee]] and 5–8 [[tadpole-bee]].'), L('По одной gifted [[hasty-bee]] и [[stubborn-bee]] ради бонуса улья, остальные места для [[shocked-bee]].', 'One gifted [[hasty-bee]] and [[stubborn-bee]] for the hive bonus, the rest [[shocked-bee]].'), L('Festive, Gummy и Digital — по одной, как в таблице выше. Bear Bee хелперу не нужен.', 'One Festive, Gummy and Digital each, as in the table above. A helper does not need a Bear Bee.')],
      { h: L('Гибрид (смешанный)', 'Hybrid (mixed)') }, L('Гибрид — улей, в котором смешаны синие и белые пчёлы: Tadpole и Fuzzy в одном улье. Tadpole пускают пузыри, ты их лопаешь и растёшь Pop Star, а Fuzzy опыляют поле, и цветы дают больше пыльцы. Так работают синий и белый бонусы одновременно.', 'A hybrid mixes blue and colourless bees: Tadpole and Fuzzy in one hive. Tadpole bees blow bubbles, you pop them and grow Pop Star, while Fuzzy bees pollinate the field so the flowers give more pollen. The blue and white bonuses work at the same time.'),
      { t: [[L('Пчёлы', 'Bees'), L('Сколько', 'Count'), L('Зачем', 'Why')], ['Tadpole Bee', L('25–30', '25–30'), L('пузыри и Pop Star', 'bubbles and Pop Star')], ['Fuzzy Bee', L('10–15, лучше gifted', '10–15, gifted if possible'), L('опыляют цветы', 'pollinate flowers')], [L('Festive, Gummy и другие', 'Festive, Gummy and others'), L('по 1–3', '1–3 each'), L('токены и подарки', 'tokens and gifts')]] },
      L('Числа примерные: подгоняй их под свой улей и свои поля.', 'The numbers are approximate: adjust them to your own hive and fields.'),
      [L('Собирай пыльцу на полях, где есть и синие, и белые цветы, например [[pine]].', 'Gather in fields that have both blue and white flowers, for example the [[pine]].'), L('Лопай пузыри от Tadpole и держи Pop Star на максимуме.', 'Pop the Tadpole bubbles and keep Pop Star at its maximum.')],
      { h: 'Guiding' }, [L('Хватит примерно 40 пчёл.', 'About 40 bees are enough.'), L('Бери пчёл с токенами Boost и быстрых: звезда копится с токенов.', 'Take fast bees and bees with Boost tokens: the star charges from tokens.')],
      { h: L('Что ещё важно', 'Also important') }, [L('Мутации: сначала скорость и частота способностей, потом энергия.', 'Mutations: movespeed and ability rate first, then energy.'), L('Уровень 15 уже хорош. Fuzzy и Tadpole лучше довести до 20.', 'Level 15 is already good. Take Fuzzy and Tadpole to 20 if you can.'), L('Слишком много пыльцы хелперу вредит: рюкзак быстро полный, и он уходит с поля.', 'Too much pollen hurts a helper: the bag fills up fast and it leaves the field.')]],
      ['tadpole-bee', 'fuzzy-bee', 'buoyant-bee', 'shocked-bee', 'festive-bee', 'gummy-bee', 'digital-bee', 'pine', 'mutations']],
    'alt-grow': ['How to grow a helper', 'Как качать хелпера', L('Быстрый путь до 50 пчёл', 'A fast way to 50 bees'), ['egg', 'star-egg'], [
      { h: L('По шагам', 'Step by step') }, [
        L('Введи все [[codes]]: мёд и билеты дадут хороший старт.', 'Enter all [[codes]]: honey and tickets give a good start.'),
        L('До 25 пчёл делай квесты [[black-bear]], [[mother-bear]] и [[panda-bear]]. За них дают [[star-egg]], прибереги их на потом.', 'Up to 25 bees do the quests of [[black-bear]], [[mother-bear]] and [[panda-bear]]. They give [[star-egg]], save those for later.'),
        L('После 25 пчёл купи [[porcelain-dipper]], рюкзак Porcelain Port-O-Hive, потом [[bubble-mask]] и [[bucko-guard]].', 'After 25 bees buy the [[porcelain-dipper]], the Porcelain Port-O-Hive bag, then the [[bubble-mask]] and [[bucko-guard]].'),
        L('С 25 до 35 пчёл бери синих: они дают больше всего мёда. Все gifted оставляй.', 'From 25 to 35 bees go blue: it makes the most honey. Keep every gifted bee.'),
        L('К 45 пчёлам собери по одной gifted каждого вида до легендарных. Тогда Star Egg точно даст gifted мифическую.', 'By 45 bees have one gifted of every type up to legendary. Then a Star Egg is sure to give a gifted mythic.'),
        L('Дальше [[star-amulet]] с нужной пассивкой и перестройка улья в хелпера.', 'Then a [[star-amulet]] with the right passive and rebuilding the hive into a helper.')],
      { h: L('Как основа может помочь', 'How your main can help') }, [L('Сажать ростки из [[i-magic-bean]] и вызывать [[meteor]], пока хелпер на поле.', 'Plant sprouts from [[i-magic-bean]] and call a [[meteor]] while the helper is in the field.'), L('Убивать вместе [[commando-chick]] и других боссов.', 'Fight the [[commando-chick]] and other bosses together.')],
      { h: L('На чём не тратиться', 'What to skip') }, L('Дорогие пояса и последние инструменты хелперу не нужны: он помогает и без них.', 'A helper doesn’t need expensive belts or the last tools: it helps without them.')],
      ['codes', 'star-egg', 'panda-bear', 'commando-chick', 'meteor']],
  });

  /* ---------- beesmas 2026 ---------- */
  const npc = (id, ru, en, list) => [{ fold: { id: 'bm-quests/' + (id || 'onett'), icon: id, h: `${id ? `[[${id}]]` : 'Onett'}${ru ? ` — ${L(ru, en)}` : ''}`, body: [list] } }]; // цепочка квестов персонажа — сворачиваемая плашка
  const C = (r, e) => L('Собрать ' + r, 'Collect ' + e);
  Object.assign(ROOT_PAGES, {
    'bm-2026': ['Beesmas 2026', 'Beesmas 2026', L('Обновление от 25 декабря 2026 года', 'The update of December 25, 2026'), ['item', 'i-present'], [
      L('Beesmas 2026 стартовало 25 декабря 2026 года вместе с большим обновлением. Что нового в нём, разбираем по частям: список ниже будет пополняться.', 'Beesmas 2026 started on December 25, 2026 together with a big update. We are going through what is new in it bit by bit: the list below will grow.'),
      { h: L('Праздничная часть', 'The holiday part') }, [L('Квесты 13 персонажей этого года — по порядку и с числами — собраны в статье [[bm-quests]].', 'The quests of this year’s 13 characters, in order and with the numbers, are gathered in the [[bm-quests]] article.'), L('Квесты персонажей включают праздничные автоматы с наградами: таблица в статье [[beesmas]].', 'NPC quests switch on the holiday machines and their rewards: the table is in the [[beesmas]] article.'), L('С неба падает снег — [[snowstorm]].', 'Snow falls from the sky: [[snowstorm]].'), L('У праздничного гостя [[bee-bear]] своя цепочка квестов.', 'The holiday guest [[bee-bear]] has its own questline.')],
      { h: L('Подарки на карте', 'Gift Boxes on the Map') },
      L('На время Beesmas по карте расставляют подарки. Коробка открывается, когда ты помогаешь нужному числу персонажей с их квестами, — это число и написано на площадке перед ней. Места и содержимое — по данным вики за прошлый Beesmas: номера в этом году те же, содержимое сверим с игрой и поправим.', 'For Beesmas, gift boxes are placed around the map. A box opens once you have helped the right number of NPCs with their quests — that number is written on the pad in front of it. The spots and contents follow the wiki’s list for last Beesmas: this year’s numbers are the same, and we will check the contents in the game.'),
      { t: [
        [L('№', 'No.'), L('Где стоит', 'Where it stands'), L('Что внутри', 'What’s inside')],
        ['3', L('Зона 5 пчёл, рядом с [[panda-bear]]', '5 Bee Zone, next to [[panda-bear]]'), 'Soft Wax ×1, Marshmallow Bee ×1, Glitter ×1, Snowflake ×30'],
        ['4', L('За [[black-bear]]', 'Behind [[black-bear]]'), 'Beesmas Top ×1, Pink Balloon ×1, Gingerbread Bear ×2, Field Dice ×10, Whirligig ×10'],
        ['5', L('Зона 20 пчёл (Ant Gate), у портала Hive Hub', '20 Bee Zone (Ant Gate), by the Hive Hub portal'), 'Elf Cap ×1, Red Balloon ×1, Invigorating Vial ×1, Red Extract ×10, Snowflake ×40'],
        ['6', L('На крыше Noob Shop, рядом со Star Hall', 'On top of the Noob Shop, next to the Star Hall'), 'Gifted Silver Egg ×1, Star Jelly ×2, Moon Charm ×50, Snowflake ×50'],
        ['7', L('Зона 30 пчёл (Bear Gate), под мостом', '30 Bee Zone (Bear Gate), under the bridge'), 'Icicles ×1, Caustic Wax ×1, Gingerbread Bear ×4, Ant Pass ×10, Stinger ×50'],
        ['8', L('После обби в Hive Hub', 'After the obby in the Hive Hub'), L('Atomic Treat ×1, Neonberry ×50, Snowflake ×50 + случайный праздничный свет и стикер', 'Atomic Treat ×1, Neonberry ×50, Snowflake ×50 + a random holiday light and sticker')],
        ['9', L('В пещере у Gummy Bee Egg Claim', 'In a cave near the Gummy Bee Egg Claim'), 'Peppermint Antennas, Super Smoothie ×1, Marshmallow Bee ×3, Gingerbread Bear ×6, Jelly Beans ×25, Gumdrops ×500'],
        ['10', L('На крыше выхода из Hive Hub', 'On top of the Hive Hub exit'), 'Ticket Voucher ×1, Ticket Planter ×4, Ticket ×50, Snowflake ×50'],
        ['11', L('На камне у [[brown-bear]]', 'On the stone near [[brown-bear]]'), 'Gingerbread Bear ×3, Swirled Wax ×5, Paper Angel ×1, Snowflake ×25, Glitter ×5, Glue ×5, Hard Wax ×5'],
        ['12', L('Над магазином [[dapper-bear]]', 'Above [[dapper-bear]]’s Shop'), 'Gingerbread Bear ×6, Blueberry ×250, Purple Potion ×10, Mythic Egg ×1, Strawberry ×250'],
        ['13', L('За «Крышкой Оннетта» (Onett’s Lid Art)', 'Behind Onett’s Lid Art'), 'Festive Wreath ×1, Festive Bean ×1, Festive Planter ×1, Oil ×10, Enzymes ×10, Snowflake ×100'],
        ['14', L('У [[p-wind-shrine]]', 'Near the [[p-wind-shrine]]'), 'Offline Voucher ×1, Super Smoothie ×3, Gingerbread Bear ×6, Black Balloon ×1, Nectar Shower Vial ×1, Night Bell ×3'],
        ['16', L('На крыше Mountain Top Shop', 'On top of the Mountain Top Shop'), L('Пока неизвестно', 'Not yet known')]] },
      { h: L('Что ещё ждали от обновления', 'What else was expected') }, L('В тестовой версии игроки видели [[mx-combos]], [[mx-anomalies]] и [[mx-runes]], смену слотов улья (Slot Swapper) и [[mx-golf]]. Проверяем, что из этого вошло в игру, и дополним.', 'In the test version players saw [[mx-combos]], [[mx-anomalies]] and [[mx-runes]], a hive slot swapper and [[mx-golf]]. We are checking which of these made it into the game and will add them.')],
      ['bm-quests', 'beesmas', 'snowstorm', 'bee-bear', 'mx-combos', 'mx-anomalies', 'mx-runes', 'up-2612']],

    /* квесты персонажей: записаны со скриншотов игры, порядок как у медведей (Квестовые -> Путешествующие) */
    'bm-quests': ['Beesmas 2026 Quests', 'Квесты Beesmas 2026', L('Что просят персонажи в этом году', 'What the characters ask for this year'), ['item', 'i-snowflake'], [
      L('Квесты персонажей Beesmas 2026, записанные со скриншотов из игры. Порядок — как у медведей: сначала квестовые, потом путешествующие. Каждая цепочка — сворачиваемая плашка: скройте ненужные, чтобы не листать и не путаться. Внутри цепочки задания идут по порядку; число — сколько нужно набрать. Последнее задание обычно — отнести персонажу стикер или угощение, оно и даёт награду. Цепочку [[bee-bear]] добавим позже.', 'The Beesmas 2026 NPC quests, written down from in-game screenshots. The order follows the bears: quest bears first, then the traveling ones. Every questline is a collapsible plaque: hide the ones you don’t need so you don’t scroll and mix things up. Inside a line the tasks go in order; the number is how much you need. The last task is usually handing the character a sticker or a treat, and that is what pays out. [[bee-bear]]’s questline will be added later.'),
      { foldbar: [L('Свернуть все', 'Collapse all'), L('Развернуть все', 'Expand all')] },
      { h: L('Квестовые медведи', 'Quest Bears') },
      ...npc('black-bear', 'Медовый венок (Honey Wreath)', 'Honey Wreath', [
        L('Сделать 5 000 мёда.', 'Make 5,000 Honey.'),
        C('2 500 белой пыльцы.', '2,500 White Pollen.'),
        L('Поймать 25 лепестков Blooms ([[mx-blooms]]).', 'Catch 25 Bloom Petals ([[mx-blooms]]).'),
        C('25 снежных жетонов (Snowy Tokens).', '25 Snowy Tokens.'),
        C('10 жетонов от Leaves.', '10 Tokens from Leaves.'),
        C('10 [[i-snowflake]].', '10 [[i-snowflake]].')]),
      ...npc('mother-bear', 'Пряничный домик (Gingerbread House)', 'Gingerbread House', [
        C('10 000 пыльцы на [[sunflower]].', '10,000 Pollen from the [[sunflower]].'),
        C('100 жетонов печенья (Treat Tokens).', '100 Treat Tokens.'),
        C('100 [[i-strawberry]].', '100 [[i-strawberry]].'),
        C('100 [[i-blueberry]].', '100 [[i-blueberry]].'),
        C('100 [[i-gumdrops]].', '100 [[i-gumdrops]].'),
        C('10 [[i-moon]].', '10 [[i-moon]].')]),
      ...npc('brown-bear', 'Рождественские носки (Stockings)', 'Stockings', [
        C('1 000 000 пыльцы на [[clover]].', '1,000,000 Pollen from the [[clover]].'),
        C('500 жетонов способностей (Ability Tokens).', '500 Ability Tokens.'),
        C('250 жетонов из ростков (Sprouts).', '250 Tokens from Sprouts.'),
        C('25 [[i-bitterberry]].', '25 [[i-bitterberry]].'),
        C('5 [[i-field-dice]].', '5 [[i-field-dice]].'),
        C('5 [[i-micro]].', '5 [[i-micro]].')]),
      ...npc('panda-bear', 'Снежный медведь (Snowbear)', 'Snowbear', [
        L('Победить 5 [[spider]].', 'Defeat 5 [[spider]].'),
        L('Победить 5 [[vicious-bee]].', 'Defeat 5 [[vicious-bee]].'),
        C('5 [[i-gingerbread]].', '5 [[i-gingerbread]].'),
        C('100 снежных жетонов (Snowflake Tokens).', '100 Snowflake Tokens.'),
        L('Получить 1 боевой значок (Battle Badge).', 'Earn 1 Battle Badge.'),
        C('6 [[i-blueberry]] для [[panda-bear]].', '6 [[i-blueberry]] to give to [[panda-bear]].')]),
      ...npc('science-bear', 'Огни Beesmas (Beesmas Lights)', 'Beesmas Lights', [
        C('400 000 пыльцы с [[pulsar]].', '400,000 Pollen with the [[pulsar]].'),
        C('150 000 пыльцы с [[electro-magnet]].', '150,000 Pollen with the [[electro-magnet]].'),
        L('Прокачать лучи подсолнуха (Sunflower Beams) 10 раз.', 'Level up the Sunflower Beams 10 times.'),
        L('Дать пчеле мутацию ([[mutations]]) 5 раз.', 'Give a Bee a [[mutations]] 5 times.'),
        L('Открыть Hive Combo ([[mx-combos]]).', 'Discover a Hive Combo ([[mx-combos]]).'),
        L('Погоняться за 77 светлячками ([[moon-night]]).', 'Chase 77 Fireflies ([[moon-night]]).'),
        L('Получить 2 стикера «Солнышко» ([[st-simple-sun]]) и отдать их [[science-bear]].', 'Obtain 2 Simple Sun Stickers ([[st-simple-sun]]) to give to [[science-bear]].')]),
      ...npc('polar-bear', '', '', [L('Квесты Полярного Медведя в этом году скоро появятся здесь.', 'Polar Bear’s quests for this year will appear here soon.')]),
      ...npc('spirit-bear', 'Святилище Галентайна (Galentine’s Shrine)', 'Galentine’s Shrine', [
        C('4 000 000 000 белой пыльцы.', '4,000,000,000 White Pollen.'),
        C('40 000 000 липкой конфеты (goo) на поле [[rose]].', '40,000,000 Goo from the [[rose]].'),
        L('Поймать 4 000 белых лепестков Blooms ([[mx-blooms]]).', 'Catch 4,000 White Bloom Petals ([[mx-blooms]]).'),
        C('1 100 жетонов от дикой [[wild-windy]].', '1,100 Tokens from [[wild-windy]].'),
        L('Пусть Lobs отскочат 400 раз.', 'Let Lobs bounce 400 times.'),
        L('Поделиться 400 жетонами желе-бобов ([[i-jelly-beans]]).', 'Share 400 Jelly Bean Tokens ([[i-jelly-beans]]).'),
        L('Найти 80 пар в Memory Match.', 'Match 80 Pairs in Memory Match Games.'),
        L('Вырастить бутон розы (Rosebud) до 10 уровня.', 'Grow a Rosebud to Level 10.'),
        L('Отдать 1 [[star-jelly]] в [[p-wind-shrine]].', 'Donate 1 [[star-jelly]] to the [[p-wind-shrine]].'),
        L('Получить 1 стикер «Сердце пожимает плечами» ([[st-shrugging-heart]]) и отдать его [[spirit-bear]].', 'Obtain 1 Shrugging Heart Sticker ([[st-shrugging-heart]]) to give to [[spirit-bear]].')]),
      ...npc('dapper-bear', 'Самовар (Samovar)', 'Samovar', [
        C('25 000 000 синей пыльцы.', '25,000,000 Blue Pollen.'),
        L('Собрать 8 часов нектара Refreshing.', 'Collect 8 Hours of Refreshing Nectar.'),
        L('Собрать 8 часов нектара Comforting.', 'Collect 8 Hours of Comforting Nectar.'),
        C('500 жетонов из плантаторов.', '500 Tokens from Planters.'),
        L('Поймать 50 зелёных лепестков Blooms.', 'Catch 50 Green Bloom Petals.'),
        L('Открыть Hive Combo «Leafy Landmines».', 'Discover the “Leafy Landmines” Hive Combo.'),
        L('Получить 5 стикеров «Копьевидный лист» ([[st-hastate-leaf]]) и отдать их [[dapper-bear]].', 'Obtain 5 Hastate Leaf Stickers ([[st-hastate-leaf]]) to give to [[dapper-bear]].'),
        L('Получить 1 стикер «Поникшая Stubborn Bee» ([[st-drooping-stubborn-bee]]) и отдать его [[dapper-bear]].', 'Obtain 1 Drooping Stubborn Bee Sticker ([[st-drooping-stubborn-bee]]) to give to [[dapper-bear]].'),
        L('Получить 1 стикер «Жёлтая кружка» ([[st-yellow-coffee-mug]]) и отдать его [[dapper-bear]].', 'Obtain 1 Yellow Coffee Mug Sticker ([[st-yellow-coffee-mug]]) to give to [[dapper-bear]].')]),
      ...npc('robo-bear', 'Торт на вечеринку (Party Cake)', 'Party Cake', [
        C('134 217 728 липкой конфеты (goo).', '134,217,728 Goo.'),
        C('512 [[i-cog]].', '512 [[i-cog]].'),
        L('Пройти 64 раунда 5-го уровня или выше в [[robo-challenge]].', 'Complete 64 Rounds 5 or higher in the [[robo-challenge]].'),
        L('Запустить 32 Hive Combo в [[robo-challenge]].', 'Activate 32 Hive Combos in the [[robo-challenge]].'),
        L('Победить 8 Golden Cognowers.', 'Defeat 8 Golden Cognowers.'),
        L('Выполнить 4 квеста «Make Honey» в [[robo-challenge]].', 'Complete 4 “Make Honey” Quests in the [[robo-challenge]].'),
        L('Выполнить 2 квеста «Collect Mountain Top Field Pollen» в [[robo-challenge]].', 'Complete 2 “Collect Mountain Top Field Pollen” Quests in the [[robo-challenge]].'),
        L('Выполнить 2 квеста «Convert Pollen» в [[robo-challenge]].', 'Complete 2 “Convert Pollen” Quests in the [[robo-challenge]].'),
        L('Купить улучшение Autocomplete в [[robo-challenge]].', 'Purchase the Autocomplete Upgrade in the [[robo-challenge]].'),
        L('Купить улучшение DDoS в [[robo-challenge]].', 'Purchase the DDoS Upgrade in the [[robo-challenge]].'),
        L('Получить 1 стикер «Штрихкод» ([[st-barcode]]) и отдать его [[robo-bear]].', 'Obtain 1 Barcode Sticker ([[st-barcode]]) to give to [[robo-bear]].')]),
      { h: L('Путешествующие медведи', 'Traveling Bears') },
      ...npc('gummy-bear', '', '', [ // имя цепочки на скрине обрезано
        C('1 000 000 000 липкой конфеты (goo) с белых цветов.', '1,000,000,000 Goo from White Flowers.'),
        L('Использовать 2 500 [[i-gumdrops]].', 'Use 2,500 [[i-gumdrops]].'),
        L('Запустить 1 000 способностей [[gummy-bee]].', 'Activate 1,000 [[gummy-bee]] Abilities.'),
        L('Лопнуть 1 000 пузырей Bubblegum Grenade.', 'Pop 1,000 Bubblegum Grenade Bubbles.'),
        C('5 000 Bomb Lobs.', '5,000 Bomb Lobs.'),
        L('Прокачать лучи подсолнуха (Sunflower Beams) 250 раз.', 'Level up the Sunflower Beams 250 times.'),
        L('Прокачать лучи подсолнуха до 13 уровня.', 'Level up the Sunflower Beams to Level 13.'),
        L('Нанести 2 500 000 урона Rocket Launcher.', 'Deal 2,500,000 Damage with the Rocket Launcher.'),
        L('Выполнить 10 квестов «Collect Goo» в [[robo-challenge]].', 'Complete 10 “Collect Goo” Quests in the [[robo-challenge]].'),
        L('Использовать синюю пушку 25 раз.', 'Use the Blue Cannon 25 Times.'),
        L('Использовать [[p-yellow-cannon]] 25 раз.', 'Use the [[p-yellow-cannon]] 25 Times.'),
        L('Использовать [[p-red-cannon]] 25 раз.', 'Use the [[p-red-cannon]] 25 Times.'),
        L('Открыть Hive Combo «Goo Unit».', 'Discover the “Goo Unit” Hive Combo.')]),
      { h: L('Остальные персонажи', 'Other Characters') },
      ...npc('', 'Садовые украшения на крышке (Yard Art on The Lid)', 'Yard Art on The Lid', [
        C('100 000 000 пыльцы на поле [[mountain]].', '100,000,000 Pollen from the [[mountain]].'),
        C('250 стаков Inspire.', '250 Stacks of Inspire.'),
        L('Поймать 250 Lobs.', 'Catch 250 Lobs.'),
        L('Запустить 25 аномалий ([[mx-anomalies]]).', 'Activate 25 [[mx-anomalies]].'),
        L('Запустить Hive Combo в [[retro-challenge]] и дойти до 10-го раунда или выше.', 'Activate a Hive Combo in the [[retro-challenge]], then complete Round 10 or higher.'),
        L('Получить значок Hive Combo Hotshot.', 'Earn the Hive Combo Hotshot Badge.'),
        L('Получить стикер «Сияющая звезда» ([[st-shining-star]]), «Чёрная звезда» ([[st-black-star]]) или «Голубая звезда» ([[st-cyan-star]]) и отдать его Onett.', 'Obtain a Shining Star ([[st-shining-star]]), Black Star ([[st-black-star]]) or Cyan Star ([[st-cyan-star]]) Sticker to give to Onett.')]),
      ...npc('riley-bee', 'Праздничные свечи (Honeyday Candles)', 'Honeyday Candles', [
        C('500 000 000 пыльцы на поле [[rose]].', '500,000,000 Pollen from the [[rose]].'),
        C('100 [[i-soft-wax]].', '100 [[i-soft-wax]].'),
        L('Собрать 1 час Flame Heat Os.', 'Collect 1 Hour of Flame Heat Os.'),
        L('Победить 10 огненных муравьёв (Fire Ants).', 'Defeat 10 Fire Ants.'),
        L('Победить 500 колючек (Brambles).', 'Defeat 500 Brambles.'),
        C('10 [[i-red-extract]] из бутона розы (Rosebud).', '10 [[i-red-extract]] from the Rosebud.'),
        L('Открыть Hive Combo «Red Team Go!».', 'Discover the “Red Team Go!” Hive Combo.'),
        L('Открыть Hive Combo «Mischief Maker».', 'Discover the “Mischief Maker” Hive Combo.')]),
      ...npc('stick-bug', 'Шляпы нимф (Nymph Hats)', 'Nymph Hats', [
        C('5 000 000 000 пыльцы на [[pineapple]].', '5,000,000,000 Pollen from the [[pineapple]].'),
        C('2 000 000 000 пыльцы на [[bamboo]].', '2,000,000,000 Pollen from the [[bamboo]].'),
        C('5 000 жетонов от [[stick-bug]].', '5,000 Tokens from [[stick-bug]].'),
        C('4 000 жетонов от тотемов защиты Жука-Палочника (Stick Bug Defense Totems).', '4,000 Tokens from Stick Bug Defense Totems.'),
        L('Победить 50 цепких колючек (Tenacious Brambles).', 'Defeat 50 Tenacious Brambles.'),
        L('«Пожертвовать» 50 [[beequips]] нимфам: просто выбросить их.', '“Donate” 50 [[beequips]] to the Nymphs by discarding them.'),
        L('Победить 10 [[cogmower]].', 'Defeat 10 [[cogmower]].'),
        L('Получить 1 стикер «Палочник-нимфа» ([[st-walking-stick-nymph]]) и отдать его [[stick-bug]].', 'Obtain 1 Walking Stick Nymph Sticker ([[st-walking-stick-nymph]]) to give to [[stick-bug]].')]),
      ...npc('bucko-bee', 'Снежная машина (Snow Machine)', 'Snow Machine', [
        C('500 000 000 пыльцы на [[bamboo]].', '500,000,000 Pollen from the [[bamboo]].'),
        C('1 000 [[i-snowflake]].', '1,000 [[i-snowflake]].'),
        L('Поймать 500 синих лепестков Blooms ([[mx-blooms]]).', 'Catch 500 Blue Bloom Petals ([[mx-blooms]]).'),
        L('Поймать 100 голубых лепестков Blooms.', 'Catch 100 Cyan Bloom Petals.'),
        L('Вырастить 50 бамбуковых ростков (Bamboo Shoots).', 'Grow 50 Bamboo Shoots.'),
        C('10 [[i-blue-extract]] из бамбуковых ростков.', '10 [[i-blue-extract]] from Bamboo Shoots.'),
        L('Открыть Hive Combo «Explosively Cool».', 'Discover the “Explosively Cool” Hive Combo.'),
        L('Открыть Hive Combo «Blue Team Go!».', 'Discover the “Blue Team Go!” Hive Combo.')])],
      ['bm-2026', 'beesmas', 'bee-bear', 'mx-combos', 'mx-anomalies', 'mx-blooms', 'robo-challenge']],
  });

  /* ---------- ветки корней ---------- */
  const soon = (r, e) => L(`${r} ещё пишется: пустые соты заполним позже.`, `${e} is being written: the empty cells will be filled in later.`);
  const c = { red: ['#ffc9c0', '#b3261e', '#d8453a'], white: ['#ffffff', '#9aa7b0', '#e9eef1'], blue: ['#c9e3ff', '#1f56b0', '#3f86e0'] };
  ROOTS.push(
    { id: 'hive-guides', ru: L('Гайды по ульям', 'Hive guides'), text: L('Красный, белый и синий улей от начала до топа. Пока здесь только тёмные силуэты: гайды ещё пишутся.', 'Red, white and blue hives from start to top. For now there are only dark silhouettes: the guides are still being written.'), c: ['#ffd447', '#b98305'], steps: [L('Начало', 'Start'), L('Середина', 'Mid game'), L('Поздняя игра', 'Late game'), L('Топ улей', 'Top hive')], groups: [
      { id: 'hg-red', ru: L('Красный улей', 'Red hive'), text: soon('Гайд', 'The guide'), c: c.red, items: [] }, { id: 'hg-white', ru: L('Белый улей', 'White hive'), text: soon('Гайд', 'The guide'), c: c.white, items: [] }, { id: 'hg-blue', ru: L('Синий улей', 'Blue hive'), text: soon('Гайд', 'The guide'), c: c.blue, items: [] }] },

    { id: 'stickers', ru: L('Стикеры', 'Stickers'), alias: 'наклейки стикер наклейка', text: L('Все стикеры, скины и ваучеры: бонус и где взять. Группы как ряды в альбоме игры.', 'All stickers, skins and vouchers: the bonus and where to get them. Groups follow the rows of the in-game sticker book.'), c: ['#f3a6c8', '#a8326c', '#fde3ee'], groups: [
      { id: 'sk-how', ru: L('Как работают', 'How they work'), kind: 'root', text: L('Альбом, стопка, принтер и где искать стикеры.', 'The sticker book, the stack, the printer and where to look for stickers.'), items: ['st-guide'] },
      { id: 'sk-hive', ru: L('Скины улья', 'Hive skins'), kind: 'sticker' }, { id: 'sk-cub', ru: L('Скины медвежат', 'Cub skins'), kind: 'sticker' },
      { id: 'sk-vouch', ru: L('Ваучеры', 'Vouchers'), kind: 'sticker' }, { id: 'sk-stamp', ru: L('Марки полей', 'Field stamps'), kind: 'sticker' }, { id: 'sk-staff', ru: L('Выдают люди', 'Given by people'), kind: 'sticker' },
      ...['sk-bee', 'sk-bear', 'sk-mob', 'sk-animal', 'sk-sign', 'sk-thing', 'sk-nature', 'sk-leaf', 'sk-fungus', 'sk-game', 'sk-tool', 'sk-mas', 'sk-art', 'sk-deco'].map(id => { const k = STICKER_KINDS.find(k => k.id === id), n = k.items.length; return { id, ru: k.ru, kind: 'sticker', text: L(`${n} ${n % 10 === 1 && n % 100 !== 11 ? 'стикер' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'стикера' : 'стикеров'}`, `${n} stickers`) }; }),
      { id: 'sk-star', ru: L('Знаки звёзд', 'Star signs'), kind: 'sticker' }] },
    { id: 'mechanics', ru: L('Механики', 'Mechanics'), alias: 'обновление обнова новое', text: L('Светлячки, грибы, Blooms и другие механики игры, а также история обновлений.', 'Fireflies, puffshrooms, Blooms and other game mechanics, plus the update history.'), c: ['#5fcdb3', '#1f7f6c', '#d3f3ea'], groups: [
      { id: 'mx-new', ru: L('Механики игры', 'Game mechanics'), kind: 'root', kinds: { puffshrooms: 'event', 'moon-night': 'event' }, items: ['moon-night', 'puffshrooms', 'mx-blooms', 'mx-combos', 'mx-anomalies', 'mx-runes', 'mx-golf'] }, { id: 'mx-log', ru: L('Обновления', 'Updates'), kind: 'root', text: L('По порядку от дерева: от старых к новым.', 'In order from the tree: oldest to newest.'), items: ['up-2512', 'up-2712', 'up-2601', 'up-2604', 'up-2606', 'up-2611', 'up-2612'] }] },
    { id: 'helpers', ru: L('Хелпер-акки', 'Helper accounts'), alias: 'альт твинк хелпер помощник alt', text: L('Второй аккаунт, который помогает основе.', 'A second account that helps your main.'), c: ['#ffd447', '#b98305', '#ffeeb0'], groups: [
      { id: 'alt-all', ru: L('Помощь основе', 'Helping the main'), kind: 'root', items: ['alt-why', 'alt-hive', 'alt-grow'] }] },
    { id: 'beesmas', ru: 'Beesmas', alias: 'бисмас бизмас новогодний новый год рождество снег снежинка подарок festive christmas winter', text: L('Новогодний ивент: автоматы, квесты и обновление 2026 года.', 'The Christmas event: machines, quests and the 2026 update.'), c: ['#ff9aa8', '#b0222f', '#ffd9de'], groups: [
      { id: 'bm-all', ru: L('Новогодний ивент', 'Christmas event'), kind: 'root', kinds: { beesmas: 'event', snowstorm: 'event' }, items: ['bm-2026', 'beesmas', 'snowstorm', 'bm-quests'] }] });
  for (const g of ROOTS[1].groups) if (g.kind === 'sticker') g.items = STICKER_GROUPS[g.id];
}
const ROOT_ZONE = { id: 'roots', ru: LANG === 'en' ? 'Roots' : 'Корни', branches: ROOTS.map(b => b.id), text: LANG === 'en' ? 'Under the tree: hive guides, stickers, new mechanics, helper accounts and the Beesmas root.' : 'Под деревом: гайды по ульям, стикеры, новые механики, хелпер-акки и корень Beesmas.' };
for (const b of ROOTS) b.zone = ROOT_ZONE;
