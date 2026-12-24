/* Дерево, камера, статьи и поиск */
const $ = (s, r = document) => r.querySelector(s);
const tree = $('#tree'), world = $('#world'), panel = $('#panel'), tip = $('#tip'), cap = $('#cap');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const DATA = { bee: BEES, field: FIELDS, mob: MOBS, bear: BEARS, tool: TOOLS, bag: BAGS, egg: EGGS, guide: GUIDES, wear: WEAR, amulet: AMULETS, beequip: BEEQUIPS, item: ITEMS, planter: PLANTERS, nectar: NECTARS, place: PLACES, event: EVENTS };
const TREAT = { 'Sunflower Seed': 'Семечко подсолнуха (Sunflower Seed)', Blueberry: 'Черника (Blueberry)', Strawberry: 'Клубника (Strawberry)', Pineapple: 'Ананас (Pineapple)' };
const PLOT = { w: '#f4f4ef', r: '#ef4a36', b: '#3b8ed1' };
const FCOL = { 'Белое': '#f4f4ef', 'Красное': '#f58a78', 'Синее': '#86bdec', 'Смешанное': '#ffe08a', 'Красно-синее': '#c5a8ee' };

/* ---------- индекс страниц ---------- */
const PAGES = {}, GROUPS = {}, BRANCH = {};
for (const b of TREE) {
  BRANCH[b.id] = b;
  for (const g of b.groups) {
    GROUPS[g.id] = Object.assign(g, { branch: b });
    g.items.forEach((id, i) => {
      const d = DATA[g.kind][id];
      PAGES[id] = { id, kind: g.kind, group: g, i, en: d[0], ru: d[1], d };
    });
  }
}
const colorOf = p => ({
  bee: () => RARITIES[p.d[2]].color, field: () => FCOL[p.d[2]], mob: () => '#b4c6cf', bear: () => '#e3c296',
  tool: () => '#f7cf52', bag: () => '#f7cf52', egg: () => '#fff3c4', guide: () => '#ffffff',
  wear: () => '#ffcf9e', amulet: () => '#e9d5ff', beequip: () => '#ffd3e2', item: () => '#d8f0b8', planter: () => '#e8c79c', nectar: () => '#f6f1e6', place: () => '#bfe6ee', event: () => '#cabdf0' })[p.kind]();
const href = p => `#/${p.kind}/${p.id}`;
const iconOf = (kind, id) => `<image href="img/icons/${id}.webp" width="100" height="100"/>`; // картинки из игры, имя файла = id страницы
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
  nodes: { guides: [-615, -268], fields: [-770, -785], bees: [-10, -1695], mobs: [-1193, -598], gear: [857, -1288], eggs: [177, -676], bears: [292, -444], wear: [454, -1288], beequip: [861, -1882], items: [-785, -1302], planters: [-447, -785], places: [789, -593], events: [-292, -268] },
  groups: {
    'g-guides': [-326, -506], z0: [-1125, -1002], z5: [-1383, -918], z10: [-1383, -1382], z15: [-1405, -1169], z20: [-1685, -1015],
    'r-common': [-41, -1203], 'r-rare': [-4, -1894], 'r-epic': [327, -1525], 'r-legendary': [-42, -1454], 'r-mythic': [-351, -1756], 'r-event': [-411, -1427],
    'm-reg': [-1601, -416], 'm-mini': [-1579, -164], 'm-boss': [-1456, -667], 'm-extra': [-1255, -358], 't-noob': [1524, -657], 't-pro': [1679, -1236],
    't-top': [1723, -1526], 't-bags': [1893, -908], 'e-eggs': [373, -970], 'b-bears': [303, -203], 'b-guests': [583, -336], 'w-mask': [741, -1525],
    'w-guard': [1155, -977], 'w-belt': [742, -1009], 'w-tech': [483, -642], 'w-amulet': [1524, -946], 'q-main': [1243, -1564], 'q-bees': [409, -1969],
    'i-treats': [-780, -1500], 'i-craft': [-1629, -1710], 'i-use': [-1171, -1671], 'i-keys': [-756, -1022], 'i-vials': [-1125, -1266], 'pl-all': [-18, -913],
    'n-all': [-387, -945], 'p-shops': [1321, -282], 'p-mach': [1868, -328], 'p-mem': [1107, -649], 'p-disp': [863, -352], 'ev-map': [-930, -544],
    'ev-ch': [-650, -582] } };
const TALL = {
  nodes: { guides: [-410, -290], fields: [-204, -2858], bees: [-181, -3348], mobs: [-229, -501], gear: [694, -2085], eggs: [498, -336], bears: [333, -141], wear: [157, -1429], beequip: [281, -2806], items: [-284, -2214], planters: [-637, -1635], places: [870, -1182], events: [-153, -663] },
  groups: {
    'g-guides': [-826, -475], z0: [-681, -2516], z5: [-477, -2882], z10: [-637, -2226], z15: [35, -2463], z20: [-242, -3082],
    'r-common': [-51, -3005], 'r-rare': [-328, -3649], 'r-epic': [254, -3551], 'r-legendary': [-735, -2883], 'r-mythic': [-48, -3572], 'r-event': [-653, -3288],
    'm-reg': [-660, -842], 'm-mini': [-524, -514], 'm-boss': [-402, -887], 'm-extra': [-940, -930], 't-noob': [620, -3043], 't-pro': [729, -2715],
    't-top': [706, -2348], 't-bags': [337, -2502], 'e-eggs': [757, -280], 'b-bears': [241, -442], 'b-guests': [499, -540], 'w-mask': [179, -2097],
    'w-guard': [179, -1691], 'w-belt': [851, -1772], 'w-tech': [526, -1491], 'w-amulet': [526, -1819], 'q-main': [709, -3487], 'q-bees': [251, -3107],
    'i-treats': [-559, -1898], 'i-craft': [-312, -2515], 'i-use': [-905, -1898], 'i-keys': [-212, -1910], 'i-vials': [-190, -1543], 'pl-all': [-558, -1292],
    'n-all': [-883, -1307], 'p-shops': [895, -801], 'p-mach': [460, -1086], 'p-mem': [784, -1406], 'p-disp': [91, -1046], 'ev-map': [-212, -1215],
    'ev-ch': [-167, -887] } };
