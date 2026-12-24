/* Все рисунки нарисованы кодом. Каждый значок живёт в квадрате 100×100. */
const drawnIcon = (() => {
const INK = '#1b2a35';
const E = (cx, cy, rx, ry, f, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${x}/>`;
const C = (cx, cy, r, f, x = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${x}/>`;
const Rc = (x, y, w, h, r, f, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const L = (d, s, w = 4, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const star = (cx, cy, r, f, x = '') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); } return P(d + 'Z', f, x); };
const petals = (cx, cy, n, dist, rx, ry, f) => Array.from({ length: n }, (_, i) => `<ellipse cx="${cx}" cy="${cy - dist}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${360 / n * i} ${cx} ${cy})"/>`).join('');
const dark = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 < 95; };

/* ---------- пчёлы ---------- */
const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M0 0C-12-3-13-16-5-24C-5-18-1-18 1-32C10-22 14-8 0 0Z', '#f7861f')}${P('M0-1C-6-3-6-10-1-15C5-10 6-4 0-1Z', '#ffd93b')}</g>`;
const ACC = {
  'bomber-bee': C(50, 24, 10, INK) + L('M55 16Q60 8 66 12', '#c98d3a', 3) + C(67, 12, 3.5, '#f7861f'),
  'brave-bee': P('M26 34V22L50 12L74 22V34Z', '#8d99a2') + P('M47 12h6v22h-6z', '#e14a37'),
  'cool-bee': Rc(27, 50, 20, 11, 3, INK) + Rc(53, 50, 20, 11, 3, INK) + Rc(44, 51, 12, 4, 0, INK) + L('M42 71Q50 75 60 69', '#fff', 3),
  'hasty-bee': L('M4 46H16M0 58H15M6 70H17', '#fff', 4),
  'looker-bee': C(50, 56, 15, '#fff') + C(50, 56, 7.5, INK) + C(53, 53, 2.4, '#fff'),
  'rad-bee': P('M28 34C30 14 48 14 44 24C54 6 66 16 60 24C74 16 78 28 72 34Z', '#1b2a35') + P('M27 50h46l-5 11h-14l-4-6l-4 6h-14z', INK),
  'rascal-bee': L('M30 48L43 53M70 48L57 53', INK, 4) + L('M42 73Q52 78 60 71', '#fff', 3),
  'stubborn-bee': L('M29 49H45M55 49H71', INK, 4) + L('M41 73H59', '#fff', 3.5),
  'bubble-bee': C(82, 26, 10, '#c9ecff', 'fill-opacity=".85" stroke="#fff" stroke-width="2"') + C(68, 16, 6, '#c9ecff', 'fill-opacity=".85" stroke="#fff" stroke-width="2"') + C(18, 24, 7, '#c9ecff', 'fill-opacity=".85" stroke="#fff" stroke-width="2"'),
  'bucko-bee': P('M28 34L25 14L38 24L50 10L62 24L75 14L72 34Z', '#3b8ed1') + C(50, 25, 4, '#fff'),
  'riley-bee': P('M28 34L25 14L38 24L50 10L62 24L75 14L72 34Z', '#f3492d') + C(50, 25, 4, '#fff'),
  'commander-bee': P('M24 34Q26 16 50 14Q74 16 76 34Z', '#4b6b35') + Rc(20, 31, 60, 6, 3, '#33491f') + star(50, 24, 7, '#f5c518'),
  'demo-bee': Rc(36, 12, 7, 20, 2, '#e14a37') + Rc(46, 10, 7, 22, 2, '#e14a37') + Rc(56, 12, 7, 20, 2, '#e14a37') + Rc(34, 20, 31, 5, 1, INK),
  'exhausted-bee': P('M29 47h18v8q-9 4-18 0zM53 47h18v8q-9 4-18 0z', '#7b7b7b') + `<text x="74" y="26" font-size="20" font-family="Russo One" fill="${INK}">z</text><text x="86" y="14" font-size="14" font-family="Russo One" fill="${INK}">z</text>`,
  'fire-bee': flame(38, 35, .8) + flame(50, 34, 1) + flame(62, 35, .8),
  'frosty-bee': Rc(34, 6, 32, 24, 2, INK) + Rc(24, 28, 52, 6, 3, INK) + Rc(34, 22, 32, 5, 0, '#e14a37') + P('M50 60l14 4l-14 3z', '#f7861f'),
  'honey-bee': P('M28 32H72V40Q68 50 64 40Q59 54 54 41Q48 48 44 40Q38 56 34 41Q30 46 28 40Z', '#f7a81c'),
  'rage-bee': L('M28 45L45 53M72 45L55 53', INK, 5) + P('M38 70h24v6h-24z', '#fff') + L('M46 70v6M54 70v6', INK, 2) + L('M70 18l8 4M78 14l-2 9', '#e14a37', 4),
  'shocked-bee': C(38, 56, 9, '#fff') + C(62, 56, 9, '#fff') + C(38, 56, 3, INK) + C(62, 56, 3, INK) + E(50, 73, 5, 5, '#fff') + P('M76 8L66 24h8l-5 13l16-19h-9l6-10z', '#f5c518'),
  'baby-bee': C(50, 72, 8, '#ff9fc2') + C(50, 72, 4, '#fff') + L('M50 32Q46 20 54 20Q60 21 55 26', INK, 3.5),
  'carpenter-bee': P('M26 34Q28 16 50 16Q72 16 74 34Z', '#f5c518') + Rc(20, 31, 60, 6, 3, '#d9a40e') + Rc(46, 14, 8, 18, 2, '#d9a40e'),
  'demon-bee': P('M27 35Q14 26 18 8Q26 20 38 32Z', '#7c1408') + P('M73 35Q86 26 82 8Q74 20 62 32Z', '#7c1408') + L('M29 47L44 53M71 47L56 53', INK, 4),
  'diamond-bee': P('M36 14H64L74 24L50 42L26 24Z', '#5fd4ec') + P('M36 14L42 24H58L64 14ZM42 24L50 42L58 24Z', '#c4f4ff'),
  'lion-bee': petals(50, 56, 14, 33, 8, 13, '#a4551b') ,
  'music-bee': L('M24 54V44Q26 20 50 20Q74 20 76 44V54', '#e14a37', 5) + Rc(16, 48, 12, 20, 5, '#e14a37') + Rc(72, 48, 12, 20, 5, '#e14a37'),
  'ninja-bee': Rc(22, 47, 56, 18, 0, '#e8edf0') + P('M78 50l15-7l-5 10l7 8z', '#e14a37') + Rc(22, 42, 56, 7, 0, '#e14a37') + L('M31 51l13 4M69 51l-13 4', INK, 3) + C(39, 58, 4, INK) + C(61, 58, 4, INK),
  'shy-bee': E(30, 66, 6, 4, '#ff9b9b') + E(70, 66, 6, 4, '#ff9b9b') + P('M22 32H78V50Q62 40 50 50Q38 40 22 50Z', '#6b6b6b'),
  'buoyant-bee': L('M74 34Q80 28 80 22', INK, 2) + E(80, 12, 10, 12, '#f5c518') + L('M26 34Q20 28 20 22', INK, 2) + E(20, 12, 10, 12, '#e14a37'),
  'fuzzy-bee': Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 6.283; return C(50 + 31 * Math.cos(a), 56 + 27 * Math.sin(a), 8, i % 2 ? '#ab8062' : '#c49a7a'); }).join(''),
  'precise-bee': C(62, 56, 13, 'none', 'stroke="#fff" stroke-width="3"') + L('M62 38V46M62 66V74M44 56H52M72 56H80', '#fff', 3),
  'spicy-bee': P('M50 34C36 30 40 10 56 8C52 16 64 20 58 32Z', '#e14a37') + L('M56 9Q60 2 66 5', '#4d8c2f', 5),
  'tadpole-bee': P('M76 66Q96 74 90 52Q88 62 76 56Z', '#2197a5') + C(34, 32, 9, '#45c496') + C(66, 32, 9, '#45c496') + C(34, 31, 5, '#fff') + C(66, 31, 5, '#fff') + C(34, 31, 2.6, INK) + C(66, 31, 2.6, INK),
  'vector-bee': P('M50 6L70 32H30Z', 'none', 'stroke="#1b2a35" stroke-width="4" stroke-linejoin="round"') + C(50, 6, 4, '#e14a37') + C(70, 32, 4, '#3b8ed1') + C(30, 32, 4, '#f5c518'),
  'bear-bee': C(28, 32, 11, '#a05f41') + C(72, 32, 11, '#a05f41') + C(28, 32, 5, '#e0b08f') + C(72, 32, 5, '#e0b08f') + E(50, 68, 12, 8, '#e0b08f') + E(50, 65, 5, 3.5, INK),
  'cobalt-bee': P('M24 48h52v14q-13 4-26-3q-13 7-26 3z', '#0a1e8c') + P('M50 12l13 6q0 15-13 20q-13-5-13-20z', '#fff') + P('M50 17l8 4q0 9-8 13q-8-4-8-13z', '#1f49ff'),
  'crimson-bee': P('M24 48h52v14q-13 4-26-3q-13 7-26 3z', '#8c0a0a') + P('M50 12l13 6q0 15-13 20q-13-5-13-20z', '#fff') + P('M50 17l8 4q0 9-8 13q-8-4-8-13z', '#ff2a1f'),
  'digital-bee': Rc(22, 44, 56, 22, 3, '#12261a') + L('M34 51v8M42 51v8M58 51v8M66 51v8', '#6dff4a', 4) + L('M50 32V16', INK, 3) + C(50, 13, 5, '#6dff4a'),
  'festive-bee': P('M26 34Q34 10 60 10L82 22L70 24L74 34Z', '#d82a2a') + Rc(22, 30, 56, 8, 4, '#fff') + C(83, 23, 6, '#fff'),
  'gummy-bee': P('M22 34Q50 24 78 34V44Q74 54 70 44Q65 58 60 45Q52 50 46 44Q40 58 35 45Q28 52 22 44Z', '#ff77f4', 'fill-opacity=".9"'),
  'photon-bee': [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M50 14L46 22H54Z" fill="#f5e94a" transform="rotate(${a} 50 56) translate(0 -8)"/>`).join(''),
  'puppy-bee': P('M30 32Q10 30 14 58Q26 60 30 44Z', '#453529') + P('M70 32Q90 30 86 58Q74 60 70 44Z', '#453529') + E(50, 66, 5, 4, INK) + P('M46 72h8v6q-4 5-8 0z', '#ff7d92'),
  'tabby-bee': P('M24 38L24 12L44 32Z', '#f99d28') + P('M76 38L76 12L56 32Z', '#f99d28') + P('M28 30L28 20L36 30ZM72 30L72 20L64 30Z', '#ffc9a0') + L('M22 66L8 62M22 71L9 73M78 66L92 62M78 71L91 73', INK, 2.4),
  'vicious-bee': P('M50 80L43 80L50 97L57 80Z', '#c5d3da') + L('M28 46L45 53M72 46L55 53', '#e14a37', 5),
  'windy-bee': C(30, 30, 11, '#fff') + C(46, 22, 14, '#fff') + C(64, 27, 12, '#fff') + Rc(24, 28, 50, 12, 6, '#fff') + L('M80 60Q94 60 92 50M80 70Q98 74 98 64', '#9fd0de', 3.5),
};
const BEHIND = new Set(['lion-bee', 'fuzzy-bee', 'photon-bee', 'bear-bee']);
const NOEYES = new Set(['looker-bee', 'cool-bee', 'rad-bee', 'ninja-bee', 'shocked-bee', 'tadpole-bee', 'digital-bee']);

