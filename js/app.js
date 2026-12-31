/* Дерево, камера, статьи и поиск */
const $ = (s, r = document) => r.querySelector(s);
const tree = $('#tree'), world = $('#world'), panel = $('#panel'), tip = $('#tip'), soonDlg = $('#soon');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const DATA = { drops: MOB_DROPS, bee: BEES, field: FIELDS, mob: MOBS, bear: BEARS, tool: TOOLS, bag: BAGS, egg: EGGS, guide: GUIDES, wear: WEAR, amulet: AMULETS, beequip: BEEQUIPS, item: ITEMS, planter: PLANTERS, nectar: NECTARS, place: PLACES, event: EVENTS };
const PLOT = { w: '#f4f4ef', r: '#ef4a36', b: '#3b8ed1' };

/* ---------- язык ---------- */
const en = LANG === 'en';
const t = s => en ? EN[s] ?? s : s;
const FCOL = Object.fromEntries([['Белое', '#f4f4ef'], ['Красное', '#f58a78'], ['Синее', '#86bdec'], ['Смешанное', '#ffe08a'], ['Красно-синее', '#c5a8ee']].map(([k, c]) => [t(k), c]));
if (en) { // тексты данных меняются прямо на месте, поэтому дальше код о языке не думает
  const seen = new Set(), num = s => s.replace(/(\d) (?=\d{3}(\D|$))/g, '$1,').replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
  const walk = o => {
    if (seen.has(o)) return; seen.add(o);
    for (const k of Object.keys(o)) {
      const v = o[k];
      if (typeof v === 'string') { if (k !== 'zone') o[k] = v in EN ? EN[v] : /[а-яё]/i.test(v) ? v : num(v); } else if (v && typeof v === 'object') walk(v);
    }
  };
  [...Object.values(DATA), TREE, ZONES, ABILITIES, RARITIES, COLORS].forEach(walk);
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.textContent.trim()); });
  for (const a of ['aria-label', 'placeholder', 'title', 'content']) document.querySelectorAll(`body [${a}], meta[name=description]`).forEach(e => { if (e.hasAttribute(a)) e.setAttribute(a, t(e.getAttribute(a))); });
}
Object.assign(DATA, { sticker: STICKERS, root: ROOT_PAGES }); // у корней тексты уже на нужном языке
const ALL = [...TREE, ...ROOTS], AREAS = [...ZONES, ROOT_ZONE];
/* в русской версии рядом с названием стоит английское, как в игре */
const WORDS = { Бронзовый: 'Bronze', Серебряный: 'Silver', Золотой: 'Gold', Алмазный: 'Diamond', Верховный: 'Supreme', Обычный: 'Common', Базовый: 'Basic', Редкий: 'Rare', Эпический: 'Epic', Легендарный: 'Legendary', Мифический: 'Mythic', Лунный: 'Moon', Мармеладный: 'Gummy', Праздничный: 'Festive',
  Обычные: 'Common', Редкие: 'Rare', Эпические: 'Epic', Легендарные: 'Legendary', Мифические: 'Mythic', Ивентовые: 'Event', 'Сбор пыльцы': 'Gather Amount', Сбор: 'Gather Amount', Конвертация: 'Convert Amount', Энергия: 'Energy', Скорость: 'Movespeed', Атака: 'Attack', 'Частота способностей': 'Ability Rate', 'Шанс крита': 'Critical Chance', 'Мгновенная конвертация': 'Instant Conversion',
  'Скорость конвертации': 'Convert Rate', 'Сила крита': 'Critical Power', Вместимость: 'Capacity', 'Шанс супер-крита': 'Super-Crit Chance', 'Удача добычи': 'Loot Luck', 'Атака пчёл': 'Bee Attack', 'Скорость пчёл': 'Bee Movespeed', 'Скорость игрока': 'Player Movespeed', 'Мёд с токенов': 'Honey From Tokens', 'Связь от угощений': 'Bond From Treats', 'Шанс билета': 'Ticket Chance', Пыльца: 'Pollen',
  Нектар: 'Nectar', Снежинки: 'Snowflakes', Маски: 'Masks', Наплечники: 'Guards', Амулеты: 'Amulets', Флаконы: 'Vials', Плантаторы: 'Planters', Угощения: 'Treats', Мини_боссы: 'Mini-bosses' };
const dual = s => en || !WORDS[s] ? s : `${s} <span class="en">(${WORDS[s]})</span>`;
const lead = s => en ? s : s.replace(/^([А-ЯЁ][а-яё]+)(?=[:,])/, w => dual(w)); // «Редкий: …» в списках

/* ---------- индекс страниц ---------- */
const PAGES = {}, GROUPS = {}, BRANCH = {}, ZONE = Object.fromEntries(AREAS.map(z => [z.id, z]));
for (const b of ALL) {
  BRANCH[b.id] = b;
  for (const g of b.groups) {
    GROUPS[g.id] = Object.assign(g, { branch: b });
    g.items.forEach((id, i) => {
      const kind = ROOT_PAGES[id] ? 'root' : g.kinds?.[id] || g.kind, d = DATA[kind][id]; // kinds: чужая страница в купе корней (грибы в «Механиках»)
      PAGES[id] = { id, kind, group: g, i, en: d[0], ru: d[1], d, name: en || g.kind === 'guide' ? d[0] : d[1] };
    });
  }
}
const colorOf = p => ({
  bee: () => RARITIES[p.d[2]].color, field: () => FCOL[p.d[2]], mob: () => '#b4c6cf', bear: () => '#e3c296',
  tool: () => '#f7cf52', bag: () => '#f7cf52', egg: () => '#fff3c4', guide: () => '#ffffff',
  wear: () => '#ffcf9e', amulet: () => '#e9d5ff', beequip: () => '#ffd3e2', item: () => '#d8f0b8', planter: () => '#e8c79c', nectar: () => '#f6f1e6', place: () => '#bfe6ee', event: () => p.group.branch.zone.id === 'roots' ? p.group.branch.c[2] : '#cabdf0', sticker: () => '#fde3ee', root: () => p.group.c ? p.group.c[0] : p.group.branch.c[2] })[p.kind](); // страница в цветной соте гайда берёт цвет своей колонки
const href = p => `#/${p.kind}/${p.id}`;
const iconOf = (kind, id, lazy) => {
  const own = kind === 'root' && ROOT_PAGES[id][3]; // рисунок страницы корней или чужая картинка [вид, id]
  if (own) return typeof own === 'string' ? own : iconOf(...own);
  // имя файла = id страницы; lazy: картинку грузит iconsCheck (когда лист попадёт на экран)
  return `<image ${lazy ? `data-icon="${id}"` : `href="img/icons/${id}.webp"`} width="100" height="100"/>`;
};
const both = p => p.name === p.en ? p.en : `${p.name} <span class="en">(${p.en})</span>`; // «Головастик (Tadpole Bee)»
const icon = p => `<svg viewBox="0 0 100 100" aria-hidden="true">${iconOf(p.kind, p.id)}</svg>`;

/* ---------- раскладка кроны ---------- */
const R = 50, SX = 89, SY = 77;
function pack(n, tall) { // самая плотная куча из n сот
  let best;
  for (const [ox, oy] of [[0, 0], [SX / 2, 0], [0, SY / 2], [SX / 2, SY / 2], [SX / 4, SY / 2]]) {
    const cells = [];
    for (let r = -5; r <= 5; r++) for (let c = -5; c <= 5; c++) {
      const x = c * SX + (r & 1 ? SX / 2 : 0) - ox, y = r * SY - oy;
      cells.push({ x, y, q: x * x * (tall ? 1.5 : .62) + y * y });
    }
    cells.sort((a, b) => a.q - b.q || a.y - b.y || a.x - b.x);
    const pick = cells.slice(0, n), cost = pick.reduce((s, c) => s + c.q, 0);
    if (!best || cost < best.cost - 1) best = { pick, cost };
  }
  const p = best.pick, xs = p.map(c => c.x), ys = p.map(c => c.y);
  const mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
  return p.map(c => ({ x: c.x - mx, y: c.y - my })).sort((a, b) => a.y - b.y || a.x - b.x);
}
const hex = (x, y, r) => { let s = ''; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; s += (i ? 'L' : 'M') + (x + r * Math.cos(a)).toFixed(1) + ' ' + (y + r * Math.sin(a)).toFixed(1); } return s + 'Z'; };

/* где растёт каждая ветка: узел (табличка) и центры куп. y вверх отрицательный, земля = 0 */
const WIDE = {
  zones: { 'bees-all': [-1106, -2069], beings: [-2, -1196], world: [1310, -1846], outfit: [-1293, -1212], stuff: [769, -654] },
  nodes: { guides: [281, -519], bees: [-1591, -1792], eggs: [-913, -1849], mobs: [-25, -1581], bears: [-28, -732], fields: [1662, -1647], places: [868, -1285], events: [1935, -1573], gear: [-1230, -835], wear: [-1867, -657], beequip: [-648, -372], items: [1514, -514], planters: [1065, -516] },
  groups: {
    'g-guides': [314, -241], 'r-common': [-1489, -1914], 'r-rare': [-1955, -1474], 'r-epic': [-1202, -1519], 'r-legendary': [-1760, -1989], 'r-mythic': [-1219, -1844],
    'r-event': [-1590, -1517], 'e-eggs': [-835, -1610], 'm-reg': [42, -1988], 'm-mini': [-62, -1740], 'm-boss': [-62, -1380], 'm-extra': [258, -1575],
    'b-bears': [118, -931], 'b-guests': [-158, -969], z0: [1966, -1046], z5: [1704, -1315], z10: [1446, -1658], z15: [1473, -1447],
    z20: [1716, -1807], 'p-shops': [772, -1887], 'p-mach': [736, -1008], 'p-mem': [806, -1446], 'p-disp': [1169, -1484], 'ev-map': [1966, -1334],
    'ev-ch': [1690, -1065], 't-noob': [-1279, -991], 't-pro': [-1142, -568], 't-top': [-1491, -199], 't-bags': [-1075, -241], 'w-mask': [-1507, -559],
    'w-guard': [-2028, -894], 'w-belt': [-2215, -491], 'w-tech': [-1635, -923], 'w-amulet': [-1872, -418], 'q-main': [-710, -682], 'q-bees': [-725, -1162],
    'i-treats': [1818, -713], 'i-craft': [1280, -1039], 'i-use': [1924, -299], 'i-keys': [1493, -239], 'i-vials': [1497, -675], 'pl-all': [1060, -240],
    'n-all': [1198, -677], 'p-gates': [2150, -760], 'ev-old': [2480, -1480], 'i-event': [1680, -480] } };
