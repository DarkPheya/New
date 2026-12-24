/* Рисунки для одежды, экипировки, предметов, плантаторов, мест и событий. Общие детали берутся из icons.js. */
(() => {
const { INK, E, C, Rc, P, L, star, petals, flame, eyes, legs6, eggIcon, leafG } = drawnIcon.kit;
const O = `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`;
const RED = '#e14a37', BLUE = '#3b8ed1', GOLD = '#f5c518', HONEY = '#f7b92e', STEEL = '#b9c5cd', WOOD = '#8a5629', PINK = '#ff77f4', GREEN = '#5aa83a', VIO = '#8d5cd6', WHITE = '#fff';
const at = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`; // вставка рисунка 100×100 в угол
const shine = (x, y, h = 14) => L(`M${x} ${y}v${h}`, WHITE, 5);
const drop = (c, o = O) => P('M50 8Q84 48 84 64Q84 92 50 92Q16 92 16 64Q16 48 50 8Z', c, o);

/* ---------- одежда ---------- */
const mask = (c, eye, x = '') => P('M50 8Q88 10 88 46Q88 78 50 94Q12 78 12 46Q12 10 50 8Z', c, O) + P('M22 44Q34 32 46 46Q36 60 24 54ZM78 44Q66 32 54 46Q64 60 76 54Z', eye, `stroke="${INK}" stroke-width="3"`) + x;
const guard = (c, trim, right, x = '') => `<g${right ? '' : ' transform="translate(100 0) scale(-1 1)"'}>` + P('M12 74Q10 22 54 16Q88 14 90 40L78 54Q60 44 44 58L38 82Z', c, O) + L('M20 66Q22 32 56 26', trim, 6) + C(66, 34, 7, trim) + '</g>' + x;
const belt = (c, x) => P('M4 42Q50 62 96 42V62Q50 84 4 62Z', c, O) + x;
const boot = (c, sole, x = '') => P('M26 10H58V52Q88 54 90 78H26Z', c, O) + Rc(22, 76, 72, 13, 5, sole, O) + x;
const sprink = (n, c, big) => [[50], [32, 68], [22, 50, 78], [16, 39, 61, 84]][n - 1].map(x => { const s = big ? 1.5 : n < 3 ? 1.1 : .8; return L(`M${x - 13 * s} ${46 - 6 * s}Q${x - 9 * s} ${30 - 12 * s} ${x - 3 * s} ${42 - 4 * s}M${x + 13 * s} ${46 - 6 * s}Q${x + 9 * s} ${30 - 12 * s} ${x + 3 * s} ${42 - 4 * s}`, '#58c7f0', 4) + Rc(x - 4 * s, 46, 8 * s, 34, 2, STEEL, `stroke="${INK}" stroke-width="3"`) + Rc(x - 9 * s, 42, 18 * s, 12, 3, c, `stroke="${INK}" stroke-width="3"`); }).join('') + Rc(8, 78, 84, 12, 5, c, O);
const WEAR_ICON = {
  'strange-goggles': Rc(8, 30, 84, 36, 16, '#2a3950', O) + L('M18 48H82', '#58f0d6', 9) + L('M50 30V18M42 18H58', STEEL, 5),
  helmet: P('M14 64Q14 16 50 16Q86 16 86 64Z', GOLD, O) + Rc(6, 60, 88, 13, 6, '#d99a10', O) + L('M50 18V58', '#d99a10', 8),
  'propeller-hat': P('M16 74Q16 34 50 34Q84 34 84 74Z', RED, O) + P('M38 74Q36 40 50 34Q64 40 62 74Z', GOLD) + Rc(12, 70, 76, 10, 5, BLUE, O) + L('M50 34V20', INK, 5) + E(32, 18, 18, 6, BLUE, O) + E(68, 18, 18, 6, GREEN, O),
  'beekeepers-mask': P('M24 46H76V84Q50 98 24 84Z', '#dfe7ec', O) + L('M36 50V88M50 50V92M64 50V88M26 60H74M26 74H74', '#8fa0ab', 3) + E(50, 44, 44, 11, '#f0dfae', O) + P('M28 42Q28 14 50 14Q72 14 72 42Z', '#f0dfae', O),
  'honey-mask': mask(HONEY, WHITE, P('M50 60L62 67V80L50 87L38 80V67Z', '#fff0b0', `stroke="${INK}" stroke-width="3"`)),
  'fire-mask': at(18, 0, .32, flame(50, 92, 2.6)) + at(50, 0, .32, flame(50, 92, 2.6)) + mask(RED, GOLD, L('M36 72Q50 82 64 72', INK, 4)),
  'bubble-mask': mask(BLUE, WHITE, L('M36 72Q50 82 64 72', INK, 4) + C(20, 22, 11, '#c9ecff', O) + C(82, 24, 8, '#c9ecff', O)),
  'demon-mask': P('M22 28L6 2L42 16ZM78 28L94 2L58 16Z', '#3a1010', O) + mask('#b3201a', '#ffe45c', P('M32 68H68L62 82L56 72L50 84L44 72L38 82Z', WHITE, `stroke="${INK}" stroke-width="3"`)),
  'diamond-mask': P('M28 10H72L94 40L50 94L6 40Z', '#8fe6f2', O) + L('M6 40H94M28 10L36 40L50 94L64 40L72 10', '#3aa9c4', 3) + P('M22 46L44 52L28 60ZM78 46L56 52L72 60Z', INK),
  'gummy-mask': mask(PINK, '#1aff6b', P('M12 40Q10 8 50 8Q90 8 88 40Q80 24 68 34Q60 42 50 28Q40 40 30 32Q20 24 12 40Z', '#ffb7fa')),
  'bbm-mask': mask('#58c7f0', INK, L('M36 72Q50 82 64 72', INK, 4) + `<text x="50" y="34" text-anchor="middle" style="font:900 19px Rubik" fill="#fff">BBM</text>`),
  'mondo-bbm-mask': P('M22 20L16 0L36 10L50 -4L64 10L84 0L78 20Z', GOLD, O) + mask('#2f74ad', GOLD, L('M36 72Q50 82 64 72', WHITE, 4) + `<text x="50" y="35" text-anchor="middle" style="font:900 19px Rubik" fill="#fff">BBM</text>`),
  'brave-guard': guard('#e5cf38', INK, 1), 'hasty-guard': guard('#f2f2f2', '#58c7f0', 1), 'bomber-guard': guard('#4b5a66', GOLD, 0), 'looker-guard': guard('#f0f0e8', RED, 0),
  'blue-guard': guard(BLUE, '#c9ecff', 1), 'elite-blue-guard': guard('#2f74ad', STEEL, 1), 'bucko-guard': guard('#1f5a96', GOLD, 1, star(38, 44, 13, GOLD)), 'cobalt-guard': guard('#1d3a8a', '#8fe6f2', 1, P('M38 30L48 44L38 60L28 44Z', '#8fe6f2', `stroke="${INK}" stroke-width="3"`)),
  'red-guard': guard(RED, '#ffd0c5', 0), 'elite-red-guard': guard('#b3301f', STEEL, 0), 'riley-guard': guard('#a01f14', GOLD, 0, star(62, 44, 13, GOLD)), 'crimson-guard': guard('#7a1020', '#ff9aa8', 0, P('M62 30L72 44L62 60L52 44Z', '#ff9aa8', `stroke="${INK}" stroke-width="3"`)),
  'belt-pocket': belt(WOOD, Rc(34, 40, 32, 34, 5, '#c79a63', O) + L('M34 52H66', INK, 3)),
  'belt-bag': belt('#5b8f4a', Rc(24, 34, 52, 42, 14, '#7cb765', O) + L('M34 48H66', INK, 4)),
  'mondo-belt-bag': belt('#a8683a', Rc(18, 28, 64, 50, 16, '#e0943c', O) + star(50, 54, 16, GOLD, `stroke="${INK}" stroke-width="3"`)),
  'honeycomb-belt': belt('#c98d12', [[24, 56], [50, 62], [76, 56]].map(p => P(`M${p[0]} ${p[1] - 19}l16 9v19l-16 9l-16-9v-19z`, HONEY, O)).join('')),
  'petal-belt': belt(leafG, petals(50, 58, 6, 20, 11, 15, '#ff9fd0') + C(50, 58, 11, '#fff2a8', O)),
  'coconut-belt': belt('#5aa83a', C(50, 58, 25, '#6f4526', O) + C(50, 58, 16, WHITE) + C(50, 58, 10, '#c4ebf2')),
  'basic-boots': boot('#a8743a', '#5e3b1c'), 'hiking-boots': boot('#6c7f3c', '#3e2a18', L('M44 22H58M44 34H58M46 46H60', '#f0dfae', 4)), 'beekeepers-boots': boot(GOLD, INK, L('M28 28H57M28 46H60', INK, 7)),
  'coconut-clogs': P('M10 62Q12 34 42 34Q50 46 66 48Q92 54 92 76H10Z', '#6f4526', O) + P('M18 58Q22 42 40 42Q46 52 60 56Q40 62 18 58Z', WHITE) + Rc(8, 74, 86, 12, 5, '#d9a86a', O),
  'gummy-boots': boot(PINK, '#1ac95a', P('M26 26Q36 40 42 28Q50 42 58 26V10H26Z', '#ffc4fb')),
  parachute: L('M10 44L50 92L90 44M36 44L50 92L64 44', INK, 3) + P('M6 46Q6 6 50 6Q94 6 94 46Q82 36 70 46Q60 36 50 46Q40 36 30 46Q18 36 6 46Z', RED, O) + P('M30 46Q32 16 50 6Q68 16 70 46Q60 36 50 46Q40 36 30 46Z', WHITE),
  glider: P('M50 14L98 56L64 50L50 64L36 50L2 56Z', '#58c7f0', O) + L('M50 14V64M50 64L38 90H62Z', INK, 4),
  'basic-sprinkler': sprink(1, '#8fa0ab'), 'silver-soakers': sprink(2, '#d5dde2'), 'golden-gushers': sprink(3, GOLD), 'diamond-drenchers': sprink(4, '#8fe6f2'), 'supreme-saturator': sprink(1, '#4fe08a', 1),
};

/* ---------- амулеты ---------- */
const amulet = (c, x) => L('M22 6Q28 34 50 38Q72 34 78 6', '#d99a10', 5) + C(50, 62, 32, c, O) + x;
const AMULET_ICON = {
  'king-beetle-amulet': amulet('#274bb0', P('M32 74L28 46L40 56L50 42L60 56L72 46L68 74Z', GOLD, `stroke="${INK}" stroke-width="3"`)),
  'shell-amulet': amulet('#c9a06a', L('M50 62Q50 54 58 56Q66 62 58 72Q44 78 38 62Q38 44 56 42Q76 46 74 66', '#7a4a25', 6)),
  'ant-amulet': amulet('#c24a28', E(50, 74, 10, 11, INK) + E(50, 58, 7, 7, INK) + C(50, 46, 8, INK) + L('M42 56L30 50M58 56L70 50M42 64L30 70M58 64L70 70', INK, 4)),
  'stick-bug-amulet': amulet('#9acb5a', L('M36 84L50 62L64 42M50 62L34 56M54 58L70 64M60 48L48 42', '#6b3f1d', 6)),
  'cog-amulet': amulet('#4b5a66', P('M46 38h8l2 8l7 3l7-4l6 6l-4 7l3 6l8 2v8l-8 2l-3 6l4 7l-6 6l-7-4l-7 3l-2 8h-8l-2-8l-7-3l-7 4l-6-6l4-7l-3-6l-8-2v-8l8-2l3-6l-4-7l6-6l7 4l7-3z', '#8dff09', 'transform="translate(5 6) scale(.9)"') + C(50, 67, 8, '#4b5a66')),
  'star-amulet': amulet(VIO, star(50, 63, 24, GOLD, `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`)),
  'moon-amulet': amulet('#1f3a6b', P('M58 40Q36 44 38 64Q42 84 64 82Q46 74 48 60Q48 48 58 40Z', '#ffe9a0')),
};

/* ---------- экипировка пчёл ---------- */
const eyeW = (x, y) => C(x, y, 4.5, INK);
const EQ = {
  bandage: `<g transform="rotate(-35 50 50)">${Rc(4, 34, 92, 32, 16, '#e8b98a', O)}${Rc(34, 34, 32, 32, 2, '#f6d9b8')}${[[43, 43], [57, 43], [43, 57], [57, 57]].map(p => C(p[0], p[1], 2.6, '#a8743a')).join('')}</g>`,
  thimble: P('M28 88L34 28Q36 10 50 10Q64 10 66 28L72 88Z', STEEL, O) + Rc(22, 78, 56, 12, 5, '#8fa0ab', O) + [[42, 34], [54, 30], [48, 46], [60, 48], [40, 60], [54, 62]].map(p => C(p[0], p[1], 3, '#6d7a86')).join(''),
  'bottle-cap': `<circle cx="50" cy="50" r="38" fill="${RED}" stroke="${INK}" stroke-width="11" stroke-dasharray="9 6"/>` + C(50, 50, 36, RED) + C(50, 50, 25, '#ff8a6b') + star(50, 50, 16, WHITE),
  sweatband: P('M8 40Q50 58 92 40V66Q50 86 8 66Z', WHITE, O) + P('M9 48Q50 66 91 48V57Q50 76 9 57Z', RED),
  thumbtack: L('M38 62L14 88', STEEL, 6) + `<g transform="rotate(45 54 42)">${Rc(40, 26, 28, 30, 3, RED, O)}${Rc(30, 52, 48, 11, 5, RED, O)}${Rc(34, 16, 40, 12, 5, RED, O)}</g>`,
  paperclip: `<g transform="rotate(30 50 50)">${L('M38 28V72Q38 84 50 84Q62 84 62 72V22Q62 8 47 8Q30 8 30 24V74', '#6d7a86', 7)}</g>`,
  'smiley-sticker': C(50, 50, 42, '#ffd93b', O) + eyeW(36, 42) + eyeW(64, 42) + L('M28 58Q50 82 72 58', INK, 5) + P('M66 88Q70 70 88 66Q82 82 66 88Z', WHITE, `stroke="${INK}" stroke-width="3"`),
  whistle: P('M6 34H66Q92 38 92 62Q90 86 66 86Q42 84 42 58H6Z', RED, O) + C(66, 62, 12, INK) + L('M60 24L58 8M74 26L82 12', INK, 5),
  'camo-bandana': P('M8 26Q50 10 92 26L52 90Z', '#5b7a3a', O) + E(34, 34, 12, 7, '#2f4a1c') + E(64, 32, 11, 6, '#a5b56a') + E(52, 52, 10, 8, '#2f4a1c') + E(44, 66, 6, 5, '#a5b56a'),
  kazoo: P('M4 44L34 34H84L96 42V60L84 66H34L4 56Z', BLUE, O) + C(58, 30, 12, GOLD, O) + L('M50 50H76', '#c9ecff', 5),
  'bead-lizard': [[50, 14, GREEN], [50, 30, GOLD], [50, 45, GREEN], [50, 60, GOLD], [47, 74, GREEN], [40, 86, GOLD], [32, 34, RED], [68, 34, RED], [22, 26, GREEN], [78, 26, GREEN], [34, 62, RED], [66, 62, RED], [24, 70, GREEN], [76, 70, GREEN]].map(p => C(p[0], p[1], 8.6, p[2], `stroke="${INK}" stroke-width="2.5"`)).join(''),
  'bang-snap': P('M50 92Q22 90 24 66Q28 52 46 44H54Q72 52 76 66Q78 90 50 92Z', '#f4f4ef', O) + P('M42 46L34 10L50 26L66 10L58 46Z', '#f4f4ef', O) + L('M14 40L6 32M86 40L94 32M18 24L14 12', '#f28c1c', 5),
  'pink-shades': P('M6 32H94V42Q90 66 70 66Q54 66 52 46H48Q46 66 30 66Q10 66 6 42Z', '#ff77b8', O) + L('M20 42L30 54M62 42L72 54', '#ffd0e6', 5),
  beret: E(50, 48, 44, 25, BLUE, O) + Rc(24, 62, 52, 12, 6, '#2f74ad', O) + L('M50 24V12', INK, 5),
  'charm-bracelet': `<circle cx="50" cy="44" r="32" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="50" cy="44" r="32" fill="none" stroke="${GOLD}" stroke-width="6"/>` + star(26, 74, 12, PINK, `stroke="${INK}" stroke-width="2.5"`) + C(50, 84, 9, '#58c7f0', `stroke="${INK}" stroke-width="3"`) + P('M74 84Q60 74 66 66Q72 62 75 69Q80 62 85 67Q88 76 74 84Z', RED, `stroke="${INK}" stroke-width="2.5"`),
  'pink-eraser': `<g transform="rotate(-28 50 50)">${Rc(8, 30, 84, 40, 8, '#ff9fc4', O)}${P('M56 30H84Q92 30 92 38V62Q92 70 84 70H56Z', BLUE, O)}</g>`,
  'camphor-lip-balm': Rc(32, 44, 36, 48, 4, '#2f74ad', O) + Rc(36, 28, 28, 18, 2, STEEL, O) + P('M38 28V14Q52 6 62 16V28Z', '#e6f7ff', O) + L('M40 66H60', WHITE, 6),
  'rose-headband': L('M10 80Q8 20 50 18Q92 20 90 80', leafG, 9) + [[20, 38], [50, 20], [80, 38]].map(p => C(p[0], p[1], 14, '#d92b2b', O) + L(`M${p[0] - 5} ${p[1]}q5-8 10 0q-2 7-8 4`, '#ffb0a6', 3)).join(''),
  lei: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const a = i / 9 * 6.283, x = 50 + 32 * Math.cos(a), y = 50 + 32 * Math.sin(a); return petals(x, y, 5, 7, 5, 7, [PINK, GOLD, '#ff8a6b'][i % 3]) + C(x, y, 3.4, WHITE); }).join(''),
  'candy-ring': `<circle cx="50" cy="64" r="25" fill="none" stroke="${INK}" stroke-width="15"/><circle cx="50" cy="64" r="25" fill="none" stroke="#7fd05e" stroke-width="8"/>` + P('M28 8H72L84 24L50 48L16 24Z', '#ff4a7a', O) + L('M30 24H50', '#ffd0dc', 5),
  'demon-talisman': L('M26 4L50 26L74 4', INK, 5) + P('M50 22L84 52L50 96L16 52Z', '#7a1020', O) + P('M30 50L46 54L34 62ZM70 50L54 54L66 62Z', '#ffe45c') + P('M40 72H60L50 82Z', WHITE),
  'autumn-sunhat': E(50, 62, 46, 17, '#e0a04a', O) + P('M26 60Q26 20 50 20Q74 20 74 60Q50 70 26 60Z', '#e0a04a', O) + P('M26 52Q50 64 74 52V61Q50 72 26 61Z', '#b3473a') + P('M66 50l6-12l4 9l10-2l-6 9l6 8l-11-1l-4 8z', '#f28c1c', `stroke="${INK}" stroke-width="2.5"`),
  'elf-cap': P('M16 72Q22 26 74 10Q66 34 84 72Z', GREEN, O) + Rc(10, 68, 80, 15, 7, RED, O) + C(76, 12, 9, GOLD, O),
  'beesmas-top': L('M50 6V28', WOOD, 8) + P('M20 28H80V56L50 94L20 56Z', BLUE, O) + P('M50 36L62 43V57L50 64L38 57V43Z', HONEY, `stroke="${INK}" stroke-width="3"`),
  'warm-scarf': P('M60 50L70 92H48L44 52Z', '#c0392b', O) + Rc(10, 28, 80, 28, 14, RED, O) + L('M28 30V54M48 30V54M68 30V54', WHITE, 6) + L('M52 74H64', WHITE, 6),
  'single-mitten': P('M30 72V34Q30 10 52 10Q74 10 74 34V72Z', BLUE, O) + P('M30 58Q8 52 12 36Q20 28 32 42Z', BLUE, O) + Rc(24, 70, 56, 18, 7, WHITE, O) + star(52, 40, 11, WHITE),
  poinsettia: petals(50, 50, 8, 26, 11, 19, leafG) + petals(50, 50, 6, 20, 11, 20, '#d92b2b') + C(45, 48, 4.5, GOLD) + C(55, 48, 4.5, GOLD) + C(50, 57, 4.5, GOLD),
  'electric-candle': flame(50, 40, 1) + Rc(36, 38, 28, 44, 3, '#fff6e0', O) + P('M36 38h28v10q-6 10-9 0q-5 14-10 2q-5 8-9-4z', '#ffd9d0') + E(50, 84, 32, 9, GOLD, O),
  'peppermint-antennas': L('M36 92Q36 60 24 38M64 92Q64 60 76 38', INK, 6) + [[22, 26], [78, 26]].map(p => C(p[0], p[1], 19, WHITE, O) + [0, 120, 240].map(a => P('M0 0Q8-10 2-17A17 17 0 0 1 15-8Q10-2 0 0Z', RED, `transform="translate(${p[0]} ${p[1]}) rotate(${a})"`)).join('')).join(''),
  snowglobe: C(50, 42, 36, '#d9f1fb', O) + P('M50 18L66 44H34Z', '#2f8a4e') + P('M50 32L70 60H30Z', '#277a43') + P('M20 60Q50 50 80 60Q70 78 50 78Q30 78 20 60Z', WHITE) + C(30, 34, 3, WHITE) + C(72, 32, 3, WHITE) + C(66, 20, 3, WHITE) + P('M22 74H78L84 94H16Z', RED, O),
  'toy-drum': P('M14 40H86V74Q50 94 14 74Z', RED, O) + L('M16 46L32 80L50 48L68 80L84 46', GOLD, 4) + E(50, 40, 36, 12, WHITE, O) + L('M30 34L10 10M70 34L90 10', WOOD, 5) + C(9, 9, 5, GOLD) + C(91, 9, 5, GOLD),
  'bubble-light': P('M40 40Q34 14 50 4Q66 14 60 40Z', '#ffe45c', O) + C(50, 24, 4, WHITE) + C(52, 14, 3, WHITE) + P('M28 62Q28 40 50 40Q72 40 72 62Q72 78 50 78Q28 78 28 62Z', RED, O) + Rc(40, 76, 20, 18, 3, GREEN, O),
  'paper-angel': P('M50 40L18 24Q6 44 26 60ZM50 40L82 24Q94 44 74 60Z', '#dfe7ec', O) + P('M50 36L76 92H24Z', WHITE, O) + C(50, 30, 13, '#f6d9b8', O) + `<ellipse cx="50" cy="9" rx="15" ry="5" fill="none" stroke="${GOLD}" stroke-width="5"/>`,
  'reindeer-antlers': L('M40 90Q34 58 20 46Q8 34 14 12M22 48Q8 50 4 38M60 90Q66 58 80 46Q92 34 86 12M78 48Q92 50 96 38M27 54Q34 40 32 24M73 54Q66 40 68 24', WOOD, 8) + L('M28 90H72', RED, 9),
  pinecone: P('M50 6Q86 34 78 68Q68 94 50 94Q32 94 22 68Q14 34 50 6Z', '#7a4a25', O) + [[50, 26], [36, 42], [64, 42], [50, 56], [30, 62], [70, 62], [40, 76], [60, 76]].map(p => P(`M${p[0] - 11} ${p[1] - 5}q11 16 22 0z`, '#c08a50')).join(''),
  'toy-horn': P('M4 46L56 38L90 12V88L56 62L4 54Z', GOLD, O) + E(90, 50, 7, 38, '#d99a10', O) + L('M26 54Q26 78 44 76', RED, 6),
  icicles: Rc(8, 8, 84, 14, 6, '#e6f7ff', O) + P('M14 22H30L22 62ZM34 22H54L44 92ZM58 22H72L65 58ZM74 22H88L81 74Z', '#8fdcf5', O),
  'beesmas-tree-hat': P('M50 12L72 42H62L82 74H18L38 42H28Z', '#2f8a4e', O) + Rc(10, 72, 80, 14, 7, WHITE, O) + star(50, 12, 13, GOLD, `stroke="${INK}" stroke-width="2.5"`) + C(42, 60, 5, RED) + C(60, 62, 5, BLUE) + C(50, 44, 5, GOLD),
  'festive-wreath': `<circle cx="50" cy="48" r="31" fill="none" stroke="${INK}" stroke-width="25"/><circle cx="50" cy="48" r="31" fill="none" stroke="#2f8a4e" stroke-width="18"/>` + [[24, 32], [50, 17], [77, 34], [76, 64]].map(p => C(p[0], p[1], 5.4, RED)).join('') + P('M50 78L28 66V94ZM50 78L72 66V94Z', RED, O) + C(50, 79, 6, RED, O),
  'snow-tiara': P('M10 78L6 34L28 54L50 14L72 54L94 34L90 78Z', '#d9f1fb', O) + C(50, 58, 9, '#58c7f0', `stroke="${INK}" stroke-width="3"`) + C(26, 66, 5, '#58c7f0') + C(74, 66, 5, '#58c7f0') + C(50, 13, 6, WHITE, O),
  'lump-of-coal': P('M18 72L10 44L34 18L66 14L92 42L84 78L50 90Z', '#2a2d33', O) + P('M34 18L44 42L10 44ZM44 42L70 40L66 14ZM70 40L84 78L50 90Z', '#474c55'),
};

/* ---------- предметы ---------- */
const vial = (c, x = '') => Rc(40, 6, 20, 14, 3, WOOD, O) + P('M40 20H60V38Q82 48 82 68Q82 92 50 92Q18 92 18 68Q18 48 40 38Z', '#eaf6ff', O) + P('M22 60Q36 54 50 60Q64 66 78 60Q82 88 50 88Q18 88 22 60Z', c) + x;
const wax = (c, d, x = '') => P('M12 40L40 22H88L62 40Z', d, O) + P('M12 40H62V80H12Z', c, O) + P('M62 40L88 22V60L62 80Z', d, O) + x;
const die = (c, x, y, s, pip = INK) => at(x, y, s, P('M50 6L90 26V72L50 94L10 72V26Z', c, `stroke="${INK}" stroke-width="${4 / s}" stroke-linejoin="round"`) + L('M10 26L50 46L90 26M50 46V94', INK, 3 / s) + E(50, 26, 9, 5, pip) + C(30, 58, 6, pip) + C(24, 74, 5, pip) + C(38, 46, 5, pip) + C(64, 74, 5.5, pip) + C(78, 48, 5.5, pip));
const ticket = (c, x) => `<g transform="rotate(-14 50 50)">${P('M4 28H96V42Q86 50 96 58V72H4V58Q14 50 4 42Z', c, O)}${L('M26 32V68', WHITE, 3, 'stroke-dasharray="5 6"')}${x}</g>`;
const fruit = f => drawnIcon('field', f);
const bean = (x, y, c, a) => E(x, y, 14, 9, c, `stroke="${INK}" stroke-width="3" transform="rotate(${a} ${x} ${y})"`);
const ball = (x, y, c) => L(`M${x} ${y + 20}Q${x - 5} ${y + 40} ${x + 3} ${98}`, INK, 2.5) + E(x, y, 17, 21, c, `stroke="${INK}" stroke-width="3.5"`) + E(x - 6, y - 7, 4, 6, WHITE, 'fill-opacity=".7"');
const berry = (c, d) => C(36, 62, 23, c, O) + C(66, 66, 21, c, O) + C(54, 38, 21, d, O) + P('M54 22Q48 6 70 6Q72 20 54 22Z', leafG, `stroke="${INK}" stroke-width="3"`) + C(29, 55, 5, WHITE, 'fill-opacity=".8"') + C(48, 31, 4, WHITE, 'fill-opacity=".8"');
const cookie = (c, x) => C(50, 50, 41, c, O) + x;
const cog = (c, h) => [0, 45, 90, 135].map(a => Rc(40, 4, 20, 92, 4, c, `${O} transform="rotate(${a} 50 50)"`)).join('') + C(50, 50, 32, c) + C(50, 50, 13, h, O);
const ITEM = {
  'i-treat': cookie('#d9a05a', [[36, 36], [60, 32], [68, 56], [44, 62], [30, 56], [54, 48]].map(p => C(p[0], p[1], 5, '#6b3f1d')).join('')),
  'i-seed': P('M50 6Q84 40 76 70Q68 94 50 94Q32 94 24 70Q16 40 50 6Z', '#3a3f47', O) + L('M50 18V86M38 36Q32 60 40 82M62 36Q68 60 60 82', '#e9ecef', 5),
  'i-strawberry': fruit('strawberry'), 'i-pineapple': fruit('pineapple'), 'i-coconut': fruit('coconut'),
  'i-blueberry': C(50, 54, 38, '#4a6fd8', O) + P('M50 26L56 38L69 36L61 47L69 58L56 56L50 68L44 56L31 58L39 47L31 36L44 38Z', '#27429a') + C(30, 44, 5, '#c5d4ff'),
  'i-bitterberry': berry('#5b2a86', '#7a3fb0'), 'i-neonberry': berry('#1aff6b', '#c6ff2e'),
  'i-atomic': cookie('#7dff4a', [0, 60, 120].map(a => `<ellipse cx="50" cy="50" rx="30" ry="11" fill="none" stroke="${INK}" stroke-width="4" transform="rotate(${a} 50 50)"/>`).join('') + C(50, 50, 6, RED)),
  'i-red-extract': vial(RED, C(40, 74, 5, '#ff9a8a') + C(60, 78, 4, '#ff9a8a')), 'i-blue-extract': vial(BLUE, C(40, 74, 5, '#a9d8f7') + C(60, 78, 4, '#a9d8f7')),
  'i-enzymes': vial('#f0b52c', L('M34 74q8-8 16 0t16 0', '#fff0b0', 5)), 'i-oil': Rc(26, 28, 48, 64, 8, '#e8d98a', O) + Rc(38, 10, 24, 18, 3, INK) + P('M50 42Q64 58 50 70Q36 58 50 42Z', '#8a7a1c'),
  'i-glue': P('M22 38H78V84Q78 92 70 92H30Q22 92 22 84Z', WHITE, O) + Rc(22, 54, 56, 20, 0, '#ff9fd0') + P('M34 38L44 18H56L66 38Z', '#ff77f4', O) + Rc(44, 6, 12, 14, 3, '#ff77f4', O),
  'i-tropical': P('M16 40H84Q82 80 50 80Q18 80 16 40Z', '#6f4526', O) + E(50, 40, 34, 11, WHITE, O) + E(50, 40, 25, 7, '#ffb52e') + L('M58 40L74 4', RED, 6) + P('M20 34Q8 20 26 8Q44 10 40 30Z', GREEN, `stroke="${INK}" stroke-width="3"`),
  'i-purple-potion': vial(VIO, star(50, 74, 12, '#e2ccff')), 'i-super-smoothie': P('M22 30H78L68 92H32Z', '#ff8ac9', O) + P('M26 54H74L70 78H30Z', '#8d5cd6') + E(50, 28, 32, 13, WHITE, O) + C(50, 14, 8, RED, O) + L('M64 24L78 2', '#1ac95a', 6),
  'i-gumdrops': [[32, 60, PINK], [68, 60, '#58c7f0'], [50, 26, '#7fd05e']].map(p => P(`M${p[0] - 21} ${p[1] + 22}q0-42 21-42t21 42q-21 9-42 0z`, p[2], O) + shine(p[0] - 7, p[1] - 6, 10)).join(''),
  'i-moon': C(50, 50, 42, '#1f3a6b', O) + P('M62 18Q28 24 30 54Q36 84 68 78Q46 68 48 48Q48 30 62 18Z', '#ffe9a0') + star(72, 40, 7, WHITE),
  'i-glitter': P('M26 34H74L84 88Q50 98 16 88Z', '#cfd8f5', O) + Rc(28, 20, 44, 14, 4, INK) + star(38, 60, 11, '#58c7f0') + star(62, 54, 9, PINK) + star(56, 76, 10, GOLD) + star(18, 16, 8, GOLD) + star(84, 20, 7, PINK),
  'i-soft-wax': wax('#ffe08a', '#f0c04a'), 'i-hard-wax': wax('#d9a05a', '#a8743a', L('M22 52H52M22 66H44', '#8a5629', 4)), 'i-swirled-wax': wax('#e2ccff', '#8d5cd6', L('M37 60Q37 54 43 56Q48 62 40 68Q26 70 26 58Q30 46 46 48', '#8d5cd6', 5)), 'i-caustic-wax': wax('#7dff4a', '#2fae1c', P('M37 48L50 70H24Z', INK) + L('M37 56V62', '#7dff4a', 3)),
  'i-turpentine': Rc(24, 26, 52, 66, 6, '#dfe7ec', O) + Rc(24, 46, 52, 28, 0, '#f28c1c') + Rc(36, 8, 28, 18, 3, RED, O) + L('M36 60H64', WHITE, 6),
  'i-field-dice': die(WHITE, 10, 10, .8), 'i-smooth-dice': die('#8fdcf5', 0, 22, .56) + die('#8fdcf5', 44, 22, .56), 'i-loaded-dice': die(GOLD, 22, -2, .55) + die(GOLD, -2, 42, .55) + die(GOLD, 46, 42, .55),
  'i-stinger': P('M20 16L66 40Q82 52 92 92Q54 84 42 68Z', STEEL, O) + P('M20 16L66 40Q58 60 42 68Z', INK),
  'i-magic-bean': P('M30 18Q60 4 74 34Q90 70 62 90Q40 98 36 74Q36 60 26 50Q16 32 30 18Z', '#7fd05e', O) + L('M36 28Q50 20 58 38', '#d9ffb8', 5) + star(78, 18, 11, GOLD),
  'i-night-bell': P('M22 72Q30 62 30 40Q32 16 50 16Q68 16 70 40Q70 62 78 72Z', '#3c5bb8', O) + C(50, 82, 9, GOLD, O) + L('M50 16V6', INK, 6) + P('M52 32Q40 36 42 48Q46 58 58 56Q50 50 50 44Q48 38 52 32Z', '#ffe9a0'),
  'i-micro': Rc(16, 34, 68, 46, 8, '#6d7a86', O) + Rc(26, 44, 30, 22, 3, HONEY, `stroke="${INK}" stroke-width="3"`) + C(70, 50, 5, RED) + C(70, 64, 5, '#1ac95a') + P('M34 34L28 12H72L66 34Z', STEEL, O),
  'i-marshmallow': Rc(20, 26, 60, 58, 18, WHITE, O) + eyeW(38, 52) + eyeW(62, 52) + L('M42 66Q50 72 58 66', INK, 4) + C(30, 62, 5, '#ffb7c9') + C(70, 62, 5, '#ffb7c9') + L('M38 26Q34 12 26 10M62 26Q66 12 74 10', INK, 4),
  'i-jelly-beans': bean(30, 34, RED, 25) + bean(64, 28, BLUE, -30) + bean(48, 54, GOLD, 10) + bean(76, 58, '#7fd05e', 60) + bean(26, 70, PINK, -40) + bean(60, 80, VIO, 12),
  'i-frogs': Rc(12, 50, 76, 42, 5, '#c08a50', O) + L('M50 52V90', '#8a5629', 4) + [[32, 40], [68, 40]].map(p => E(p[0], p[1], 19, 15, GREEN, O) + C(p[0] - 9, p[1] - 13, 7, GREEN, O) + C(p[0] + 9, p[1] - 13, 7, GREEN, O)).join('') + Rc(12, 50, 76, 12, 3, '#d9a86a', O),
  'i-cloud': vial('#9fd9f5', P('M28 72Q30 60 42 62Q48 52 58 60Q72 58 72 72Z', WHITE)),
  'i-whirligig': L('M50 50V96', WOOD, 6) + [0, 90, 180, 270].map((a, i) => P('M50 50Q50 14 78 14Q76 44 50 50Z', i % 2 ? BLUE : RED, `${O} transform="rotate(${a} 50 50) translate(0 4)"`)).join('') + C(50, 50, 7, GOLD, O),
  'i-honeysuckle': [[-40, '#fff2c0'], [0, '#ffd27a'], [40, '#fff2c0']].map(p => `<g transform="rotate(${p[0]} 50 86)">${P('M46 86L44 40Q30 26 40 10Q50 20 50 26Q50 20 60 10Q70 26 56 40L54 86Z', p[1], `stroke="${INK}" stroke-width="3"`)}</g>`).join('') + P('M50 96Q26 96 20 80Q40 74 50 86Q60 74 80 80Q74 96 50 96Z', leafG, `stroke="${INK}" stroke-width="3"`),
  'i-balloons': ball(26, 34, RED) + ball(74, 34, WHITE) + ball(50, 28, '#ff9fd0'),
  'i-ticket': ticket(GOLD, star(62, 50, 15, WHITE)), 'i-ant-pass': ticket('#c24a28', E(62, 60, 9, 7, INK) + C(62, 46, 8, INK) + L('M54 54L44 50M70 54L80 50', INK, 4)), 'i-robo-pass': ticket('#4b5a66', Rc(48, 38, 30, 24, 6, STEEL) + L('M56 50H58M68 50H70', '#8dff09', 7)),
  'i-cog': cog(STEEL, '#fff8e6'),
  'i-drives': [[8, 12, WHITE], [52, 12, RED], [8, 54, BLUE], [52, 54, '#1ac95a']].map(p => Rc(p[0], p[1], 40, 34, 5, p[2], O) + Rc(p[0] + 9, p[1] + 20, 22, 7, 1, INK) + C(p[0] + 10, p[1] + 10, 3, INK)).join(''),
  'i-beequip-case': L('M36 30V18H64V30', INK, 6) + Rc(8, 30, 84, 56, 8, WOOD, O) + L('M8 54H92', INK, 4) + P('M50 42L62 49V63L50 70L38 63V49Z', HONEY, `stroke="${INK}" stroke-width="3"`),
  'i-translator': Rc(26, 22, 48, 70, 8, '#4b5a66', O) + L('M64 22V4', INK, 5) + Rc(34, 32, 32, 22, 3, '#8dff09', `stroke="${INK}" stroke-width="3"`) + [[40, 66], [50, 66], [60, 66], [40, 78], [50, 78], [60, 78]].map(p => C(p[0], p[1], 3.6, WHITE)).join(''),
  'i-spirit-petal': P('M50 6Q90 36 74 72Q64 94 50 94Q36 94 26 72Q10 36 50 6Z', '#ffc4e4', O) + L('M50 24V82M50 50L36 38M50 62L64 48', '#ff77b8', 4) + star(80, 20, 9, WHITE),
  'i-present': Rc(12, 38, 76, 52, 5, RED, O) + Rc(6, 28, 88, 16, 4, RED, O) + Rc(42, 28, 16, 62, 0, GOLD) + P('M50 28Q24 26 26 10Q42 4 50 28ZM50 28Q76 26 74 10Q58 4 50 28Z', GOLD, O),
  'i-snowflake': C(50, 50, 44, '#3b8ed1') + [0, 60, 120].map(a => `<g transform="rotate(${a} 50 50)">${L('M50 14V86M40 20L50 30L60 20M40 80L50 70L60 80', WHITE, 5)}</g>`).join(''),
  'i-gingerbread': C(28, 20, 11, '#b8722c', O) + C(72, 20, 11, '#b8722c', O) + P('M50 12Q76 12 76 34Q76 46 68 52L90 56Q96 72 72 70L76 94H56L50 82L44 94H24L28 70Q4 72 10 56L32 52Q24 46 24 34Q24 12 50 12Z', '#c98440', O) + eyeW(41, 32) + eyeW(59, 32) + L('M42 42Q50 48 58 42', WHITE, 3.5) + C(50, 60, 3.6, RED) + C(50, 72, 3.6, '#1ac95a'),
  'i-festive-bean': P('M30 18Q60 4 74 34Q90 70 62 90Q40 98 36 74Q36 60 26 50Q16 32 30 18Z', RED, O) + L('M34 24Q46 34 60 16M36 48Q54 58 76 40M40 74Q58 78 80 62', WHITE, 7),
};
for (const [k, c] of Object.entries(NECTARS)) ITEM['i-vial-' + k.slice(2)] = vial(c[2], P('M50 62Q58 72 50 80Q42 72 50 62Z', WHITE));

/* ---------- плантаторы и нектар ---------- */
const pot = (c, rim, grow, x = '') => grow + P('M20 52H80L70 94H30Z', c, O) + Rc(14, 44, 72, 14, 4, rim, O) + x;
const sprout = L('M50 48V24', leafG, 6) + P('M50 32Q28 34 24 12Q46 10 50 32Z', '#7fd05e', O) + P('M50 26Q70 26 76 6Q54 4 50 26Z', '#7fd05e', O);
const POT = {
  'pl-paper': pot('#f4f4ef', '#dfe7ec', sprout, L('M34 66H64M36 78H62', '#b9c5cd', 4)), 'pl-ticket': pot(GOLD, '#d99a10', sprout, star(50, 74, 13, WHITE)), 'pl-sticker': pot('#ffd0e6', PINK, sprout, C(50, 75, 13, '#ffd93b', `stroke="${INK}" stroke-width="3"`) + C(46, 73, 2, INK) + C(54, 73, 2, INK) + L('M45 79Q50 83 55 79', INK, 2.5)),
  'pl-festive': pot(RED, WHITE, sprout, L('M34 62L40 88M50 62V90M66 62L60 88', WHITE, 5)), 'pl-plastic': pot('#58c7f0', '#2f9fce', sprout), 'pl-candy': pot('#ff9fd0', '#ff77b8', L('M50 46V28', WHITE, 6) + C(50, 20, 17, RED, O) + L('M50 20Q50 12 58 16Q62 26 50 30Q38 28 40 16', WHITE, 4)),
  'pl-red-clay': pot('#c0442c', '#8f2d1b', sprout), 'pl-blue-clay': pot('#3f73b5', '#28508a', sprout), 'pl-tacky': pot('#7fd05e', PINK, sprout, [[36, 68], [54, 66], [44, 82], [62, 80]].map((p, i) => C(p[0], p[1], 5, [GOLD, RED, BLUE, VIO][i])).join('')),
  'pl-pesticide': pot('#c9e02a', INK, sprout, P('M50 62L63 86H37Z', INK) + L('M50 70V77M50 82V82.5', '#c9e02a', 3.5)), 'pl-heat': pot('#5a1c12', '#f28c1c', flame(50, 44, 1.1), L('M32 72L44 64L54 76L68 66', '#ff8a3a', 5)), 'pl-hydroponic': pot('#d9f1fb', STEEL, sprout, P('M27 72Q38 66 50 72Q62 78 73 72L69 91H31Z', '#58c7f0')),
  'pl-petal': pot('#fff2f8', '#ff9fd0', petals(50, 24, 6, 13, 8, 12, '#ff9fd0') + C(50, 24, 8, '#fff2a8', `stroke="${INK}" stroke-width="3"`)), 'pl-plenty': pot('#7a4fd0', GOLD, sprout + C(26, 34, 8, RED, `stroke="${INK}" stroke-width="3"`) + C(76, 34, 8, '#1aff6b', `stroke="${INK}" stroke-width="3"`), star(50, 75, 14, GOLD)),
};

/* ---------- места ---------- */
const shop = (c, x, wall = '#f6e3bd') => Rc(14, 40, 72, 52, 3, wall, O) + P('M10 14H90L96 40Q88 50 79 40Q70 50 60 40Q50 50 40 40Q30 50 21 40Q12 50 4 40Z', c, O) + P('M29 14L22 41Q30 50 40 40L43 14ZM57 14L60 40Q70 50 79 40L71 14Z', WHITE, 'fill-opacity=".85"') + at(29, 48, .42, x);
const box = (c, x) => Rc(18, 8, 64, 84, 9, c, O) + Rc(27, 18, 46, 42, 5, WHITE, `stroke="${INK}" stroke-width="3"`) + at(31, 20, .38, x) + Rc(32, 68, 36, 15, 4, INK);
const cards = c => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => Rc(10 + i % 3 * 28, 10 + (i / 3 | 0) * 28, 24, 24, 4, i === 1 || i === 6 ? GOLD : c, `stroke="${INK}" stroke-width="3"`)).join('') + star(50, 22, 8, WHITE) + star(22, 78, 8, WHITE);
const boost = c => Rc(12, 74, 76, 18, 5, '#6d7a86', O) + P('M50 6L82 42H64V72H36V42H18Z', c, O);
const cannon = c => `<g transform="rotate(-32 50 60)">${Rc(24, 36, 66, 32, 8, c, O)}${Rc(82, 32, 12, 40, 4, INK)}</g>` + C(34, 74, 19, WOOD, O) + C(34, 74, 6, INK);
const summon = (c, x) => P('M18 92L28 62H72L82 92Z', '#8fa0ab', O) + E(50, 62, 26, 8, c, O) + at(24, 2, .52, x);
const cloudP = P('M14 70Q2 66 8 50Q12 38 26 42Q30 18 52 22Q72 24 74 42Q94 40 94 58Q94 72 80 72Z', WHITE, O);
const PLACE = {
  's-noob': shop('#5aa83a', TI('scooper')), 's-pro': shop('#f28c1c', TI('honey-dipper')), 's-blue': shop(BLUE, C(50, 50, 40, BLUE, O) + C(38, 40, 9, WHITE)), 's-red': shop(RED, flame(50, 92, 2.4)),
  's-top': shop('#6f7f8a', FI('mountain')), 's-badge': shop(GOLD, star(50, 50, 46, GOLD, O)), 's-petal': petals(50, 50, 8, 29, 14, 22, '#ff9fd0') + C(50, 50, 25, '#fff2a8', O) + eyeW(42, 46) + eyeW(58, 46) + L('M40 57Q50 66 60 57', INK, 4), 's-coco': P('M4 92Q6 22 50 14Q94 22 96 92Z', '#7d6a55', O) + P('M28 92Q30 48 50 44Q70 48 72 92Z', INK) + at(6, 8, .34, FI('coconut')),
  's-dapper': shop('#2b344c', pot('#58c7f0', '#2f9fce', sprout)), 's-gummy': P('M4 92Q6 22 50 14Q94 22 96 92Z', PINK, O) + P('M28 92Q30 48 50 44Q70 48 72 92Z', '#7a2a78') + P('M8 60Q18 78 26 56Q36 74 44 40Q30 14 16 38Z', '#1aff6b', 'fill-opacity=".8"'), 's-lava': P('M4 60Q16 50 28 60T52 60T76 60T96 60V94H4Z', '#f28c1c', O) + Rc(10, 34, 24, 14, 3, '#4b3a3a', O) + Rc(44, 18, 24, 14, 3, '#4b3a3a', O) + Rc(72, 40, 22, 14, 3, '#4b3a3a', O) + C(30, 76, 5, '#ffe45c') + C(66, 80, 6, '#ffe45c'), 's-moon': C(50, 50, 43, '#1f3a6b', O) + P('M58 16Q28 22 30 50Q36 76 64 70Q46 62 48 44Q48 28 58 16Z', '#ffe9a0') + Rc(56, 74, 24, 9, 3, '#cfd8f5'),
  's-sticker': shop(PINK, TI('sticker-seeker')), 's-robo': shop('#4b5a66', drawnIcon('bear', 'robo-bear')), 's-ticket': P('M50 6L94 44V92H6V44Z', GOLD, O) + P('M50 6L66 44V92H34V44Z', WHITE) + P('M50 48L64 92H36Z', INK) + star(50, 28, 10, RED), 's-egg': shop('#c9a75c', eggIcon('basic-egg')), 's-treat': shop(RED, ITEM['i-treat']), 's-jelly': shop('#ffb7e0', eggIcon('royal-jelly')),
  's-ticketshop': shop(GOLD, ITEM['i-ticket']), 's-gumdrop': shop(PINK, ITEM['i-gumdrops']), 's-bean': shop('#7fd05e', ITEM['i-magic-bean']), 's-stinger': shop('#8fa0ab', ITEM['i-stinger']),
  'p-converter': Rc(10, 40, 80, 50, 8, '#6d7a86', O) + P('M22 40L12 10H60L50 40Z', STEEL, O) + P('M62 56L78 65V81L62 90L46 81V65Z', HONEY, `stroke="${INK}" stroke-width="3"`) + C(24, 56, 5, RED) + C(24, 72, 5, '#1ac95a'),
  'p-blue-boost': boost(BLUE), 'p-red-boost': boost(RED), 'p-white-boost': boost(WHITE), 'p-honeystorm': summon(HONEY, cloudP + drop(HONEY, `${O} transform="translate(34 66) scale(.34)"`)), 'p-sprout': summon('#7fd05e', at(0, 0, 1.6, L('M31 60V30', leafG, 6) + P('M31 38Q12 38 8 18Q28 18 31 38ZM31 32Q50 32 56 12Q34 12 31 32Z', '#7fd05e', O))), 'p-meteor': summon(VIO, C(36, 68, 26, '#6b5a7a', O) + L('M56 46L92 8M64 62L96 36M40 38L64 8', '#c9a8ff', 8)),
  'p-wealth': C(50, 52, 40, GOLD, O) + C(50, 52, 29, WHITE, `stroke="${INK}" stroke-width="3"`) + L('M50 34V52L64 60', INK, 6) + L('M38 6H62', INK, 7), 'p-red-cannon': cannon(RED), 'p-yellow-cannon': cannon(GOLD),
  'p-star-hall': P('M8 92V44L50 8L92 44V92Z', VIO, O) + star(50, 46, 24, GOLD, O) + Rc(38, 70, 24, 22, 2, INK), 'p-moon-gen': P('M14 92L24 66H76L86 92Z', '#8fa0ab', O) + C(50, 38, 32, '#1f3a6b', O) + P('M57 16Q34 20 36 40Q40 58 60 54Q48 48 49 36Q50 24 57 16Z', '#ffe9a0'),
  'p-blender': P('M26 8H74L66 60H34Z', '#d9f1fb', O) + P('M29 28H71L66 58H34Z', VIO) + L('M40 44L50 36L60 48', WHITE, 5) + Rc(28, 60, 44, 30, 6, '#4b5a66', O) + C(50, 75, 7, RED),
  'p-stack': [0, 1, 2, 3].map(i => `<g transform="rotate(${[-6, 5, -3, 8][i]} 50 ${78 - i * 17})">${Rc(16, 66 - i * 17, 68, 22, 6, [BLUE, GOLD, '#7fd05e', PINK][i], O)}</g>`).join('') + C(50, 24, 5, WHITE), 'p-printer': Rc(26, 6, 48, 30, 3, WHITE, O) + star(50, 21, 9, PINK) + Rc(8, 34, 84, 38, 8, '#6d7a86', O) + Rc(26, 58, 48, 34, 3, WHITE, O) + C(50, 75, 11, '#ffd93b', `stroke="${INK}" stroke-width="3"`) + C(80, 46, 4, '#1ac95a'),
  'p-nectar-pot': P('M20 30H80Q92 60 74 92H26Q8 60 20 30Z', '#c9743c', O) + E(50, 30, 32, 11, '#84b77a', O) + P('M34 34q2 26 9 26t8-24z', '#84b77a'), 'p-condenser': Rc(12, 50, 34, 42, 6, STEEL, O) + L('M29 50V22H70V44', INK, 9) + L('M29 50V22H70V44', '#c39bb1', 4) + at(46, 42, .5, vial('#c39bb1')),
  'p-wind-shrine': Rc(8, 78, 84, 14, 3, '#8fa0ab', O) + Rc(16, 34, 12, 44, 2, '#dfe7ec', O) + Rc(72, 34, 12, 44, 2, '#dfe7ec', O) + P('M4 34L50 6L96 34Z', '#9fd9f5', O) + L('M38 52H58Q66 52 64 44M36 64H52', '#58c7f0', 6),
  'p-mm': cards(BLUE), 'p-mm-mega': cards(RED), 'p-mm-night': cards('#1f3a6b'), 'p-mm-extreme': cards(VIO),
  'p-d-honey': box(HONEY, drop(HONEY)), 'p-d-treat': box('#c08a50', ITEM['i-treat']), 'p-d-blueberry': box(BLUE, ITEM['i-blueberry']), 'p-d-strawberry': box(RED, ITEM['i-strawberry']), 'p-d-coconut': box('#6f4526', ITEM['i-coconut']), 'p-d-jelly': box('#ffb7e0', eggIcon('royal-jelly')), 'p-d-glue': box(PINK, ITEM['i-glue']), 'p-d-ant': box('#c24a28', ITEM['i-ant-pass']), 'p-d-robo': box('#4b5a66', ITEM['i-robo-pass']),
};
function TI(id) { return drawnIcon('tool', id); }
function FI(id) { return drawnIcon('field', id); }

/* ---------- события ---------- */
const EVENT = {
  honeystorm: cloudP.replace(WHITE, '#ffe08a') + [[26, 80], [50, 84], [74, 80]].map(p => drop(HONEY, `${O} transform="translate(${p[0] - 9} ${p[1] - 9}) scale(.2)"`)).join(''),
  meteor: L('M50 44L92 4M60 60L96 30M36 38L62 4', '#e2ccff', 9) + C(36, 66, 27, '#6b5a7a', O) + C(28, 60, 6, '#46394f') + C(44, 74, 5, '#46394f') + C(44, 56, 4, '#46394f'),
  sprouts: L('M50 92V36', leafG, 9) + P('M50 60Q20 60 12 34Q44 30 50 60ZM50 52Q80 52 88 26Q56 22 50 52Z', '#7fd05e', O) + star(50, 22, 17, GOLD, O) + P('M22 94Q50 74 78 94Z', WOOD, O),
  puffshrooms: Rc(38, 48, 24, 42, 8, '#f0dfae', O) + P('M8 54Q10 12 50 12Q90 12 92 54Q50 66 8 54Z', '#a8683a', O) + C(32, 36, 8, '#f0dfae') + C(58, 28, 6, '#f0dfae') + C(74, 44, 6, '#f0dfae'),
  'moon-night': C(50, 50, 44, '#1f3a6b', O) + P('M58 18Q30 24 32 50Q38 76 64 70Q46 62 48 46Q48 30 58 18Z', '#ffe9a0') + [[72, 32], [78, 54], [70, 74], [22, 70]].map(p => C(p[0], p[1], 4, GOLD)).join(''),
  beesmas: P('M50 14L72 42H62L80 66H68L86 86H14L32 66H20L38 42H28Z', '#2f8a4e', O) + star(50, 14, 14, GOLD, `stroke="${INK}" stroke-width="3"`) + C(44, 54, 5, RED) + C(60, 72, 5, BLUE) + C(36, 76, 5, HONEY),
  snowstorm: cloudP.replace(WHITE, '#d9ecf7') + [[24, 84], [50, 88], [76, 84]].map(p => L(`M${p[0]} ${p[1] - 9}v18M${p[0] - 8} ${p[1] - 5}l16 10M${p[0] + 8} ${p[1] - 5}l-16 10`, WHITE, 3.6)).join(''),
  'ant-challenge': drawnIcon('field', 'ant'), 'stick-bug-challenge': C(50, 50, 44, '#cfe8a8', O) + at(12, 10, .78, drawnIcon('mob', 'stick-bug')), 'robo-challenge': cog('#8dff09', '#4b5a66') + at(24, 24, .52, drawnIcon('bear', 'robo-bear')),
  'retro-challenge': [[8, 62], [40, 62], [72, 62], [24, 42], [56, 42]].map(p => Rc(p[0], p[1], 28, 17, 2, '#c0442c', O)).join('') + `<g transform="rotate(40 50 40)">${P('M44 -8L50 -18L56 -8V44H44Z', STEEL, O)}${Rc(34, 42, 32, 8, 2, GOLD, O)}${Rc(45, 50, 10, 18, 2, WOOD, O)}</g>`,
};
const MOB = {
  aphid: legs6(INK) + E(50, 62, 28, 28, '#9ad65a') + C(50, 34, 16, '#7dbb3e') + L('M42 22Q36 8 26 8M58 22Q64 8 74 8', INK, 3.5) + eyes(34, 8), 'bean-bugs': legs6(INK) + E(50, 60, 30, 26, PINK) + E(40, 52, 9, 6, '#ffd0fb') + C(50, 32, 15, '#58c7f0') + eyes(32, 8),
  'cave-monster': P('M8 92Q8 22 50 14Q92 22 92 92Q78 80 66 92Q58 80 50 92Q42 80 34 92Q22 80 8 92Z', '#4a4458', O) + C(34, 48, 10, '#ff4a3a') + C(66, 48, 10, '#ff4a3a') + C(34, 48, 4, INK) + C(66, 48, 4, INK) + P('M30 66H70L64 78L57 68L50 80L43 68L36 78Z', WHITE),
  'stick-nymph': L('M32 86L48 58L62 30', '#b07a3e', 11) + L('M44 64L22 58M50 56L74 62M56 42L38 32', '#b07a3e', 5) + L('M62 30L76 20M62 30L66 12', '#7fd05e', 4) + C(58, 34, 5, WHITE) + C(58, 34, 2.4, INK),
  mechsquito: E(24, 34, 22, 9, '#d9f1fb', `${O} transform="rotate(24 24 34)"`) + E(76, 34, 22, 9, '#d9f1fb', `${O} transform="rotate(-24 76 34)"`) + Rc(34, 30, 32, 40, 10, '#8fa0ab', O) + C(43, 44, 5, RED) + C(57, 44, 5, RED) + L('M50 70V96', INK, 5) + L('M36 66L22 84M64 66L78 84', INK, 4),
  cogmower: C(28, 76, 17, INK) + C(72, 76, 17, INK) + C(28, 76, 7, STEEL) + C(72, 76, 7, STEEL) + Rc(12, 36, 76, 34, 8, '#c9743c', O) + Rc(26, 14, 48, 26, 8, '#8fa0ab', O) + C(41, 27, 5, '#8dff09') + C(59, 27, 5, '#8dff09'),
  cogturret: P('M22 92L36 56H64L78 92Z', '#6d7a86', O) + C(44, 42, 25, '#8fa0ab', O) + Rc(56, 32, 40, 18, 4, '#4b5a66', O) + C(42, 40, 9, RED, `stroke="${INK}" stroke-width="3"`),
};
MOB['mega-mechsquito'] = MOB.mechsquito.replace('#8fa0ab', RED).replaceAll(`5" fill="${RED}"`, `5" fill="${GOLD}"`).replaceAll('5" fill="#e14a37"', '5" fill="#f5c518"') + P('M36 30L40 14L50 24L60 14L64 30Z', GOLD, O);
const GUIDE = {
  codes: Rc(6, 26, 88, 48, 9, WHITE, O) + L('M20 50H40', INK, 6, 'stroke-dasharray="1 11"') + L('M44 50H64', INK, 6, 'stroke-dasharray="1 11"') + L('M76 38V62', RED, 5),
  badges: P('M32 54L20 96L40 84L50 96L60 84L80 96L68 54Z', RED, O) + C(50, 38, 32, GOLD, O) + star(50, 39, 18, WHITE), crafting: PLACE['p-blender'],
  beequips: at(0, 14, .86, `<g transform="translate(6 4)">${drawnIcon('bee', 'basic-bee')}</g>`) + at(30, -8, .5, EQ['elf-cap']),
  mutations: C(50, 50, 43, '#c6ff2e', O) + [0, 120, 240].map(a => P('M50 42L36 18Q50 9 64 18Z', INK, `transform="rotate(${a} 50 50)"`)).join('') + C(50, 50, 7, INK), trading: L('M12 34H78M64 18L82 34L64 50', '#1ac95a', 10) + L('M88 68H22M36 52L18 68L36 84', BLUE, 10),
};
Object.assign(drawnIcon.more, { wear: id => WEAR_ICON[id], amulet: id => AMULET_ICON[id], beequip: id => EQ[id], item: id => ITEM[id], planter: id => POT[id], nectar: id => drop(NECTARS[id][2]) + L('M32 64Q32 78 44 82', WHITE, 6), place: id => PLACE[id], event: id => EVENT[id], mob: id => MOB[id], guide: id => GUIDE[id] });
})();