function beeIcon(id) {
  const b = BEES[id], [a, m, z] = b[5], acc = ACC[id] || '';
  const eye = dark(m) ? '#fff' : INK, pup = dark(m) ? INK : '#fff';
  const fat = id === 'bumble-bee' ? 'transform="translate(50 56) scale(1.16 1.08) translate(-50 -56)"' : id === 'baby-bee' ? 'transform="translate(50 60) scale(.86) translate(-50 -56)"' : '';
  return `<g ${fat}>` +
    E(18, 42, 17, 11, '#dff3ff', 'fill-opacity=".9" transform="rotate(28 18 42)"') + E(82, 42, 17, 11, '#dff3ff', 'fill-opacity=".9" transform="rotate(-28 82 42)"') +
    L('M40 34Q38 20 30 20M60 34Q62 20 70 20', INK, 3.5) +
    (BEHIND.has(id) ? acc : '') +
    `<clipPath id="bc-${id}"><rect x="22" y="32" width="56" height="48" rx="13"/></clipPath><g clip-path="url(#bc-${id})">${Rc(22, 32, 56, 17, 0, a)}${Rc(22, 48, 56, 17, 0, m)}${Rc(22, 64, 56, 17, 0, z)}</g>` +
    `<rect x="22" y="32" width="56" height="48" rx="13" fill="none" stroke="${INK}" stroke-width="3"/>` +
    (NOEYES.has(id) ? '' : E(38, 57, 5, 6, eye) + E(62, 57, 5, 6, eye) + C(39.5, 54.5, 1.8, pup) + C(63.5, 54.5, 1.8, pup)) +
    (BEHIND.has(id) ? '' : acc) + '</g>';
}