const TALL = {
  zones: { 'bees-all': [-492, -2782], beings: [499, -4023], world: [342, -2205], outfit: [-615, -2512], stuff: [724, -411] },
  nodes: { guides: [-346, -137], bees: [-490, -3487], eggs: [-314, -2967], mobs: [725, -3236], bears: [117, -3838], fields: [945, -2405], places: [445, -2022], events: [156, -2902], gear: [-400, -1443], wear: [-515, -1963], beequip: [-802, -715], items: [357, -1014], planters: [377, -136] },
  groups: {
    'g-guides': [-408, -397], 'r-common': [-212, -3631], 'r-rare': [-422, -3785], 'r-epic': [-996, -3684], 'r-legendary': [-325, -3227], 'r-mythic': [-697, -3708],
    'r-event': [-944, -3321], 'e-eggs': [-624, -3177], 'm-reg': [477, -3672], 'm-mini': [1029, -3548], 'm-boss': [1029, -3262], 'm-extra': [753, -3495],
    'b-bears': [184, -3540], 'b-guests': [438, -3424], z0: [657, -2665], z5: [889, -2588], z10: [607, -2417], z15: [1048, -2184],
    z20: [816, -2184], 'p-shops': [309, -2567], 'p-mach': [470, -1726], 'p-mem': [150, -1816], 'p-disp': [836, -1821], 'ev-map': [161, -3123],
    'ev-ch': [-12, -2602], 't-noob': [-565, -936], 't-pro': [-566, -1222], 't-top': [-267, -1128], 't-bags': [-926, -1492], 'w-mask': [-262, -2223],
    'w-guard': [-924, -1855], 'w-belt': [-559, -1703], 'w-tech': [-605, -2184], 'w-amulet': [-238, -1666], 'q-main': [-908, -1051], 'q-bees': [-873, -416],
    'i-treats': [884, -726], 'i-craft': [878, -1128], 'i-use': [541, -701], 'i-keys': [191, -1271], 'i-vials': [512, -1233], 'pl-all': [153, -718],
    'n-all': [198, -357], 'p-gates': [-900, -2550], 'ev-old': [-400, -2650], 'i-event': [-150, -1400] } };
let LAY, box, full; // box = дерево целиком, full = вместе с корнями

const at = (p, t) => { const u = 1 - t; return [u * u * p[0] + 2 * u * t * p[2] + t * t * p[4], u * u * p[1] + 2 * u * t * p[3] + t * t * p[5]]; };
function taper(p, w0, w1, N = 14) { // сужающаяся ветвь вдоль кривой
  const a = [], b = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, [x, y] = at(p, t), [x2, y2] = at(p, Math.min(1, t + .01)), [x1, y1] = at(p, Math.max(0, t - .01));
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * t) / 2;
    a.push([x - dy / l * w, y + dx / l * w]); b.unshift([x + dy / l * w, y - dx / l * w]);
  }
  return 'M' + a.concat(b).map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z';
}
const CUT = { bee: / ?(пчела|Bee)$/i, field: /^Поле (?=в |на )| ?(поле|Field)$/i, bear: / ?(медведь|Bear)$/i, planter: /^The |^Плантатор (из )?| ?(Planter|плантатор)$/i, nectar: / ?(Nectar|нектар)$/i, amulet: /^Амулет | ?(Amulet|Амулет)$/i, wear: /[ -]?(наплечник|маска|пояс|ботинки|разбрызгиватель)$/i, place: /^(Магазин|Автомат|Призыватель) /, sticker: /^Марка: (Поле (в |на )?)?|^Ваучер на |^Медвежонок-| (улей|медвежонок|поле|Hive Skin|Cub|Stamp|Star Sign|Voucher)$/ };
const TIGHT = { 'p-meteor': ['Meteor Summoner', 'Метеоры'], 's-pro': [0, 'Проф. магазин'], 's-gummy': [0, 'Логово мишки'], 'p-moon-gen': [0, 'Лунный амулет'], 'p-mm-extreme': [0, 'Экстрим память'], 'p-mm': [0, 'Обычная память'], 'p-mm-mega': [0, 'Мега память'], 'p-mm-night': [0, 'Ночная память'], meteor: [0, 'Метеорный дождь'], 'stick-bug-challenge': [0, 'Жук-Палочник'], 'robo-challenge': [0, 'Робо-Медведь'], 'ant-challenge': [0, 'Муравьи'], 'retro-challenge': [0, 'Ретро Рой'], 'bomber-guard': [0, 'Бомбарди- ровочный'], 'camphor-lip-balm': [0, 'Бальзам для губ'], 'i-seed': [0, 'Семечка'], 'st-chef-hat-polar-bear': [0, 'Медведь повар'], 'st-pearl-girl': [0, 'Девушка'], 'st-peppermint-robo-cub': [0, 'Мятный робо'], 'st-squashed-head-bear': ['Squashed Bear', 'Сплюснутый медведь'], 'st-stretched-head-bear': ['Stretched Bear', 'Вытянутый медведь'], 'st-honey-bee-bear': ['Honey Bear', 'Медведь-пчела'], 'st-sitting-green-shirt-bear': ['Green Shirt Bear', 'Медведь в футболке'],
  'st-walking-stick-nymph': ['Stick Nymph', 'Палочник-нимфа'], 'st-blue-triangle-critter': ['Triangle Critter', 'Треугольный зверёк'], 'st-flying-magenta-critter': ['Magenta Critter', 'Розовый зверёк'], 'st-left-facing-ant': ['Ant ←', 'Муравей ←'], 'st-orange-leg-critter': ['Leggy Critter', 'Зверёк с ножками'], 'st-purple-pointed-critter': ['Pointed Critter', 'Остроухий зверёк'], 'st-triple-exclamation': ['!!!', 'Три восклицания'],
  'st-satisfying-nectar-icon': ['Satisfying', 'Нектар Satisfying'], 'st-refreshing-nectar-icon': ['Refreshing', 'Нектар Refreshing'], 'st-motivating-nectar-icon': ['Motivating', 'Нектар Motivating'], 'st-invigorating-nectar-icon': ['Invigorating', 'Нектар Invigorating'], 'st-comforting-nectar-icon': ['Comforting', 'Нектар Comforting'],
  'st-yellow-walking-wiggly-person': ['Wiggly Person', 'Шагающий человечек'], 'st-ionic-column-middle': ['Column Middle', 'Середина колонны'], 'st-ionic-column-base': ['Column Base', 'Основание колонны'], 'st-orange-green-tri-deco': ['Tri Deco', 'Тройной узор'],
  'st-left-shining-diamond-fleuron': ['Diamond Fleuron ←', 'Алмазный завиток ←'], 'st-right-shining-diamond-fleuron': ['Diamond Fleuron →', 'Алмазный завиток →'], 'st-left-mythic-gem-fleuron': ['Mythic Fleuron ←', 'Завиток с камнем ←'], 'st-right-mythic-gem-fleuron': ['Mythic Fleuron →', 'Завиток с камнем →'],
  'st-guide': ['Guide', 'Как это работает'], 'alt-hive': [0, 'Какой улей'], 'alt-why': ['Why', 'Зачем нужны'], 'alt-grow': ['How to grow', 'Как качать'], 'up-2612': ['Beesmas', 'Beesmas'], 'up-2611': ['QoL', 'Удобства'], 'up-2606': ['Beesmas ends', 'Конец Beesmas'], 'up-2604': ['Petal Cub', 'Petal Cub'], 'up-2601': ['Printer', 'Принтер'], 'up-2712': ['Bee Bear', 'Bee Bear'], 'up-2512': ['Blooms', 'Blooms'],
  'i-field-dice': [0, 'Полевые кости'], 'i-smooth-dice': [0, 'Гладкие кости'], 'i-loaded-dice': [0, 'Заряжен. кости'], 'i-beequip-case': [0, 'Сумка пчёл'], 'pl-heat': [0, 'Термообра- ботанный'], 'n-satisfying': [0, 'Удовлет- воряющий'], 'i-vial-refreshing': [0, 'Освежающий'], 'i-vial-comforting': [0, 'Успокаи- вающий'], 'i-vial-satisfying': [0, 'Удовлет- воряющий'], 'i-vial-motivating': [0, 'Мотиви- рующий'], 'i-vial-invigorating': [0, 'Бодрящий'] }; // полное имя не влезает в соту