let LAY, box;

const at = (p, t) => { const u = 1 - t; return [u * u * p[0] + 2 * u * t * p[2] + t * t * p[4], u * u * p[1] + 2 * u * t * p[3] + t * t * p[5]]; };
function taper(p, w0, w1) { // сужающаяся ветвь вдоль кривой
  const a = [], b = [], N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N, [x, y] = at(p, t), [x2, y2] = at(p, Math.min(1, t + .01)), [x1, y1] = at(p, Math.max(0, t - .01));
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * t) / 2;
    a.push([x - dy / l * w, y + dx / l * w]); b.unshift([x + dy / l * w, y - dx / l * w]);
  }
  return 'M' + a.concat(b).map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z';
}
function label(p) {
  let s = p.id === 'p-meteor' ? 'Meteor Summoner' : p.en; // полное имя не влезает в соту
  if (p.kind === 'bee') s = s.replace(/ Bee$/, '');
  if (p.kind === 'field') s = s.replace(/ Field$/, '');
  if (p.kind === 'bear') s = s.replace(/ Bear$/, '');
  if (/^(planter|nectar|amulet)$/.test(p.kind)) s = s.replace(/^The /, '').replace(/ (Planter|Nectar|Amulet)$/, '');
  const w = s.includes(' ') ? s.split(' ') : s.split(/(?<=-)/), j = s.includes(' ') ? ' ' : '';
  let lines = [s];
  if (s.length > 9 && w.length > 1) { const m = Math.ceil(w.length / 2); lines = [w.slice(0, m).join(j), w.slice(m).join(j)]; }
  // Ширина строки в долях кегля; внизу сота сужается, поэтому второй строке места меньше.
  const em = l => [...l].reduce((n, c) => n + (/[mwMWшщжмю]/.test(c) ? .87 : /[iljtfr\-' ]/.test(c) ? .34 : .6), 0);
  const size = Math.min(13, 68 / em(lines[0]), lines[1] ? 52 / em(lines[1]) : 13);
  const y = lines.length > 1 ? 14 : 22;
  return lines.map((l, i) => `<text class="nm" y="${y + i * 11.5}" style="font-size:${size.toFixed(1)}px">${l}</text>`).join('');
}

function build() {
  const tall = innerWidth / innerHeight < .85;
  LAY = tall ? TALL : WIDE;
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const bark = '#8a5629', barkD = '#6f431e';
  let limbs = '', backs = '', clumps = '', names = '', signs = '', n = 0;
  box = { x0: 1e9, y0: 1e9, x1: -1e9, y1: 0 };
  const top = LAY.nodes.bees, spine = [0, 30, tall ? 40 : 60, top[1] / 2, ...top];
  const trunkX = y => { let t = 0; while (t < 1 && at(spine, t)[1] > y) t += .01; return at(spine, t)[0]; };
  for (const b of TREE) {
    const [nx, ny] = LAY.nodes[b.id];
    if (b.id !== 'bees') {
      const y0 = Math.min(-60, ny + Math.abs(nx) * .5 + 40), x0 = trunkX(y0);
      limbs += `<path d="${taper([x0, y0, (x0 + nx) / 2, y0 - 10, nx, ny], tall ? 54 : 76, 40)}" fill="${bark}"/>`;
    }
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
      for (const q of ring.values()) { const v = rnd(); if (q.y > -SY || Math.abs(q.x) > SX * 1.2) if (v < .62) back += `<path d="${hex(q.x * .86, q.y * .86, 34 + v * 24)}" fill="${v < .3 ? '#3f8f33' : '#4fa03b'}"/>`; }
      for (const c of cells) back += `<path d="${hex(c.x, c.y, 60)}" fill="#5cb044"/>`;
      let y0 = 1e9, x0 = 1e9, x1 = -1e9, y1 = -1e9;
      cells.forEach((c, i) => {
        const p = PAGES[g.items[i]]; p.x = gx + c.x; p.y = gy + c.y;
        x0 = Math.min(x0, c.x); x1 = Math.max(x1, c.x); y0 = Math.min(y0, c.y); y1 = Math.max(y1, c.y);
        leaves += `<a class="leaf" href="${href(p)}" data-id="${p.id}" transform="translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})" aria-label="${p.en}${p.kind === 'guide' ? '' : ', ' + p.ru}"><g class="in"><path class="cell" d="${hex(0, 0, 45)}" fill="${colorOf(p)}"/><g class="pic"><svg ${label(p).split('<text').length > 2 ? 'x="-21" y="-38" width="42" height="42"' : 'x="-24" y="-38" width="48" height="48"'} viewBox="0 0 100 100" overflow="visible">${iconOf(p.kind, p.id)}</svg></g>${label(p)}</g></a>`;
      });
      g.box = { x0: gx + x0 - 62, x1: gx + x1 + 62, y0: gy + y0 - 108, y1: gy + y1 + 66 };
      for (const k of ['x0', 'y0']) box[k] = Math.min(box[k], g.box[k]);
      box.x1 = Math.max(box.x1, g.box.x1);
      const wrap = h => `<g transform="translate(${gx} ${gy})"><g class="clump" style="--i:${n}">${h}</g></g>`;
      backs += wrap(back); clumps += wrap(leaves); if (b.groups.length > 1) names += wrap(`<text class="gl" data-go="#/g/${g.id}" y="${y0 - 64}">${g.ru}</text>`); n++;
    }
    const w = b.ru.length * 19.5 + 44;
    signs += `<g class="sign" role="link" tabindex="0" data-go="#/b/${b.id}" transform="translate(${nx} ${ny})" aria-label="Ветка: ${b.ru}"><g class="sg"><rect x="${-w / 2}" y="-28" width="${w}" height="56" rx="10"/><text>${b.ru}</text></g></g>`;
  }
  for (const b of TREE) {
    const [nx, ny] = LAY.nodes[b.id]; b.box = { x0: nx - 130, x1: nx + 130, y0: ny - 40, y1: ny + 40 };
    for (const g of b.groups) { b.box.x0 = Math.min(b.box.x0, g.box.x0); b.box.x1 = Math.max(b.box.x1, g.box.x1); b.box.y0 = Math.min(b.box.y0, g.box.y0); b.box.y1 = Math.max(b.box.y1, g.box.y1); }
  }
  const tw = tall ? 120 : 190;
  const trunk = `<path d="${taper(spine, tw, 60)}" fill="${bark}"/><path d="${taper([-tw * .5, 40, -tw * .25, -60, -tw * .18, -230], 90, 30)}${taper([tw * .55, 40, tw * .3, -60, tw * .2, -230], 90, 30)}" fill="${bark}"/>` +
    [[-.22, -90, -320], [.16, -260, -520], [-.05, -480, -700]].map(q => `<path d="M${q[0] * tw} ${q[1]}V${q[2]}" stroke="${barkD}" stroke-width="9" stroke-linecap="round"/>`).join('');
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".85"><rect width="260" height="60" rx="14"/><rect x="50" y="-42" width="130" height="70" rx="14"/></g>`;
  const cw = tall ? [[-1150, -3950, 1.3], [780, -3560, 1.4], [-1240, -2950, 1], [960, -1480, 1.2]] : [[-2050, -1080, 1.1], [-950, -2030, 1], [1500, -1900, 1.3], [1980, -1330, 1.1], [-2060, -330, .9], [-700, -330, .7]];
  const grass = Array.from({ length: 70 }, () => { const x = (rnd() - .5) * 5200; return `<path d="M${x.toFixed()} 6l9 -${(18 + rnd() * 20).toFixed()}l9 ${20}z"/>`; }).join('');
  const flyer = (id, d, s) => `<g class="flyer" aria-hidden="true"><g transform="scale(.55) translate(-50 -50)">${iconOf('bee', id)}</g><animateMotion dur="${s}s" repeatCount="indefinite" path="${d}"/></g>`;
  const X = tall ? 560 : 1500, T = LAY.groups['r-common'][1];
  world.innerHTML = cw.map(c => cloud(...c)).join('') +
    `<rect x="-9000" y="0" width="18000" height="6000" fill="#4f9d3a"/><g fill="#4f9d3a">${grass}</g>` + trunk + limbs +
    `<rect x="-9000" y="26" width="18000" height="6000" fill="#4f9d3a"/>` +
    flyer('basic-bee', `M${-X} -120C${-X / 2} -420 ${X / 3} -60 ${X} -240S${-X / 3} -40 ${-X} -120`, 38) +
    flyer('bumble-bee', `M0 ${T}C${X} ${T - 200} ${X} ${T / 2} 60 ${T / 2}S${-X} ${T} 0 ${T}`, 60) + backs + clumps + names + signs;
  box.x0 -= 20; box.x1 += 20; box.y0 -= 10; box.y1 = 25;
}

/* ---------- камера ---------- */
let cam = { x: 0, y: -700, k: .5 }, raf = 0;
const wideP = () => innerWidth > 760;
function view() { // свободная часть экрана
  const open = !panel.hidden, w = innerWidth, h = innerHeight;
  if (!open) { const top = !wideP() ? 78 : LAY === TALL ? 96 : 16, low = Math.max(innerHeight - (cap.getBoundingClientRect().top || innerHeight), 60) + 6; return { x: 0, y: top, w, h: h - top - low }; }
  return wideP() ? { x: 0, y: 80, w: w - panel.offsetWidth, h: h - 130 } : { x: 0, y: 54, w, h: h * .27 - 54 };
}
function draw() {
  world.setAttribute('transform', `translate(${(innerWidth / 2 - cam.x * cam.k).toFixed(2)} ${(innerHeight / 2 - cam.y * cam.k).toFixed(2)}) scale(${cam.k.toFixed(4)})`);
  world.style.setProperty('--k', (1 / cam.k).toFixed(3));
  world.classList.toggle('far', cam.k < (LAY === TALL ? .74 : .92));
  world.classList.toggle('vfar', cam.k < .24);
  const s = LAY === TALL ? Math.min(2.6, Math.max(.62, .42 / cam.k)) : Math.min(1.7, Math.max(.62, .5 / cam.k));
  for (const g of world.querySelectorAll('.sg')) g.setAttribute('transform', `scale(${s.toFixed(3)})`);
}
const kMin = () => fit(box).k * .8;
function clamp(c) {
  c.k = Math.min(3, Math.max(kMin(), c.k));
  c.x = Math.min(box.x1, Math.max(box.x0, c.x)); c.y = Math.min(box.y1, Math.max(box.y0, c.y));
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
  const leaf = e.target.closest('.leaf'), go = e.target.closest('[data-go]');
  if (moved > 6 && e.detail) return e.preventDefault();
  if (go) return void (location.hash === go.dataset.go ? route() : location.hash = go.dataset.go);
  if (!leaf) return;
  e.preventDefault();
  const p = PAGES[leaf.dataset.id], small = 86 * cam.k < (last === 'touch' ? 44 : 24) && e.detail;
  const to = small ? '#/g/' + p.group.id : href(p);
  location.hash === to ? route() : location.hash = to;
});
tree.addEventListener('keydown', e => { const g = e.target.closest('[data-go]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); location.hash = g.dataset.go; } });
tree.addEventListener('focusin', e => {
  if (!e.target.matches(':focus-visible')) return;
  const r = e.target.getBoundingClientRect(), v = view();
  if (r.left < v.x + 10 || r.right > v.x + v.w - 10 || r.top < v.y + 40 || r.bottom > v.y + v.h - 20) { const p = PAGES[e.target.dataset.id]; if (p) fly(leafCam(p)); }
});
tree.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || ptr.size) return;
  const l = e.target.closest('.leaf'); tip.classList.toggle('show', !!l); if (!l) return;
  const p = PAGES[l.dataset.id]; tip.textContent = p.kind === 'guide' ? p.en : `${p.en} · ${p.ru}`;
  tip.style.transform = `translate(${Math.min(e.clientX + 16, innerWidth - tip.offsetWidth - 8)}px,${e.clientY + 18}px)`;
});
tree.addEventListener('pointerleave', () => tip.classList.remove('show'));
$('#z-in').onclick = () => fly(clamp({ ...cam, k: cam.k * 1.5 }));
$('#z-out').onclick = () => fly(clamp({ ...cam, k: cam.k / 1.5 }));
$('#z-fit').onclick = () => location.hash === '#/' || !location.hash ? route() : location.hash = '#/';
addEventListener('keydown', e => {
  if ($('#search').open || (e.key !== 'Escape' && e.target.matches('input'))) return;
  if (e.key === '/') { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape' && !panel.hidden) closePanel();
  if (e.key === '+' || e.key === '=') zoom(1.25); if (e.key === '-') zoom(.8);
  const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (m && !panel.contains(document.activeElement)) { e.preventDefault(); cam = clamp({ ...cam, x: cam.x + m[0] * 80 / cam.k, y: cam.y + m[1] * 80 / cam.k }); draw(); }
});

/* ---------- статьи ---------- */
const chips = ids => `<div class="chips">${ids.map(id => `<a href="${href(PAGES[id])}">${icon(PAGES[id])}${PAGES[id].en}</a>`).join('')}</div>`;
const stats = rows => `<dl class="stats">${rows.filter(Boolean).map(r => `<div><dt>${r[0]}</dt><dd${r[2] ? ` id="${r[2]}"` : ''}>${r[1]}</dd></div>`).join('')}</dl>`;
const num = n => Number(n).toLocaleString('ru-RU', { maximumFractionDigits: 1 });
const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.8 3.2 6.8 7.3.9-5.4 5 1.4 7.3L12 18.2l-6.5 3.6 1.4-7.3-5.4-5 7.3-.9z" fill="#fff" stroke="#1b2a35" stroke-width="2" stroke-linejoin="round"/></svg>';

const SHORT = [[1e15, 'квадрлн'], [1e12, 'трлн'], [1e9, 'млрд'], [1e6, 'млн']];
const money = n => { const u = SHORT.find(x => n >= x[0]); return u ? (n / u[0]).toLocaleString('ru-RU', { maximumFractionDigits: 3 }) + ' ' + u[1] : num(n); };
const link = id => `<a href="${href(PAGES[id])}">${PAGES[id].en}</a>`;
const mats = s => s.split(' ').map(x => x.split(':'));
const parts = s => `<div class="chips">${mats(s).map(([id, n]) => `<a href="${href(PAGES[id])}">${icon(PAGES[id])}${PAGES[id].en}${n ? ` <b>${num(n)}</b>` : ''}</a>`).join('')}</div>`;
const glue = c => String(c).replace(/(\d) (?=тыс|млн|млрд|трлн|\d{3})/g, '$1\u00a0'); // число не отрывается от единицы
const table = rows => `<div class="tbl"><table><thead><tr>${rows[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${glue(c)}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sec = (h, html) => html ? `<h3>${h}</h3>${html}` : '';
const secChips = (h, ids) => sec(h, ids.length ? chips(ids) : '');
const shopOf = s => PAGES[s] ? link(s) : SHOP_ID[s] ? link(SHOP_ID[s]) : s;
const recipes = () => Object.keys(ITEMS).filter(i => ITEMS[i][3]).map(i => `<h4>${link(i)}</h4>${parts(ITEMS[i][3])}`).join('');
const blocks = a => a.map(x => typeof x === 'string' ? `<p>${x}</p>` : Array.isArray(x) ? list(x) : x.h ? `<h3>${x.h}</h3>` : x.t ? table(x.t) : recipes()).join('');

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

const VIEW = {
  bee(p) {
    const [, , rar, col, treat, , en, sp, at, g, h, gift, likes, hates, abs, desc, how] = p.d;
    return `<p>${desc}</p>
      <div class="bonus">${STAR}<div><b>Gifted-бонус улья</b>${gift}</div></div>
      <h3>Характеристики</h3>
      ${stats([['Сбор пыльцы', '', 's-g'], ['Конвертация', '', 's-h'], ['Энергия', '', 's-e'], ['Скорость', '', 's-s'], ['Атака', '', 's-a'], ['Цвет', COLORS[col][0]]])}
      <div class="lvl"><label class="r">Уровень <input type="range" id="lv" min="1" max="25" value="1"><output id="lo" for="lv">1</output></label><label><input type="checkbox" id="gf"> Gifted</label></div>
      <h3>Способности</h3>
      ${abs.length ? `<dl class="ab">${abs.map(a => { const x = ABILITIES[a]; return `<dt>${x[0]}${x[2] ? ` <i>${x[2] === 'p' ? 'пассивная' : 'только у gifted'}</i>` : ''}</dt><dd>${x[1]}</dd>`; }).join('')}</dl>` : '<p>Способностей нет.</p>'}
      ${treat ? `<h3>Любимое угощение</h3><p>${TREAT[treat]}. Даёт вдвое больше связи.</p>` : ''}
      <h3>Любимые поля</h3>${chips(likes)}
      ${hates.length ? `<h3>Нелюбимые поля</h3>${chips(hates)}` : ''}
      <h3>Как получить</h3><p>${how || `Из яиц и Royal Jelly. Это ${RARITIES[rar].ru.toLowerCase()} пчёлы, шансы указаны на страницах яиц.`}</p>
      ${how ? '' : chips(rar === 'mythic' ? ['mythic-egg', 'diamond-egg', 'gold-egg', 'royal-jelly'] : rar === 'legendary' ? ['diamond-egg', 'gold-egg', 'royal-jelly'] : rar === 'epic' ? ['gold-egg', 'silver-egg', 'royal-jelly'] : ['silver-egg', 'basic-egg', 'royal-jelly'])}`;
  },
  field(p) {
    const [, , col, need, nect, size, n, mix, where, drop] = p.d;
    const like = Object.keys(BEES).filter(b => BEES[b][12].includes(p.id)), hate = Object.keys(BEES).filter(b => BEES[b][13].includes(p.id)), mobs = Object.keys(MOBS).filter(m => MOBS[m][5].includes(p.id));
    let plot = '';
    if (mix) {
      const N = 78, seq = []; const c = [Math.round(mix[0] * N), Math.round(mix[1] * N)];
      for (let i = 0; i < N; i++) seq.push(i < c[0] ? 'w' : i < c[0] + c[1] ? 'r' : 'b');
      let s = 11; for (let i = N - 1; i; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [seq[i], seq[j]] = [seq[j], seq[i]]; }
      plot = `<h3>Цвет цветков</h3><svg class="plot" viewBox="0 0 264 126" aria-hidden="true">${seq.map((k, i) => `<circle cx="${22 + (i % 13) * 18.3}" cy="${18 + (i / 13 | 0) * 18}" r="6.8" fill="${PLOT[k]}" stroke="#1b2a35" stroke-width="1.4"/>`).join('')}</svg>
        <ul class="key">${[['w', 'белые'], ['r', 'красные'], ['b', 'синие']].map((k, i) => mix[i] ? `<li style="--d:${PLOT[k[0]]}">${k[1]} ${num(mix[i] * 100)}%</li>` : '').join('')}</ul>`;
    }
    return `<p>${where}</p>${stats([['Нужно пчёл', need || 'с самого начала'], ['Цвет поля', col], ['Нектар', NECTARS['n-' + nect.toLowerCase()] ? `<a href="#/nectar/n-${nect.toLowerCase()}">${nect}</a>` : nect], ['Размер', size], ['Цветков', n]])}${plot}
      <h3>Что выпадает</h3><p>${drop}.</p>
      ${mobs.length ? `<h3>Кто здесь появляется</h3>${chips(mobs)}` : ''}
      ${like.length ? `<h3>Кому нравится</h3>${chips(like)}` : ''}${hate.length ? `<h3>Кому не нравится</h3>${chips(hate)}` : ''}
      ${secChips('Плантаторы, которые растут здесь быстрее', Object.keys(PLANTERS).filter(k => PLANTERS[k][8].includes(p.id)))}`;
  },
  mob(p) {
    const [, , lv, re, hp, fs, wh, d] = p.d;
    return `<p>${d}</p>${stats([lv && ['Уровень', lv], re && ['Возрождение', re], hp && ['Здоровье', hp]])}
      ${wh ? `<h3>Где найти</h3><p>${wh}.</p>` : ''}${fs.length ? `<h3>Поля</h3>${chips(fs)}` : ''}
      <h3>Советы для боя</h3><p>Если пчела ниже моба на 1 уровень, она попадает в половине случаев, на 2 уровня: в четверти. Gifted <a href="#/bee/vicious-bee">Vicious Bee</a> сокращает возрождение большинства мобов на 15%.</p>`;
  },
  bear(p) {
    const [, , need, where, q, rew] = p.d;
    return `<p>${q}</p>${stats([['Нужно пчёл', need || 'с самого начала']])}${where ? `<h3>Где стоит</h3><p>${where}.</p>` : ''}${rew ? `<h3>Награды</h3><p>${rew}.</p>` : ''}`;
  },
  tool(p) {
    const [, , price, shop, pat, n, t, base, mul, d] = p.d, r2 = { 9: 2, 13: 4, 29: 9, 37: 10, 49: 16 }[n], cells = [];
    if (pat === 'around') for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) cells.push([x, y, x * x + y * y <= r2]);
    return `<p>${d}</p>${stats([['Цена, мёд', price], ['Где купить', shopOf(shop)], ['Сбор с цветка', base === 'вся' ? 'вся пыльца' : base], ['Цветков за взмах', p.id === 'dark-scythe' ? '30–36' : n], ['Один взмах', t]])}
      ${mul ? `<h3>Множители</h3>${list(['белую', 'красную', 'синюю'].map((c, i) => mul[i] > 1 ? `×${num(mul[i])} на ${c} пыльцу` : '').filter(Boolean))}` : ''}
      ${COST[p.id] ? sec('Материалы', parts(COST[p.id])) : ''}
      ${cells.length ? `<h3>Какие цветы собирает</h3><svg class="reach" viewBox="0 0 172 172" role="img" aria-label="Круг из ${n} цветков вокруг игрока">${cells.map(c => `<circle cx="${86 + c[0] * 18}" cy="${86 + c[1] * 18}" r="6.8" fill="${c[2] ? '#ffe45c' : '#4f9d3a'}" ${c[2] ? 'stroke="#1b2a35" stroke-width="1.6"' : ''}/>`).join('')}<circle cx="86" cy="86" r="3.4" fill="#1b2a35"/></svg>` : ''}`;
  },
  bag(p) {
    const [, , price, shop, capa, bon] = p.d;
    return `${stats([['Вместимость', num(capa)], ['Где купить', shopOf(shop)]])}<h3>Цена</h3><p>${price}${/мёд|бесп/.test(price) ? '' : price.includes(',') ? '. Первое число в мёде' : ' мёда'}.</p>${COST[p.id] ? sec('Материалы', parts(COST[p.id])) : ''}${bon.length ? `<h3>Бонусы</h3>${list(bon)}` : ''}`;
  },
  egg(p) {
    const [, , odds, d, how] = p.d;
    return `<p>${d}</p>${odds ? `<h3>Кто выпадет</h3><ul class="odds">${odds.map(o => `<li style="--d:${RARITIES[o[0]].color}"><a href="#/g/r-${o[0]}">${RARITIES[o[0]].ru}</a><span class="bar"><i style="width:${o[1]}%"></i></span><b>${String(o[1]).replace('.', ',')}%</b></li>`).join('')}</ul>` : ''}<h3>Где взять</h3>${list(how)}${secChips('Для чего нужно', USED[p.id] || [])}`;
  },
  wear(p) {
    const [, , price, from, m, text, bon, pas] = p.d, shop = PAGES[from];
    return `<p>${text}</p>${price || shop ? stats([price && ['Цена, мёд', money(price)], shop && ['Где купить', link(from)]]) : ''}${shop || !from ? '' : sec('Где взять', `<p>${from}.</p>`)}
      ${m ? sec('Материалы', parts(m)) : ''}${bon.length ? sec('Бонусы', list(bon)) : ''}${pas?.length ? sec('Пассивные способности', list([].concat(pas))) : ''}`;
  },
  amulet(p) {
    const [, , text, tiers, notes, ids] = p.d;
    return `<p>${text}</p>${tiers.map(t => `<h3>${t[0]}</h3><p class="need">${t[1]}</p>${list(t[2])}`).join('')}${notes.length ? sec('Подробнее', notes.map(x => `<p>${x}</p>`).join('')) : ''}${secChips('Связанные страницы', ids)}`;
  },
  beequip(p) {
    const [, , lv, col, lim, need, bees, sure, maybe] = p.d; let caustic = 0;
    const rows = s => table([['Бонус', 'Сразу', 'С воском до'], ...s.split(';').map(x => { const [w, a, b = ''] = x.split('|'), c = b.endsWith('!'); caustic |= c; return [w.startsWith('^') ? `${w.slice(1)} <small>всему улью</small>` : w, a || '—', b ? b.replace(/!$/, '') + (c ? '*' : '') : '—']; })]);
    const html = sec('Есть всегда', sure && rows(sure)) + sec('Могут выпасть', maybe && rows(maybe));
    return `${stats([['Уровень пчелы', `от ${lv}`], ['Цвет пчелы', { any: 'любой', red: 'красный', blue: 'синий' }[col]], ['Сколько в улье', `до ${lim}`]])}
      ${need ? sec('Кому подходит', `<p>${need}.</p>`) : ''}${bees.length ? chips(bees) : ''}${html}${caustic ? '<p class="note">* Появляется только после Caustic Wax.</p>' : ''}
      <h3>Как улучшить</h3>${chips(['beequips', 'i-soft-wax', 'i-hard-wax', 'i-caustic-wax'])}`;
  },
  item(p) {
    const [, , text, rec, how] = p.d;
    return `<p>${text}</p>${rec ? sec('Рецепт для Blender', parts(rec)) : ''}${how.length ? sec('Где взять', list(how)) : ''}
      ${secChips('Какие плантаторы дают', growers(p.id))}${secChips('Для чего нужно', USED[p.id] || [])}`;
  },
  planter(p) {
    const [, , h, pol, puff, price, from, m, fast, nect, bonus, notes] = p.d, shop = PAGES[from];
    return `${stats([['Растёт', `${h} ч`], ['Пыльца', money(pol)], ['Шанс гриба', puff], price && ['Цена, мёд', money(price)], shop && ['Где купить', link(from)]])}${shop || !from ? '' : sec('Где взять', `<p>${from}.</p>`)}
      ${sec('Особенности', list(notes))}${m ? sec('Материалы', parts(m)) : ''}${secChips('Где растёт быстрее', fast)}${secChips('Больше нектара', nect.map(n => 'n-' + n))}${secChips('Бонусные предметы', bonus ? bonus.split(' ') : [])}`;
  },
  nectar(p) {
    const key = p.id.slice(2), fs = Object.keys(FIELDS).filter(f => FIELDS[f][4].toLowerCase() === key);
    return `<p>Нектар дают плантаторы: вид зависит от поля. Он копится до 24 часов, и чем его больше, тем сильнее бонусы.</p>${sec('Бонусы', list(p.d[3]))}
      ${secChips('На каких полях', fs)}${secChips('Плантаторы с прибавкой', Object.keys(PLANTERS).filter(k => PLANTERS[k][9].includes(key)))}${secChips('Готовый флакон', ['i-vial-' + key])}`;
  },
  place(p) {
    const [, , where, need, price, cd, text, lists, ids] = p.d, facts = [need && ['Что нужно', need], price && ['Цена запуска', price], cd && ['Перезарядка', cd]].filter(Boolean);
    return `<p>${text}</p>${facts.length ? stats(facts) : ''}${where ? sec('Где стоит', `<p>${where}.</p>`) : ''}${secChips('Что продают', GOODS[p.id] || [])}${lists.map(l => sec(l[0], list(l[1]))).join('')}${secChips('Связанные страницы', ids)}`;
  },
  event(p) { return `${stats(p.d[2])}${blocks(p.d[3])}${secChips('Связанные страницы', p.d[4])}`; },
  guide(p) { return blocks(p.d[2]) + `<h3>Куда дальше</h3>${chips(p.d[3])}`; },
};
const ONE = { common: 'Обычная', rare: 'Редкая', epic: 'Эпическая', legendary: 'Легендарная', mythic: 'Мифическая', event: 'Ивентовая' };
const SUB = p => p.kind === 'guide' ? p.ru : p.kind === 'bee' ? `${p.ru}. ${ONE[p.d[2]]} редкость` : p.ru;
function article(p) {
  const g = p.group, prev = g.items[p.i - 1], next = g.items[p.i + 1];
  panel.innerHTML = `<div class="top" style="--c:${colorOf(p)}">
      <nav class="crumbs" aria-label="Путь"><a href="#/">Дерево</a><a href="#/b/${g.branch.id}">${g.branch.ru}</a>${g.branch.groups.length > 1 ? `<a href="#/g/${g.id}">${g.ru}</a>` : ''}</nav>
      <button class="x" type="button" aria-label="Закрыть статью"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3 3 15"/></svg></button>
      <div class="id">${icon(p)}<div><h2>${p.en}</h2><p>${SUB(p)}</p></div></div></div>
    <div class="body">${VIEW[p.kind](p)}<div class="next">${prev ? `<a href="${href(PAGES[prev])}">← ${PAGES[prev].en}</a>` : ''}${next ? `<a class="fw" href="${href(PAGES[next])}">${PAGES[next].en} →</a>` : ''}</div></div>`;
  $('.x', panel).onclick = closePanel;
  if (p.kind === 'bee') {
    const lv = $('#lv'), gf = $('#gf'), upd = () => {
      const l = lv.value - 1, q = gf.checked ? 1.5 : 1, [, , , , , , en, sp, at, g, h] = p.d, put = (id, v, s = '') => $('#' + id).innerHTML = v + (s && ` <small>${s}</small>`);
      $('#lo').value = lv.value;
      put('s-g', num(g[0] * (1 + .05 * l) * q), `за ${num(g[1])} с`); put('s-h', num(h[0] * (1 + .1 * l) * q), `за ${num(h[1])} с`);
      put('s-e', en === '∞' ? 'не спит' : num(en * (1 + .05 * l))); put('s-s', num(sp * (1 + .03 * l))); put('s-a', num(at * q));
    };
    lv.oninput = gf.onchange = upd; upd();
  }
}
const closePanel = () => { const id = location.hash.split('/')[2], p = PAGES[id]; location.hash = p ? '#/g/' + p.group.id : '#/'; };
const leafCam = p => { const v = view(), k = wideP() ? Math.min(1.7, Math.max(1.25, cam.k)) : 1.1; return { k, x: p.x - (v.x + v.w / 2 - innerWidth / 2) / k, y: p.y - (v.y + v.h / 2 - innerHeight / 2) / k }; };

/* ---------- адреса ---------- */
function caption(t, text, prev, next) {
  cap.innerHTML = `${prev ? `<a href="${prev[0]}" aria-label="Назад: ${prev[1]}">←</a>` : ''}<p><b>${t}</b> ${text || ''}</p>${next ? `<a href="${next[0]}" aria-label="Дальше: ${next[1]}">→</a>` : ''}`;
}
function route(first) {
  const [, kind, id] = location.hash.split('/'), p = PAGES[id];
  tip.classList.remove('show');
  document.body.classList.toggle('read', !!p);
  document.body.classList.toggle('home', !(p || GROUPS[id] || BRANCH[id]));
  world.querySelectorAll('.on').forEach(e => { e.classList.remove('on'); e.removeAttribute('aria-current'); });
  const now = first === true;
  if (p && p.kind === kind) {
    const was = !panel.hidden; article(p); panel.hidden = false; panel.scrollTop = 0; cap.hidden = true;
    if (!was) { panel.style.animation = 'none'; panel.offsetWidth; panel.style.animation = ''; }
    const l = world.querySelector(`[data-id="${p.id}"]`); l.classList.add('on'); l.setAttribute('aria-current', 'page');
    document.title = `${p.en}: Пчелодерево`; if (!now) panel.focus({ preventScroll: true });
    return fly(leafCam(p), now);
  }
  const back = !panel.hidden && document.activeElement && panel.contains(document.activeElement);
  panel.hidden = true; cap.hidden = false; if (back) tree.focus?.();
  const seq = (arr, x, pre) => [arr[arr.indexOf(x) - 1], arr[arr.indexOf(x) + 1]].map(q => q && [pre + q.id, q.ru]);
  if (kind === 'g' && GROUPS[id]) {
    const g = GROUPS[id]; document.title = `${g.ru}: Пчелодерево`;
    caption(g.ru + '.', g.text || g.branch.text, ...seq(TREE.flatMap(b => b.groups), g, '#/g/'));
    return fly(fit(g.box, wideP() ? 1.75 : 1.5), now);
  }
  if (kind === 'b' && BRANCH[id]) {
    const b = BRANCH[id]; document.title = `${b.ru}: Пчелодерево`;
    caption(b.ru + '.', b.text, ...seq(TREE, b, '#/b/'));
    return fly(fit(b.box, 1.5), now);
  }
  document.title = 'Пчелодерево: вики по Bee Swarm Simulator';
  caption(`${Object.keys(PAGES).length} страниц на одном дереве.`, wideP() ? 'Нажми на соту, чтобы открыть статью, или на табличку, чтобы приблизить ветку.' : 'Нажми на ветку, чтобы приблизить.');
  fly(fit(box), now);
}
addEventListener('hashchange', route);
let rs, wasTall;
addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const t = innerWidth / innerHeight < .85; if (t !== wasTall) { build(); wasTall = t; } route(true); }, 120); });