/* ---------- поля ---------- */
const leafG = '#4d9a35';
const stem = L('M50 60V92', leafG, 6) + P('M50 82Q34 82 30 70Q46 68 50 82ZM50 86Q66 86 70 74Q54 72 50 86Z', leafG);
const FIELD_ICON = {
  sunflower: stem + petals(50, 42, 14, 24, 7, 13, '#f5b914') + C(50, 42, 17, '#6b3f1d') + C(50, 42, 10, '#8a5629'),
  dandelion: stem + petals(50, 40, 18, 18, 3, 15, '#ffd21f') + C(50, 40, 14, '#f7b500'),
  mushroom: Rc(38, 52, 24, 36, 9, '#f6ead6') + P('M12 56Q14 18 50 16Q86 18 88 56Z', '#e14a37') + C(34, 38, 7, '#fff') + C(60, 30, 6, '#fff') + C(70, 46, 6, '#fff') + C(48, 48, 4, '#fff'),
  blueflower: stem + petals(50, 42, 6, 19, 11, 15, '#3b8ed1') + C(50, 42, 10, '#ffd93b'),
  clover: L('M50 54Q54 78 44 92', leafG, 6) + petals(50, 46, 3, 20, 17, 18, '#4fae3a') + petals(50, 46, 3, 20, 9, 10, '#7fd05e'),
  strawberry: P('M50 92Q16 70 20 42Q30 28 50 34Q70 28 80 42Q84 70 50 92Z', '#e8402f') + P('M50 36L28 26L42 24L50 12L58 24L72 26Z', leafG) + [[36, 50], [50, 48], [64, 50], [42, 64], [58, 64], [50, 78]].map(p => E(p[0], p[1], 2.2, 3.4, '#ffe08a')).join(''),
  spider: L('M50 8V92M10 30L90 70M90 30L10 70', '#8fa0ab', 3) + L('M50 26L70 38V62L50 74L30 62V38Z M50 12L83 32V68L50 88L17 68V32Z', '#8fa0ab', 3) + E(50, 50, 11, 13, INK) + C(46, 46, 2.4, '#e14a37') + C(54, 46, 2.4, '#e14a37'),
  bamboo: [26, 48, 70].map((x, i) => Rc(x, 8 + i * 6, 14, 84 - i * 6, 4, '#6cb544') + Rc(x - 1, 34 + i * 3, 16, 4, 2, '#3e7d27') + Rc(x - 1, 62, 16, 4, 2, '#3e7d27')).join('') + P('M40 26Q20 28 14 14Q32 10 40 26ZM84 40Q98 36 96 24Q84 26 84 40Z', '#8fd163'),
  pineapple: P('M50 34L30 12L44 20L50 4L56 20L70 12Z', leafG) + E(50, 62, 24, 30, '#f2b01e') + L('M30 50L62 88M38 38L72 76M70 50L38 88M62 38L28 74', '#c67f0f', 3),
  stump: Rc(18, 40, 64, 48, 6, '#8a5629') + E(50, 40, 32, 16, '#d9a86a') + E(50, 40, 21, 10, 'none', 'stroke="#a8743a" stroke-width="3"') + E(50, 40, 9, 4, 'none', 'stroke="#a8743a" stroke-width="3"') + P('M18 82L8 92H28ZM82 82L92 92H72Z', '#8a5629'),
  cactus: Rc(38, 10, 24, 82, 12, '#4a9b42') + L('M38 60H24V38M62 52H77V30', '#4a9b42', 13) + L('M50 22V84M24 40V52M77 32V44', '#2f6f2b', 2.5) + petals(50, 12, 5, 6, 4, 6, '#ff7fb0'),
  pumpkin: E(28, 60, 19, 26, '#e87b17') + E(72, 60, 19, 26, '#e87b17') + E(50, 60, 21, 29, '#f7941f') + P('M46 34Q44 18 56 14L62 20Q54 24 55 34Z', leafG) + P('M34 54l10 0l-5-9zM56 54l10 0l-5-9zM34 66q16 16 32 0l-6 2l-4-3l-6 4l-6-4l-4 3z', '#5e2a05'),
  pine: Rc(44, 76, 12, 18, 2, '#7a4a25') + P('M50 4L74 36H26Z', '#2f8a4e') + P('M50 22L82 60H18Z', '#277a43') + P('M50 42L88 82H12Z', '#1f6a38'),
  rose: L('M50 54V92', leafG, 6) + P('M50 84Q32 84 28 70Q46 68 50 84Z', leafG) + C(50, 38, 27, '#d92b2b') + P('M27 38Q30 62 50 64Q70 62 73 38Q60 54 50 46Q40 54 27 38Z', '#a81717') + L('M42 32Q50 22 58 32Q58 42 49 40Q46 36 51 34', '#ffb0a6', 4),
  ant: L('M30 44L14 32M28 54H10M34 64L18 78M70 44L86 32M72 54H90M66 64L82 78', INK, 4) + E(50, 74, 17, 18, '#a63a1e') + E(50, 48, 11, 12, '#c24a28') + C(50, 28, 14, '#a63a1e') + L('M44 16Q38 6 30 8M56 16Q62 6 70 8', INK, 3.5) + C(45, 27, 3, '#fff') + C(55, 27, 3, '#fff'),
  hub: P('M50 6L88 28V72L50 94L12 72V28Z', '#7a4fd0') + P('M50 20L76 35V65L50 80L24 65V35Z', '#b18cf0') + P('M50 34L64 42V58L50 66L36 58V42Z', '#fff'),
  mountain: P('M4 88L40 22L58 54L70 38L96 88Z', '#6f7f8a') + P('M40 22L28 44L36 40L42 48L50 40Z', '#fff') + P('M70 38L62 51L70 49L79 54Z', '#fff') + petals(30, 80, 5, 7, 4, 6, '#e14a37') + petals(66, 80, 5, 7, 4, 6, '#3b8ed1'),
  pepper: P('M34 26Q70 16 72 46Q72 78 30 92Q48 70 42 52Q38 40 34 26Z', '#e0301e') + P('M30 28Q40 12 60 22Q50 32 34 34Z', leafG) + L('M44 20Q42 8 52 5', leafG, 6) + L('M60 38Q64 52 56 66', '#ff8a6b', 4),
  coconut: C(50, 54, 36, '#6f4526') + C(50, 54, 29, '#fff') + C(50, 54, 20, '#d8f1f5') + L('M22 30Q30 20 42 20', '#94643c', 4),
};