function label(p) {
  const cap1 = s => s && s[0].toUpperCase() + s.slice(1);
  const full = TIGHT[p.id]?.[en ? 0 : 1] || p.name, s = cap1(CUT[p.kind] ? full.replace(CUT[p.kind], '') : full) || full;
  const j = s.includes(' ') ? ' ' : '', w = j ? s.split(' ') : s.split(/(?<=-)/);
  // Ширина строки в долях кегля; внизу сота сужается, поэтому нижней строке места меньше.
  const em = l => [...l].reduce((n, c) => n + (/[mwMWшщжмюыфШЩЖМЮФД]/.test(c) ? .87 : /[iljtfr\-' ]/.test(c) ? .34 : .62), 0);
  let best = { size: Math.min(13, 68 / em(s)), lines: [s] };
  if (s.length > 9) for (let i = 1; i < w.length; i++) {
    const two = [w.slice(0, i).join(j), w.slice(i).join(j)], size = Math.min(13, 70 / em(two[0]), 54 / em(two[1]));
    if (size > best.size + .4) best = { size, lines: two };
  }
  const y = best.lines.length > 1 ? 14 : 22;
  return best.lines.map((l, i) => `<text class="nm" y="${y + i * 11.5}" style="font-size:${best.size.toFixed(1)}px">${l}</text>`).join('');
}

const leafSvg = (p, x, y, s = 1) => `<a class="leaf" href="${href(p)}" data-id="${p.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})${s === 1 ? '' : ` scale(${s})`}" aria-label="${p.name}${p.name === p.en ? '' : ', ' + p.en}"><g class="in"><path class="cell" d="${hex(0, 0, 45)}" fill="${colorOf(p)}"/><g class="pic"><svg ${label(p).split('<text').length > 2 ? 'x="-21" y="-38" width="42" height="42"' : 'x="-24" y="-38" width="48" height="48"'} viewBox="0 0 100 100" overflow="visible">${iconOf(p.kind, p.id, true)}</svg></g>${label(p)}</g></a>`;

function build() {
  const tall = innerWidth / innerHeight < .85;
  LAY = tall ? TALL : WIDE;
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const bark = '#8a5629', barkD = '#6f431e';
  let limbs = '', crowns = '', heads = '', backs = '', clumps = '', names = '', signs = '', n = 0;
  box = { x0: 1e9, y0: 1e9, x1: -1e9, y1: 0 }; for (const z of ZONES) z.cells = null;
  const top = LAY.zones.beings, spine = [0, 30, tall ? 40 : 60, top[1] / 2, ...top];
  const trunkX = y => { let t = 0; while (t < 1 && at(spine, t)[1] > y) t += .01; return at(spine, t)[0]; };
  for (const b of TREE) {
    const [nx, ny] = LAY.nodes[b.id];
    const z = b.zone, hub = LAY.zones[z.id], [light, , dark] = z.c;
    if (hub) limbs += `<path d="${taper([...hub, (hub[0] + nx) / 2, (hub[1] + ny) / 2 + 40, nx, ny], 52, 36)}" fill="${bark}"/>`;
    for (const g of b.groups) {
      const [gx, gy] = LAY.groups[g.id];
      limbs += `<path d="${taper([nx, ny, (nx + gx) / 2 + (gy - ny) * .12, (ny + gy) / 2 + Math.abs(gx - nx) * .12, gx, gy], 36, 14)}" fill="${bark}"/>`;
      const cells = pack(g.items.length, tall), key = c => Math.round(c.x / 10) + ':' + Math.round(c.y / 10);
      const own = new Set(cells.map(key)); let back = '', leaves = '';
      const ring = new Map();
      for (const c of cells) for (const [dx, dy] of [[SX, 0], [-SX, 0], [SX / 2, SY], [-SX / 2, SY], [SX / 2, -SY], [-SX / 2, -SY]]) {
        const q = { x: c.x + dx, y: c.y + dy };
        if (!own.has(key(q)) && !ring.has(key(q)) ) ring.set(key(q), q);
      }
      for (const q of ring.values()) { const v = rnd(); if (q.y > -SY || Math.abs(q.x) > SX * 1.2) if (v < .62) back += `<path d="${hex(q.x * .86, q.y * .86, 34 + v * 24)}" fill="${v < .3 ? dark : z.c[1]}"/>`; }
      for (const c of cells) back += `<path d="${hex(c.x, c.y, 60)}" fill="${dark}"/>`;
      let y0 = 1e9, x0 = 1e9, x1 = -1e9, y1 = -1e9;
      cells.forEach((c, i) => {
        const p = PAGES[g.items[i]]; p.x = gx + c.x; p.y = gy + c.y;
        (z.cells ??= []).push([p.x, p.y]);
        x0 = Math.min(x0, c.x); x1 = Math.max(x1, c.x); y0 = Math.min(y0, c.y); y1 = Math.max(y1, c.y);
        leaves += leafSvg(p, c.x, c.y);
      });
      g.box = { x0: gx + x0 - 62, x1: gx + x1 + 62, y0: gy + y0 - 108, y1: gy + y1 + 66 };
      for (const k of ['x0', 'y0']) box[k] = Math.min(box[k], g.box[k]);
      box.x1 = Math.max(box.x1, g.box.x1);
      const wrap = h => `<g transform="translate(${gx} ${gy})"><g class="clump" style="--i:${n}">${h}</g></g>`;
      backs += wrap(back); clumps += wrap(leaves); if (b.groups.length > 1) names += wrap(`<text class="gl" data-go="#/g/${g.id}" y="${y0 - 64}">${g.ru}</text>`); n++;
    }
    const w = b.ru.length * 19.5 + 44;
    signs += `<g class="sign" role="link" tabindex="0" data-go="#/b/${b.id}" transform="translate(${nx} ${ny})" aria-label="${t('Ветка')}: ${b.ru}"><g class="sg"><rect x="${-w / 2}" y="-28" width="${w}" height="56" rx="10"/><text>${b.ru}</text></g></g>`;
  }
  for (const b of TREE) {
    const [nx, ny] = LAY.nodes[b.id]; b.box = { x0: nx - 130, x1: nx + 130, y0: ny - 40, y1: ny + 40 };
    for (const g of b.groups) { b.box.x0 = Math.min(b.box.x0, g.box.x0); b.box.x1 = Math.max(b.box.x1, g.box.x1); b.box.y0 = Math.min(b.box.y0, g.box.y0); b.box.y1 = Math.max(b.box.y1, g.box.y1); }
  }
  /* кроны: крупная листва одного цвета заполняет промежутки между купами своей темы и не заходит в чужие */
  const near = (z, x, y) => Math.min(...z.cells.map(c => Math.hypot(c[0] - x, c[1] - y)));
  for (const z of ZONES) {
    const hub = LAY.zones[z.id] || LAY.nodes[z.branches[0]], bs = z.branches.map(id => BRANCH[id].box), others = ZONES.filter(q => q !== z);
    z.box = { x0: Math.min(...bs.map(b => b.x0)), x1: Math.max(...bs.map(b => b.x1)), y0: Math.min(...bs.map(b => b.y0), hub[1] - 90), y1: Math.max(...bs.map(b => b.y1), hub[1] + 90) };
    z.leafage = ['', '', '']; const pts = [...z.branches.map(id => LAY.nodes[id]), hub];
    for (let r = 0, y = z.box.y0 - 60; y < z.box.y1 + 60; y += 84, r++) for (let x = z.box.x0 - 100 + (r & 1 ? 48 : 0); x < z.box.x1 + 100; x += 97) {
      const d = Math.min(near(z, x, y), ...pts.map(c => Math.hypot((c[0] - x) * .6, c[1] - y) + 45)), v = rnd();
      if (d < 150 && y < -40 && others.every(q => near(q, x, y) > Math.max(d, 118) + 24)) z.leafage[v < .2 ? 0 : 1] += hex(x, y, 58);
    }
    crowns += `<g data-crown="${z.id}"><path d="${z.leafage[1]}" fill="${z.c[1]}"/><path d="${z.leafage[0]}" fill="${z.c[0]}"/></g>`;
    const y0 = Math.min(-60, hub[1] + Math.abs(hub[0]) * .5 + 40), x0 = trunkX(y0), w = z.ru.length * 20.5 + 60;
    if (z.id !== 'beings') limbs = `<path d="${taper([x0, y0, (x0 + hub[0]) / 2, y0 - 10, ...hub], tall ? 74 : 104, 60)}" fill="${bark}"/>` + limbs;
    if (LAY.zones[z.id]) heads += `<g class="sign zs" role="link" tabindex="0" data-go="#/z/${z.id}" transform="translate(${hub})" aria-label="${t('Крона')}: ${z.ru}"><g class="sg"><rect x="${-w / 2}" y="-32" width="${w}" height="64" rx="12" style="fill:${z.c[0]}"/><text>${z.ru}</text></g></g>`;
  }
  const tw = tall ? 120 : 190;
  const trunk = `<path d="${taper(spine, tw, 60)}" fill="${bark}"/><path d="${taper([-tw * .5, 40, -tw * .25, -60, -tw * .18, -230], 90, 30)}${taper([tw * .55, 40, tw * .3, -60, tw * .2, -230], 90, 30)}" fill="${bark}"/>` +
    [[-.22, -90, -320], [.16, -260, -520], [-.05, -480, -700]].map(q => `<path d="M${q[0] * tw} ${q[1]}V${q[2]}" stroke="${barkD}" stroke-width="9" stroke-linecap="round"/>`).join('');
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".85"><rect width="260" height="60" rx="14"/><rect x="50" y="-42" width="130" height="70" rx="14"/></g>`;
  const cw = tall ? [[-1150, -3950, 1.3], [780, -3560, 1.4], [-1240, -2950, 1], [960, -1480, 1.2]] : [[-2050, -1080, 1.1], [-950, -2030, 1], [1500, -1900, 1.3], [1980, -1330, 1.1], [-2060, -330, .9], [-700, -330, .7]];
  const grass = Array.from({ length: 70 }, () => { const x = (rnd() - .5) * 5200; return `<path d="M${x.toFixed()} 6l9 -${(18 + rnd() * 20).toFixed()}l9 ${20}z"/>`; }).join('');
  const flyer = (id, d, s) => `<g class="flyer" aria-hidden="true"><g transform="scale(.55) translate(-50 -50)">${iconOf('bee', id)}</g><animateMotion dur="${s}s" repeatCount="indefinite" path="${d}"/></g>`;
  const X = tall ? 560 : 1500, T = LAY.zones.beings[1] * .8;
  const roots = drawRoots(tall, n);
  world.innerHTML = cw.map(c => cloud(...c)).join('') +
    `<rect x="-9000" y="0" width="18000" height="6000" fill="#4f9d3a"/><g fill="#4f9d3a">${grass}</g>` + trunk + crowns + limbs +
    roots.html +
    flyer('fuzzy-bee', `M${-X} -120C${-X / 2} -420 ${X / 3} -60 ${X} -240S${-X / 3} -40 ${-X} -120`, 38) + // в игре летают только Fuzzy
    flyer('fuzzy-bee', `M0 ${T}C${X} ${T - 200} ${X} ${T / 2} 60 ${T / 2}S${-X} ${T} 0 ${T}`, 60) + backs + clumps + names + signs + heads;
  for (const z of ZONES) { box.y0 = Math.min(box.y0, z.box.y0 - 40); box.x0 = Math.min(box.x0, z.box.x0 - 50); box.x1 = Math.max(box.x1, z.box.x1 + 50); }
  box.x0 -= 20; box.x1 += 20; box.y1 = 25;
  full = { x0: Math.min(box.x0, roots.x0), x1: Math.max(box.x1, roots.x1), y0: box.y0, y1: roots.y1 };
  ICONS.length = 0; // листья новые: список иконок соберём заново при первом draw()
}

/* ---------- камера ---------- */
let cam = { x: 0, y: -700, k: .5 }, raf = 0, signS = 0;
const wideP = () => innerWidth > 760;
function view() { // свободная часть экрана
  const open = !panel.hidden, w = innerWidth, h = innerHeight;
  if (!open) { const top = !wideP() ? 118 : 72, f = $('footer').getBoundingClientRect(), low = (f.height ? Math.max(innerHeight - f.top, 0) : 0) + 62; return { x: 0, y: top, w, h: h - top - low }; } // в режиме «Скрыть» плашки нет
  return wideP() ? { x: 0, y: 80, w: w - panel.offsetWidth, h: h - 130 } : { x: 0, y: 54, w, h: h * .27 - 54 };
}
function draw() {
  world.setAttribute('transform', `translate(${(innerWidth / 2 - cam.x * cam.k).toFixed(2)} ${(innerHeight / 2 - cam.y * cam.k).toFixed(2)}) scale(${cam.k.toFixed(4)})`);
  world.style.setProperty('--k', (1 / cam.k).toFixed(3));
  world.classList.toggle('far', cam.k < (LAY === TALL ? .74 : .92));
  world.classList.toggle('vfar', cam.k < .24);
  const s = LAY === TALL ? Math.min(2.6, Math.max(.62, .42 / cam.k)) : Math.min(1.7, Math.max(.62, .5 / cam.k));
  if (Math.abs(s / signS - 1) > .035) { // таблички дорого перерисовывать: меняем их размер, только когда он правда изменился
    signS = s;
    for (const g of world.querySelectorAll('.sg')) g.setAttribute('transform', `scale(${(g.parentNode.classList.contains('zs') ? s * (LAY === TALL ? 1.3 : 1.4) : s).toFixed(3)})`);
  }
  if (!ICONS.length && world.querySelector('image[data-icon]')) collectIcons();
  if (!iconRaf) iconRaf = requestAnimationFrame(() => { iconRaf = 0; iconsCheck(); });
}
/* ---------- иконки листьев грузятся по надобности ---------- */
/* За экраном иконка не грузится; мелкой на экране хватает маленькой копии (img/icons/s, 48 px), крупной нужна большая (128 px).
   Маленькие копии делает tools/icons.py — запускать после добавления новых иконок. */
const ICONS = [], ICON_MIN = 5, ICON_BIG = 56; // размеры иконки на экране в px (ICON_BIG считает пиксели устройства)
let iconRaf = 0, iconQ = [], iconBusy = false;
function collectIcons() { // мировые координаты иконок — один раз после построения, когда transform уже применён
  for (const el of world.querySelectorAll('image[data-icon]')) {
    const r = (el.closest('a.leaf') || el).getBoundingClientRect();
    ICONS.push({ el, x: cam.x + (r.left + r.width / 2 - innerWidth / 2) / cam.k, y: cam.y + (r.top + r.height / 2 - innerHeight / 2) / cam.k, tier: 0 });
  }
}
function iconsCheck() {
  if (!ICONS.length || 48 * cam.k < ICON_MIN) return; // весь обзор: иконки размером с точку, не тратим трафик
  const k = cam.k, W = innerWidth, H = innerHeight, m = 120, big = 48 * k * (devicePixelRatio || 1) >= ICON_BIG, want = [];
  for (const o of ICONS) {
    if (o.tier === 2 || (o.tier === 1 && !big)) continue;
    const sx = W / 2 + (o.x - cam.x) * k, sy = H / 2 + (o.y - cam.y) * k;
    if (sx < -m || sx > W + m || sy < -m || sy > H + m) continue;
    o.tier = big ? 2 : 1; want.push([Math.hypot(sx - W / 2, sy - H / 2), o]); // ближе к центру экрана — раньше
  }
  if (!want.length) return;
  want.sort((a, b) => a[0] - b[0]);
  iconQ.push(...want.map(w => w[1]));
  if (iconBusy) return;
  iconBusy = true;
  (function step() { // по 10 штук за кадр, чтобы не тормозить пролёт камеры
    for (const o of iconQ.splice(0, 10)) o.el.setAttribute('href', `img/icons/${o.tier === 2 ? '' : 's/'}${o.el.dataset.icon}.webp`);
    if (iconQ.length) requestAnimationFrame(step); else iconBusy = false;
  })();
}
const kMin = () => fit(full).k * .8;
function clamp(c) {
  c.k = Math.min(3, Math.max(kMin(), c.k));
  c.x = Math.min(full.x1, Math.max(full.x0, c.x)); c.y = Math.min(full.y1, Math.max(full.y0, c.y));
  return c;
}
function fit(b, max = 3) {
  const v = view(), k = Math.min(max, v.w / (b.x1 - b.x0), v.h / (b.y1 - b.y0));
  return { k, x: (b.x0 + b.x1) / 2 - (v.x + v.w / 2 - innerWidth / 2) / k, y: (b.y0 + b.y1) / 2 - (v.y + v.h / 2 - innerHeight / 2) / k };
}
function fly(to, now) {
  cancelAnimationFrame(raf);
  if (now || calm.matches) { cam = to; return draw(); }
  const a = { ...cam }, t0 = performance.now();
  const dist = Math.hypot(to.x - a.x, to.y - a.y) * Math.min(a.k, to.k) / innerWidth + Math.abs(Math.log(to.k / a.k));
  const T = Math.min(900, 260 + dist * 260);
  (function step(t) {
    const u = Math.min(1, Math.max(0, (t - t0) / T)), e = u < .5 ? 4 * u * u * u : 1 - (2 - 2 * u) ** 3 / 2;
    const k = a.k * (to.k / a.k) ** e, m = Math.abs(to.k - a.k) < 1e-3 ? e : (1 / a.k - 1 / k) / (1 / a.k - 1 / to.k);
    cam = { k, x: a.x + (to.x - a.x) * m, y: a.y + (to.y - a.y) * m };
    draw(); if (u < 1) raf = requestAnimationFrame(step);
  })(t0);
}
function zoom(f, px = innerWidth / 2, py = innerHeight / 2) {
  cancelAnimationFrame(raf);
  const k = Math.min(3, Math.max(kMin(), cam.k * f)), dx = px - innerWidth / 2, dy = py - innerHeight / 2;
  cam = clamp({ k, x: cam.x + dx / cam.k - dx / k, y: cam.y + dy / cam.k - dy / k }); draw();
}

/* ---------- мышь, пальцы, клавиши ---------- */
const ptr = new Map(); let moved = 0, pinch = 0, last = 'mouse';
tree.addEventListener('pointerdown', e => { ptr.set(e.pointerId, [e.clientX, e.clientY]); last = e.pointerType; if (ptr.size === 1) moved = 0; pinch = 0; cancelAnimationFrame(raf); });
addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; moved += Math.abs(dx) + Math.abs(dy);
  if (ptr.size === 1) { if (moved < 6) return; tree.classList.add('drag'); tip.classList.remove('show'); p[0] = e.clientX; p[1] = e.clientY; cam = clamp({ k: cam.k, x: cam.x - dx / cam.k, y: cam.y - dy / cam.k }); draw(); return; }
  p[0] = e.clientX; p[1] = e.clientY;
  const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
  if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; moved += 9;
});
const up = e => { ptr.delete(e.pointerId); pinch = 0; tree.classList.remove('drag'); };
addEventListener('pointerup', up); addEventListener('pointercancel', up);
tree.addEventListener('dragstart', e => e.preventDefault());
tree.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * (e.deltaMode ? .05 : e.ctrlKey ? .01 : .0016)), e.clientX, e.clientY); }, { passive: false });
tree.addEventListener('click', e => {
  const leaf = e.target.closest('.leaf'), go = e.target.closest('[data-go]'), soon = e.target.closest('[data-soon]');
  if (moved > 6 && e.detail) return e.preventDefault();
  if (soon) { e.preventDefault(); return openSoon(soon.dataset.soon); }
  if (go) return void (location.hash === go.dataset.go ? route() : location.hash = go.dataset.go);
  if (!leaf) { if (!panel.hidden) closePanel(); return; } // клик по пустому месту закрывает статью
  e.preventDefault();
  const p = PAGES[leaf.dataset.id], small = 86 * cam.k < (last === 'touch' ? 44 : 24) && e.detail;
  const to = small ? '#/g/' + p.group.id : href(p);
  location.hash === to ? route() : location.hash = to;
});
tree.addEventListener('keydown', e => { const g = e.target.closest('[data-go],[data-soon]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (g.dataset.soon) return openSoon(g.dataset.soon); location.hash = g.dataset.go; } });
const openSoon = id => { // пустые гайды по ульям: корни ещё не проросли
  const g = GROUPS[id]; if (!g || !soonDlg) return;
  $('#s-head').textContent = t('Корни ещё не проросли');
  $('#soon p').textContent = t('Гайд «%» ещё пишется. Пока здесь только силуэт: статья появится позже.').replace('%', g.ru);
  soonDlg.showModal();
};
if (soonDlg) { soonDlg.onclick = e => { if (e.target === soonDlg) soonDlg.close(); }; $('#soon button').onclick = () => soonDlg.close(); }
tree.addEventListener('focusin', e => {
  if (!e.target.matches(':focus-visible')) return;
  const r = e.target.getBoundingClientRect(), v = view();
  if (r.left < v.x + 10 || r.right > v.x + v.w - 10 || r.top < v.y + 40 || r.bottom > v.y + v.h - 20) { const p = PAGES[e.target.dataset.id]; if (p) fly(leafCam(p)); }
});
tree.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || ptr.size) return;
  const l = e.target.closest('.leaf'), s = e.target.closest('.sign[data-go]'); // подсказка: имя соты или описание ветки
  tip.classList.toggle('show', !!(l || s));
  if (s) { const [, k, id] = s.dataset.go.split('/'), sp = { g: GROUPS, b: BRANCH, z: ZONE }[k]?.[id]; tip.textContent = sp?.text || sp?.ru || ''; return; }
  if (!l) return;
  const p = PAGES[l.dataset.id]; tip.textContent = p.name === p.en ? p.en : `${p.name} (${p.en})`;
  tip.style.transform = `translate(${Math.min(e.clientX + 16, innerWidth - tip.offsetWidth - 8)}px,${e.clientY + 18}px)`;
});
tree.addEventListener('pointerleave', () => tip.classList.remove('show'));
$('#z-in').onclick = () => fly(clamp({ ...cam, k: cam.k * 1.5 }));
$('#z-out').onclick = () => fly(clamp({ ...cam, k: cam.k / 1.5 }));
$('#z-root').onclick = () => location.hash === '#/z/roots' ? route() : location.hash = '#/z/roots';
$('#z-fit').onclick = () => location.hash === '#/' || !location.hash ? route() : location.hash = '#/';
$('#zen').onclick = () => { const on = document.body.classList.toggle('zen'); $('#zen').textContent = t(on ? 'Раскрыть' : 'Скрыть'); }; // телефон: скрыть все кнопки, оставить дерево
addEventListener('keydown', e => {
  if ($('#search').open || tour.open || (e.key !== 'Escape' && e.target.matches('input'))) return;
  if (e.key === '/') { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape' && !panel.hidden) closePanel();
  if (e.key === '+' || e.key === '=') zoom(1.25); if (e.key === '-') zoom(.8);
  const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (m && !panel.contains(document.activeElement)) { e.preventDefault(); cam = clamp({ ...cam, x: cam.x + m[0] * 80 / cam.k, y: cam.y + m[1] * 80 / cam.k }); draw(); }
});

/* ---------- статьи ---------- */
const loc = en ? 'en-US' : 'ru-RU';
const chips = ids => `<div class="chips">${ids.map(id => `<a href="${href(PAGES[id])}">${icon(PAGES[id])}<span>${both(PAGES[id])}</span></a>`).join('')}</div>`;
const stats = rows => `<dl class="stats">${rows.filter(Boolean).map(r => `<div><dt>${dual(r[0])}</dt><dd${r[2] ? ` id="${r[2]}"` : ''}>${r[1]}</dd></div>`).join('')}</dl>`;
const num = n => Number(n).toLocaleString(loc, { maximumFractionDigits: 1 });
const list = a => `<ul>${a.map(x => `<li>${lead(x)}</li>`).join('')}</ul>`;
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.8 3.2 6.8 7.3.9-5.4 5 1.4 7.3L12 18.2l-6.5 3.6 1.4-7.3-5.4-5 7.3-.9z" fill="#fff" stroke="#1b2a35" stroke-width="2" stroke-linejoin="round"/></svg>';

const SHORT = [[1e15, 'квадрлн'], [1e12, 'трлн'], [1e9, 'млрд'], [1e6, 'млн']];
const money = n => { const u = SHORT.find(x => n >= x[0]); return u ? (n / u[0]).toLocaleString(loc, { maximumFractionDigits: 3 }) + ' ' + t(u[1]) : num(n); };
const link = id => `<a href="${href(PAGES[id])}">${both(PAGES[id])}</a>`;
const mats = s => s.split(' ').map(x => x.split(':'));
const parts = s => `<div class="chips">${mats(s).map(([id, n]) => `<a href="${href(PAGES[id])}">${icon(PAGES[id])}<span>${both(PAGES[id])}</span>${n ? ` <b>${num(n)}</b>` : ''}</a>`).join('')}</div>`;
const glue = c => String(c).replace(/(\d) (?=тыс|млн|млрд|трлн|\d{3})/g, '$1\u00a0'); // число не отрывается от единицы
const table = (rows, cls) => `<div class="tbl${cls ? ' ' + cls : ''}"><table><thead><tr>${rows[0].map(c => `<th>${dual(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${glue(c)}</td>` : `<th>${dual(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sec = (h, html) => html ? `<h3>${h}</h3>${html}` : '';
const secChips = (h, ids) => sec(h, ids.length ? chips(ids) : '');
const shopOf = s => PAGES[s] ? link(s) : SHOP_ID[s] ? link(SHOP_ID[s]) : s;
const recipes = () => Object.keys(ITEMS).filter(i => ITEMS[i][3]).map(i => `<h4>${link(i)}</h4>${parts(ITEMS[i][3])}`).join('');
/* сворачиваемые плашки (цепочки квестов): что закрыто — запоминаем */
const FOLD_KEY = 'folds';
let foldMem;
const folds = () => foldMem ??= (() => { try { return JSON.parse(mem.get(FOLD_KEY) || '{}'); } catch { return {}; } })();
const foldSave = () => { try { mem.set(FOLD_KEY, JSON.stringify(foldMem)); } catch {} };
const CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const fold = f => `<details class="fold" data-f="${f.id}"${folds()[f.id] === false ? '' : ' open'}><summary>${f.icon && PAGES[f.icon] ? icon(PAGES[f.icon]) : ''}<span>${f.h}</span>${CHEV}</summary><div class="fbody">${blocks(f.body)}</div></details>`;
const foldbar = l => `<div class="fbar"><button type="button" data-fa="0">${l[0]}</button><button type="button" data-fa="1">${l[1]}</button></div>`;
const blocks = a => a.map(x => typeof x === 'string' ? `<p>${x}</p>` : Array.isArray(x) ? list(x) : x.fold ? fold(x.fold) : x.foldbar ? foldbar(x.foldbar) : x.h ? `<h3>${x.h}</h3>` : x.t ? table(x.t, x.c) : x.img ? `<a class="shot" href="${x.img}" target="_blank" rel="noopener"><img src="${x.img}" alt="${x.alt || ''}"></a>` : recipes()).join('');
panel.addEventListener('toggle', e => { const d = e.target; if (d.tagName !== 'DETAILS' || !d.dataset.f) return; folds()[d.dataset.f] = d.open; foldSave(); }, true);

/* обратные ссылки: куда уходит предмет и что продаёт магазин */
const USED = {}, GOODS = {};
const use = (id, s) => { if (s) for (const [m] of mats(s)) (USED[m] ??= []).push(id); };
const sell = (id, s) => { const k = SHOP_ID[s] || s; if (PLACES[k]) (GOODS[k] ??= []).push(id); };
for (const [i, d] of Object.entries(ITEMS)) use(i, d[3]);
for (const [i, d] of Object.entries(WEAR)) { use(i, d[4]); sell(i, d[3]); }
for (const [i, s] of Object.entries(COST)) use(i, s);
for (const [i, d] of Object.entries(PLANTERS)) { use(i, d[7]); sell(i, d[6]); }
for (const X of [TOOLS, BAGS]) for (const [i, d] of Object.entries(X)) sell(i, d[3]);
const growers = id => Object.keys(PLANTERS).filter(k => PLANTERS[k][10].split(' ').includes(id));

const LIKES = { 'Sunflower Seed': 'i-seed', Blueberry: 'i-blueberry', Strawberry: 'i-strawberry', Pineapple: 'i-pineapple' };
const FROM = { common: ['silver-egg', 'basic-egg', 'royal-jelly'], rare: ['silver-egg', 'basic-egg', 'royal-jelly'], epic: ['gold-egg', 'silver-egg', 'royal-jelly'], legendary: ['diamond-egg', 'gold-egg', 'royal-jelly'], mythic: ['mythic-egg', 'diamond-egg', 'gold-egg', 'royal-jelly'] };
const VIEW = {
  bee(p) {
    const [, , rar, col, treat, , , , , , , gift, likes, hates, abs, desc, how] = p.d;
    return `<p>${desc}</p>
      <div class="bonus">${STAR}<div><b>${t('Gifted-бонус улья')}</b>${gift}</div></div>
      <h3>${t('Характеристики')}</h3>
      ${stats([[t('Сбор пыльцы'), '', 's-g'], [t('Конвертация'), '', 's-h'], [t('Энергия'), '', 's-e'], [t('Скорость'), '', 's-s'], [t('Атака'), '', 's-a'], [t('Цвет'), COLORS[col][0]]])}
      <div class="lvl"><label class="r">${t('Уровень')} <input type="range" id="lv" min="1" max="25" value="1"><output id="lo" for="lv">1</output></label><label><input type="checkbox" id="gf"> Gifted</label></div>
      <h3>${t('Способности')}</h3>
      ${abs.length ? `<dl class="ab">${abs.map(a => { const x = ABILITIES[a]; return `<dt>${x[0]}${x[2] ? ` <i>${t(x[2] === 'p' ? 'пассивная' : 'только у gifted')}</i>` : ''}</dt><dd>${x[1]}</dd>`; }).join('')}</dl>` : `<p>${t('Способностей нет.')}</p>`}
      ${treat ? `<h3>${t('Любимое угощение')}</h3>${chips([LIKES[treat]])}<p>${t('Даёт вдвое больше связи.')}</p>` : ''}
      <h3>${t('Любимые поля')}</h3>${chips(likes)}
      ${secChips(t('Нелюбимые поля'), hates)}
      <h3>${t('Как получить')}</h3><p>${how || t('Из яиц и Royal Jelly. Шансы указаны на страницах яиц.')}</p>
      ${how ? '' : chips(FROM[rar])}`;
  },
  field(p) {
    const [, , col, need, nect, size, n, mix, where, drop] = p.d;
    const like = Object.keys(BEES).filter(b => BEES[b][12].includes(p.id)), hate = Object.keys(BEES).filter(b => BEES[b][13].includes(p.id)), mobs = Object.keys(MOBS).filter(m => MOBS[m][5].includes(p.id));
    let plot = '';
    if (mix) {
      const N = 78, seq = []; const c = [Math.round(mix[0] * N), Math.round(mix[1] * N)];
      for (let i = 0; i < N; i++) seq.push(i < c[0] ? 'w' : i < c[0] + c[1] ? 'r' : 'b');
      let s = 11; for (let i = N - 1; i; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [seq[i], seq[j]] = [seq[j], seq[i]]; }
      plot = `<h3>${t('Цвет цветков')}</h3><svg class="plot" viewBox="0 0 264 126" aria-hidden="true">${seq.map((k, i) => `<circle cx="${22 + (i % 13) * 18.3}" cy="${18 + (i / 13 | 0) * 18}" r="6.8" fill="${PLOT[k]}" stroke="#1b2a35" stroke-width="1.4"/>`).join('')}</svg>
        <ul class="key">${[['w', 'белые'], ['r', 'красные'], ['b', 'синие']].map((k, i) => mix[i] ? `<li style="--d:${PLOT[k[0]]}">${t(k[1])} ${num(mix[i] * 100)}%</li>` : '').join('')}</ul>`;
    }
    return `<p>${where}</p>${stats([[t('Нужно пчёл'), need || t('с самого начала')], [t('Цвет поля'), col], [t('Нектар'), NECTARS['n-' + nect.toLowerCase()] ? link('n-' + nect.toLowerCase()) : nect], [t('Размер'), size], [t('Цветков'), n]])}${plot}
      <h3>${t('Что выпадает')}</h3><p>${drop}.</p>
      ${secChips(t('Кто здесь появляется'), mobs)}${secChips(t('Кому нравится'), like)}${secChips(t('Кому не нравится'), hate)}
      ${secChips(t('Плантаторы, которые растут здесь быстрее'), Object.keys(PLANTERS).filter(k => PLANTERS[k][8].includes(p.id)))}`;
  },
  mob(p) {
    const [, , lv, re, hp, fs, wh, d] = p.d, dr = MOB_DROPS[p.id] || {};
    return `<p>${d}</p>${stats([lv && [t('Уровень'), lv], re && [t('Возрождение'), re], hp && [t('Здоровье'), hp]])}
      ${wh ? sec(t('Где найти'), `<p>${wh}.</p>`) : ''}${secChips(t('Поля'), fs)}
      ${sec(t('Советы для боя'), `<p>${t('Если пчела ниже моба на 1 уровень, она попадает в половине случаев, на 2 уровня: в четверти. Gifted Vicious Bee сокращает возрождение большинства мобов на 15%.')}</p>${chips(['vicious-bee', 'bond'])}`)}
      ${dropsHtml(dr)}`;
  },
  bear(p) {
    const [, , need, where, q, rew] = p.d;
    return `<p>${q}</p>${stats([[t('Нужно пчёл'), need || t('с самого начала')]])}${where ? sec(t('Где стоит'), `<p>${where}.</p>${shot(p)}`) : ''}${rew ? sec(t('Награды'), `<p>${rew}.</p>`) : ''}`;
  },
  tool(p) {
    const [, , price, shop, pat, n, time, base, mul, d] = p.d, r2 = { 9: 2, 13: 4, 29: 9, 37: 10, 49: 16 }[n], cells = [];
    if (pat === 'around') for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) cells.push([x, y, x * x + y * y <= r2]);
    return `<p>${d}</p>${stats([[t('Цена, мёд'), price], [t('Где купить'), shopOf(shop)], [t('Сбор с цветка'), base === t('вся') ? t('вся пыльца') : base], [t('Цветков за взмах'), p.id === 'dark-scythe' ? '30–36' : n], [t('Один взмах'), time]])}
      ${mul ? sec(t('Множители'), list(['× на белую пыльцу', '× на красную пыльцу', '× на синюю пыльцу'].map((c, i) => mul[i] > 1 ? t(c).replace('×', '×' + num(mul[i])) : '').filter(Boolean))) : ''}
      ${COST[p.id] ? sec(t('Материалы'), parts(COST[p.id])) : ''}
      ${cells.length ? `<h3>${t('Какие цветы собирает')}</h3><svg class="reach" viewBox="0 0 172 172" role="img" aria-label="${t('Цветков за взмах')}: ${n}">${cells.map(c => `<circle cx="${86 + c[0] * 18}" cy="${86 + c[1] * 18}" r="6.8" fill="${c[2] ? '#ffe45c' : '#4f9d3a'}" ${c[2] ? 'stroke="#1b2a35" stroke-width="1.6"' : ''}/>`).join('')}<circle cx="86" cy="86" r="3.4" fill="#1b2a35"/></svg>` : ''}`;
  },
  bag(p) {
    const [, , price, shop, capa, bon] = p.d, first = price.split(/, (?=\d)/)[0]; // материалы ниже показаны картинками
    return `${stats([[t('Вместимость'), num(capa)], [t('Где купить'), shopOf(shop)], [t('Цена, мёд'), first]])}${COST[p.id] ? sec(t('Материалы'), parts(COST[p.id])) : ''}${bon.length ? sec(t('Бонусы'), list(bon)) : ''}`;
  },
  egg(p) {
    const [, , odds, d, how] = p.d;
    return `<p>${d}</p>${odds ? `<h3>${t('Кто выпадет')}</h3><ul class="odds">${odds.map(o => `<li style="--d:${RARITIES[o[0]].color}"><a href="#/g/r-${o[0]}">${RARITIES[o[0]].ru}</a><span class="bar"><i style="width:${o[1]}%"></i></span><b>${num(o[1])}%</b></li>`).join('')}</ul>` : ''}${sec(t('Где взять'), list(how))}${secChips(t('Кто роняет'), DROPPED_BY[p.en.toLowerCase()] || [])}${secChips(t('Для чего нужно'), USED[p.id] || [])}`;
  },
  wear(p) {
    const [, , price, from, m, text, bon, pas] = p.d, shop = PAGES[from];
    return `<p>${text}</p>${price || shop ? stats([price && [t('Цена, мёд'), money(price)], shop && [t('Где купить'), link(from)]]) : ''}${shop || !from ? '' : sec(t('Где взять'), `<p>${from}.</p>`)}
      ${m ? sec(t('Материалы'), parts(m)) : ''}${bon.length ? sec(t('Бонусы'), list(bon)) : ''}${pas?.length ? sec(t('Пассивные способности'), list([].concat(pas))) : ''}`;
  },
  amulet(p) {
    const [, , text, tiers, notes, ids] = p.d;
    return `<p>${text}</p>${tiers.map(x => `<h3>${dual(x[0])}</h3><p class="need">${x[1]}</p>${list(x[2])}`).join('')}${notes.length ? sec(t('Подробнее'), notes.map(x => `<p>${x}</p>`).join('')) : ''}${secChips(t('Связанные страницы'), ids)}`;
  },
  beequip(p) {
    const [, , lv, col, lim, need, bees, sure, maybe] = p.d; let caustic = 0;
    const rows = s => table([['Бонус', 'Сразу', 'С воском до'].map(t), ...s.split(';').map(x => { const [w, a, b = ''] = x.split('|'), c = b.endsWith('!'); caustic |= c; return [w.startsWith('^') ? `${dual(w.slice(1))} <small>${t('всему улью')}</small>` : w, a || '—', b ? b.replace(/!$/, '') + (c ? '*' : '') : '—']; })]);
    const html = sec(t('Есть всегда'), sure && rows(sure)) + sec(t('Могут выпасть'), maybe && rows(maybe));
    return `${stats([[t('Уровень пчелы'), `${t('от')} ${lv}`], [t('Цвет пчелы'), t({ any: 'любой', red: 'красный', blue: 'синий' }[col])], [t('Сколько в улье'), `${t('до')} ${lim}`]])}
      ${need ? sec(t('Кому подходит'), `<p>${need}.</p>`) : ''}${bees.length ? chips(bees) : ''}${html}${caustic ? `<p class="note">${t('* Появляется только после Caustic Wax.')}</p>` : ''}
      ${secChips(t('Как улучшить'), ['beequips', 'i-soft-wax', 'i-hard-wax', 'i-caustic-wax'])}`;
  },
  item(p) {
    const [, , text, rec, how] = p.d;
    return `<p>${text}</p>${rec ? sec(t('Рецепт для Blender'), parts(rec)) : ''}${how.length ? sec(t('Где взять'), list(how)) : ''}
      ${secChips(t('Какие плантаторы дают'), growers(p.id))}${secChips(t('Для чего нужно'), USED[p.id] || [])}
      ${secChips(t('Кто роняет'), DROPPED_BY[p.en.toLowerCase()] || [])}`;
  },
  planter(p) {
    const [, , h, pol, puff, price, from, m, fast, nect, bonus, notes] = p.d, shop = PAGES[from];
    return `${stats([[t('Растёт'), `${h} ${t('ч')}`], [t('Пыльца'), money(pol)], [t('Шанс гриба'), puff], price && [t('Цена, мёд'), money(price)], shop && [t('Где купить'), link(from)]])}${shop || !from ? '' : sec(t('Где взять'), `<p>${from}.</p>`)}
      ${sec(t('Особенности'), list(notes))}${m ? sec(t('Материалы'), parts(m)) : ''}${secChips(t('Где растёт быстрее'), fast)}${secChips(t('Больше нектара'), nect.map(n => 'n-' + n))}${secChips(t('Бонусные предметы'), bonus ? bonus.split(' ') : [])}`;
  },
  nectar(p) {
    const key = p.id.slice(2), fs = Object.keys(FIELDS).filter(f => FIELDS[f][4].toLowerCase() === key);
    return `<p>${t('Нектар дают плантаторы: вид зависит от поля. Он копится до 24 часов, и чем его больше, тем сильнее бонусы.')}</p><p>${t('Любой нектар также даёт ×1,01–1,05 к мёду за пыльцу.')}</p>${sec(t('Бонусы'), list(p.d[3]))}
      ${sec(t('Как растут бонусы'), `<p>${t('Бонус растёт по формуле: минимум + (максимум − минимум) × (время нектара / 24 часа)^0,7. То есть к концу суток он приближается к максимуму, но первые часы дают больше всего.')}</p>`)}
      ${sec(t('Кто помогает'), `<p>${t('Shy Bee с пассивкой Nectar Lover пьёт нектар вдвое чаще и даёт вдвое больше нектара и роста.')}</p>`)}
      ${sec(t('Где нектара не бывает'), `<p>${t('Нектар нельзя собрать с Ant Field и Hub Field.')}</p>`)}
      ${secChips(t('На каких полях'), fs)}${secChips(t('Плантаторы с прибавкой'), Object.keys(PLANTERS).filter(k => PLANTERS[k][9].includes(key)))}${secChips(t('Готовый флакон'), ['i-vial-' + key])}`;
  },
  place(p) {
    const [, , where, need, price, cd, text, lists, ids] = p.d, facts = [need && [t('Что нужно'), need], price && [t('Цена запуска'), price], cd && [t('Перезарядка'), cd]].filter(Boolean);
    return `<p>${text}</p>${facts.length ? stats(facts) : ''}${where ? sec(t('Где стоит'), `<p>${where}.</p>${shot(p)}`) : ''}${secChips(t('Что продают'), GOODS[p.id] || [])}${lists.map(l => sec(l[0], list(l[1]))).join('')}${secChips(t('Связанные страницы'), ids)}`;
  },
  event(p) { return `${stats(p.d[2])}${blocks(p.d[3])}${secChips(t('Связанные страницы'), p.d[4])}`; },
  guide(p) { return blocks(p.d[2]) + secChips(t('Куда дальше'), p.d[3]); },
  sticker(p) {
    const [, , bonus, gift, , what] = p.d, [, n, thing] = gift.match(/^(\d+) (.+)$/), item = ID_OF[thing], kin = p.group;
    return `${what ? `<p>${what}</p>` : ''}${stats([[t('Бонус в Sticker Stack'), bonus], [t('Предмет за стикер'), `${item ? link(item) : thing}${n > 1 ? `, ${num(n)} ${t('шт.')}` : ''}`]])}
      ${sec(t('Где взять'), `<ul>${stickerWays(p.id).map(w => `<li>${rich(w)}</li>`).join('')}</ul>`)}
      ${secChips(t('Как пользоваться'), ['st-guide', 'p-stack'])}${secChips(kin.ru, kin.items.filter(i => i !== p.id))}${sec(t('Все группы стикеров'), `<p><a href="#/b/stickers">${t('Ветка «Стикеры» на карте')}</a></p>`)}`;
  },
  root(p) { return rich(blocks(p.d[4])) + secChips(t('Связанные страницы'), p.d[5]); },
};
const ID_OF = {}; for (const id in PAGES) if (['item', 'egg', 'planter'].includes(PAGES[id].kind)) ID_OF[PAGES[id].en] ??= id; // предмет по английскому имени
const DROP_ID = {}; // имя предмета в дропе -> страница
for (const id in PAGES) if (!['mob', 'field', 'bear', 'place', 'guide', 'event', 'root'].includes(PAGES[id].kind)) DROP_ID[PAGES[id].en.toLowerCase()] ??= id;
const dropItem = d => { const i = DROP_ID[String(d[1]).toLowerCase()]; return i ? link(i) : (en ? d[1] : d[0]); };
const dropAmt = a => Array.isArray(a) ? (en ? 'in\u00a0' : 'по\u00a0') + a.join(',\u00a0') : a;
const dropRar = d => [d[3] ? STICKER_RARE[d[3]][en ? 1 : 0] : '', d[4] ? t('Beesmas') : ''].filter(Boolean).join(', ');
const dropList = a => a && a.length ? `<ul>${a.map(d => `<li>${dropItem(d)}${d[2] ? ` — ${dropAmt(d[2])}` : ''}${dropRar(d) ? ` <small>(${dropRar(d)})</small>` : ''}</li>`).join('')}</ul>` : '';
const dropsHtml = dr => `${dr.note ? `<p class="note">${dr.note[en ? 1 : 0]}</p>` : ''}${sec(t('Первое убийство'), dropList(dr.first))}${sec(t('Всегда падает'), dropList(dr.sure))}
  ${dr.maybe && dr.maybe.length ? sec(t('Можно получить'), dr.maybe.every(d => !d[2] && !d[3] && !d[4]) ? dropList(dr.maybe) : table([[t('Предмет'), t('Сколько'), t('Редкость')], ...dr.maybe.map(d => [dropItem(d), dropAmt(d[2]) || '—', dropRar(d) || '—'])])) : ''}
  ${dr.hp ? sec(t('Здоровье по уровням'), table([[t('Уровень'), t('Здоровье')], ...dr.hp.map(x => [String(x[0]), num(x[1])])])) : ''}
  ${dr.tips ? sec(t('Стратегия'), `<ul>${dr.tips.map(x => `<li>${x[en ? 1 : 0]}</li>`).join('')}</ul>`) : ''}
  ${dr.steps ? sec(t('Награды за победы'), table([[t('Побед'), t('Награда')], ...dr.steps.map(x => [String(x[0]), dropItem([x[1], x[2], x[3]]) + (x[3] ? ` — ${x[3]}` : '')])])) : ''}
  ${dr.levels ? sec(t('Гарантировано на уровне'), table([[t('Уровень'), t('Награда')], ...dr.levels.map(x => [String(x[0]), dropItem([x[1], x[2], x[3]]) + (x[3] ? ` — ${x[3]}` : '')])])) : ''}
  ${dr.groups ? dr.groups.map(g => `<h4>${g[0]}</h4>${dropList(g[1])}`).join('') : ''}
  ${dr.stingers ? sec(t('Жало за победу'), table([[t('Уровень'), t('Жало'), t('Жало (Gifted)')], ...dr.stingers.map(x => [x[0] + '–' + x[1], String(x[2]), String(x[3])])])) : ''}`;
const rich = s => s.replace(/\[\[([\w-]+)\]\]/g, (m, id) => link(id));
const pic = (id, alt) => SHOTS.includes(id) ? `<a class="shot" href="img/places/${id}.webp" target="_blank" rel="noopener"><img src="img/places/${id}.webp" alt="${alt}"></a>` : '';
const shot = p => {
  const door = pic(p.id + '-in', `${p.name}: ${t('вход')}`);
  return pic(p.id, `${p.name}: ${t('скрин из игры')}`) + (door && `<p class="door">${t('Так выглядит вход:')}</p>${door}`);
};
const ONE = { common: 'Обычная (Common) редкость', rare: 'Редкая (Rare) редкость', epic: 'Эпическая (Epic) редкость', legendary: 'Легендарная (Legendary) редкость', mythic: 'Мифическая (Mythic) редкость', event: 'Ивентовая (Event) пчела' };
const SUB = p => p.kind === 'root' ? [p.name === p.en ? '' : p.en, p.d[2]].filter(Boolean).join('. ') : [p.kind === 'guide' ? p.ru : p.name === p.en ? '' : p.en, p.kind === 'bee' && t(ONE[p.d[2]])].filter(Boolean).join('. ');
function article(p) {
  const g = p.group, b = g.branch, z = b.zone, prev = PAGES[g.items[p.i - 1]], next = PAGES[g.items[p.i + 1]];
  panel.innerHTML = `<div class="top" style="--c:${colorOf(p)}">
      <nav class="crumbs" aria-label="${t('Путь')}"><a href="#/">${t('Дерево')}</a>${z.branches.length > 1 ? `<a href="#/z/${z.id}">${z.ru}</a>` : ''}<a href="#/b/${b.id}">${b.ru}</a>${b.groups.length > 1 ? `<a href="#/g/${g.id}">${g.ru}</a>` : ''}</nav>
      <button class="x" type="button" aria-label="${t('Закрыть статью')}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3 3 15"/></svg></button>
      <div class="id">${icon(p)}<div><h2>${p.name}</h2><p>${SUB(p)}</p></div></div></div>
    <div class="body">${VIEW[p.kind](p)}<div class="next">${prev ? `<a href="${href(prev)}">← ${prev.name}</a>` : ''}${next ? `<a class="fw" href="${href(next)}">${next.name} →</a>` : ''}</div></div>`;
  $('.x', panel).onclick = closePanel;
  panel.querySelectorAll('[data-fa]').forEach(b => b.onclick = () => { // свернуть/развернуть все плашки
    const open = b.dataset.fa === '1', s = folds();
    panel.querySelectorAll('details.fold[data-f]').forEach(d => { d.open = open; s[d.dataset.f] = open; });
    foldSave();
  });
  if (p.kind === 'bee') {
    const lv = $('#lv'), gf = $('#gf'), upd = () => {
      const l = lv.value - 1, q = gf.checked ? 1.5 : 1, [, , , , , , nrg, sp, at, g, h] = p.d, put = (id, v, s = '') => $('#' + id).innerHTML = v + (s && ` <small>${s}</small>`);
      const per = n => t('за % с').replace('%', num(n));
      $('#lo').value = lv.value;
      put('s-g', num(g[0] * (1 + .05 * l) * q), per(g[1])); put('s-h', num(h[0] * (1 + .1 * l) * q), per(h[1]));
      put('s-e', nrg === '∞' ? t('не спит') : num(nrg * (1 + .05 * l))); put('s-s', num(sp * (1 + .03 * l))); put('s-a', num(at * q));
    };
    lv.oninput = gf.onchange = upd; upd();
  }
}
const closePanel = () => { const id = location.hash.split('/')[2], p = PAGES[id]; location.hash = p ? '#/g/' + p.group.id : '#/'; };
const leafCam = p => { const v = view(), k = wideP() ? Math.min(1.7, Math.max(1.25, cam.k)) : 1.1; return { k, x: p.x - (v.x + v.w / 2 - innerWidth / 2) / k, y: p.y - (v.y + v.h / 2 - innerHeight / 2) / k }; };

/* ---------- адреса ---------- */
const SITE = t('Пчелиное дерево');
const cellOf = p => world.querySelector(`[data-id="${p.id}"]`);
function route(first) {
  const [, kind, id] = location.hash.split('/'), p = PAGES[id], spot = { g: GROUPS, b: BRANCH, z: ZONE }[kind]?.[id];
  tip.classList.remove('show');
  document.body.classList.toggle('read', !!p);
  document.body.classList.toggle('home', !(p || spot));
  world.querySelectorAll('.on').forEach(e => { e.classList.remove('on'); e.removeAttribute('aria-current'); });
  const now = first === true;
  if (p && p.kind === kind) {
    const was = !panel.hidden; article(p); panel.hidden = false; panel.scrollTop = 0;
    if (!was) { panel.style.animation = 'none'; panel.offsetWidth; panel.style.animation = ''; }
    const l = cellOf(p); l.classList.add('on'); l.setAttribute('aria-current', 'page');
    document.title = `${p.name}: ${SITE}`; if (!now) panel.focus({ preventScroll: true });
    return fly(leafCam(p), now);
  }
  const back = !panel.hidden && document.activeElement && panel.contains(document.activeElement);
  panel.hidden = true; if (back) tree.focus?.();
  if (spot) {
    const all = kind === 'g' ? ALL.flatMap(b => b.groups) : kind === 'b' ? ALL : AREAS, i = all.indexOf(spot), to = q => q && [`#/${kind}/${q.id}`, q.ru];
    document.title = `${spot.ru}: ${SITE}`;
    return fly(fit(spot.box, kind === 'g' && wideP() ? 1.75 : 1.5), now);
  }
  document.title = t('Пчелиное дерево: вики по Bee Swarm Simulator');
  fly(fit(box), now);
}
addEventListener('hashchange', route);
let rs, wasTall;
addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const tall = innerWidth / innerHeight < .85; if (tall !== wasTall) { build(); wasTall = tall; } route(true); if (tour.open) { syncGuide(); lesson(); } }, 120); });