/* ---------- поиск ---------- */
const dlg = $('#search'), q = $('#q'), res = $('#results');
const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[’']/g, '');
const INDEX = Object.values(PAGES).map(p => ({ p, a: norm(p.en), b: norm(p.ru + (ALIAS[p.id] ? ' ' + ALIAS[p.id] : '')), c: norm(p.kind === 'bee' ? p.d[14].map(a => ABILITIES[a][0]).join(' ') + ' ' + RARITIES[p.d[2]].ru : p.group.ru + ' ' + p.group.branch.ru) }));
const chip = (p, cur) => `<a href="${href(p)}"${cur ? ' class="cur"' : ''}>${icon(p)}<span>${p.en}<small>${p.kind === 'guide' ? 'Гайд' : p.ru}</small></span></a>`;
function search() {
  const s = norm(q.value.trim());
  if (!s) { res.innerHTML = TREE.map(b => `<h3>${b.ru}</h3><div class="chips">${b.groups.flatMap(g => g.items).map(i => chip(PAGES[i])).join('')}</div>`).join(''); return; }
  const hit = INDEX.map(x => ({ p: x.p, r: x.a.startsWith(s) || x.b.startsWith(s) ? 0 : x.a.includes(s) || x.b.includes(s) ? 1 : x.c.includes(s) ? 2 : 9 })).filter(x => x.r < 9).sort((a, b) => a.r - b.r);
  res.innerHTML = hit.length ? `<h3>Нашлось: ${hit.length}</h3><div class="chips">${hit.map((x, i) => chip(x.p, !i)).join('')}</div>` : '<p class="none">Ничего не нашлось. Попробуй английское название из игры или часть слова.</p>';
  res.scrollTop = 0;
}
function openSearch() { q.value = ''; search(); dlg.showModal(); q.focus(); }
$('#search-btn').onclick = openSearch;
q.oninput = search;
q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const a = $('.cur', res); if (a) a.click(); } };
res.onclick = e => { const a = e.target.closest('a'); if (a) { dlg.close(); if (a.getAttribute('href') === location.hash) route(); } };
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };

/* ---------- старт ---------- */
wasTall = innerWidth / innerHeight < .85;
build(); route(true);
if (!location.hash || location.hash === '#/') { world.classList.add('grow'); setTimeout(() => world.classList.remove('grow'), 2600); }
