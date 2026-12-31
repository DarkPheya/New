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
        L('Новый предмет [[i-rune-shards]] запускает аномалию без формы. Его дают подарки Beesmas 2026: Lilac, Puffy, Rainbow, Mythic и Corrugated.', 'A new item, [[i-rune-shards]], starts an anomaly without a shape. The Beesmas 2026 gifts give it: Lilac, Puffy, Rainbow, Mythic and Corrugated.')],
      { h: L('Какой значок нужен', 'Which badge you need') }, { t: [[L('Поле', 'Field'), L('Значок Hive Combo', 'Hive Combo badge')], ['Bamboo Field', 'Cadet'], ['Sunflower Field', 'Hotshot'], ['Rose Field', 'Ace']] }],
      ['mx-anomalies', 'mx-combos', 'bamboo', 'sunflower', 'rose']],
    'mx-golf': ['Mini Golf', 'Мини-гольф', TEST, `<ellipse cx="50" cy="84" rx="40" ry="11" fill="#6cc04a" ${ink}/><path d="M44 82V10" ${ink}/><path d="M46 11 84 26 46 41Z" fill="#d8453a" ${ink}/><circle cx="68" cy="77" r="8" fill="#fff" ${ink}/>`, [
      L('Поле для гольфа уже стоит в тестовой версии, но сыграть пока нельзя. Что дадут за игру, неизвестно.', 'The golf course is already in the test version, but you can’t play yet. The rewards are not known.'),
      L('Похожая игра уже была на Beesmas зимой 2024 года у [[sun-bear]]. Допишем страницу, когда гольф откроют.', 'A similar game was run by [[sun-bear]] at Beesmas in winter 2024. We will fill in this page when golf opens.')],
      ['sun-bear', 'beesmas', 'up-2612']],
    'mx-tokens': ['Tokens', 'Токены', L('Четыре вида: полевые, способностей, с ростков и постоянные', 'Four kinds: field, ability, sprout and persistent'), `<circle cx="50" cy="50" r="34" fill="#f7cb3f" ${ink}/><circle cx="50" cy="50" r="22" fill="#ffe27a" ${ink}/><path d="M50 36v28M42 46h16M42 56h12" stroke="#1b2a35" stroke-width="5" stroke-linecap="round"/>`, [
      L('Токен — это предмет, который лежит на поле или летит к тебе. Наступи на него, и он сработает. По способу появления их четыре вида.', 'A token is an item that lies on a field or flies to you. Step on it and it works. There are four kinds by the way they appear.'),
      { h: L('Обычные (полевые) токены', 'Common (field) tokens') },
      L('Появляются сами на поле во время сбора пыльцы. У каждого свой шанс. Подробности — на странице [[mx-field-tokens]].', 'They appear on a field by themselves while you gather pollen. Each one has its own chance. Details are on the [[mx-field-tokens]] page.'),
      { h: L('Токены способностей', 'Ability tokens') },
      L('Монеты с золотым свечением: их бросают пчёлы, когда срабатывает способность. Подробности — на странице [[mx-ability-tokens]].', 'Coins with a golden glow: bees drop them when an ability fires. Details are on the [[mx-ability-tokens]] page.'),
      { h: L('Токены с ростков', 'Sprout tokens') },
      L('Росток лопается, когда на его поле собирают пыльцу, и из него вылетают токены. Подробности — на странице [[mx-sprout-tokens]].', 'A sprout pops when pollen is gathered on its field, and tokens fly out of it. Details are on the [[mx-sprout-tokens]] page.'),
      { h: L('Постоянные токены', 'Persistent tokens') },
      L('Лежат на карте постоянно и собираются один раз. Многие спрятаны или труднодоступны. Что лежит на каждом уровне поля — на странице [[mx-persistent]].', 'They lie on the map permanently and can be collected once. Many are hidden or hard to reach. What lies on each field tier is on the [[mx-persistent]] page.'),
      L('Пропущенные токены уходят в инвентарь после того, как исчезнут.', 'Missed tokens go to the inventory after they disappear.')],
      ['mx-field-tokens', 'mx-ability-tokens', 'mx-sprout-tokens', 'mx-persistent', 'sprouts', 'i-ticket']],

    'mx-field-tokens': ['Field Tokens', 'Полевые токены', L('Токены, которые появляются на поле сами', 'Tokens that appear on a field by themselves'), `<circle cx="50" cy="50" r="34" fill="#8bc34a" ${ink}/><path d="M50 22c10 8 16 16 16 26a16 16 0 0 1-32 0c0-10 6-18 16-26Z" fill="#fff" ${ink}/><circle cx="50" cy="52" r="6" fill="#f7cb3f" ${ink}/>`, [
      L('Полевые токены лежат на поле и появляются сами, пока пчёлы собирают пыльцу. Наступи, чтобы собрать.', 'Field tokens lie on a field and appear by themselves while bees gather pollen. Step on one to collect it.'),
      { h: L('Что бывает', 'What there is') }, { t: [[L('Токен', 'Token'), L('Шанс', 'Chance'), L('Где и как', 'Where and how')],
        ['Honey', L('1 из 10', '1 in 10'), L('Чаще по мокрой траве и в челлендже жука-палочника', 'More often on wet grass and in the Stick Bug Challenge')],
        ['Ticket', L('1 из 1000', '1 in 1,000'), ''],
        ['Moon Charm', '100%', L('Там, где садятся светлячки: клубника, паук, бамбук, ананас, кактус, розы', 'Where fireflies land: Strawberry, Spider, Bamboo, Pineapple, Cactus, Rose')],
        ['Red Extract', '', L('На определённых полях', 'On certain fields')]] }],
      ['mx-tokens', 'moon-night', 'i-moon', 'i-red-extract', 'i-ticket']],

    'mx-ability-tokens': ['Ability Tokens', 'Токены способностей', L('Монеты с золотым свечением', 'Coins with a golden glow'), `<circle cx="50" cy="50" r="32" fill="#f7cb3f" ${ink}/><circle cx="50" cy="50" r="20" fill="#fff3c4" ${ink}/><path d="M50 40v20M43 50h14" stroke="#c98d12" stroke-width="5" stroke-linecap="round"/>`, [
      L('Пчёлы бросают токены способностей, когда срабатывает их способность. Это монеты с золотым свечением.', 'Bees drop ability tokens when their ability fires. They look like coins with a golden glow.'),
      [L('Другие игроки их не видят и собрать не могут.', 'Other players cannot see or collect them.'),
        L('Если токен не собрать, он исчезает.', 'An uncollected token disappears.'),
        L('Токены копятся, и тогда каждый следующий усиливает предыдущий.', 'Tokens stack, so each next one strengthens the previous.'),
        L('Некоторые способности бросают токен только когда пчела «Активна».', 'Some abilities drop a token only while the bee is “Active”.')],
      L('Какие токены бросает каждая пчела — смотрите на её странице в разделе «Пчёлы».', 'The tokens each bee drops are listed on its page in the “Bees” section.')],
      ['mx-tokens', 'basic-bee', 'bond']],

    'mx-sprout-tokens': ['Sprout Tokens', 'Токены с ростков', L('Вылетают из лопнувшего ростка', 'Fly out of a popped sprout'), `<path d="M50 90V52" stroke="#1b2a35" stroke-width="5" stroke-linecap="round"/><path d="M50 62C34 62 24 50 22 34c16 0 28 10 28 28Z" fill="#8bc34a" ${ink}/><path d="M50 54c16 0 26-12 28-28-16 0-28 10-28 28Z" fill="#6aa84f" ${ink}/>`, [
      L('Когда на поле с ростком собирают пыльцу, росток лопается и вылетают токены.', 'When pollen is gathered on a field with a sprout, the sprout pops and tokens fly out.'),
      [L('Внутри: угощения, мёд, желе, билеты и яйца.', 'Inside: treats, honey, jelly, tickets and eggs.'),
        L('Каждый токен живёт 7 секунд: собирай быстро.', 'Each token lasts 7 seconds: be quick.')],
      L('Откуда берутся ростки и что ещё из них выпадает — на странице [[sprouts]].', 'Where sprouts come from and what else drops from them is on the [[sprouts]] page.')],
      ['sprouts', 'mx-tokens', 'i-magic-bean']],

    'mx-persistent': ['Persistent Tokens', 'Постоянные токены', L('Лежат на карте и собираются один раз', 'They lie on the map and can be collected once'), `<rect x="14" y="26" width="72" height="48" rx="10" fill="#c9a85c" ${ink}/><rect x="14" y="26" width="72" height="14" rx="7" fill="#e8cf94" ${ink}/><circle cx="50" cy="56" r="10" fill="#fff3c4" ${ink}/>`, [
      L('Постоянные токены лежат на карте постоянно и собираются один раз. Многие спрятаны или труднодоступны.', 'Persistent tokens lie on the map permanently and can be collected once. Many are hidden or hard to reach.'),
      L('Награда зависит от уровня поля. Ниже — что и с каким шансом выпадает на каждом уровне.', 'The reward depends on the field tier. Below is what drops on each tier and how often.'),
      { t: [[L('Предмет', 'Item'), L('Уровень', 'Tier'), L('Шанс, %', 'Chance, %')],
        [L('Мёд', 'Honey'), L('Обычный / Редкий / Эпический / Легендарный / Верховный / Лунный / Мармеладный / Праздничный / Отладочный', 'Common / Rare / Epic / Legendary / Supreme / Moon / Gummy / Festive / Debug'), '60 / 70 / 80 / 90 / 100 / 80 / 80 / 100 / 0'],
        [L('Желе', 'Jelly'), L('тот же порядок', 'the same order'), '40 / 60 / 80 / 90 / 100 / 0 / 0 / 90 / 0'],
        [L('Билет', 'Ticket'), '', '15 / 50 / 80 / 90 / 100 / 0 / 0 / 90 / 0'],
        [L('Печенье, семечка, клубника, ананас, черника', 'Treats: Strawberry, Blueberry, Seeds, Pineapple'), '', '60 / 70 / 80 / 90 / 100 / 0 / 0 / 90 / 0'],
        [L('Лунное очарование', 'Moon Charm'), L('Лунный / Праздничный', 'Moon / Festive'), '100 / 50'],
        [L('Мармелад', 'Gumdrops'), L('Мармеладный / Праздничный', 'Gummy / Festive'), '100 / 50'],
        [L('Праздничное благословение, Приветствие', 'Festive Blessing, Greeting'), L('Праздничный', 'Festive'), '100'],
        [L('Магический боб', 'Magic Bean'), L('тот же порядок', 'the same order'), '5 / 10 / 15 / 20 / 25 / 15 / 15 / 40 / 0'],
        [L('Звёздное желе', 'Star Jelly'), L('Верховный / Лунный / Праздничный', 'Supreme / Moon / Festive'), '50 / 5 / 10'],
        [L('Лунные блёстки', 'Moon Glitter'), L('тот же порядок', 'the same order'), '1 / 5 / 10 / 20 / 25 / 10 / 5 / 20 / 0'],
        [L('Клей', 'Glue'), L('Мармеладный / Праздничный', 'Gummy / Festive'), '30 / 20'],
        [L('Ферменты, масло, экстракты', 'Enzymes, Oil, Extracts'), L('тот же порядок', 'the same order'), '5 / 10 / 15 / 30 / 50 / 0 / 0 / 40 / 0'],
        [L('Обычное яйцо', 'Basic Egg'), L('Обычный', 'Common'), '1'],
        [L('Серебряное яйцо', 'Silver Egg'), L('Редкий', 'Rare'), '15'],
        [L('Золотое яйцо', 'Gold Egg'), L('Эпический', 'Epic'), '10'],
        [L('Алмазное яйцо', 'Diamond Egg'), L('Легендарный / Верховный', 'Legendary / Supreme'), '10 / 100'],
        [L('Мифическое яйцо', 'Mythic Egg'), L('Верховный', 'Supreme'), '?'],
        [L('Горячая, Неоновая и Атомная печень', 'Hot, Neon and Atomic Treat'), L('Отладочный', 'Debug'), '100']] },
      L('Верховный уровень — самый щедрый: мёд, желе и билеты падают всегда.', 'The Supreme tier is the most generous: honey, jelly and tickets always drop.')],
      ['mx-tokens', 'i-moon', 'i-glue', 'star-jelly', 'i-magic-bean']],

    'mx-gifted': ['Gifted Bees', 'Одарённые пчёлы', L('Звёздные версии и бонусы для всего улья', 'Star versions and bonuses for the whole hive'), `<circle cx="50" cy="50" r="34" fill="#fff1a8" ${ink}/><path d="M50 20l7 17 18 2-13 12 3 18-15-8-15 8 3-18-13-12 18-2Z" fill="#f7cb3f" ${ink}/>`, [
      L('Одарённая (gifted) пчела в 1,5 раза лучше собирает пыльцу, конвертирует и атакует. А ещё она даёт бонус всему улью.', 'A gifted bee gathers pollen, converts and attacks 1.5 times better. It also gives a bonus to the whole hive.'),
      [L('Две одинаковые gifted-пчёлы бонус не удваивают, поэтому выгодно собирать разные виды.', 'Two identical gifted bees do not double the bonus, so it pays to collect different types.'),
        L('В меню пчёл видно, каких gifted ты уже открывал.', 'The bee menu shows which gifted bees you have discovered.'),
        L('Выйти из gifted-статуса нельзя: [[royal-jelly]] сбрасывает его. [[star-jelly]] сохраняет.', 'You cannot leave the gifted status: [[royal-jelly]] resets it. [[star-jelly]] keeps it.')],
      { h: L('Как получить', 'How to get one') }, { t: [[L('Способ', 'Way'), L('Шанс', 'Chance')],
        ['[[star-treat]]', '100%'],
        [L('[[star-egg]], [[star-jelly]] и gifted-яйца', '[[star-egg]], [[star-jelly]] and gifted eggs'), L('пчела сразу gifted', 'the bee is gifted right away')],
        [L('[[basic-egg]] или [[royal-jelly]]', '[[basic-egg]] or [[royal-jelly]]'), L('0,4%, то есть 1 из 250', '0.4%, that is 1 in 250')],
        [L('Любимое угощение', 'Favorite treat'), L('от 1 из 8 000 для редких до 1 из 24 000 для мифических, за каждую штуку', 'from 1 in 8,000 for rare to 1 in 24,000 for mythic, per treat')],
        [L('Имбирный медвежонок', 'Gingerbread Bear'), '1%']] },
      L('Ивентовые пчёлы становятся gifted только от [[star-treat]] или с шансом 1% от Gingerbread Bear.', 'Event bees become gifted only from a [[star-treat]] or with a 1% chance from a Gingerbread Bear.')],
      ['star-treat', 'star-egg', 'star-jelly', 'royal-jelly', 'basic-bee']],

    'mx-radiation': ['Radiation', 'Радиация', L('Пчела светится зелёным и может мутировать', 'A bee glows green and can mutate'), `<circle cx="50" cy="50" r="32" fill="#f7cb3f" ${ink}/><path d="M50 50 36 24a30 30 0 0 1 28 0ZM50 50l24 16a30 30 0 0 1-14 24ZM50 50 26 66a30 30 0 0 1 14 24Z" fill="#1b2a35"/><circle cx="50" cy="50" r="7" fill="#fff"/>`, [
      L('Радиация — это временный эффект у пчелы, который даёт шанс на мутацию — подробнее в [[mutations]]. Появился в обновлении 23 декабря 2019 года и длится 11 минут.', 'Radiation is a temporary effect on a bee that gives a chance for a mutation — see [[mutations]]. It came in the update of December 23, 2019 and lasts 11 minutes.'),
      L('Радиоактивная пчела светится зелёным излучением. Яркость зависит от того, сколько времени эффекту осталось.', 'A radioactive bee glows green. The brightness depends on how long the effect has left.'),
      { h: L('Шанс мутации', 'Mutation chance') }, { t: [[L('Чем кормить', 'What to feed'), L('Шанс', 'Chance')],
        [L('Печеньец (Oven)', 'Oven'), L('0,0013% (1 из 75 000)', '0.0013% (1 / 75,000)')],
        [L('Уголёк (Coal)', 'Coal'), L('0,004% (1 из 25 000), нужно любимое угощение: семечка подсолнуха, черника, ананас или клубника', '0.004% (1 / 25,000), needs the bee’s favorite treat: sunflower seed, blueberry, pineapple or strawberry')],
        ['[[i-moon]]', L('0,04% (1 из 2 500)', '0.04% (1 / 2,500)')],
        ['[[royal-jelly]]', L('1% (1 из 100)', '1% (1 / 100)')],
        ['[[star-jelly]]', L('1% (1 из 100)', '1% (1 / 100)')],
        [L('Горячая ягода (Hot Berry)', 'Hot Berry'), L('1% (1 из 100)', '1% (1 / 100)')]] },
      { h: L('Как облучить пчелу', 'How to radiate a bee') }, [
        L('Скормить пчеле [[i-neonberry]] определённого вида.', 'Feed the bee a [[i-neonberry]] of a certain kind.'),
        L('Мутировавшая пчела иногда заряжает радиацией соседних пчёл и себя.', 'A mutated bee sometimes charges the bees around it and itself with radiation.')],
      { h: L('Советы', 'Tips') }, [
        L('Мутировать лучше всего Горячей ягодой, Печеньецом или Королевским желе. Мутацию стоит выбирать только тогда, когда применяешь Королевское желе на нужной пчеле.', 'It is best to mutate with Hot Berry, Oven or Royal Jelly. Choose a mutation only when you use Royal Jelly on the right bee.'),
        L('Не стоит использовать Королевское желе на одарённых пчёлах, особенно на ивентовых.', 'Do not use Royal Jelly on gifted bees, especially event bees.')]],
      ['mutations', 'i-neonberry', 'i-moon', 'royal-jelly', 'star-jelly']],

    'mx-crit': ['Crit and Luck', 'Крит и удача', L('Крит ×2, удача влияет на дроп', 'Crit x2, luck affects drops'), `<circle cx="50" cy="50" r="32" fill="#e76aa5" ${ink}/><path d="M36 50l10 10 20-24" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`, [
      L('Крит — это удар с двойным уроном. Базовый множитель ×2 (то есть +200%).', 'A crit is a double-damage hit. The base multiplier is x2 (that is +200%).'),
      [L('Шанс крита: как часто удар становится критическим.', 'Critical Chance: how often a hit becomes a crit.'),
        L('Сила крита: во сколько раз крит сильнее обычного удара.', 'Critical Power: how much stronger a crit is than a normal hit.'),
        L('Шанс супер-крита: как часто крит становится супер-критом.', 'Super-Crit Chance: how often a crit becomes a super-crit.')],
      L('Удача — шанс предмета из токена при убийстве монстра или при генерации цветов.', 'Luck is the chance of an item from a token when killing a mob or when flowers are generated.'),
      L('Зелёные лепестки с [[mx-blooms]] дают +1–10% к шансу крита, фиолетовые — +5–10% к шансу супер-крита.', 'Green petals from [[mx-blooms]] give +1–10% Critical Chance, violet ones +5–10% Super-Crit Chance.')],
      ['mx-blooms', 'vicious-bee', 'mx-gifted']],

    'mx-shine': ['Shine', 'Сияние', L('Мокрая трава на клетках с пыльцой', 'Wet grass on cells with pollen'), `<circle cx="50" cy="50" r="32" fill="#cdeff6" ${ink}/><path d="M50 24v52M24 50h52M32 32l36 36M68 32 32 68" stroke="#3aa9c4" stroke-width="5" stroke-linecap="round"/>`, [
      L('Сияние («мокрая трава») появляется на клетках, где есть пыльца. Наступи, и выпадет случайный токен.', 'Shine (“wet grass”) appears on cells that hold pollen. Step on it and a random token drops.'),
      [L('Bubble Wand оставляет сияние на Dandelion, Mushroom, Blue Flower и Clover.', 'The Bubble Wand leaves shine on Dandelion, Mushroom, Blue Flower and Clover.'),
        L('Светлячки оставляют сияние после себя.', 'Fireflies leave shine behind them.')]],
      ['moon-night', 'bubble-wand']],

    'mx-stats': ['Stats', 'Характеристики', L('Параметры персонажа и пчёл', 'Character and bee parameters'), `<rect x="22" y="26" width="12" height="52" rx="4" fill="#f7cb3f" ${ink}/><rect x="44" y="14" width="12" height="64" rx="4" fill="#3f86e0" ${ink}/><rect x="66" y="38" width="12" height="40" rx="4" fill="#8bc34a" ${ink}/>`, [
      L('Характеристики — это базовые параметры персонажа и пчёл. Они растут с уровнями и от предметов.', 'Stats are the base parameters of the character and the bees. They grow with levels and items.'),
      L('Дополнительные модификаторы дают баффы, медведи и предметы.', 'Extra modifiers come from buffs, bears and items.'),
      { h: L('Опыт и уровень', 'Bond and level') },
      L('Опыт (Bond) и есть опыт пчелы. Максимальный уровень — 25.', 'Bond is a bee’s experience. The maximum level is 25.'),
      [L('За каждый уровень выше первого пчела получает +5% к сбору пыльцы, +10% к конвертации, +5% к энергии и +3% к скорости.', 'For every level above the first a bee gets +5% Pollen, +10% Convert, +5% Energy and +3% Speed.'),
        L('Связь растёт от сбора пыльцы, побед над мобами и угощений. На любимом поле она растёт быстрее, на нелюбимом еле-еле. Любимое угощение даёт вдвое больше связи.', 'Bond grows from gathering pollen, defeating mobs and treats. It grows faster on a favourite field and barely on a disliked one. A favourite treat gives twice the bond.'),
        L('В бою уровень тоже важен. Если пчела на 1 уровень ниже моба, она попадает в 50% случаев, на 2 уровня ниже — в 25%.', 'Level matters in battle too. A bee one level below a mob hits 50% of the time, two levels below 25%.')] ],
      ['bond', 'mx-energy', 'star-treat']],

    'mx-energy': ['Energy', 'Энергия', L('Сколько работ пчела делает до отдыха', 'How many actions a bee does before resting'), `<circle cx="50" cy="50" r="32" fill="#f7cb3f" ${ink}/><path d="M54 22 36 56h14l-6 22 20-36H50Z" fill="#fff" ${ink}/>`, [
      L('Энергия — это число работ, которое пчела делает до отдыха. Способности энергии не тратят.', 'Energy is the number of actions a bee does before resting. Abilities do not spend energy.'),
      [L('Отдых длится 15 секунд. Измотанная (Tired Bee) и фотонная пчёлы не спят.', 'Rest lasts 15 seconds. Tired and Photon bees do not sleep.'),
        L('При смерти игрока все пчёлы отдыхают 15 секунд.', 'When the player dies, all bees rest for 15 seconds.'),
        L('За каждый уровень пчела получает +2 энергии, максимум 42 на 20-м уровне.', 'Each level gives a bee +2 energy, up to 42 at level 20.')]],
      ['mx-stats', 'photon-bee']],

    'mx-pollen': ['Pollen', 'Пыльца', L('Главная механика игры', 'The main mechanic of the game'), `<circle cx="50" cy="50" r="34" fill="#fff1a8" ${ink}/>${flower}`, [
      L('Пыльца — главная механика игры. Её собирают с цветков на полях, а потом превращают в мёд.', 'Pollen is the main mechanic of the game. It is gathered from flowers on fields and then turned into honey.'),
      [L('Каждое поле даёт пыльцу своего цвета: красную, синюю или белую. От цвета зависит, какие бонусы работают.', 'Each field gives pollen of its own colour: red, blue or white. The colour decides which bonuses work.'),
        L('Собранную пыльцу нужно конвертировать в мёд в улье или инструментами.', 'Collected pollen must be converted into honey at the hive or with tools.'),
        L('Вместимость пыльцы ограничена рюкзаком и вещами. Когда она заполнится, собирать больше нельзя.', 'Pollen capacity is limited by the bag and items. When it is full, you cannot gather more.')]],
      ['mx-convert', 'mx-honey-per-pollen', 'sunflower', 'pine']],

    'mx-convert': ['Conversion', 'Преобразование', L('Пыльца превращается в мёд', 'Pollen turns into honey'), `<path d="M30 70V40a20 20 0 0 1 40 0v30Z" fill="#f7cb3f" ${ink}/><path d="M22 70h56v14H22Z" fill="#c98d12" ${ink}/><path d="M50 30v28" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`, [
      L('Преобразование перерабатывает пыльцу в мёд. Ты видишь жёлтые цифры над головой: сколько мёда получилось.', 'Conversion turns pollen into honey. You see yellow numbers above your head: how much honey you got.'),
      L('Скорость преобразования зависит от инструментов, баффов и улья. Чем она выше, тем быстрее заполняется мёд.', 'Conversion speed depends on tools, buffs and the hive. The higher it is, the faster honey fills up.')],
      ['mx-instant-convert', 'mx-honey-per-pollen', 'mx-convert']],

    'mx-instant-convert': ['Instant Conversion', 'Мгновенное преобразование', L('Часть пыльцы становится мёдом сразу', 'Part of the pollen becomes honey right away'), `<path d="M20 56h30l-8 30 38-42H50l8-30Z" fill="#f7cb3f" ${ink}/>`, [
      L('Мгновенное преобразование превращает часть собранной пыльцы в мёд сразу, не дожидаясь улья.', 'Instant conversion turns part of the gathered pollen into honey right away, without waiting for the hive.'),
      [L('Жёлтые цифры рядом с пыльцой показывают, сколько мёда получилось. Они видны, когда включён «Pollen Text».', 'Yellow numbers next to the pollen show how much honey you got. They are visible when “Pollen Text” is on.'),
        L('Есть отдельные варианты для синей, красной и белой пыльцы.', 'There are separate versions for blue, red and white pollen.'),
        L('Уникальное мгновенное преобразование действует независимо: два предмета по +50% дают ×2.', 'Unique instant conversion works independently: two items of +50% give x2.')]],
      ['mx-convert', 'mx-honey-per-pollen']],

    'mx-honey-per-pollen': ['Honey per Pollen', 'Мёд за пыльцу', L('Сколько мёда даёт каждая пыльца', 'How much honey each pollen gives'), `<circle cx="30" cy="60" r="14" fill="#fff1a8" ${ink}/><path d="M46 60h12M62 44v32M62 44l22 10-22 10" fill="#3f86e0" stroke="#1b2a35" stroke-width="5" stroke-linejoin="round"/>`, [
      L('Мёд за пыльцу увеличивает мёд, который получается при преобразовании.', 'Honey per Pollen increases the honey you get from conversion.'),
      [L('Пример: 10% бонуса — из 10 пыльцы получается 11 мёда.', 'Example: with a 10% bonus, 10 pollen makes 11 honey.'),
        L('Бонус стекается в баффах и начинается со 100%.', 'The bonus stacks in buffs and starts at 100%.')]],
      ['mx-convert', 'mx-instant-convert']],

    'mx-pollination': ['Pollination', 'Опыление', L('Цветы растут крупнее', 'Flowers grow larger'), flower, [
      L('Опыление заставляет цветы расти до больших размеров, увеличивая пыльцу и множители. Оно появилось 6 апреля 2020 года.', 'Pollination makes flowers grow to large sizes, increasing pollen and multipliers. It appeared on April 6, 2020.'),
      L('Цветы более низкого уровня имеют более высокий шанс вырасти.', 'Lower-level flowers have a higher chance to grow.')],
      ['mx-pollen', 'fuzzy-bee', 'pine']],

    'mx-walk-collect': ['Movement Collection', 'Сбор пыльцы ходьбой', L('Ботинки собирают пыльцу без инструмента', 'Boots gather pollen without a tool'), `<path d="M24 76c0-22 8-40 26-40s26 18 26 40Z" fill="#c98d12" ${ink}/><path d="M20 76h60v10H20Z" fill="#8bc34a" ${ink}/>`, [
      L('Некоторые ботинки собирают пыльцу просто когда ты идёшь по полю, без сборщика.', 'Some boots gather pollen just from walking on a field, without a collector.'),
      { t: [[L('Ботинки', 'Boots'), L('Прибавка', 'Bonus')],
        [L('Обычные', 'Basic'), '+2'], [L('Туристические', 'Hiking Boots'), '+6'], [L('Ботинки пчеловода', 'Beekeeper’s Boots'), '+10'], [L('Кокосовые сабо', 'Coconut Clogs'), '+12'], [L('Мармеладные ботинки', 'Gummy Boots'), '+15']] },
      L('Прибавка также приходит из Лунного Амулета и бустера «Сбор пыльцы ходьбой» (Motion Booster).', 'The bonus also comes from the Moon Amulet and the Motion Booster.')],
      ['gummy-boots', 'coconut-clogs', 'moon-amulet', 'mx-pollen']],

    'mx-leaves': ['Leaves', 'Листья', L('Эффект на цветках полей', 'An effect on field flowers'), `<path d="M50 88C30 70 26 44 34 22c22 8 34 30 16 66Z" fill="#6aa84f" ${ink}/><path d="M50 86C66 68 74 50 70 30" fill="none" stroke="#1b2a35" stroke-width="4" stroke-linecap="round"/>`, [
      L('Листья — это эффект на цветках полей. Они появляются от наступания на цветок или сбора пыльцы с него. Появились 5 апреля 2019 года.', 'Leaves are an effect on field flowers. They appear when you step on a flower or gather pollen from it. They appeared on April 5, 2019.'),
      L('При сборе листа слышен шелестящий звук.', 'A rustling sound plays when you collect a leaf.'),
      { h: L('Что выпадает', 'What drops') }, [
        L('Обычные токены: печенье, семена, клубника, ананас, черника. На Пенёковом поле — мармелад, на Кокосовом — кокос.', 'Common tokens: treats, seeds, strawberry, pineapple, blueberry. Gumdrop on the Stump Field, coconut on the Coconut Field.'),
        L('Редкие: билет, ферменты, масло, клей, жало, магический боб, красный и синий экстракт, лунные блёстки, королевское желе, звёздное печенье, звёздное желе, горячая и неоновая ягода, тля, наклейки листов.', 'Rare: ticket, enzymes, oil, glue, stinger, magic bean, red and blue extract, moon glitter, royal jelly, star treat, star jelly, hot and neon berry, aphid, leaf stickers.')]],
      ['mx-field-tokens', 'aphid', 'stump', 'coconut']],

    'mx-inventory': ['Inventory', 'Инвентарь', L('Что лежит в рюкзаке', 'What is in the bag'), `<rect x="16" y="26" width="68" height="54" rx="10" fill="#c98d12" ${ink}/><path d="M16 44h68M38 26v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#1b2a35" stroke-width="5" stroke-linecap="round"/>`, [
      L('Инвентарь хранит всё, что нельзя надеть на пчелу или использовать сразу.', 'The inventory stores everything you cannot put on a bee or use right away.'),
      [L('Яйца, угощения, мармелад, королевское желе, билеты, муравьиный билет, жало, магический боб.', 'Eggs, treats, gumdrops, royal jelly, tickets, ant pass, stinger, magic bean.'),
        L('Экстракты, ферменты, масло, клей, тропический напиток, лунное очарование, лунные блёстки.', 'Extracts, enzymes, oil, glue, tropical drink, moon charm, moon glitter.'),
        L('Звёздное желе, пурпурное зелье, мягкий, твёрдый и закрученный воск, билеты на конвертацию.', 'Star jelly, purple potion, soft, hard and swirled wax, conversion tickets.')],
      L('В меню инвентаря есть вкладки «Косметические предметы» и «Экипировка пчёл».', 'The inventory menu has the “Cosmetic Items” and “Bee Equipment” tabs.')],
      ['i-ticket', 'royal-jelly', 'star-jelly', 'i-magic-bean']],

    'mx-passives': ['Passive Abilities', 'Пассивные способности', L('Умения экипировки и некоторых пчёл', 'Abilities of equipment and some bees'), `<path d="M50 12 86 50 50 88 14 50Z" fill="#7a5cd6" ${ink}/><path d="M50 32v36M32 50h36" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`, [
      L('Пассивные способности — это умения, которые есть у некоторых предметов экипировки или как дополнительная способность у некоторых пчёл. Их не надо собирать как токен: они срабатывают сами, когда накопится нужное число токенов.', 'Passive abilities are skills that some equipment items have, or an extra ability of some bees. You do not collect them like a token: they fire by themselves once enough tokens have been gathered.'),
      [L('Если пассивка есть в экипировке, её значок виден в верхней левой части экрана. У пчёл: открой вкладку «Bees», нажми на пчелу, и в её способностях будет строка «Passive: название».', 'If a passive is on your equipment, its icon is in the top left of the screen. For bees: open the “Bees” tab, click a bee, and its abilities list shows “Passive: name”.'),
        L('У некоторых пассивок есть перезарядка. Пока она идёт, нужные для активации токены не засчитываются. Самая короткая перезарядка — 10 секунд, самая длинная — 5 минут.', 'Some passives have a cooldown. While it runs, the tokens needed for activation do not count. The shortest cooldown is 10 seconds, the longest 5 minutes.'),
        L('Большинству нужна активация: число зарядов видно в правом нижнем углу значка. Когда пассивка срабатывает, счётчик обнуляется.', 'Most need activation: the number of charges is in the bottom right corner of the icon. When the passive fires, the counter returns to zero.')],
      { h: L('Пассивки от экипировки', 'Passives from equipment') }, { t: [[L('Пассивка', 'Passive'), L('Когда срабатывает', 'When it fires'), L('Что делает', 'What it does'), L('Кто даёт', 'Given by')],
        ['Focus Pulser', L('каждый 30-й токен Focus', 'every 30th Focus token'), L('красный импульс прыгает по красным пчёлам и собирает вокруг них пыльцу; мощность растёт с каждым прыжком', 'a red impulse jumps between red bees and gathers pollen around them; power grows with each jump'), ''],
        ['Haste Pulser', L('каждый 30-й токен Haste', 'every 30th Haste token'), L('синий импульс прыгает по синим пчёлам и собирает вокруг них пыльцу', 'a blue impulse jumps between blue bees and gathers pollen around them'), L('Кобальтовый наплечник', 'Cobalt Guard')],
        ['Coin Scatter', L('каждый 20-й токен Mark', 'every 20th Mark token'), L('превращает 300% от всего мёда, преобразованного ульем и игроком, в токены мёда и разбрасывает по полю; перезарядка 2 минуты', 'turns 300% of all honey converted by the hive and the player into honey tokens and scatters them over the field; 2 minute cooldown'), L('Медовая маска, Мармеладная маска', 'Honey Mask, Gummy Mask')],
        ['Ignite', L('каждый 15-й токен красных способностей', 'every 15th red ability token'), L('порождает 5 пламён на 4 секунды; пыльца, собранная пламенем, растёт на +2% за каждую красную пчелу и +4% за одарённую; эффект 10 секунд', 'spawns 5 flames for 4 seconds; pollen gathered by a flame grows by +2% per red bee and +4% per gifted one; the effect lasts 10 seconds'), L('Огненная маска, Демоническая маска', 'Fire Mask, Demon Mask')],
        ['Bubble Bombs', L('каждый 25-й токен Blue Bomb', 'every 25th Blue Bomb token'), L('25 пузырей на поле на 8 секунд; лопнувший пузырь даёт 4 красной, 6 белой и 8 синей пыльцы, +15% за каждый одарённый вид синей пчелы в улье', '25 bubbles on the field for 8 seconds; a popped bubble gives 4 red, 6 white and 8 blue pollen, +15% per gifted blue bee type in the hive'), L('Пузырная маска, Алмазная маска', 'Bubble Mask, Diamond Mask')]] },
      L('Иконки всех активных пассивок видны в верхней левой части экрана.', 'The icons of all active passives are visible in the top left of the screen.')],
      ['mx-ability-tokens', 'mutations', 'honey-mask', 'bubble-mask', 'fire-mask']],

    'mx-bamboo-shoots': ['Bamboo Shoots', 'Побеги бамбука', L('Аномалия на Bamboo Field', 'An anomaly on the Bamboo Field'), `<rect x="38" y="20" width="24" height="60" rx="6" fill="#8bc34a" ${ink}/><path d="M38 40h24M38 58h24" stroke="#1b2a35" stroke-width="4"/><path d="M50 20V10" stroke="#1b2a35" stroke-width="5" stroke-linecap="round"/>`, [
      L('Побеги бамбука — аномалия на [[bamboo]]. Собирай пыльцу, пока побеги не станут твёрдыми, и прыгай по ним вверх.', 'Bamboo Shoots is an anomaly on the [[bamboo]]. Collect pollen until the shoots turn solid, then jump up them.'),
      L('На первом уровне дают [[royal-jelly]], выше может попасться [[mythic-egg]].', 'Level 1 gives [[royal-jelly]], higher levels can give a [[mythic-egg]].'),
      L('Запускается через [[mx-runes]]. Подробности — на странице [[mx-anomalies]].', 'It is started with [[mx-runes]]. Details are on the [[mx-anomalies]] page.')],
      ['mx-anomalies', 'mx-runes', 'bamboo', 'royal-jelly', 'mythic-egg']],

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
      { h: L('Праздничная часть', 'The holiday part') }, [L('Квесты 14 персонажей этого года — по порядку и с числами — собраны в статье [[bm-quests]].', 'The quests of this year’s 14 characters, in order and with the numbers, are gathered in the [[bm-quests]] article.'), L('Квесты персонажей включают праздничные автоматы с наградами: таблица в статье [[beesmas]].', 'NPC quests switch on the holiday machines and their rewards: the table is in the [[beesmas]] article.'), L('С неба падает снег — [[snowstorm]].', 'Snow falls from the sky: [[snowstorm]].'), L('У праздничного гостя [[bee-bear]] своя цепочка квестов.', 'The holiday guest [[bee-bear]] has its own questline.')],
      { h: L('Подарки на карте', 'Gift Boxes on the Map') },
      L('На время Beesmas по карте расставляют 13 подарков. Коробка открывается, когда ты помогаешь нужному числу персонажей с их квестами, — это число и написано на площадке перед ней.', 'For Beesmas, 13 gift boxes are placed around the map. A box opens once you have helped the right number of NPCs with their quests — that number is written on the pad in front of it.'),
      L('Коробки и их содержимое — по данным русской вики. Пропущенные токены из подарка уходят в инвентарь после того, как исчезнут.', 'The boxes and their contents follow the Russian wiki. Tokens you miss from a gift go to the inventory after they disappear.'),
      { t: [[L('Квестов', 'Quests'), L('Подарок', 'Gift'), L('Где стоит', 'Where it stands'), L('Содержимое', 'Contents')],
        ['3', 'Flamingo', L('Между [[black-bear]] и [[sunflower]]', 'Between [[black-bear]] and the [[sunflower]]'), '30 [[i-snowflake]], 25 [[i-gumdrops]], 5 [[i-neonberry]], 3 [[i-balloons]] (' + L('розовые', 'pink') + ', 1 Slot Swapper'],
        ['4', 'Pistachio', L('Крыша Blue Shop', 'Roof of the Blue Shop'), '10 [[i-jelly-beans]], 5 [[i-micro]], 3 [[i-magic-bean]], 2 [[i-gingerbread]], 1 Slot Swapper'],
        ['5', 'Lilac', L('У ворот Cobalt Bee Gate', 'By the Cobalt Bee Gate'), '40 [[i-snowflake]], 10 [[i-neonberry]], 5 Bloom Shakers, 1 [[i-purple-potion]], 1 [[i-rune-shards]]'],
        ['6', 'Saffron', L('Крыша магазина [[dapper-bear]]', 'Roof of [[dapper-bear]]’s Shop'), '40 [[i-honeysuckle]], 20 [[i-enzymes]], 4 [[i-gingerbread]], 1 Slot Swapper, 1 [[st-ticket-voucher]]'],
        ['7', 'Azure', L('Сугробы за [[polar-bear]]', 'Snowdrifts behind [[polar-bear]]'), '100 [[i-blueberry]], 50 [[i-snowflake]], 20 [[i-blue-extract]], 1 [[i-swirled-wax]], 1 [[i-vial-comforting]], 1 [[gifted-silver-egg]]'],
        ['8', 'Puffy', L('Платформа над Ant Challenge', 'Platform above the Ant Challenge'), '25 [[i-coconut]], 5 [[i-gingerbread]], 3 [[i-loaded-dice]], 3 [[i-rune-shards]], 1 Black Balloon, ' + L('стикер Festive Pufferfish', 'Festive Pufferfish sticker') + ''],
        ['9', 'Pectin', L('За Статуей Мармеладной пчелы', 'Behind the Gummy Bee Statue'), '500 [[i-gumdrops]], 50 [[i-snowflake]], 25 [[i-neonberry]], 10 [[i-glue]], 5 [[i-caustic-wax]], 3 Slot Swapper'],
        ['10', 'Rainbow', L('У [[p-wind-shrine]]', 'By the [[p-wind-shrine]]'), '50 [[i-snowflake]], 25 [[i-jelly-beans]], 5 [[i-swirled-wax]], 3 Nectar Shower Vials, 3 [[i-rune-shards]], 3 [[pl-sticker]]'],
        ['11', 'Forest', L('Между Badge Shop и Sticker Stack', 'Between the Badge Shop and the Sticker Stack'), '50 [[i-honeysuckle]], 20 [[i-magic-bean]], 20 Bloom Shakers, 5 [[i-gingerbread]], 3 Slot Swapper, 1 Pinecone'],
        ['12', 'Mythic', L('Крыша Red Shop', 'Roof of the Red Shop'), '10 [[i-blue-extract]], 10 [[i-red-extract]], 10 [[i-purple-potion]], 5 [[i-gingerbread]], 3 [[i-rune-shards]], 1 Peppermint Antennas, 1 [[mythic-egg]]'],
        ['13', 'Festive', L('За «Искусством Крышка Онетта» (Onett’s Lid Art)', 'Behind Onett’s Lid Art'), '100 [[i-snowflake]], 10 [[i-enzymes]], 10 [[i-oil]], 1 [[pl-festive]], 1 [[i-festive-bean]], 1 Festive Wreath'],
        ['14', 'Corrugated', L('Платформа над Центральным ульем, нужен парашют', 'Platform above the Hive Hub, needs a parachute'), '10 [[i-hard-wax]], 5 [[i-gingerbread]], 3 [[pl-ticket]], 3 Slot Swapper, 3 [[i-rune-shards]], 1 [[gifted-gold-egg]], 1 [[st-offline-voucher]]'],
        ['16', 'Mondo', L('Крыша Mountain Top Shop', 'Roof of the Mountain Top Shop'), L('Стикер Bubble Bee Man и бафф «Медовой день» на 48 часов', 'The Bubble Bee Man sticker and a 48 hour “Honey Day” boost')]], c: 'wide' },
      L('В подарках встречаются новые предметы: Slot Swapper меняет двух пчёл местами, Bloom Shaker ставит [[mx-blooms]], [[i-rune-shards]] запускает [[mx-anomalies]] без формы.', 'The gifts contain new items: the Slot Swapper swaps two bees, the Bloom Shaker spawns [[mx-blooms]], [[i-rune-shards]] start an [[mx-anomalies]] without a shape.'),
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
      ...npc('polar-bear', 'Пир Beesmas (Beesmas Feast)', 'Beesmas Feast', [
        C('10 000 000 пыльцы на поле [[pumpkin]].', '10,000,000 Pollen from the [[pumpkin]].'),
        C('2 часа нектара Satisfying.', '2 Hours of Satisfying Nectar.'),
        L('Лопнуть 10 грибов ([[puffshrooms]]) на поле [[pumpkin]].', 'Pop 10 Puffshrooms in the [[pumpkin]].'),
        L('Лопнуть 10 грибов на поле [[strawberry]].', 'Pop 10 Puffshrooms in the [[strawberry]].'),
        L('Лопнуть 1 редкий гриб.', 'Pop 1 Rare Puffshroom.'),
        C('500 [[i-seed]].', '500 [[i-seed]].'),
        C('10 [[i-gingerbread]].', '10 [[i-gingerbread]].')]),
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
      ...npc('gummy-bear', 'Маяк Года Слизи (Goo Years Beacon)', 'Goo Years Beacon', [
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
    { id: 'mechanics', ru: L('Механики', 'Mechanics'), alias: 'обновление обнова новое', text: L('Основы игры, светлячки, грибы, Blooms и другие механики, а также история обновлений.', 'Game basics, fireflies, puffshrooms, Blooms and other mechanics, plus the update history.'), c: ['#5fcdb3', '#1f7f6c', '#d3f3ea'], groups: [
      { id: 'mx-new', ru: L('Механики игры', 'Game mechanics'), kind: 'root', kinds: { puffshrooms: 'event', 'moon-night': 'event' }, items: ['moon-night', 'puffshrooms', 'mx-blooms', 'mx-combos', 'mx-anomalies', 'mx-runes', 'mx-bamboo-shoots', 'mx-golf'] },
      { id: 'mx-base', ru: L('Основы игры', 'Game basics'), kind: 'root', text: L('Токены, пыльца, мёд, крит, энергия и другие правила игры.', 'Tokens, pollen, honey, crits, energy and other rules of the game.'), items: ['mx-tokens', 'mx-field-tokens', 'mx-ability-tokens', 'mx-sprout-tokens', 'mx-persistent', 'mx-gifted', 'mx-radiation', 'mx-crit', 'mx-shine', 'mx-stats', 'mx-energy', 'mx-pollen', 'mx-convert', 'mx-instant-convert', 'mx-honey-per-pollen', 'mx-pollination', 'mx-walk-collect', 'mx-leaves', 'mx-inventory', 'mx-passives'] },
      { id: 'mx-log', ru: L('Обновления', 'Updates'), kind: 'root', text: L('По порядку от дерева: от старых к новым.', 'In order from the tree: oldest to newest.'), items: ['up-2512', 'up-2712', 'up-2601', 'up-2604', 'up-2606', 'up-2611', 'up-2612'] }] },
    { id: 'helpers', ru: L('Хелпер-акки', 'Helper accounts'), alias: 'альт твинк хелпер помощник alt', text: L('Второй аккаунт, который помогает основе.', 'A second account that helps your main.'), c: ['#ffd447', '#b98305', '#ffeeb0'], groups: [
      { id: 'alt-all', ru: L('Помощь основе', 'Helping the main'), kind: 'root', items: ['alt-why', 'alt-hive', 'alt-grow'] }] },
    { id: 'beesmas', ru: 'Beesmas', alias: 'бисмас бизмас новогодний новый год рождество снег снежинка подарок festive christmas winter', text: L('Новогодний ивент: автоматы, квесты и обновление 2026 года.', 'The Christmas event: machines, quests and the 2026 update.'), c: ['#ff9aa8', '#b0222f', '#ffd9de'], groups: [
      { id: 'bm-all', ru: L('Новогодний ивент', 'Christmas event'), kind: 'root', kinds: { beesmas: 'event', snowstorm: 'event' }, items: ['bm-2026', 'beesmas', 'snowstorm', 'bm-quests'] }] });
  for (const g of ROOTS[1].groups) if (g.kind === 'sticker') g.items = STICKER_GROUPS[g.id];
}
const ROOT_ZONE = { id: 'roots', ru: LANG === 'en' ? 'Roots' : 'Корни', branches: ROOTS.map(b => b.id), text: LANG === 'en' ? 'Under the tree: hive guides, stickers, new mechanics, helper accounts and the Beesmas root.' : 'Под деревом: гайды по ульям, стикеры, новые механики, хелпер-акки и корень Beesmas.' };
for (const b of ROOTS) b.zone = ROOT_ZONE;