/* ---------- поиск ---------- */
const dlg = $('#search'), q = $('#q'), res = $('#results');
const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[’']/g, '');
const INDEX = Object.values(PAGES).map(p => ({ p, a: norm(p.en), b: norm(p.ru + (ALIAS[p.id] ? ' ' + ALIAS[p.id] : '')), c: norm((p.kind === 'bee' ? p.d[14].map(a => ABILITIES[a][0]).join(' ') + ' ' : '') + p.group.ru + ' ' + p.group.branch.ru + ' ' + p.group.branch.zone.ru + ' ' + (p.group.branch.alias || '')) }));
const chip = (p, cur) => { const sub = p.kind === 'guide' ? t('Гайд') : p.name === p.en ? '' : p.en; return `<a href="${href(p)}"${cur ? ' class="cur"' : ''}>${icon(p)}<span>${p.name}${sub ? `<small>${sub}</small>` : ''}</span></a>`; };
function search() {
  const s = norm(q.value.trim());
  if (!s) { res.innerHTML = ALL.filter(b => b.groups[0].items.length).map(b => `<h3>${b.ru}</h3><div class="chips">${b.groups.flatMap(g => g.items).map(i => chip(PAGES[i])).join('')}</div>`).join(''); return; }
  const hit = INDEX.map(x => ({ p: x.p, r: x.a.startsWith(s) || x.b.startsWith(s) ? 0 : x.a.includes(s) || x.b.includes(s) ? 1 : x.c.includes(s) ? 2 : 9 })).filter(x => x.r < 9).sort((a, b) => a.r - b.r);
  res.innerHTML = hit.length ? `<h3>${t('Нашлось')}: ${hit.length}</h3><div class="chips">${hit.map((x, i) => chip(x.p, !i)).join('')}</div>` : `<p class="none">${t('Ничего не нашлось. Попробуй английское название из игры или часть слова.')}</p>`;
  res.scrollTop = 0;
}
function openSearch() { q.value = ''; search(); dlg.showModal(); q.focus(); }
$('#search-btn').onclick = openSearch;
q.oninput = search;
q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const a = $('.cur', res); if (a) a.click(); } };
res.onclick = e => { const a = e.target.closest('a'); if (a) { dlg.close(); if (a.getAttribute('href') === location.hash) route(); } };
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };

/* ---------- переключатели ---------- */
const press = () => document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
  if (b.dataset.lang === LANG) return;
  mem.set('lang', b.dataset.lang); mem.set('back', JSON.stringify(cam)); location.reload(); // адрес страницы остаётся прежним
});

/* ---------- обучение ---------- */
const tour = $('#tour'), card = $('#card'), hole = $('#hole'), guide = $('#guide');
const LESSON = [
  { h: 'Привет! Это Пчелиное дерево', p: 'Здесь собрано всё по Bee Swarm Simulator, и каждая тема растёт в своём углу дерева. Покажу, где что искать. Это займёт минуту.' },
  { zone: 'start', h: 'Новичку', p: 'Первый раз в игре? Начни отсюда: первые шаги, ворота, промокоды, крафт и обмен.' },
  { zone: 'bees-all', h: 'Жёлтый угол: пчёлы', p: 'Все 46 пчёл по редкостям: способности, любимые поля и бонусы. Рядом яйца, из которых они вылупляются.' },
  { zone: 'beings', h: 'Макушка: мобы и медведи', p: 'Мобы и боссы: где живут, сколько у них здоровья и когда возвращаются. Медведи дают квесты.' },
  { zone: 'world', h: 'Бирюзовый угол: локации', p: 'Поля, магазины, машины и события. На каждой странице написано, где это и что нужно для входа.' },
  { zone: 'outfit', h: 'Оранжевый угол: снаряжение', p: 'Инструменты, рюкзаки, маски, амулеты и экипировка пчёл: цены, материалы и бонусы.' },
  { zone: 'stuff', h: 'Розовый угол: предметы', p: 'Угощения, крафт, билеты и плантаторы. Видно, где взять предмет и на что он пойдёт.' },
  { roots: 1, h: 'Под землёй: корни', p: 'Внизу стикеры, механики, обновления, хелпер-акки и корень Beesmas. Там же растут гайды на красный, белый и синий улей. Сюда ведёт кнопка «Корни».' },
  { leaf: 'tadpole-bee', h: 'Сота это страница', p: 'Нажми на соту, и откроется статья. Дерево можно тянуть и приближать, а табличка сразу переносит к своей ветке.' },
  { el: '#search-btn', h: 'Поиск', p: 'Знаешь, что ищешь? Пиши название на русском или английском.' },
  { el: '#modes', h: 'Язык', p: 'Кнопка «Рус / Англ» переключает язык сайта: русский или английский.' },
  { el: '#tour-btn', h: 'Готово!', p: 'Захочешь повторить обучение, нажми эту кнопку. А теперь можно открыть первый гайд.' },
];
let step = 0;
function lesson() {
  const s = LESSON[step], last = step === LESSON.length - 1, W = innerWidth, H = innerHeight;
  const to = s.leaf ? { ...leafCam(PAGES[s.leaf]), k: 1.4 } : fit(s.roots ? ZONE.roots.box : box);
  if (s.leaf) { to.x = PAGES[s.leaf].x; to.y = PAGES[s.leaf].y + (wideP() ? 0 : 90); }
  fly(to, true);
  const scr = (x, y) => [(x - cam.x) * cam.k + W / 2, (y - cam.y) * cam.k + H / 2];
  let r = null; // что подсвечено, в пикселях экрана
  if (s.zone) { const b = ZONE[s.zone].box, a = scr(b.x0, b.y0), c = scr(b.x1, b.y1); r = { l: a[0], t: a[1], r: c[0], b: c[1] }; }
  if (s.roots) { const b = ROOTS[0].box, a = scr(b.x0, 70), c = scr(b.x1, b.y1); r = { l: a[0], t: a[1], r: c[0], b: c[1] }; }
  if (s.leaf) { const c = scr(PAGES[s.leaf].x, PAGES[s.leaf].y), d = 62 * cam.k; r = { l: c[0] - d, t: c[1] - d, r: c[0] + d, b: c[1] + d }; }
  if (s.el) { const q = $(s.el).getBoundingClientRect(); r = { l: q.left - 7, t: q.top - 7, r: q.right + 7, b: q.bottom + 7 }; }
  const plates = s.zone ? [s.zone, ...ZONE[s.zone].branches].map(id => { const e = world.querySelector(`[data-go$="/${id}"] rect`); if (!e) return ''; const q = e.getBoundingClientRect(); return `<rect x="${q.left - 1}" y="${q.top - 1}" width="${q.width + 2}" height="${q.height + 2}" rx="7"/>`; }).join('') : '';
  hole.innerHTML = s.zone ? `<g transform="${world.getAttribute('transform')}">${world.querySelector(`[data-crown="${s.zone}"]`).innerHTML.replace(/fill="[^"]*"|opacity="[^"]*"/g, '')}</g>${plates}`
    : s.leaf ? `<path d="${hex((r.l + r.r) / 2, (r.t + r.b) / 2, 60 * cam.k)}"/>` : r ? `<rect x="${r.l}" y="${r.t}" width="${r.r - r.l}" height="${r.b - r.t}" rx="16"/>` : '';
  hole.style.animation = 'none'; hole.getBoundingClientRect(); hole.style.animation = '';
  $('#card h2').textContent = t(s.h); $('#card p').textContent = t(s.p);
  $('#t-count').textContent = `${step + 1} / ${LESSON.length}`;
  $('#t-back').hidden = !step; $('#t-skip').hidden = last; $('#t-guide').hidden = !last;
  $('#t-next').textContent = t(last ? 'Смотреть дерево' : step ? 'Дальше' : 'Поехали');
  // карточка встаёт туда, где больше свободного места, и не закрывает подсвеченное
  const w = card.offsetWidth, h = card.offsetHeight, g = 16, fitX = x => Math.min(W - w - 12, Math.max(12, x)), fitY = y => Math.min(H - h - 12, Math.max(12, y));
  let x = (W - w) / 2, y = (H - h) / 2;
  if (r) {
    const mx = (r.l + r.r) / 2, my = (r.t + r.b) / 2;
    const spots = [[r.r + g, fitY(my - h / 2), W - r.r - w - g], [r.l - w - g, fitY(my - h / 2), r.l - w - g], [fitX(mx - w / 2), r.b + g, H - r.b - h - g], [fitX(mx - w / 2), r.t - h - g, r.t - h - g]].sort((a, b) => b[2] - a[2]);
    [x, y] = spots[0]; x = fitX(x); y = fitY(y);
  }
  card.style.transform = `translate(${x.toFixed()}px,${y.toFixed()}px)`;
  // мишка-гид: на компьютере стоит сбоку от карточки, на телефоне — в её нижнем ряду между «Назад» и «Дальше»; на каждом шаге меняет позу
  if (wideP()) {
    const gw = guide.offsetWidth, gh = guide.offsetHeight;
    let gx = x - gw - 14, gy = y + h - gh;
    if (gx < 8) gx = x + w + 14;
    if (gx + gw > W - 8) { gx = Math.max(8, x + w / 2 - gw / 2); gy = y + h + 10; }
    guide.style.transform = `translate(${gx.toFixed()}px,${Math.max(8, gy).toFixed()}px)`;
  } else guide.style.transform = '';
  guide.dataset.pose = step % 4;
  guide.classList.remove('pop'); void guide.offsetWidth; guide.classList.add('pop');
  $('#t-next').focus({ preventScroll: true });
}
const syncGuide = () => { // на телефоне мишка стоит внутри карточки, на компьютере — рядом с ней
  const row = $('.t-row');
  if (wideP()) { if (guide.parentElement !== tour) tour.insertBefore(guide, card); }
  else if (guide.parentElement !== row) { guide.style.transform = ''; row.insertBefore(guide, $('#t-guide')); }
};
function startTour() {
  step = 0;
  if (location.hash && location.hash !== '#/') { history.replaceState(null, '', '#/'); route(true); }
  world.classList.remove('grow'); document.body.classList.add('touring'); tour.showModal(); syncGuide(); lesson();
}
const go = d => { step += d; step >= LESSON.length ? tour.close() : lesson(); };
$('#t-next').onclick = () => go(1); $('#t-back').onclick = () => go(-1);
$('#t-skip').onclick = () => tour.close();
$('#t-guide').onclick = () => { tour.close(); location.hash = '#/guide/start'; };
tour.onclose = () => { document.body.classList.remove('touring'); mem.set('tour', 'done'); fly(fit(box)); $('#tour-btn').focus({ preventScroll: true }); };
tour.onkeydown = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft' && step) go(-1); };
$('#tour-btn').onclick = startTour;

/* ---------- старт ---------- */
wasTall = innerWidth / innerHeight < .85;
build(); press(); route(true);
const back = mem.get('back'), home = !location.hash || location.hash === '#/'; mem.set('back', '');
if (back) { cam = clamp(JSON.parse(back)); draw(); } // вернулись после смены языка: то же место на дереве
else if (home) { world.classList.add('grow'); setTimeout(() => world.classList.remove('grow'), 2600); }
if (home && !mem.get('tour')) setTimeout(() => { if (!dlg.open && !tour.open && (!location.hash || location.hash === '#/')) startTour(); }, back ? 200 : 1500);