/* ---------- мобы ---------- */
const eyes = (y, d = 9, f = '#fff', p = INK) => C(50 - d, y, 6, f) + C(50 + d, y, 6, f) + C(50 - d, y, 2.8, p) + C(50 + d, y, 2.8, p);
const legs6 = s => L('M28 46L10 36M24 60H6M30 74L14 86M72 46L90 36M76 60H94M70 74L86 86', s, 4.5);
const chick = (body, shell, extra = '') => E(50, 48, 28, 30, body) + P('M50 52l-9 7h18z', '#f28c1c') + C(39, 44, 5, extra ? '#ff3d2e' : INK) + C(61, 44, 5, extra ? '#ff3d2e' : INK) + P('M18 60L28 52L38 62L50 52L62 62L72 52L82 60Q80 92 50 94Q20 92 18 60Z', shell) + extra;
const MOB_ICON = {
  ladybug: legs6(INK) + E(50, 60, 31, 30, '#e14a37') + C(50, 28, 17, INK) + L('M50 34V90', INK, 4) + C(36, 56, 6, INK) + C(64, 56, 6, INK) + C(38, 74, 5, INK) + C(62, 74, 5, INK) + eyes(26, 8),
  'rhino-beetle': legs6(INK) + E(50, 62, 31, 28, '#3b6fd1') + C(50, 34, 18, '#27479a') + P('M44 24Q46 6 58 2Q54 14 58 24Z', '#dfe7ec') + L('M50 48V90', '#27479a', 4) + eyes(34, 9),
  'spider-mob': L('M30 46Q14 30 6 50M28 56Q10 52 6 72M34 68Q20 74 20 92M70 46Q86 30 94 50M72 56Q90 52 94 72M66 68Q80 74 80 92', INK, 5) + E(50, 58, 26, 27, '#3a2b3f') + C(50, 38, 16, '#57405e') + C(42, 36, 4.5, '#ff4a3a') + C(58, 36, 4.5, '#ff4a3a') + C(47, 45, 2.6, '#ff4a3a') + C(53, 45, 2.6, '#ff4a3a'),
  mantis: E(50, 72, 13, 23, '#5aa83a') + L('M42 56L20 44L30 22L18 28M58 56L80 44L70 22L82 28', '#4a9130', 7) + P('M28 28H72L50 56Z', '#76c653') + C(34, 32, 8, '#e14a37') + C(66, 32, 8, '#e14a37') + L('M44 27Q40 12 32 10M56 27Q60 12 68 10', INK, 3),
  scorpion: L('M70 74Q96 62 86 34Q78 18 62 20', '#c2551f', 10) + P('M66 10L50 24L68 32Z', '#7c2c08') + E(48, 72, 30, 18, '#d8672b') + L('M24 66L8 50M30 84L16 94M66 86L78 94', '#a8451a', 5) + P('M14 52Q-2 40 10 28L14 40L22 30Q28 46 14 52Z', '#d8672b') + C(34, 66, 4, INK) + C(48, 64, 4, INK),
  werewolf: P('M22 44L16 8L42 24ZM78 44L84 8L58 24Z', '#5a6470') + P('M18 48Q20 20 50 20Q80 20 82 48Q80 72 50 92Q20 72 18 48Z', '#6f7a86') + P('M36 60Q50 50 64 60L58 82L50 88L42 82Z', '#c9d1d8') + P('M28 42L46 50L32 54ZM72 42L54 50L68 54Z', '#ffd93b') + E(50, 63, 6, 4, INK) + P('M42 72h16l-3 7l-3-5h-4l-3 5z', '#fff'),
  'stump-snail': P('M6 84Q8 68 30 70L78 68Q84 60 82 44L94 42Q98 88 78 88H10Z', '#c9a06a') + C(44, 50, 31, '#8a5629') + L('M44 50Q44 42 52 44Q60 50 52 60Q38 66 32 50Q32 32 50 30Q70 34 68 56', '#d9a86a', 5) + L('M84 44L80 28M92 43L95 27', '#c9a06a', 4) + C(80, 27, 4, INK) + C(95, 26, 4, INK),
  'rogue-vicious': P('M8 92L16 60L24 92ZM76 92L84 60L92 92Z', '#c5d3da') + `<g transform="translate(0 -6)">${E(20, 42, 16, 10, '#a9c4d4', 'transform="rotate(28 20 42)"')}${E(80, 42, 16, 10, '#a9c4d4', 'transform="rotate(-28 80 42)"')}${Rc(24, 32, 52, 46, 12, '#0e141e')}${Rc(24, 47, 52, 16, 0, '#2f4e66')}${P('M43 78h14l-7 18z', '#c5d3da')}${P('M30 47l16 6l-14 6zM70 47l-16 6l14 6z', '#ff4a3a')}</g>`,
  'wild-windy': L('M14 26H84Q96 26 94 14M22 42H76M28 56H68M36 70H60M42 84H54', '#cfeaf2', 9) + C(42, 46, 5, INK) + C(60, 46, 5, INK),
  'commando-chick': chick('#ffd93b', '#5b7a3a', P('M20 40Q22 14 50 14Q78 14 80 40Z', '#3f5a26') + Rc(16, 35, 68, 6, 3, '#2c4119')),
  snowbear: C(26, 24, 12, '#d9ecf7') + C(74, 24, 12, '#d9ecf7') + C(50, 50, 36, '#f4fbff') + E(50, 62, 16, 12, '#cfe3ef') + E(50, 56, 6, 4, INK) + C(36, 44, 4.5, INK) + C(64, 44, 4.5, INK) + L('M50 6V20M42 9L58 17M58 9L42 17', '#6db9e0', 3),
  'king-beetle': legs6(INK) + E(50, 64, 32, 27, '#274bb0') + C(50, 42, 20, '#1a3480') + P('M28 26L24 2L39 14L50 0L61 14L76 2L72 26Z', '#f5c518') + eyes(44, 10, '#ffd93b') + L('M50 60V90', '#1a3480', 4),
  'tunnel-bear': C(24, 26, 13, '#3b2a20') + C(76, 26, 13, '#3b2a20') + C(50, 52, 38, '#5a4030') + E(50, 66, 18, 14, '#8d6a50') + E(50, 59, 7, 5, INK) + P('M24 38L46 48L30 53ZM76 38L54 48L70 53Z', '#ff4a3a') + P('M38 70h24l-4 9l-4-6h-8l-4 6z', '#fff'),
  'mondo-chick': chick('#ffd93b', '#fff') + P('M44 18Q46 4 56 6Q50 12 56 18Z', '#ffd93b') + L('M30 34L44 40M70 34L56 40', INK, 4),
  'coconut-crab': L('M24 66L8 78M28 76L16 92M76 66L92 78M72 76L84 92', '#a83c1c', 6) + E(50, 62, 32, 24, '#d95a2b') + P('M12 48Q-4 24 18 14L18 30L30 18Q38 40 20 50ZM88 48Q104 24 82 14L82 30L70 18Q62 40 80 50Z', '#e8733f') + L('M42 44V32M58 44V32', '#a83c1c', 4) + C(42, 30, 6, '#fff') + C(58, 30, 6, '#fff') + C(42, 30, 3, INK) + C(58, 30, 3, INK) + L('M38 68Q50 78 62 68', INK, 3.5),
  'stick-bug': L('M22 88L44 60L56 34L74 14', '#8a5a2e', 11) + L('M44 60L20 50L8 60M48 52L76 60L90 50M56 36L36 24L26 30', '#8a5a2e', 5) + L('M74 14L90 4M74 14L82 0', '#6cb544', 3.5) + C(70, 20, 4, '#fff') + C(70, 20, 2, INK) + P('M52 46Q66 38 74 46Q64 54 52 46Z', '#6cb544'),
};

