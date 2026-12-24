/* Рисует корни под деревом: землю, корни, купы и пустые соты гайдов. Зовёт build() из app.js, оттуда же pack, taper, hex, leafSvg.
   Места: nodes = таблички, groups = [x, y, размер] куп, hives = x трёх ульев, rows = y четырёх ступеней, limbs = [кривая, толщина в начале, в конце]. */
const ROOT_LAY = {
  wide: {
    nodes: { 'hive-guides': [0, 215], stickers: [-1720, 385], mechanics: [1640, 385], helpers: [2320, 830] },
    groups: { 'sk-hive': [-2600, 510, 1.12], 'sk-stamp': [-2030, 800, 1.05], 'sk-cub': [-2680, 980, 1.12], 'sk-vouch': [-1400, 800, 1.12], 'sk-rest': [-1880, 1330, 1.05], 'sk-star': [-2560, 1410, 1.12], 'mx-new': [1440, 860, 1.4], 'mx-log': [2560, 440, 1.25], 'alt-all': [2740, 1230, 1.4] },
    more: [1960, 1300, 1.3], hives: { 'hg-red': -660, 'hg-white': 0, 'hg-blue': 660 }, sign: 365, rows: [540, 820, 1100, 1380], step: -810, soil: [50, 680, 960, 1240], end: 1570, side: 3080,
    limbs: [[[-20, 165, -850, 150, -1720, 385], 170, 84], [[20, 165, 850, 150, 1640, 385], 170, 84], [[1640, 385, 2150, 450, 2320, 850], 70, 56], [[-1720, 385, -2250, 450, -3080, 630], 70, 8], [[2320, 830, 2600, 780, 3090, 860], 34, 6]],
    hairs: [[0, .22, -120, 140], [0, .42, -160, 170], [0, .6, -120, 190], [0, .78, -190, 130], [1, .24, 120, 130], [1, .44, 170, 170], [1, .66, 110, 200]],
  },
  tall: {
    nodes: { 'hive-guides': [0, 205], stickers: [0, 2130], mechanics: [0, 4030], helpers: [0, 4740] },
    groups: { 'sk-hive': [-590, 2570, 1.12], 'sk-cub': [590, 2570, 1.12], 'sk-stamp': [-590, 3150, 1.05], 'sk-star': [590, 3120, 1.12], 'sk-rest': [-590, 3720, 1.05], 'sk-vouch': [590, 3680, 1.25], 'mx-new': [-590, 4390, 1.4], 'mx-log': [590, 4390, 1.3], 'alt-all': [-560, 5120, 1.4] },
    more: [590, 5120, 1.3], hives: { 'hg-red': -800, 'hg-white': -90, 'hg-blue': 620 }, sign: 430, rows: [720, 1070, 1420, 1770], step: null, soil: [50, 1000, 2050, 3900], end: 5400, side: 1170,
    limbs: [[[-20, 165, -1130, 150, -1080, 1000], 130, 90], [[-1080, 1000, -1060, 2050, -60, 2130], 90, 74], [[20, 165, 1160, 150, 1110, 1100], 130, 100], [[1110, 1100, 1140, 2500, 1100, 3300], 100, 84], [[1100, 3300, 1100, 3980, 60, 4030], 84, 70], [[0, 4030, 60, 4400, 0, 4740], 66, 56]],
    hairs: [[0, .7, -70, 190], [1, .35, 150, 160], [2, .7, 60, 190], [3, .4, -130, 190], [4, .4, -170, 130]],
  },
};
function drawRoots(tall, n) {
  const G = ROOT_LAY[tall ? 'tall' : 'wide'], bark = '#8a5629', SOIL = ['#64412a', '#553522', '#46291a', '#382013'];
  let limbs = '', backs = '', cells = '', names = '', signs = '';
  const limb = (p, a, b, c = bark) => { limbs += `<path d="${taper(p, a, b, 60)}" fill="${c}"/>`; };
  const sign = (id, x, y, s, fill, kind, big) => { const w = s.length * (big ? 20.5 : 19.5) + (big ? 60 : 44), h = big ? 32 : 28; signs += `<g class="sign ${big ? 'zs' : 'rs'}" role="link" tabindex="0" data-go="#/${kind}/${id}" transform="translate(${x} ${y})" aria-label="${s}"><g class="sg"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h * 2}" rx="12" style="fill:${fill}"/><text>${s}</text></g></g>`; };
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

  for (const l of G.limbs) limb(...l);
  for (const [i, u, dx, dy] of G.hairs) { const [x, y] = at(G.limbs[i][0], u); limb([x, y + 18, x + dx * .7, y + 18 + dy * .25, x + dx, y + 18 + dy], 26, 3); }

  /* гайды: ствол уходит вниз тремя цветными корнями, соты пока пустые */
  const hives = ROOTS[0], [hx, hy] = G.nodes[hives.id], last = G.rows[3] + 90;
  limb([0, 40, 0, 120, hx, hy + 40], tall ? 150 : 200, 150);
  for (const g of hives.groups) {
    const x = G.hives[g.id], [light, dark, main] = g.c, p = [hx, hy, x * 1.12, hy + (tall ? 60 : -60), x, last];
    limb(p, 100, 34, dark); limb(p, 72, 18, main);
    for (const [dx, dy] of [[-75, 165], [85, 155], [5, 185]]) limb([x, last - 50, x + dx * .6, last + 40, x + dx, last - 50 + dy], 26, 3, main);
    for (const y of G.rows) {
      backs += `<path d="${hex(x, y, 116)}" fill="${dark}"/>`; cells += `<path class="empty" d="${hex(x, y, 92)}" fill="${light}"/>`;
      for (const [dx, dy] of [[168, -42], [263, -42], [215, 42]]) { backs += `<path d="${hex(x + dx, y + dy, 62)}" fill="${dark}"/>`; cells += `<path class="empty" d="${hex(x + dx, y + dy, 45)}" fill="${light}"/>`; }
    }
    sign(g.id, x, G.sign, tall ? g.ru.split(' ')[0] : g.ru, main, 'g');
    g.box = { x0: x - 150, x1: x + 350, y0: G.sign - 70, y1: last + 60 };
  }
  hives.steps.forEach((s, i) => { names += tall ? `<text class="step" x="-20" y="${G.rows[i] - 132}" style="font-size:56px">${s}</text>` : `<text class="step" x="${G.step}" y="${G.rows[i] + 14}" text-anchor="end">${s}</text>`; });
  hives.box = { x0: Math.min(...hives.groups.map(g => g.box.x0)) - (tall ? 0 : 300), x1: Math.max(...hives.groups.map(g => g.box.x1)), y0: hy - 90, y1: last + 60 };

  /* стикеры, механики, хелперы */
  for (const b of ROOTS.slice(1)) {
    const [nx, ny] = G.nodes[b.id];
    b.box = { x0: nx - 200, x1: nx + 200, y0: ny - 60, y1: ny + 60 };
    for (const g of b.groups) {
      const [gx, gy, s] = G.groups[g.id], ids = g.show || g.items;
      limb([nx, ny, (nx + gx) / 2 + (gx < nx ? -40 : 40), (ny + gy) / 2 + 20, gx, gy], 56, 18);
      g.box = clump(gx, gy, s, g.ru, '#/g/' + g.id, b.c[1], ids.length, (i, x, y) => { const p = PAGES[ids[i]]; p.x = gx + x; p.y = gy + y; return leafSvg(p, x, y, s); });
      if (g.show) for (const id of g.items) if (!g.show.includes(id)) { PAGES[id].x = PAGES['st-more'].x; PAGES[id].y = PAGES['st-more'].y; }
      for (const k of ['x0', 'y0']) b.box[k] = Math.min(b.box[k], g.box[k]); for (const k of ['x1', 'y1']) b.box[k] = Math.max(b.box[k], g.box[k]);
    }
    sign(b.id, nx, ny, b.ru, b.c[0], 'b', true);
  }
  sign(hives.id, hx, hy, hives.ru, hives.c[0], 'b', true);
  const [mx, my, ms] = G.more, [ax, ay] = G.nodes.helpers;
  limb([ax, ay, (ax + mx) / 2, (ay + my) / 2 + 40, mx, my], 46, 16);
  clump(mx, my, ms, en ? 'Something else' : 'Ещё что-то', '', '#5d4634', 3, (i, x, y) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${ms})"><path class="empty dash" d="${hex(0, 0, 45)}"/><path d="M-13 0H13M0 -13V13" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`);

  ROOT_ZONE.box = { x0: -G.side, x1: G.side, y0: tall ? -260 : -40, y1: tall ? 3700 : G.end };
  const soil = G.soil.map((y, i) => `<rect x="-9000" y="${y}" width="18000" height="${(G.soil[i + 1] ?? 9000) - y + 2}" fill="${SOIL[i]}"/>`).join('');
  let turf = '<rect x="-9000" y="-2" width="18000" height="64" fill="#4f9d3a"/><g fill="#4f9d3a">';
  for (let i = 0; i < 150; i++) { const x = -3300 + i * 44 + (i * 37) % 29, h = 16 + (i * 53) % 22; turf += `<path d="M${x} 2l9 -${h}l9 ${h}z"/>`; }
  for (let i = 0; i < 9; i++) { const x = -125 + i * 28, h = 26 + (i * 29) % 22; turf += `<path d="M${x} 2l10 -${h}l10 ${h}z"/>`; } // трава у самого ствола
  return { html: `<g class="roots">${soil}${limbs}${turf}</g></g>${backs}${cells}<g class="under">${names}</g>${signs}`, end: G.end, side: G.side };
}
