/* Рисует корни под деревом: землю, корни, купы и пустые соты гайдов. Зовёт build() из app.js, оттуда же pack, taper, hex, leafSvg.
   Места: nodes = таблички, groups = [x, y, размер, откуда идёт корень к купе]: точка [x, y]; 'axis' = точка над купей на центральном корне (телефон);
   ['cell', id] = из листа-страницы (например, из даты в «Обновлениях»), null = корня нет. along = { группа: [номер ветви, t от, t до, размер] }: соты группы лежат по одной вдоль этой ветви (видны промежутки корня).
   hives = x трёх ульев, rows = y четырёх ступеней, step = x подписей ступеней, limbs = [кривая, толщина в начале, в конце],
   hairs = [номер ветви, доля пути, dx, dy] боковые корешки, box = [x0, x1, y0, y1] всего вида корней, soil = y границ слоёв земли. */
const ROOT_LAY = {
  wide: {
    nodes: { 'hive-guides': [0, 215], stickers: [-1720, 385], mechanics: [1640, 385], helpers: [2320, 830], beesmas: [3140, 1200] },
    groups: { // четыре яруса слева: скины и ваучеры, пчёлы и звери, вещи и природа, инструменты и украшения
      'sk-how': [-1400, 560, 1, [-1400, 322]], 'sk-hive': [-1980, 700, 1, [-1980, 424]], 'sk-cub': [-2500, 700, 1, [-2500, 440]], 'sk-vouch': [-2960, 640, 1, [-2960, 453]], 'sk-stamp': [-3440, 700, .95, [-3440, 478]], 'sk-staff': [-3900, 600, 1, [-3900, 503]],
      'sk-bee': [-1500, 1200, .9, [-1762, 1000]], 'sk-bear': [-2000, 1220, .9, [-1766, 1000]], 'sk-mob': [-2430, 1180, .9, [-2310, 1050]], 'sk-animal': [-2760, 1230, .9, [-2950, 1100]], 'sk-sign': [-3250, 1200, .9, [-2975, 1080]],
      'sk-thing': [-1640, 1760, .9, [-1770, 1560]], 'sk-nature': [-2300, 1750, .9, [-2310, 1560]], 'sk-leaf': [-2760, 1780, .9, [-2940, 1600]], 'sk-fungus': [-3160, 1760, .9, [-2975, 1600]], 'sk-game': [-3520, 1750, .9, [-3700, 1620]],
      'sk-tool': [-1500, 2300, .9, [-1765, 2120]], 'sk-mas': [-1960, 2320, .9, [-1770, 2120]], 'sk-art': [-2460, 2300, .9, [-2310, 2150]], 'sk-deco': [-2990, 2300, .9, [-2975, 2120]], 'sk-star': [-3500, 2300, 1, [-3700, 2150]],
      'mx-new': [1440, 860, 1.4], 'mx-base': [620, 1420, 1.1], 'alt-all': [2740, 1230, 1.4], 'bm-all': [3140, 1520, 1.2, ['cell', 'up-2612']] }, // корень Beesmas растёт вниз из ячейки с датой
    along: { 'mx-log': [9, .2, .8, 1.1] },
    more: [1960, 1300, 1.3], hives: { 'hg-red': -660, 'hg-white': 0, 'hg-blue': 660 }, sign: 365, rows: [540, 820, 1100, 1380], step: -810, end: 2600,
    box: [-4150, 3450, -40, 2600], soil: [50, 680, 1200, 1800],
    limbs: [[[-20, 165, -850, 150, -1720, 385], 170, 84], [[20, 165, 850, 150, 1640, 385], 170, 84], [[1640, 385, 2150, 450, 2320, 850], 70, 56], [[2320, 830, 2600, 780, 3090, 860], 34, 6],
      [[-1720, 385, -2900, 440, -3980, 510], 70, 10], [[-1760, 392, -1780, 1300, -1760, 2250], 46, 12], [[-2300, 436, -2320, 1400, -2300, 2450], 44, 12], [[-2960, 452, -2990, 1300, -2960, 2450], 44, 12], [[-3700, 492, -3720, 1300, -3700, 2100], 36, 8], [[1640, 385, 2500, 440, 3350, 600], 70, 10]], // последний: корень идёт дальше купы «Обновления»
    hairs: [[0, .22, -120, 140], [0, .42, -160, 170], [0, .6, -120, 190], [0, .78, -190, 130], [1, .24, 120, 130], [1, .44, 170, 170], [1, .66, 110, 200], [4, .14, 60, 110], [4, .56, -70, 90], [5, .6, 70, 110], [6, .5, 80, 120], [7, .4, -90, 120], [9, .82, -70, 100]],
  },
  tall: { // телефон: три колонки, средняя сидит на центральном корне
    nodes: { 'hive-guides': [0, 205], stickers: [0, 2130], mechanics: [0, 6650], helpers: [0, 7360], beesmas: [1000, 7440] },
    groups: {
      'sk-how': [-760, 2708, .8, 'axis'], 'sk-hive': [0, 2708, .8, null], 'sk-cub': [760, 2708, .8, 'axis'],
      'sk-vouch': [-760, 3125, .8, 'axis'], 'sk-stamp': [0, 3125, .8, null], 'sk-staff': [760, 3125, .8, 'axis'],
      'sk-bee': [-760, 3651, .8, 'axis'], 'sk-bear': [0, 3651, .8, null], 'sk-mob': [760, 3651, .8, 'axis'],
      'sk-animal': [-760, 4331, .8, 'axis'], 'sk-sign': [0, 4331, .8, null], 'sk-thing': [760, 4331, .8, 'axis'],
      'sk-nature': [-760, 5050, .8, 'axis'], 'sk-leaf': [0, 5050, .8, null], 'sk-fungus': [760, 5050, .8, 'axis'],
      'sk-game': [-760, 5614, .8, 'axis'], 'sk-tool': [0, 5614, .8, null], 'sk-mas': [760, 5614, .8, 'axis'],
      'sk-art': [-760, 6140, .8, 'axis'], 'sk-deco': [0, 6140, .8, null], 'sk-star': [760, 6140, .8, 'axis'],
      'mx-new': [-590, 7010, 1.4], 'mx-base': [590, 7420, 1.1], 'alt-all': [-560, 7740, 1.4], 'bm-all': [1000, 7760, 1, ['cell', 'up-2612']] },
    along: { 'mx-log': [7, .3, .95, 1] },
    more: [590, 7890, 1.3], hives: { 'hg-red': -800, 'hg-white': -90, 'hg-blue': 620 }, sign: 430, rows: [720, 1070, 1420, 1770], step: null, end: 8020,
    box: [-1300, 1300, -260, 8100], soil: [50, 1000, 2300, 4200],
    limbs: [[[-20, 165, -1130, 150, -1080, 1000], 130, 90], [[-1080, 1000, -1060, 2050, -60, 2130], 90, 74], [[20, 165, 1160, 150, 1200, 1100], 130, 100], [[1200, 1100, 1230, 4000, 1220, 6200], 100, 84], [[1220, 6200, 1100, 6500, 60, 6650], 84, 70],
      [[0, 2130, 0, 4400, 0, 6650], 74, 40], [[0, 6650, 60, 7000, 0, 7360], 66, 56], [[0, 6650, 650, 6820, 1200, 7250], 56, 10]],
    hairs: [[0, .7, -70, 190], [1, .35, 150, 160], [3, .3, 60, 190], [3, .6, -130, 190], [5, .4, -170, 130], [5, .7, 120, 160], [6, .4, 130, 190], [7, .8, -60, 100]],
  },
};
function drawRoots(tall, n) {
  const G = ROOT_LAY[tall ? 'tall' : 'wide'], bark = '#8a5629', SOIL = ['#64412a', '#553522', '#46291a', '#382013'];
  let limbs = '', backs = '', cells = '', names = '', signs = '';
  const limb = (p, a, b, c = bark) => { limbs += `<path d="${taper(p, a, b, 60)}" fill="${c}"/>`; };
  const sign = (id, x, y, s, fill, kind, big, soon) => { const w = s.length * (big ? 20.5 : 19.5) + (big ? 60 : 44), h = big ? 32 : 28; signs += `<g class="sign ${big ? 'zs' : 'rs'}${soon ? ' locked' : ''}" role="link" tabindex="0" ${soon ? `data-soon="${soon}"` : `data-go="#/${kind}/${id}"`} transform="translate(${x} ${y})" aria-label="${s}"><g class="sg"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h * 2}" rx="12" style="fill:${fill}"/><text>${s}</text></g></g>`; };
  const clump = (gx, gy, s, name, go, c, count, cell) => { // купа сот; cell(i, x, y) рисует одну
    const spots = pack(count, tall), b = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 }; let back = '', top = 1e9, front = '';
    spots.forEach((p, i) => {
      const x = p.x * s, y = p.y * s; back += `<path d="${hex(x, y, 62 * s)}" fill="${c}"/>`; front += cell(i, x, y); top = Math.min(top, p.y);
      b.x0 = Math.min(b.x0, gx + x - 66 * s); b.x1 = Math.max(b.x1, gx + x + 66 * s); b.y0 = Math.min(b.y0, gy + y - 115 * s); b.y1 = Math.max(b.y1, gy + y + 70 * s);
    });
    b.x0 = Math.min(b.x0, gx - name.length * 16); b.x1 = Math.max(b.x1, gx + name.length * 16); // название бывает шире купы
    const wrap = h => `<g transform="translate(${gx} ${gy})"><g class="clump" style="--i:${n}">${h}</g></g>`;
    backs += wrap(back); cells += wrap(front); n++;
    names += `<text class="gl" ${go ? `data-go="${go}"` : ''} x="${gx}" y="${(gy + (top - 68) * s).toFixed()}">${name}</text>`;
    return b;
  };

  const row = (pts, s, name, go, cell) => { // соты по одной вдоль корня, между ними виден корень
    let front = ''; const b = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 };
    pts.forEach((pt, i) => { front += cell(i, pt[0], pt[1]); b.x0 = Math.min(b.x0, pt[0] - 66 * s); b.x1 = Math.max(b.x1, pt[0] + 66 * s); b.y0 = Math.min(b.y0, pt[1] - 115 * s); b.y1 = Math.max(b.y1, pt[1] + 70 * s); });
    const xs = pts.map(p => p[0]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, top = Math.min(...pts.map(p => p[1]));
    b.x0 = Math.min(b.x0, mx - name.length * 16); b.x1 = Math.max(b.x1, mx + name.length * 16);
    cells += `<g class="clump" style="--i:${n}">${front}</g>`; n++;
    names += `<text class="gl" ${go ? `data-go="${go}"` : ''} x="${mx.toFixed()}" y="${(top - 68 * s).toFixed()}">${name}</text>`;
    return b;
  };

  for (const l of G.limbs) limb(...l);
  for (const [i, u, dx, dy] of G.hairs) { const [x, y] = at(G.limbs[i][0], u); limb([x, y + 18, x + dx * .7, y + 18 + dy * .25, x + dx, y + 18 + dy], 26, 3); }

  /* гайды: ствол уходит вниз тремя корнями-силуэтами, статьи ещё пишутся */
  const SIL = { ring: '#6e4b30', cell: '#2b1710', root: '#4a2a18', root2: '#5a3620', sign: '#4e2e1b' }; // тёмный силуэт
  const hives = ROOTS[0], [hx, hy] = G.nodes[hives.id], last = G.rows[3] + 90;
  limb([0, 40, 0, 120, hx, hy + 40], tall ? 150 : 200, 150);
  for (const g of hives.groups) {
    const x = G.hives[g.id], p = [hx, hy, x * 1.12, hy + (tall ? 60 : -60), x, last];
    limb(p, 100, 34, SIL.root); limb(p, 72, 18, SIL.root2);
    for (const [dx, dy] of [[-75, 165], [85, 155], [5, 185]]) limb([x, last - 50, x + dx * .6, last + 40, x + dx, last - 50 + dy], 26, 3, SIL.root2);
    for (const y of G.rows) {
      backs += `<path d="${hex(x, y, 116)}" fill="${SIL.ring}"/>`; cells += `<path class="empty lock" data-soon="${g.id}" d="${hex(x, y, 92)}" fill="${SIL.cell}"/>`;
      for (const [dx, dy] of [[168, -42], [263, -42], [215, 42]]) { backs += `<path d="${hex(x + dx, y + dy, 62)}" fill="${SIL.ring}"/>`; cells += `<path class="empty lock" data-soon="${g.id}" d="${hex(x + dx, y + dy, 45)}" fill="${SIL.cell}"/>`; }
    }
    sign(g.id, x, G.sign, tall ? g.ru.split(' ')[0] : g.ru, SIL.sign, 'g', false, g.id);
    g.box = { x0: x - 150, x1: x + 350, y0: G.sign - 70, y1: last + 60 };
  }
  hives.steps.forEach((s, i) => { names += tall ? `<text class="step dim" x="-20" y="${G.rows[i] - 132}" style="font-size:56px">${s}</text>` : `<text class="step dim" x="${G.step}" y="${G.rows[i] + 14}" text-anchor="end">${s}</text>`; });
  hives.box = { x0: Math.min(...hives.groups.map(g => g.box.x0)) - (tall ? 0 : 300), x1: Math.max(...hives.groups.map(g => g.box.x1)), y0: hy - 90, y1: last + 60 };

  /* стикеры, механики, хелперы */
  for (const b of ROOTS.slice(1)) {
    const [nx, ny] = G.nodes[b.id];
    b.box = { x0: nx - 200, x1: nx + 200, y0: ny - 60, y1: ny + 60 };
    for (const g of b.groups) {
      const ids = g.items, al = G.along && G.along[g.id];
      if (al) { // соты по одной вдоль ветви, по порядку от дерева
        const [li, t0, t1, s] = al, pts = ids.map((_, i) => at(G.limbs[li][0], t0 + (t1 - t0) * (ids.length > 1 ? i / (ids.length - 1) : .5)));
        g.box = row(pts, s, g.ru, '#/g/' + g.id, (i, x, y) => { const p = PAGES[ids[i]]; p.x = x; p.y = y; return leafSvg(p, x, y, s); });
      } else {
      const [gx, gy, s, from] = G.groups[g.id], f = from === 'axis' ? [0, gy - 130] : from === null ? null : from?.[0] === 'cell' ? [PAGES[from[1]].x, PAGES[from[1]].y] : from || [nx, ny];
      if (f) limb([f[0], f[1], (f[0] + gx) / 2 + (gx < f[0] ? -40 : 40), (f[1] + gy) / 2 + 20, gx, gy], 44, 14);
      g.box = clump(gx, gy, s, g.ru, '#/g/' + g.id, b.c[1], ids.length, (i, x, y) => { const p = PAGES[ids[i]]; p.x = gx + x; p.y = gy + y; return leafSvg(p, x, y, s); });
      }
      for (const k of ['x0', 'y0']) b.box[k] = Math.min(b.box[k], g.box[k]); for (const k of ['x1', 'y1']) b.box[k] = Math.max(b.box[k], g.box[k]);
    }
    sign(b.id, nx, ny, b.ru, b.c[0], 'b', true);
  }
  sign(hives.id, hx, hy, hives.ru, hives.c[0], 'b', true);
  const [mx, my, ms] = G.more, [ax, ay] = G.nodes.helpers;
  limb([ax, ay, (ax + mx) / 2, (ay + my) / 2 + 40, mx, my], 46, 16);
  clump(mx, my, ms, en ? 'Something else' : 'Ещё что-то', '', '#5d4634', 3, (i, x, y) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${ms})"><path class="empty dash" d="${hex(0, 0, 45)}"/><path d="M-13 0H13M0 -13V13" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`);

  const [X0, X1, Y0, Y1] = G.box;
  ROOT_ZONE.box = { x0: X0, x1: X1, y0: Y0, y1: Y1 };
  const soil = G.soil.map((y, i) => `<rect x="-9000" y="${y}" width="18000" height="${(G.soil[i + 1] ?? 9000) - y + 2}" fill="${SOIL[i]}"/>`).join('');
  let turf = '<rect x="-9000" y="-2" width="18000" height="64" fill="#4f9d3a"/><g fill="#4f9d3a">';
  for (let i = 0, x = X0 - 150; x < X1 + 150; i++, x += 44) { const h = 16 + (i * 53) % 22; turf += `<path d="M${x + (i * 37) % 29} 2l9 -${h}l9 ${h}z"/>`; }
  for (let i = 0; i < 9; i++) { const x = -125 + i * 28, h = 26 + (i * 29) % 22; turf += `<path d="M${x} 2l10 -${h}l10 ${h}z"/>`; } // трава у самого ствола
  return { html: `<g class="roots">${soil}${limbs}${turf}</g></g>${backs}${cells}<g class="under">${names}</g>${signs}`, x0: X0, x1: X1, y1: Y1 };
}