/* ---------- медведи ---------- */
function bearIcon(id) {
  const [fur, sn] = BEARS[id][6];
  const extra = {
    'black-bear': '',
    'mother-bear': petals(74, 24, 6, 7, 4.5, 6.5, '#ff8fb8') + C(74, 24, 4, '#ffd93b'),
    'brown-bear': L('M42 76Q50 82 58 76', INK, 3),
    'panda-bear': '',
    'science-bear': C(36, 46, 11, '#eaf6ff', 'fill-opacity=".55" stroke="#1b2a35" stroke-width="4"') + C(64, 46, 11, '#eaf6ff', 'fill-opacity=".55" stroke="#1b2a35" stroke-width="4"') + L('M47 46H53', INK, 4),
    'dapper-bear': Rc(32, -2, 36, 22, 2, '#2b344c') + Rc(22, 17, 56, 7, 3, '#2b344c') + Rc(32, 11, 36, 6, 0, '#b3473a') + P('M36 90L50 84L64 90V98L50 92L36 98Z', '#b3473a'),
    'polar-bear': Rc(20, 80, 60, 11, 5, '#3b8ed1') + Rc(60, 84, 12, 16, 3, '#2f74ad'),
    'robo-bear': L('M50 16V4', '#8d99a2', 4) + C(50, 3, 5, '#8dff09') + Rc(26, 38, 48, 15, 4, '#0a1a12') + L('M36 46H42M58 46H64', '#8dff09', 6),
    'spirit-bear': petals(28, 20, 5, 7, 4.5, 7, '#ffb9dd') + C(28, 20, 3.4, '#fff') + petals(74, 22, 5, 5, 3.5, 5.5, '#ffb9dd') + C(74, 22, 2.6, '#fff'),
  }[id];
  const ear = id === 'panda-bear' ? '#242326' : fur, dk = dark(fur);
  return C(23, 26, 14, ear) + C(77, 26, 14, ear) + C(23, 26, 7, sn) + C(77, 26, 7, sn) + Rc(12, 18, 76, 70, 32, fur) +
    (id === 'panda-bear' ? E(34, 47, 12, 14, '#242326') + E(66, 47, 12, 14, '#242326') : '') +
    E(50, 66, 20, 15, sn) + E(50, 58, 7, 5, dark(sn) ? '#0c0c0c' : INK) +
    C(36, 46, 5, id === 'panda-bear' || dk ? '#fff' : INK) + C(64, 46, 5, id === 'panda-bear' || dk ? '#fff' : INK) + (extra || '');
}

/* ---------- яйца ---------- */
const eggPath = 'M50 6C74 6 88 40 88 60C88 82 72 94 50 94C28 94 12 82 12 60C12 40 26 6 50 6Z';
function eggIcon(id) {
  const [a, b] = EGGS[id][5];
  if (id === 'royal-jelly' || id === 'star-jelly')
    return Rc(20, 28, 60, 64, 14, '#fff', 'fill-opacity=".9" stroke="#1b2a35" stroke-width="4"') + P('M24 52Q37 44 50 52Q63 60 76 52V78Q76 88 66 88H34Q24 88 24 78Z', b) + Rc(16, 14, 68, 16, 5, INK) + (id === 'star-jelly' ? star(50, 70, 15, '#fff6c2') : E(50, 70, 11, 8, a));
  if (id === 'star-treat') return star(50, 52, 46, b) + star(50, 52, 32, a) + C(42, 50, 4, INK) + C(58, 50, 4, INK) + L('M44 60Q50 65 56 60', INK, 3.5);
  const deco = { 'basic-egg': C(34, 50, 7, b) + C(62, 38, 6, b) + C(56, 70, 9, b) + C(30, 74, 4, b), 'silver-egg': P('M14 52L32 42L50 54L68 42L86 52V66L68 56L50 68L32 56L14 66Z', b), 'gold-egg': P('M14 52L32 42L50 54L68 42L86 52V66L68 56L50 68L32 56L14 66Z', b), 'diamond-egg': P('M50 26L70 44L50 78L30 44Z', b) + P('M50 26L58 44L50 78L42 44Z', '#e8fbff'), 'mythic-egg': P('M50 24L58 48L82 56L58 64L50 88L42 64L18 56L42 48Z', b), 'star-egg': star(50, 58, 25, b) }[id];
  return P(eggPath, a) + `<clipPath id="ec-${id}"><path d="${eggPath}"/></clipPath><g clip-path="url(#ec-${id})">${deco}</g>` + P(eggPath, 'none', `stroke="${INK}" stroke-width="4"`) + L('M30 32Q34 20 42 17', '#fff', 5);
}

/* ---------- инструменты и рюкзаки ---------- */
const stick = (c = '#8a5629') => L('M18 86L62 38', c, 9);
const TOOL_ICON = {
  scooper: stick() + P('M52 40Q56 10 86 12Q92 40 62 50Z', '#b9c5cd'),
  rake: stick() + L('M46 18L82 54M50 22L62 10M60 32L72 20M70 42L82 30M80 52L92 40', '#e14a37', 6),
  clippers: L('M34 90L56 44M66 90L44 44', '#e14a37', 9) + P('M56 46Q74 26 60 6Q48 22 46 44Z', '#c5d3da') + P('M44 46Q26 26 40 6Q52 22 54 44Z', '#a9b8c1') + C(50, 46, 5, INK),
  magnet: P('M18 14V52Q18 88 50 88Q82 88 82 52V14H60V52Q60 66 50 66Q40 66 40 52V14Z', '#e14a37') + Rc(18, 10, 22, 16, 0, '#dfe7ec') + Rc(60, 10, 22, 16, 0, '#dfe7ec'),
  vacuum: L('M60 24Q88 20 84 50Q82 60 74 62', '#6d7a86', 8) + L('M60 24L26 78', '#b9c5cd', 9) + Rc(8, 76, 34, 14, 5, '#3b8ed1') + Rc(56, 56, 34, 34, 12, '#3b8ed1') + C(73, 73, 8, '#dff3ff'),
  'super-scooper': stick('#e14a37') + P('M46 42Q48 4 90 8Q98 46 62 56Z', '#f5c518') + P('M56 38Q58 18 80 18Q82 38 64 46Z', '#d99a10'),
  pulsar: stick('#4b5a66') + C(66, 34, 24, '#58c7f0', 'fill-opacity=".35"') + C(66, 34, 16, '#58c7f0', 'fill-opacity=".6"') + C(66, 34, 9, '#fff'),
  'electro-magnet': P('M22 18V52Q22 84 50 84Q78 84 78 52V18H60V52Q60 64 50 64Q40 64 40 52V18Z', '#4b5a66') + Rc(22, 14, 18, 14, 0, '#58c7f0') + Rc(60, 14, 18, 14, 0, '#58c7f0') + P('M54 6L42 28h9l-4 16l14-22h-9l6-16z', '#f5e94a') + Rc(38, 82, 24, 12, 3, INK),
  scissors: L('M40 62L74 8', '#c5d3da', 9) + L('M60 62L26 8', '#a9b8c1', 9) + C(32, 76, 13, 'none', 'stroke="#e14a37" stroke-width="8"') + C(68, 76, 13, 'none', 'stroke="#e14a37" stroke-width="8"') + C(50, 46, 4, INK),
  'honey-dipper': stick('#c98d4a') + [0, 1, 2, 3].map(i => `<ellipse cx="${56 + i * 9}" cy="${44 - i * 10}" rx="${[14, 18, 18, 13][i]}" ry="5.5" fill="#e5a11c" transform="rotate(43 ${56 + i * 9} ${44 - i * 10})"/>`).join('') + P('M52 54q6 8 0 16q-7-7 0-16z', '#f7b92e'),
  'bubble-wand': stick('#3b8ed1') + C(68, 30, 20, '#c9ecff', 'fill-opacity=".7" stroke="#3b8ed1" stroke-width="7"') + C(28, 22, 8, '#c9ecff', 'stroke="#fff" stroke-width="2"') + C(88, 66, 7, '#c9ecff', 'stroke="#fff" stroke-width="2"'),
  scythe: L('M30 92L62 14', '#7a4a25', 8) + P('M60 10Q22 4 6 44Q30 24 58 30Z', '#e14a37') + P('M58 24Q28 20 6 44Q30 28 57 32Z', '#ffd0c5'),
  'sticker-seeker': stick('#4b5a66') + C(66, 34, 20, '#fff', 'stroke="#ff77c8" stroke-width="7"') + star(66, 34, 13, '#f5c518'),
  'golden-rake': stick('#a8741a') + L('M46 18L82 54M50 22L62 10M60 32L72 20M70 42L82 30M80 52L92 40', '#f5c518', 8),
  'spark-staff': stick('#6b3fa8') + C(66, 34, 15, '#f5e94a') + [0, 60, 120, 180, 240, 300].map(a => `<path d="M66 6L62 16H70Z" fill="#f5c518" transform="rotate(${a} 66 34)"/>`).join('') + C(66, 34, 7, '#fff'),
  'porcelain-dipper': stick('#dfe7ec') + [0, 1, 2, 3].map(i => `<ellipse cx="${56 + i * 9}" cy="${44 - i * 10}" rx="${[14, 18, 18, 13][i]}" ry="5.5" fill="${i % 2 ? '#7fb4dd' : '#fff'}" transform="rotate(43 ${56 + i * 9} ${44 - i * 10})"/>`).join(''),
  'petal-wand': stick('#5aa83a') + petals(66, 34, 6, 15, 8, 13, '#ff9fd0') + C(66, 34, 8, '#fff2a8'),
  'tide-popper': L('M22 92L62 40', '#2f74ad', 8) + L('M44 26L78 60M44 26L58 10M61 43L84 14M78 60L92 44', '#58c7f0', 7) + C(26, 28, 8, '#c9ecff', 'stroke="#fff" stroke-width="2"'),
  'dark-scythe': L('M30 92L62 14', '#2a1a2e', 9) + P('M60 8Q18 0 4 48Q30 24 58 32Z', '#4a1030') + P('M58 22Q28 18 4 48Q30 28 57 32Z', '#c0265c') + C(63, 16, 6, '#ff4a7a'),
  gummyballer: L('M18 88L50 52', '#1aa84e', 10) + C(62, 38, 28, '#ff77f4') + P('M36 32Q50 18 62 34Q74 48 90 36Q86 62 62 66Q38 62 34 38Z', '#1aff6b', 'fill-opacity=".75"') + C(54, 24, 5, '#fff'),
};
function bagIcon(id) {
  const c = BAGS[id][6], o = `stroke="${INK}" stroke-width="4"`;
  if (id === 'pouch') return P('M34 30Q8 56 18 80Q26 92 50 92Q74 92 82 80Q92 56 66 30Z', c, o) + P('M30 14Q50 24 70 14L64 32H36Z', c, o) + L('M34 32H66', '#7a4a25', 6);
  if (id === 'jar') return Rc(20, 26, 60, 66, 12, c, o) + P('M24 54H76V80Q76 88 68 88H32Q24 88 24 80Z', '#f7b92e') + Rc(24, 10, 52, 16, 4, '#8a5629', o);
  if (id === 'backpack') return L('M36 18Q50 2 64 18', INK, 5) + Rc(18, 18, 64, 74, 18, c, o) + Rc(28, 56, 44, 28, 6, '#3e6b30', o) + L('M20 44H80', INK, 4) + Rc(46, 40, 8, 12, 2, '#f5c518');
  if (id === 'canister' || id === 'mega-jug') return Rc(24, 22, 52, 70, id === 'canister' ? 6 : 18, c, o) + Rc(38, 8, 24, 14, 3, INK) + L('M76 36Q92 38 90 56Q88 68 76 68', INK, 5) + Rc(32, 44, 36, 26, 4, '#f7b92e');
  if (id === 'compressor') return Rc(14, 40, 72, 42, 14, c, o) + C(34, 34, 14, '#fff', o) + L('M34 34L41 27', '#e14a37', 4) + Rc(56, 20, 14, 22, 3, '#e14a37', o) + Rc(22, 82, 12, 10, 0, INK) + Rc(66, 82, 12, 10, 0, INK);
  if (id === 'elite-barrel') return P('M24 12H76Q90 50 76 90H24Q10 50 24 12Z', c, o) + L('M20 30H80M18 70H82', '#f5c518', 7) + star(50, 50, 13, '#f5c518');
  if (id === 'coconut-canister') return C(50, 52, 40, c, o) + C(50, 52, 28, '#fff') + P('M23 56Q36 48 50 56Q64 64 77 56Q74 80 50 80Q26 80 23 56Z', '#9fe0ea') + Rc(42, 4, 16, 14, 3, INK);
  const hex = 'M50 6L88 28V72L50 94L12 72V28Z';
  return P(hex, c, o + ' stroke-linejoin="round"') + [[50, 32], [34, 58], [66, 58]].map(p => P(`M${p[0]} ${p[1] - 13}l11 6.5v13l-11 6.5l-11-6.5v-13z`, id === 'porcelain-port' ? '#7fb4dd' : '#fff', 'fill-opacity=".85"')).join('');
}

/* ---------- гайды ---------- */
const GUIDE_ICON = {
  start: L('M28 92V10', '#7a4a25', 8) + P('M32 12H84L70 30L84 48H32Z', '#e14a37'),
  gates: Rc(10, 26, 16, 66, 3, '#8a5629') + Rc(74, 26, 16, 66, 3, '#8a5629') + Rc(6, 14, 88, 16, 4, '#6b3f1d') + `<g transform="translate(26 34) scale(.48)">${Rc(22, 24, 56, 56, 14, '#e5cf38')}${Rc(22, 24, 56, 17, 6, INK)}${Rc(22, 64, 56, 16, 6, INK)}${C(38, 54, 6, INK)}${C(62, 54, 6, INK)}</g>` + L('M34 90V80M50 90V80M66 90V80', '#8a5629', 7),
  bond: P('M50 88Q8 58 14 32Q22 10 42 20Q48 24 50 30Q52 24 58 20Q78 10 86 32Q92 58 50 88Z', '#ee4b6a') + L('M50 68V44M39 54L50 43L61 54', '#fff', 7),
  gifted: star(50, 52, 46, '#f5c518', `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`) + L('M40 34Q44 28 50 26', '#fff', 5),
  hives: P('M50 6L70 18V40L50 52L30 40V18Z', '#f4f4ef', `stroke="${INK}" stroke-width="3"`) + P('M29 44L49 56V78L29 90L9 78V56Z', '#ef4a36', `stroke="${INK}" stroke-width="3"`) + P('M71 44L91 56V78L71 90L51 78V56Z', '#3b8ed1', `stroke="${INK}" stroke-width="3"`),
};
const own = { bee: beeIcon, field: id => FIELD_ICON[id], mob: id => MOB_ICON[id], bear: bearIcon, egg: eggIcon, tool: id => TOOL_ICON[id], bag: bagIcon, guide: id => GUIDE_ICON[id] };
const draw = (kind, id) => own[kind]?.(id) || draw.more[kind](id);
draw.more = {}; // остальные рисунки добавляет icons-more.js
draw.kit = { INK, E, C, Rc, P, L, star, petals, flame, eyes, legs6, eggPath, eggIcon, leafG };
return draw;
})();
