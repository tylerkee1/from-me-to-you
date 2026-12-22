/* Pickle's Minnow Madness — game UI, art and sound. */
{
const E = window.SlotEngine;
const $ = s => document.querySelector(s);
const wait = ms => new Promise(r => setTimeout(r, ms));
const BET = 10;
// What the bank buys Pickle, and the real prize that comes with it. After the palace, every extra $15,000 adds a gold star and wins the palace prize again.
const HOMES = [[0, 'Cardboard box'], [1000, 'Cat Bed'], [5000, 'Cat Condo', "I'll buy you coffee"], [15000, 'Golden Palace', 'Dinner anywhere you want']], STAR_EVERY = 15000;

/* ---------- art (original drawings) ---------- */
const XMAS = isXmas((d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`)(new Date()));
document.body.classList.toggle('xmas', XMAS);
const OL = '#5a2e0e', OR = '#f39a3d', ORD = '#d9742a', CR = '#fff4e6';
// Pickle: round head, big sparkly green eyes, pink nose, white chin, soft tabby stripes.
const catHead = `
 <path d="M17 44 Q13 16 22 9 Q34 13 45 27 Z" fill="${OR}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M23 36 Q21 20 25 16 Q32 19 38 27 Z" fill="#f7b8b0"/>
 <path d="M83 44 Q87 16 78 9 Q66 13 55 27 Z" fill="${OR}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M77 36 Q79 20 75 16 Q68 19 62 27 Z" fill="#f7b8b0"/>
 <ellipse cx="50" cy="58" rx="41" ry="34" fill="${OR}" stroke="${OL}" stroke-width="3"/>
 <g stroke="${ORD}" stroke-width="3.4" stroke-linecap="round" fill="none">
  <path d="M50 26 v8"/><path d="M42 28 q1.5 3.5 0 7"/><path d="M58 28 q-1.5 3.5 0 7"/>
  <path d="M11 55 h8"/><path d="M89 55 h-8"/>
 </g>
 <ellipse cx="22" cy="69" rx="7" ry="4.2" fill="#ff8f9a" opacity=".55"/><ellipse cx="78" cy="69" rx="7" ry="4.2" fill="#ff8f9a" opacity=".55"/>
 <circle cx="43" cy="73" r="9" fill="${CR}"/><circle cx="57" cy="73" r="9" fill="${CR}"/><ellipse cx="50" cy="79" rx="8" ry="6" fill="${CR}"/>
 <g class="eyes">
  <circle cx="33" cy="55" r="11.5" fill="#a6cf63" stroke="${OL}" stroke-width="2.4"/>
  <circle cx="67" cy="55" r="11.5" fill="#a6cf63" stroke="${OL}" stroke-width="2.4"/>
  <ellipse cx="33" cy="56" rx="7" ry="8.5" fill="#1d1d1d"/><ellipse cx="67" cy="56" rx="7" ry="8.5" fill="#1d1d1d"/>
  <circle cx="36.5" cy="51.5" r="3.6" fill="#fff"/><circle cx="70.5" cy="51.5" r="3.6" fill="#fff"/>
  <circle cx="30" cy="60" r="1.7" fill="#fff"/><circle cx="64" cy="60" r="1.7" fill="#fff"/>
 </g>
 <path d="M46 66 h8 q0 2 -4 5 q-4 -3 -4 -5z" fill="#f59aa5" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>
 <path d="M50 71 q-2.5 4.5 -6.5 2 M50 71 q2.5 4.5 6.5 2" stroke="${OL}" stroke-width="2" fill="none" stroke-linecap="round"/>
 <g stroke="#fff" stroke-width="1.3" opacity=".9"><path d="M34 72 L10 69"/><path d="M34 75 L11 78"/><path d="M66 72 L90 69"/><path d="M66 75 L89 78"/></g>` + (XMAS ? XHAT : '');

const heroSVG = `<svg viewBox="0 0 220 250" aria-hidden="true">
 <g class="tail">
  <path d="M150 226 C 194 230, 212 200, 202 168 C 198 154, 188 146, 180 148" stroke="${OL}" stroke-width="25" fill="none" stroke-linecap="round"/>
  <path d="M150 226 C 194 230, 212 200, 202 168 C 198 154, 188 146, 180 148" stroke="${OR}" stroke-width="18" fill="none" stroke-linecap="round"/>
  <path d="M150 226 C 194 230, 212 200, 202 168 C 198 154, 188 146, 180 148" stroke="${ORD}" stroke-width="18" fill="none" stroke-dasharray="6 12"/>
  <path d="M194 156 C 190 149, 184 147, 180 148" stroke="#fff0d8" stroke-width="17" fill="none" stroke-linecap="round"/>
 </g>
 <path d="M56 238 C 40 182, 64 128, 110 124 C 156 128, 180 182, 164 238 Z" fill="${OR}" stroke="${OL}" stroke-width="3.5"/>
 <g stroke="${ORD}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M64 190 q12 4 16 16"/><path d="M156 190 q-12 4 -16 16"/></g>
 <path d="M94 146 q16 20 32 0 q-2 30 -16 38 q-14 -8 -16 -38z" fill="${CR}"/>
 <ellipse cx="94" cy="232" rx="17" ry="10" fill="#fff0d8" stroke="${OL}" stroke-width="3"/>
 <ellipse cx="126" cy="232" rx="17" ry="10" fill="#fff0d8" stroke="${OL}" stroke-width="3"/>
 <g stroke="${OL}" stroke-width="2" stroke-linecap="round"><path d="M88 236 v-5"/><path d="M100 236 v-5"/><path d="M120 236 v-5"/><path d="M132 236 v-5"/></g>
 <path d="M76 132 Q110 148 144 132" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/>
 <path d="M76 132 Q110 148 144 132" stroke="#6fbf3a" stroke-width="7" fill="none" stroke-linecap="round"/>
 <circle cx="110" cy="146" r="7" fill="#ffd23f" stroke="${OL}" stroke-width="2.5"/><path d="M106 147 h8" stroke="${OL}" stroke-width="1.6"/>
 <g transform="translate(44,12) scale(1.32)">${catHead}</g>
</svg>`;

let spring = '';
for (let i = 0; i <= 12; i++) spring += `${50 + (i % 2 ? 6 : -6) + i * 0.4},${84 - i * 2.7} `;

const RAYS = Array.from({ length: 10 }, (_, k) => {
 const a = k * 36 * Math.PI / 180, d = 0.12, p = (t, r) => `${(50 + r * Math.sin(t)).toFixed(1)},${(50 - r * Math.cos(t)).toFixed(1)}`;
 return `<path d="M50,50 L${p(a - d, 40)} L${p(a + d, 40)}Z"/>`;
}).join('');
const STAR = (x, y, r) => `<path d="M${x} ${y - r} L${x + r * .28} ${y - r * .28} L${x + r} ${y} L${x + r * .28} ${y + r * .28} L${x} ${y + r} L${x - r * .28} ${y + r * .28} L${x - r} ${y} L${x - r * .28} ${y - r * .28}Z"/>`;
function fishSVG(gold) {
 const line = gold ? '#7a4d00' : '#06325e';
 return `<svg viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="47" fill="url(#${gold ? 'gRingGold' : 'gRing'})" stroke="#4a1e00" stroke-width="2.5"/>
  <circle cx="50" cy="50" r="39" fill="url(#${gold ? 'gDiskGold' : 'gDisk'})" stroke="#fff6c0" stroke-width="1.6"/>
  <g fill="#fff" opacity=".16">${RAYS}</g>
  <g transform="translate(13,14) scale(.74)">
   <path d="M42 34 L52 16 L64 36" fill="${gold ? '#fff2a0' : '#ff7a4a'}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
   <path d="M10 50 C 26 26, 62 26, 76 48 L 96 28 L 90 50 L 96 72 L 76 52 C 62 74, 26 74, 10 50Z" fill="url(#${gold ? 'gGold' : 'gFishHot'})" stroke="${line}" stroke-width="3.4" stroke-linejoin="round"/>
   <path d="M46 62 L52 76 L60 62" fill="${gold ? '#fff2a0' : '#ff7a4a'}" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>
   <path d="M18 44 C 34 34, 56 34, 70 44" stroke="#fff" stroke-width="4" fill="none" opacity=".85" stroke-linecap="round"/>
   <g stroke="${line}" stroke-width="1.6" fill="none" opacity=".45"><path d="M42 44 q5 5 0 10"/><path d="M51 44 q5 5 0 10"/><path d="M60 45 q5 5 0 10"/></g>
   <path d="M33 38 q-6 12 0 24" stroke="${line}" stroke-width="2.4" fill="none"/>
   <circle cx="23" cy="47" r="7" fill="#fff" stroke="${line}" stroke-width="2.2"/><circle cx="22" cy="47.5" r="4" fill="#111"/><circle cx="24" cy="45.5" r="1.6" fill="#fff"/>
  </g>
  <g fill="#fff">${STAR(80, 22, 7)}${STAR(20, 76, 5)}${STAR(78, 80, 4)}</g>
  <path d="M18 34 Q50 2 82 34" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/></svg>`;
}

const SYM = {
 CAT: `<svg viewBox="0 0 100 100">${catHead}<rect x="22" y="85" width="56" height="16" rx="8" fill="${OL}"/><text x="50" y="98" text-anchor="middle" font-family="Luckiest Guy" font-size="15" fill="#ffd23f">WILD</text></svg>`,
 MOUSE: `<svg viewBox="0 0 100 100">
  <path d="M80 66 C 96 66, 98 84, 86 86 C 76 88, 74 76, 84 76" stroke="#5c3a2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M10 66 C 12 42, 40 30, 62 36 C 80 42, 88 58, 82 72 C 70 82, 28 82, 10 66Z" fill="#a9b0b8" stroke="#3a3f45" stroke-width="3"/>
  <path d="M24 72 C 40 80, 66 80, 80 70" stroke="#d3d8de" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="38" cy="34" r="13" fill="#a9b0b8" stroke="#3a3f45" stroke-width="3"/><circle cx="38" cy="34" r="7.5" fill="#f4b3c0"/>
  <circle cx="26" cy="54" r="3.6" fill="#1d1d1d"/><circle cx="27.2" cy="52.8" r="1.2" fill="#fff"/>
  <circle cx="10" cy="65" r="4.5" fill="#f29cb0" stroke="#3a3f45" stroke-width="2"/>
  <g stroke="#3a3f45" stroke-width="1.3"><path d="M14 64 L2 58"/><path d="M14 67 L1 69"/></g></svg>`,
 GLOBE: `<svg viewBox="0 0 100 100">
  <path d="M30 96 Q50 80 70 96 Z" fill="#e3f3f8" stroke="#5f8796" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="45" y="84" width="10" height="7" rx="2" fill="#dfe7ea" stroke="#5f8796" stroke-width="2"/>
  <polyline points="${spring}" fill="none" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round"/>
  <rect x="41" y="46" width="22" height="8" rx="2.5" fill="#eef3f5" stroke="#5f8796" stroke-width="2.4"/>
  <circle cx="52" cy="26" r="23" fill="url(#gGlobe)" stroke="#5f8796" stroke-width="2.6"/>
  <g fill="#8a5a33" stroke="#5a3a1e" stroke-width="1"><circle cx="43" cy="41" r="4"/><circle cx="52" cy="43" r="4"/><circle cx="61" cy="40" r="4"/><circle cx="47" cy="35" r="3.6"/><circle cx="57" cy="35" r="3.6"/><circle cx="52" cy="30" r="3.2"/></g>
  <path d="M38 16 Q42 8 52 7" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
 TREE: `<svg viewBox="0 0 100 100">
  <rect x="10" y="84" width="80" height="11" rx="4" fill="#5f8f8a" stroke="${OL}" stroke-width="3"/>
  <rect x="26" y="40" width="12" height="46" fill="#e6c995" stroke="${OL}" stroke-width="2.5"/>
  <rect x="64" y="28" width="12" height="58" fill="#e6c995" stroke="${OL}" stroke-width="2.5"/>
  <g stroke="#b88d55" stroke-width="1.6">${[46, 52, 58, 64, 70, 76].map(y => `<path d="M27 ${y} h10"/>`).join('')}${[36, 42, 48, 54, 60, 66, 72, 78].map(y => `<path d="M65 ${y} h10"/>`).join('')}</g>
  <rect x="12" y="14" width="38" height="28" rx="5" fill="#5f8f8a" stroke="${OL}" stroke-width="3"/>
  <circle cx="31" cy="29" r="8" fill="#24524f"/>
  <rect x="50" y="22" width="40" height="9" rx="4" fill="#5f8f8a" stroke="${OL}" stroke-width="3"/>
  <path d="M84 31 v14" stroke="${OL}" stroke-width="1.8"/><circle cx="84" cy="49" r="5" fill="#e25b5b" stroke="${OL}" stroke-width="2"/></svg>`,
 BIRD: `<svg viewBox="0 0 100 100">
  <path d="M50 2 V20" stroke="#8a6a4a" stroke-width="2.5"/><circle cx="50" cy="21" r="3" fill="#8a6a4a"/>
  <path d="M64 60 C 80 58, 94 66, 96 78 C 86 76, 76 74, 64 70Z" fill="#a8101e" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M66 64 C 80 66, 88 74, 88 84" stroke="#e23a3a" stroke-width="2" fill="none"/>
  <path d="M30 34 C 28 18, 38 10, 46 16 C 44 22, 46 28, 50 34Z" fill="#d81e2c" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
  <ellipse cx="46" cy="58" rx="28" ry="26" fill="#d81e2c" stroke="${OL}" stroke-width="3"/>
  <ellipse cx="40" cy="68" rx="15" ry="11" fill="#f05050"/>
  <path d="M50 50 C 64 46, 74 58, 66 72 C 58 66, 52 60, 50 50Z" fill="#a8101e" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M16 42 C 24 36, 36 38, 40 46 C 38 56, 28 62, 18 58 C 12 54, 12 46, 16 42Z" fill="#1d1d1d"/>
  <path d="M18 47 L4 53 L18 58Z" fill="#ff8a3d" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="31" cy="46" r="6.5" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="30" cy="46.5" r="3.8" fill="#111"/><circle cx="31.5" cy="44.5" r="1.5" fill="#fff"/>
  <path d="M34 32 Q44 26 54 32" stroke="#ff8f8f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
 YARN: `<svg viewBox="0 0 100 100">
  <path d="M72 74 C 84 80, 78 92, 90 94" stroke="#b93a3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <circle cx="48" cy="50" r="32" fill="#e25b5b" stroke="#7a2020" stroke-width="3"/>
  <g stroke="#f79a9a" stroke-width="3" fill="none" stroke-linecap="round"><path d="M22 36 Q48 52 66 22"/><path d="M18 52 Q48 66 76 34"/><path d="M24 70 Q50 76 80 52"/><path d="M38 20 Q30 50 44 82"/></g></svg>`,
 BELL: `<svg viewBox="0 0 100 100">
  <circle cx="50" cy="20" r="8" fill="none" stroke="#a86d00" stroke-width="4"/>
  <circle cx="50" cy="56" r="32" fill="url(#gBell)" stroke="#7a4d00" stroke-width="3"/>
  <path d="M20 50 Q50 60 80 50" stroke="#7a4d00" stroke-width="3" fill="none"/>
  <circle cx="50" cy="72" r="6" fill="#3a2400"/><path d="M50 78 v8" stroke="#3a2400" stroke-width="4" stroke-linecap="round"/>
  <path d="M34 36 Q40 30 48 29" stroke="#fff8d0" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
 PAW: `<svg viewBox="0 0 100 100">
  <g fill="#e9759a" stroke="#8c2c4c" stroke-width="3">
   <path d="M50 46 C 70 46, 80 66, 72 78 C 64 88, 36 88, 28 78 C 20 66, 30 46, 50 46Z"/>
   <ellipse cx="22" cy="40" rx="9" ry="12" transform="rotate(-20 22 40)"/><ellipse cx="40" cy="24" rx="9" ry="12"/><ellipse cx="60" cy="24" rx="9" ry="12"/><ellipse cx="78" cy="40" rx="9" ry="12" transform="rotate(20 78 40)"/>
  </g></svg>`,
 MINNOW: fishSVG(false),
 GOLD: fishSVG(true),
 WING: `<svg viewBox="0 0 100 100">
  <path d="M60 60 L82 82" stroke="${OL}" stroke-width="15" stroke-linecap="round"/>
  <path d="M60 60 L82 82" stroke="#fff4e0" stroke-width="9" stroke-linecap="round"/>
  <circle cx="86" cy="78" r="7" fill="#fff4e0" stroke="${OL}" stroke-width="3"/><circle cx="79" cy="86" r="7" fill="#fff4e0" stroke="${OL}" stroke-width="3"/>
  <path d="M14 46 C 12 22, 42 12, 60 26 C 74 38, 72 58, 60 66 C 46 76, 16 70, 14 46Z" fill="#d27a2a" stroke="${OL}" stroke-width="3"/>
  <g fill="#eaa452"><circle cx="30" cy="36" r="4"/><circle cx="44" cy="28" r="3.5"/><circle cx="52" cy="44" r="4.5"/><circle cx="34" cy="54" r="3.5"/><circle cx="58" cy="32" r="3"/><circle cx="24" cy="48" r="3"/><circle cx="46" cy="60" r="3"/></g>
  <path d="M24 30 Q32 22 42 21" stroke="#ffe0b0" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
};

if (XMAS) Object.assign(SYM, { MOUSE: XA.ginger, GLOBE: XA.globe, TREE: XA.tree, YARN: XA.ornament, BELL: XA.bell, PAW: XA.cane });
// Upgrade ladder art: Minnow -> Cat Bed -> Cat Condo -> Golden Palace (each one holds a fish).
const fishMini = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 10 C 6 2, 20 2, 26 9 L 33 3 L 31 10 L 33 17 L 26 11 C 20 18, 6 18, 0 10Z" fill="url(#gFish)" stroke="#1f4e6b" stroke-width="2"/><circle cx="6" cy="9" r="1.8" fill="#111"/></g>`;
const LV_ART = [
 SYM.MINNOW,
 `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="66" rx="44" ry="22" fill="#5b8fd0" stroke="${OL}" stroke-width="3"/><ellipse cx="50" cy="60" rx="31" ry="12" fill="#cfe2f7" stroke="${OL}" stroke-width="2.5"/>
  <path d="M10 58 Q50 36 90 58" stroke="#9cc4ef" stroke-width="5" fill="none" stroke-linecap="round"/>${fishMini(34, 42, 1)}
  <g fill="#fff"><path d="M18 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/><path d="M82 26 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z"/></g></svg>`,
 `<svg viewBox="0 0 100 100"><rect x="14" y="88" width="72" height="8" rx="3" fill="#9b59c9" stroke="${OL}" stroke-width="2.5"/>
  <rect x="44" y="40" width="12" height="50" fill="#e6c995" stroke="${OL}" stroke-width="2.5"/>
  <g stroke="#b88d55" stroke-width="1.5">${[48, 54, 60, 66, 72, 78, 84].map(y => `<path d="M45 ${y} h10"/>`).join('')}</g>
  <rect x="10" y="52" width="32" height="24" rx="4" fill="#9b59c9" stroke="${OL}" stroke-width="2.5"/><circle cx="26" cy="65" r="6" fill="#4b2466"/>
  <rect x="58" y="58" width="32" height="7" rx="3" fill="#9b59c9" stroke="${OL}" stroke-width="2.5"/>
  <rect x="26" y="12" width="48" height="30" rx="6" fill="#b77ee0" stroke="${OL}" stroke-width="2.5"/><path d="M38 42 a12 12 0 0 1 24 0" fill="#4b2466"/>
  ${fishMini(36, 18, .85)}
  <path d="M84 65 v10" stroke="${OL}" stroke-width="1.6"/><circle cx="84" cy="78" r="4" fill="#ffd23f" stroke="${OL}" stroke-width="1.6"/></svg>`,
 `<svg viewBox="0 0 100 100"><path d="M50 4 v12" stroke="${OL}" stroke-width="2"/><path d="M50 5 l14 4 -14 4z" fill="#e25b5b" stroke="${OL}" stroke-width="1.5"/>
  <rect x="6" y="34" width="20" height="56" fill="#f7d36b" stroke="#7a4d00" stroke-width="2.5"/><rect x="74" y="34" width="20" height="56" fill="#f7d36b" stroke="#7a4d00" stroke-width="2.5"/>
  <path d="M4 36 L16 14 L28 36Z" fill="${OR}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M72 36 L84 14 L96 36Z" fill="${OR}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M24 90 V38 h6 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h6 V90Z" fill="#ffe27a" stroke="#7a4d00" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M40 90 V72 a10 10 0 0 1 20 0 V90Z" fill="#7a4d00"/>${fishMini(36, 46, .85)}
  <circle cx="16" cy="52" r="3.5" fill="#7a4d00"/><circle cx="84" cy="52" r="3.5" fill="#7a4d00"/>
  <g fill="#fff6b0"><path d="M50 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g></svg>`,
];

/* ---------- state ---------- */
// bal = her bank, used/wheeled = free spins and daily wheels already played, owed = a win not yet counted into the bank,
// next = wheels and bonuses still to play. owed and next are saved before anything is shown, so closing the app never loses a win.
const S = Object.assign({ bal: 0, used: 0, wheeled: 0, owed: 0, next: [], claimed: {}, sound: true, turbo: false,
 stats: { spins: 0, won: 0, bonuses: 0, best: 0, golds: 0, wheels: 0 } }, SPINS.load());
function save() { try { localStorage.setItem(SPINS.KEY, JSON.stringify(S)); } catch (e) {} }
const appDays = () => { try { return JSON.parse(localStorage.getItem('from-me-to-you-v1')).days || {}; } catch (e) { return {}; } };
const have = () => SPINS.count(appDays(), S);
const wonToday = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return have().wonOn(`${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`); };
const bet = () => BET;
const fmt = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const short = n => '$' + (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K' : n % 1 ? n.toFixed(2) : n.toFixed(0));

/* ---------- sound: mechanical clicks, clunks and chimes ---------- */
let ac = null, noiseBuf = null;
function audio() {
 try {
  if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === 'suspended') ac.resume();
  if (!noiseBuf) {
   noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.08, ac.sampleRate);
   const d = noiseBuf.getChannelData(0);
   for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
 } catch (e) {}
}
const on = () => S.sound && ac && noiseBuf;
function click(t, freq, q, v, dur) {
 const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
 s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
 g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
 s.connect(f).connect(g).connect(ac.destination); s.start(t); s.stop(t + dur + 0.01);
}
function tone(t, f, d, type, v, f2) {
 const o = ac.createOscillator(), g = ac.createGain();
 o.type = type; o.frequency.setValueAtTime(f, t);
 if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
 g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
 o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
}
function chime(t, f, v) { tone(t, f, 0.6, 'sine', v); tone(t, f * 2.76, 0.25, 'sine', v * 0.35); tone(t, f * 5.4, 0.12, 'sine', v * 0.15); }
const now = () => ac.currentTime;
const sfx = {
 press() { if (!on()) return; const t = now(); click(t, 1800, 1.2, 0.5, 0.035); tone(t, 220, 0.06, 'square', 0.05, 120); },
 // Ratchet ticks while reels spin: louder with more reels moving. stops = ms when each reel stops.
 spinTicks(stops) {
  if (!on()) return;
  const t0 = now(), end = Math.max(...stops);
  for (let ms = 0, k = 0; ms < end; ms += 42, k++) {
   const moving = stops.filter(s => s > ms).length;
   click(t0 + ms / 1000, k % 2 ? 3300 : 2600, 7, 0.05 + moving * 0.035, 0.014);
  }
 },
 stop() { if (!on()) return; const t = now(); tone(t, 120, 0.11, 'sine', 0.5, 50); click(t, 900, 1.4, 0.55, 0.06); click(t + 0.012, 4200, 5, 0.25, 0.02); },
 tick() { if (!on()) return; click(now(), 3000, 6, 0.18, 0.015); },
 coin() { if (!on()) return; const t = now(); click(t, 5200, 4, 0.12, 0.02); tone(t, 1760, 0.08, 'sine', 0.06); },
 win() { if (!on()) return; const t = now(); [1047, 1319, 1568, 2093].forEach((f, i) => chime(t + i * 0.09, f, 0.12)); },
 bloop() { if (!on()) return; const t = now(); tone(t, 300, 0.16, 'sine', 0.3, 1000); click(t, 1200, 2, 0.2, 0.03); },
 upgrade(lvl) { if (!on()) return; const t = now(); click(t, 1500, 1, 0.4, 0.05); [784, 988, 1175, 1568, 1976].slice(0, lvl + 2).forEach((f, i) => chime(t + 0.06 + i * 0.07, f, 0.1)); },
 antic() { if (!on()) return; const t = now(); tone(t, 220, 1.2, 'triangle', 0.08, 660); },
 fanfare() { if (!on()) return; const t = now(); [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { tone(t + i * 0.12, f, 0.22, 'square', 0.05); chime(t + i * 0.12, f * 2, 0.05); }); },
 meow() { if (!on()) return; const t = now(); tone(t, 700, 0.15, 'triangle', 0.12, 1000); tone(t + 0.14, 1000, 0.3, 'triangle', 0.12, 560); },
 golden() { if (!on()) return; const t = now(); [784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => chime(t + i * 0.08, f, 0.13)); },
};

/* ---------- build ---------- */
$('#hero').innerHTML = heroSVG;
const reels = [];
for (let r = 0; r < 5; r++) {
 const el = document.createElement('div'); el.className = 'reel';
 const strip = document.createElement('div'); strip.className = 'strip';
 el.appendChild(strip); $('#reels').appendChild(el); reels.push({ el, strip });
}
$('#steps').innerHTML = E.LEVELS.map((L, i) => `${i ? '<span class="arr">›</span>' : ''}<div class="step l${i}" id="step${i}">${LV_ART[i]}<b>${L.name}</b><i>×${L.mult}</i></div>`).join('');
function flashStep(i) { const s = $('#step' + i); s.classList.add('flash'); setTimeout(() => s.classList.remove('flash'), 700); }
function cellH() { return reels[0].el.clientHeight / 3; }
function sizeCells() { document.documentElement.style.setProperty('--ch', cellH() + 'px'); }
new ResizeObserver(sizeCells).observe(reels[0].el);

function catchCls(c) { const lv = c.jp ? 0 : c.lvl || 0; return `${c.gold ? ' gold' : ''}${lv ? ' lv' + lv : ' mn'}`; }
function catchInner(c) {
 const lv = c.jp ? 0 : c.lvl || 0;
 const art = c.gold && !lv ? SYM.GOLD : LV_ART[lv];
 const val = c.jp ? c.jp : short(c.v * E.LEVELS[lv].mult * bet());
 return `${art}${lv ? `<span class="lvt">×${E.LEVELS[lv].mult}</span>` : ''}<b class="val${c.jp ? ' jp' : ''}">${val}</b>`;
}
function cellHTML(c, extra) {
 if (!c) return `<div class="cell empty ${extra || ''}"></div>`;
 if (c.sym !== 'MINNOW') return `<div class="cell ${extra || ''}">${SYM[c.sym]}</div>`;
 return `<div class="cell${catchCls(c)} ${extra || ''}">${catchInner(c)}</div>`;
}
// Bonus spot: the catch underneath, plus its own little reel that spins over it.
function bcellHTML(i, c, extra) {
 return `<div class="cell bcell${c ? ' has' + catchCls(c) : ' empty'} ${extra || ''}" id="bc${i}"><div class="base">${c ? catchInner(c) : ''}</div><div class="mini"><div class="mstrip"></div></div></div>`;
}
const bc = i => document.getElementById('bc' + i);
const FILL = ['CAT', 'MOUSE', 'MOUSE', 'GLOBE', 'GLOBE', 'TREE', 'TREE', 'BIRD', 'BIRD', 'BIRD', 'YARN', 'YARN', 'YARN', 'BELL', 'BELL', 'BELL', 'PAW', 'PAW', 'PAW', 'PAW'];
function randomCell() {
 const x = Math.random();
 if (x < 0.05) return { sym: 'MINNOW', v: [0.5, 1, 2, 5][(Math.random() * 4) | 0] };
 if (x < 0.06) return { sym: 'WING' };
 return { sym: FILL[(Math.random() * FILL.length) | 0] };
}
function renderGrid(grid) { grid.forEach((col, r) => { reels[r].strip.style.transition = 'none'; reels[r].strip.style.transform = 'none'; reels[r].strip.innerHTML = col.map(c => cellHTML(c)).join(''); }); }
function cellEl(r, row) { return reels[r].strip.children[row]; }

function renderJps() {
 $('#jps').innerHTML = ['GRAND', 'MAJOR', 'MINOR', 'MINI'].map(k => `<div class="jp ${k.toLowerCase()}"><b>${k}</b><span>${short(E.JACKPOTS[k] * bet())}</span></div>`).join('');
}
let busy = false;
function renderMeters() {
 $('#bal').textContent = fmt(S.bal); $('#left').textContent = have().spins; renderPad();
 $('#turboBtn').classList.toggle('on', S.turbo);
 $('#sndBtn').classList.toggle('on', S.sound); $('#sndBtn').textContent = S.sound ? 'Sound on' : 'Sound off';
 $('#spin').textContent = 'Spin';
}
const homeOf = b => { let k = 0; HOMES.forEach((h, i) => { if (b >= h[0]) k = i; }); return k < 3 ? k : 3 + Math.floor((b - HOMES[3][0]) / STAR_EVERY); };
const big = n => '$' + Math.ceil(n).toLocaleString('en-US');
const levelAt = k => k <= 3 ? HOMES[k][0] : HOMES[3][0] + (k - 3) * STAR_EVERY;
const prizeOf = k => HOMES[Math.min(k, 3)][2];
const BOX = `<svg viewBox="0 0 100 100"><path d="M14 44 L50 34 L86 44 V82 L50 94 L14 82Z" fill="#c98d4d" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M14 44 L50 55 L86 44 M50 55 V94" stroke="${OL}" stroke-width="3" fill="none"/><path d="M14 44 L4 58 L40 69 L50 55Z M86 44 L96 58 L60 69 L50 55Z" fill="#e2ab6b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g transform="translate(27,4) scale(.46)">${catHead}</g></svg>`;
function renderPad() {
 const k = homeOf(S.bal), i = Math.min(k, 3), stars = k - i, from = i < 3 ? HOMES[i][0] : HOMES[3][0] + stars * STAR_EVERY, to = i < 3 ? HOMES[i + 1][0] : from + STAR_EVERY;
 $('#pad').innerHTML = `${i ? LV_ART[i] : BOX}<div><b>Pickle's home: ${HOMES[i][1]}${stars ? ` with ${stars} gold star${stars > 1 ? 's' : ''}` : ''}</b><i style="--p:${Math.max(3, (S.bal - from) / (to - from) * 100)}%"></i><span>${big(to - S.bal)} more for ${i < 3 ? 'a ' + HOMES[i + 1][1] : 'a gold star'}${prizeOf(k + 1) ? ' and a real prize' : ''}</span></div><em>Prizes</em>`;
}
// The prizes she has won so far, and the next one to play for. Closing the card continues the game.
let prizeDone = null;
function openPrizes(won) {
 const k = homeOf(S.bal), list = [];
 for (let i = 1; i <= Math.max(3, k + 1); i++) if (prizeOf(i)) list.push(i);
 $('#prizeCard').innerHTML = `<h2>${won ? 'You won a prize!' : 'Real prizes'}</h2><p>${won ? 'This one is real. Show me this screen to claim it.' : 'Grow the bank to win these for real.'}</p>` + list.reverse().map(i => {
  const got = i <= k, used = S.claimed[i];
  return `<div class="prize${got ? ' got' : ''}${used ? ' used' : ''}">${LV_ART[Math.min(i, 3)]}<div><b>${prizeOf(i)}</b><span>${i > 3 ? `Gold star ${i - 3}` : HOMES[i][1]} at ${big(levelAt(i))}</span></div>${got ? `<button class="use" data-k="${i}">${used ? 'Used' : 'Mark used'}</button>` : ''}</div>`;
 }).join('') + '<p class="btns"><button class="btn" id="closePrizes">Back to the game</button></p>';
 $('#prizeOv').classList.add('on'); $('#prizeCard').scrollTop = 0;
}
function closePrizes() { $('#prizeOv').classList.remove('on'); if (prizeDone) { const f = prizeDone; prizeDone = null; f(); } }
$('#pad').addEventListener('click', () => openPrizes());
$('#prizeOv').addEventListener('click', e => {
 const k = e.target.dataset.k;
 if (k) { S.claimed[k] = S.claimed[k] ? 0 : 1; save(); e.target.textContent = S.claimed[k] ? 'Used' : 'Mark used'; e.target.closest('.prize').classList.toggle('used', !!S.claimed[k]); }
 else if (e.target.id === 'closePrizes' || (e.target.id === 'prizeOv' && !prizeDone)) closePrizes();
});
async function moveIn(before) {
 const k = homeOf(S.bal); if (k <= homeOf(before)) return;
 sfx.golden(); coins(60); cat('wow'); say('For me?!', 3000);
 await banner(k > 3 ? 'New gold star!' : HOMES[k][1] + '!', k > 3 ? "Your bank just added a gold star to Pickle's Golden Palace." : `Your bank just hit ${fmt(HOMES[k][0])}. Pickle is moving in!`, 4000);
 let won = false; for (let i = homeOf(before) + 1; i <= k; i++) if (prizeOf(i)) won = true;
 if (won) { openPrizes(true); await new Promise(res => { prizeDone = res; }); }
}
const msg = t => { $('#msg').textContent = t; };
const pill = t => { $('#betPill').textContent = t; };
let bubbleT;
function say(t, ms) { const b = $('#bubble'); b.textContent = t; b.classList.add('on'); clearTimeout(bubbleT); bubbleT = setTimeout(() => b.classList.remove('on'), ms || 1600); }
function cat(cls) { const h = $('#hero'); h.classList.remove('cheer', 'wow'); void h.offsetWidth; h.classList.add(cls); }
function setGames(bs) { $('#respins').innerHTML = `<span class="fg">Free games left: ${bs.games}</span>`; }
function coins(n) {
 const box = $('#coins');
 for (let i = 0; i < n; i++) {
  const c = document.createElement('i');
  c.style.left = Math.random() * 100 + 'vw';
  c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
  c.style.animationDelay = Math.random() * 0.8 + 's';
  box.appendChild(c); setTimeout(() => c.remove(), 4200);
 }
}
let bannerDone = null;
function banner(t, s, ms) {
 $('#bT').textContent = t; $('#bS').textContent = s || '';
 const ov = $('#bannerOv'); ov.classList.add('on');
 return new Promise(res => {
  const end = () => { ov.classList.remove('on'); bannerDone = null; res(); };
  bannerDone = end; setTimeout(() => bannerDone === end && end(), ms || 2000);
 });
}
$('#bannerOv').addEventListener('click', () => bannerDone && bannerDone());

/* ---------- reels ---------- */
const T = () => (S.turbo ? 0.45 : 1);
function animateReels(grid) {
 const ch = cellH(), jobs = [], stops = [];
 let stopAt = 0, minnows = 0;
 for (let r = 0; r < 5; r++) {
  const antic = minnows >= 2;
  const gap = ((r ? 230 : 600) + (antic ? 1200 : 0)) * T();
  const startAntic = stopAt;
  stopAt += gap; stops.push(stopAt);
  const K = Math.max(8, Math.round(stopAt / 45));
  const { el, strip } = reels[r];
  let html = grid[r].map(c => cellHTML(c)).join('');
  for (let k = 0; k < K; k++) html += cellHTML(randomCell());
  strip.innerHTML = html; strip.classList.add('blur');
  strip.style.transition = 'none'; strip.style.transform = `translateY(${-K * ch}px)`;
  void strip.offsetHeight;
  strip.style.transition = `transform ${stopAt}ms cubic-bezier(.15,.55,.25,1.03)`;
  strip.style.transform = 'translateY(0)';
  if (antic) setTimeout(() => { el.classList.add('antic'); msg('Come on, minnow!'); sfx.antic(); }, startAntic);
  const col = grid[r];
  jobs.push(wait(stopAt).then(() => {
   el.classList.remove('antic'); strip.classList.remove('blur');
   while (strip.children.length > 3) strip.lastChild.remove();
   sfx.stop();
   col.forEach((c, row) => { if (c.sym === 'MINNOW') { sfx.bloop(); strip.children[row].classList.add('pop'); } });
  }));
  minnows += col.filter(c => c.sym === 'MINNOW').length;
 }
 sfx.spinTicks(stops);
 return Promise.all(jobs);
}

const NAMES = { CAT: 'Pickles', MOUSE: 'Mice', GLOBE: 'Treat globes', TREE: 'Cat trees', BIRD: 'Cardinals', YARN: 'Yarn', BELL: 'Bells', PAW: 'Paws' };
if (XMAS) Object.assign(NAMES, { MOUSE: 'Gingerbread', GLOBE: 'Snow globes', TREE: 'Christmas trees', YARN: 'Ornaments', PAW: 'Candy canes' });
async function countUp(amount) {
 const steps = Math.min(40, 8 + Math.round(amount / bet()) * 2), dur = Math.min(2600, 300 + amount / bet() * 60) * T();
 const start = S.bal;
 for (let i = 1; i <= steps; i++) {
  const v = amount * i / steps;
  $('#win').textContent = fmt(v); $('#bal').textContent = fmt(start + v);
  if (i % 2) sfx.coin();
  await wait(dur / steps);
 }
 S.bal = start + amount; S.owed = Math.max(0, S.owed - amount); save(); renderMeters();
 await moveIn(start);
}
async function payout(amount) {
 S.stats.won += amount; S.stats.best = Math.max(S.stats.best, amount);
 const x = amount / bet();
 if (x >= 15) {
  sfx.fanfare(); cat('wow'); coins(x >= 50 ? 60 : 30); say('Pickle is rich!', 2400);
  banner(x >= 100 ? 'Epic win!' : x >= 40 ? 'Mega win!' : 'Big win!', fmt(amount), 2600 * T());
 } else if (x >= 1) { sfx.win(); cat('cheer'); say(['Mrrp!', 'Purrfect!', 'Nice!', 'Mew!'][(Math.random() * 4) | 0]); }
 else sfx.win();
 await countUp(amount);
}

/* ---------- spin ---------- */
async function spin() {
 if (busy) return;
 if (!have().spins) return outOfSpins();
 busy = true; audio(); sfx.press(); $('#spin').disabled = true;
 const res = E.spin(), win = res.pay * bet();
 S.used++; S.stats.spins++; S.owed += win;
 if (res.wheel) S.next.push({ t: 'wheel', oi: E.spinWheel() });
 if (res.trigger) S.next.push({ t: 'bonus', bs: E.startBonus(res.grid) });
 save();
 $('#win').textContent = fmt(0); renderMeters(); msg('Spinning…');
 await animateReels(res.grid);
 if (win > 0) {
  res.wins.forEach(w => w.cells.forEach(([r, row]) => cellEl(r, row).classList.add('win')));
  const top = res.wins.slice().sort((a, b) => b.pay - a.pay)[0];
  msg(`${top.n}× ${NAMES[top.sym]}${top.ways > 1 ? ` (${top.ways} ways)` : ''}${res.wins.length > 1 ? ` + ${res.wins.length - 1} more` : ''} · ${fmt(win)}`);
  await payout(win);
 } else if (!res.trigger && !res.wheel) msg(res.minnows === 2 ? 'So close! Two minnows.' : res.wings === 1 ? 'One chicken wing… two spins the wheel!' : 'Spin again!');
 await runNext();
 idle();
}
async function runNext() {
 while (S.next.length) { const x = S.next[0]; if (x.t === 'wheel') await wheelBonus(x); else await bonus(x.bs); }
}
function idle() {
 busy = false; $('#spin').disabled = false; renderMeters();
 if (!have().spins) setTimeout(() => !busy && outOfSpins(), 1600);
}
function outOfSpins() {
 const n = 5 - wonToday();
 $('#oT').textContent = 'Out of spins!';
 $('#oS').textContent = n > 0 ? `${n} ${n > 1 ? 'puzzles are' : 'puzzle is'} still waiting today. Each win earns ${SPINS.EACH} more spins, and solving all five adds ${SPINS.ALL} more plus the prize wheel.` : `You solved everything today. ${fmt(S.bal)} is safe in the bank, and tomorrow's puzzles bring more spins.`;
 $('#oB').textContent = n > 0 ? 'Go solve one' : 'Back to the puzzles';
 $('#outOv').classList.add('on');
}
// Opening the machine: finish anything that was interrupted, then play the wheel earned by solving all five.
async function arrive() {
 if (busy) return; busy = true; $('#spin').disabled = true;
 if (S.owed) { const b = S.bal; S.bal += S.owed; msg(`Pickle saved your last win: ${fmt(S.owed)}`); S.owed = 0; save(); renderMeters(); await moveIn(b); }
 await runNext();
 while (have().wheels) { S.wheeled++; S.next.push({ t: 'wheel', oi: E.spinWheel(), daily: 1 }); save(); await runNext(); }
 busy = false; $('#spin').disabled = false; renderMeters();
 if (have().spins) msg(`${have().spins} free ${have().spins > 1 ? 'spins' : 'spin'}. Good luck!`); else outOfSpins();
}

/* ---------- Minnow Madness bonus: free games ---------- */
function catchTotal(bs) { return bs.cells.reduce((a, c) => a + (c ? E.cellWin(c) : 0), 0) * bet(); }
let spinWaiter = null;
function waitSpin() {
 return new Promise(res => {
  spinWaiter = res; $('#spin').disabled = false; $('#spin').classList.add('ready');
 });
}
function pressSpin() {
 if (spinWaiter) { const f = spinWaiter; spinWaiter = null; audio(); sfx.press(); f(); return; }
 spin();
}
// What passes by on a spot's little reel: shiny minnows with prizes, chicken wings, and empty water.
function mitem(sym, v) {
 if (sym === 'MINNOW' || sym === 'GOLD') return `<div class="mitem mn${sym === 'GOLD' ? ' gold' : ''}">${SYM[sym]}${v ? `<b class="val">${v}</b>` : ''}</div>`;
 if (sym === 'WING') return `<div class="mitem">${SYM.WING}</div>`;
 return `<div class="mitem"></div>`;
}
function fillerItem() {
 const x = Math.random();
 if (x < 0.28) return mitem('MINNOW', Math.random() < 0.06 ? ['MINI', 'MINOR', 'MAJOR'][(Math.random() * 3) | 0] : short([0.5, 1, 2, 3, 5, 8, 10][(Math.random() * 7) | 0] * bet()));
 if (x < 0.40) return mitem('WING');
 return mitem(null);
}
async function playFreeGame(bs) {
 const ev = E.freeGame(bs); save();
 const ch = cellH(), jobs = [], stops = [];
 for (let i = 0; i < 15; i++) {
  const r = (i / 3) | 0, row = i % 3;
  const stop = (520 + r * 210 + row * 60) * T();
  stops.push(stop);
  const el = bc(i), strip = el.querySelector('.mstrip'), l = ev.land[i];
  const K = Math.max(7, Math.round(stop / 50));
  const c = bs.cells[i];
  let html = l ? mitem(l.sym, l.act === 'new' ? (c.jp || short(c.v * bet())) : '') : mitem(null);
  for (let k = 0; k < K; k++) html += fillerItem();
  strip.innerHTML = html; strip.classList.add('blur'); el.classList.add('spinning');
  strip.style.transition = 'none'; strip.style.transform = `translateY(${-K * ch}px)`;
  void strip.offsetHeight;
  strip.style.transition = `transform ${stop}ms cubic-bezier(.15,.55,.25,1.04)`;
  strip.style.transform = 'translateY(0)';
  jobs.push(wait(stop).then(() => landSpot(i, l, bs, row === 2)));
 }
 sfx.spinTicks(stops);
 await Promise.all(jobs);
 return ev;
}
async function landSpot(i, l, bs, colDone) {
 const el = bc(i), strip = el.querySelector('.mstrip');
 strip.classList.remove('blur'); el.classList.remove('spinning');
 if (colDone) sfx.stop();
 if (!l) { strip.innerHTML = ''; return; }
 const c = bs.cells[i];
 if (l.act === 'new' || l.act === 'gold') {
  sfx.bloop();
  el.outerHTML = bcellHTML(i, c, 'pop');
  pill('Catch ' + short(catchTotal(bs)));
  return;
 }
 // upgrade: the minnow or wing drops into the catch, then the catch moves up the ladder
 strip.firstElementChild.classList.add('slam');
 await wait(320 * T());
 el.outerHTML = bcellHTML(i, c, 'pop burst');
 sfx.upgrade(c.lvl); flashStep(c.lvl); say(E.LEVELS[c.lvl].name + '!');
 pill('Catch ' + short(catchTotal(bs)));
}
async function bonus(bs) {
 if (!bs.seen) { bs.seen = 1; S.stats.bonuses++; if (bs.goldSeen) S.stats.golds++; save(); }
 await wait(400 * T());
 sfx.fanfare(); sfx.meow(); cat('wow'); say('MINNOWS!!', 2500);
 await banner(bs.played ? 'Welcome back!' : `${bs.total} free games!`, 'Press Spin for each game. Every new minnow sticks AND gives you +1 free game. A minnow or chicken wing landing on a catch upgrades it: Cat Bed ×2, Cat Condo ×4, Golden Palace ×8!', 3800);
 $('#cab').classList.add('bonus');
 for (let r = 0; r < 5; r++) {
  const st = reels[r].strip; st.style.transition = 'none'; st.style.transform = 'none';
  st.innerHTML = [0, 1, 2].map(row => bcellHTML(r * 3 + row, bs.cells[r * 3 + row])).join('');
 }
 pill('Catch ' + short(catchTotal(bs))); setGames(bs);
 if (bs.goldSeen) await goldenShow(bs);
 while (!bs.done) {
  msg(`Free game ${bs.played + 1} of ${bs.total}: press Spin!`);
  await waitSpin();
  $('#spin').disabled = true; $('#spin').classList.remove('ready');
  msg('Here fishy fishy…');
  const before = bs.cells.filter(Boolean).length;
  const ev = await playFreeGame(bs);
  setGames(bs);
  if (ev.extra) {
   const el = $('#respins'); el.classList.remove('reset'); void el.offsetWidth; el.classList.add('reset');
   sfx.fanfare(); say(`+${ev.extra} free game${ev.extra > 1 ? 's' : ''}!`, 1800);
  }
  if (ev.goldNow) await goldenShow(bs);
  const nNew = bs.cells.filter(Boolean).length - before, nUp = ev.land.filter(l => l && l.act === 'upgrade').length;
  msg(nNew || nUp ? [nNew ? `${nNew} new minnow${nNew > 1 ? 's' : ''} (+${ev.extra} free game${ev.extra > 1 ? 's' : ''})` : '', nUp ? `${nUp} upgrade${nUp > 1 ? 's' : ''}` : ''].filter(Boolean).join(' + ') + '!' : 'No catch that time.');
  if (nNew || nUp) cat('cheer');
  await wait(650 * T());
 }
 $('#spin').classList.remove('ready');
 await wait(400 * T());
 msg('Counting the catch…');
 let run = 0;
 for (let i = 0; i < 15; i++) {
  const c = bs.cells[i];
  if (!c || c.jp) continue;
  run += E.cellWin(c) * bet();
  bc(i).classList.add('win'); pill('Catch ' + short(run)); sfx.coin();
  await wait(140 * T());
 }
 const tot = E.bonusTotal(bs);
 for (const jp of tot.jps) {
  sfx.golden(); coins(jp === 'GRAND' ? 120 : 40);
  await banner(jp + ' jackpot!', fmt(E.JACKPOTS[jp] * bet()), 2600);
 }
 const amount = tot.total * bet();
 S.next.shift(); S.owed += amount; save();
 pill('Catch ' + short(amount));
 await payout(amount);
 msg(`Minnow Madness paid ${fmt(amount)}!`);
 await wait(1400 * T());
 $('#cab').classList.remove('bonus'); pill('$10 a spin'); $('#respins').innerHTML = '';
 const fresh = E.spin().grid.map(col => col.map(c => (c.sym === 'MINNOW' || c.sym === 'WING' ? { sym: 'PAW' } : c)));
 renderGrid(fresh);
}
async function goldenShow(bs) {
 sfx.golden(); coins(50); cat('wow'); say('GOLDEN MINNOW!', 3000);
 await banner('Golden minnow!', 'Every catch jumps to the Golden Palace ×8, and so does every minnow that lands after it!', 3200);
 for (let i = 0; i < 15; i++) {
  const c = bs.cells[i];
  if (c && !c.jp) { bc(i).outerHTML = bcellHTML(i, c, 'pop burst'); sfx.upgrade(3); await wait(160); }
 }
 flashStep(3); pill('Catch ' + short(catchTotal(bs)));
}

/* ---------- prize wheel ---------- */
const SEGS = [0, 3, 1, 5, 4, 0, 2, 6, 4, 1, 7, 8];            // which WHEEL outcome each slice shows
const SEGC = ['#7a3df0', '#ff7a1a', '#14a89a', '#3fbf2a', '#2f7fe0', '#d6246e', '#7a3df0', '#2f7fe0', '#ff7a1a', '#14a89a', '#d61a2a', '#e8a800'];
const segLabel = k => { const o = E.WHEEL[k]; return o.k === 'cash' ? [short(o.v * bet())] : o.k === 'jp' ? [o.label, 'Jackpot'] : o.k === 'super' ? ['Super', 'Madness'] : o.k === 'bonus' ? ['Minnow', 'Madness'] : ['Golden', 'minnow']; };
let wheelRot = 0;
function drawWheel() {
 const pt = (a, r) => [(r * Math.sin(a * Math.PI / 180)).toFixed(2), (-r * Math.cos(a * Math.PI / 180)).toFixed(2)];
 let g = '';
 SEGS.forEach((k, j) => {
  const a0 = pt(j * 30 - 15, 100), a1 = pt(j * 30 + 15, 100), lab = segLabel(k);
  g += `<path d="M0,0 L${a0} A100,100 0 0 1 ${a1}Z" fill="${SEGC[j]}" stroke="#5a2400" stroke-width="2"/>`;
  g += `<g transform="rotate(${j * 30}) translate(0,-60) rotate(-90)">${lab.map((t, i) => `<text x="0" y="${(i - (lab.length - 1) / 2) * 13 + 5}" text-anchor="middle" font-family="Luckiest Guy" font-size="${lab.length > 1 ? 12 : 17}" fill="#fff" stroke="#3a1400" stroke-width="3" paint-order="stroke">${t}</text>`).join('')}</g>`;
 });
 const bulbs = Array.from({ length: 24 }, (_, i) => { const [x, y] = pt(i * 15, 106); return `<circle class="bulb ${i % 2 ? 'b2' : ''}" cx="${x}" cy="${y}" r="3.6" fill="#ffb000"/>`; }).join('');
 $('#wheelSvg').innerHTML = `<defs><radialGradient id="gShine" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <circle r="112" fill="#b87700" stroke="#3a1a00" stroke-width="3"/><circle r="109" fill="none" stroke="#fff3a8" stroke-width="2"/>${bulbs}
  <g id="wrot" style="transform:rotate(${wheelRot}deg)">${g}</g><circle r="100" fill="url(#gShine)" pointer-events="none"/>`;
}
async function wheelBonus(x) {
 sfx.fanfare(); cat('wow'); say('Wheel time!', 2500);
 await banner('Prize wheel!', x.daily ? 'You solved all five puzzles in one day. This one is on Pickle!' : 'Two chicken wings in one spin! Spin the wheel.', 2600);
 const oi = x.oi, o = E.WHEEL[oi];
 const segs = SEGS.map((v, j) => (v === oi ? j : -1)).filter(j => j >= 0);
 const j = segs[(Math.random() * segs.length) | 0];
 drawWheel(); $('#wres').textContent = ''; $('#hub').disabled = false;
 $('#wheelOv').classList.add('on');
 await new Promise(res => { const go = () => { $('#hub').removeEventListener('click', go); res(); }; $('#hub').addEventListener('click', go); });
 S.stats.wheels++; S.next.shift();
 if (o.k === 'cash') S.owed += o.v * bet(); else if (o.k === 'jp') S.owed += E.JACKPOTS[o.jp] * bet(); else S.next.unshift({ t: 'bonus', bs: E.startBonusSeeded(o.k) });
 save();
 $('#hub').disabled = true; audio(); sfx.press();
 wheelRot = Math.ceil(wheelRot / 360) * 360 + 360 * 6 - j * 30 + (Math.random() * 18 - 9);
 $('#wrot').style.transform = `rotate(${wheelRot}deg)`;
 for (let t = 0, d = 40; t < 4900; t += d, d *= 1.08) setTimeout(sfx.tick, t);
 await wait(5200);
 sfx.stop();
 const name = o.k === 'cash' ? short(o.v * bet()) : o.k === 'jp' ? o.label + ' jackpot!' : o.k === 'super' ? 'Super Madness!' : o.k === 'bonus' ? 'Minnow Madness!' : 'GOLDEN MINNOW!';
 $('#wres').textContent = name; sfx.win(); coins(20);
 await wait(1800);
 $('#wheelOv').classList.remove('on');
 if (o.k === 'cash') { msg(`Wheel paid ${fmt(o.v * bet())}`); await payout(o.v * bet()); }
 else if (o.k === 'jp') { sfx.golden(); coins(40); await banner(o.label + ' jackpot!', fmt(E.JACKPOTS[o.jp] * bet()), 2600); await payout(E.JACKPOTS[o.jp] * bet()); }
}

/* ---------- info ---------- */
function openInfo() {
 const b = bet(), st = S.stats;
 $('#infoCard').innerHTML = `
  <h2>How it works</h2>
  <h3>Earning spins</h3>
  <p>Every puzzle you solve on its own day earns <b>${SPINS.EACH} spins</b>. Solve all five in a day for <b>${SPINS.ALL} more</b> and a guaranteed turn on the <b>prize wheel</b>. Spins you don't use are saved, and spinning never costs anything from your bank.</p>
  <h3>Pickle's home</h3>
  <p>Your bank never resets. Pickle moves into a Cat Bed at ${fmt(HOMES[1][0])}, a Cat Condo at ${fmt(HOMES[2][0])} and the Golden Palace at ${fmt(HOMES[3][0])}. After that, every ${big(STAR_EVERY)} adds a gold star.</p>
  <p>The Cat Condo, the Golden Palace and every gold star come with a <b>real prize</b>. Tap Pickle's home to see them.</p>
  <h3>Winning</h3>
  <p>243 ways to win. Match 3 or more of a symbol on neighboring reels, starting from the left reel. <b>Pickle</b> is wild and stands in for every symbol except minnows and chicken wings. Pays shown are for each way.</p>
  <div class="pays">${E.PAY_SYMS.map(s => `<div class="pay">${SYM[s]}<div>${NAMES[s]}<br>5× ${short(E.PAYS[s][2] * b)} · 4× ${short(E.PAYS[s][1] * b)}<br>3× ${short(E.PAYS[s][0] * b)}</div></div>`).join('')}</div>
  <h3>Minnow Madness bonus</h3>
  <div class="pay" style="margin-bottom:8px">${SYM.MINNOW}<div>Land 3 or more minnows anywhere to start the bonus. Every minnow carries a cash prize or a jackpot.</div></div>
  <p>You get <b>free games</b>: 6 for 3 minnows, 8 for 4, 10 for 5. Press Spin for each one and watch every spot spin. Every new minnow that lands sticks for the rest of the bonus and gives you <b>+1 free game</b>, so a last spin with 3 minnows means 3 more spins. Fill all 15 spots for the <b>Grand</b> jackpot (${fmt(E.JACKPOTS.GRAND * b)}).</p>
  <h3>Upgrading a catch</h3>
  <p>During the bonus, a minnow or a chicken wing can land on a spot that already has a catch. That upgrades it one step up the ladder and multiplies its cash:</p>
  <div class="pays">${E.LEVELS.map((L, i) => `<div class="pay">${LV_ART[i]}<div>${L.name}<br>×${L.mult} cash</div></div>`).join('')}</div>
  <p>Jackpot minnows don't upgrade. They pay their jackpot.</p>
  <div class="pay" style="margin:8px 0">${SYM.GOLD}<div><b>Golden minnow</b> (ultra rare): every catch jumps straight to the Golden Palace ×8.</div></div>
  <h3>Prize wheel</h3>
  <div class="pay" style="margin-bottom:8px">${SYM.WING}<div>Land 2 or more chicken wings in one spin to spin the prize wheel: cash, jackpots, Minnow Madness, Super Madness (8 free games, starting with 4 catches already at Cat Bed), or the golden minnow.</div></div>
  <h3>The odds</h3>
  <p>Every spin is completely independent, and about half of them win something. On average, Minnow Madness starts about once every 80 spins and the prize wheel about once every 315, on top of the wheel you get for solving all five. Those are only averages: dry streaks and back-to-back bonuses both happen.</p>
  <h3>Your stats</h3>
  <div class="stats"><div><b>${st.spins.toLocaleString()}</b>spins</div><div><b>${st.wheels}</b>prize wheels</div><div><b>${st.bonuses}</b>bonuses</div>
   <div><b>${short(S.bal)}</b>in the bank</div><div><b>${short(st.won)}</b>won</div><div><b>${short(st.best)}</b>best win</div></div>
  <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button class="btn" id="closeInfo">Back to the game</button></p>`;
 $('#infoOv').classList.add('on');
}
$('#infoOv').addEventListener('click', e => {
 if (e.target.id === 'closeInfo' || e.target.id === 'infoOv') $('#infoOv').classList.remove('on');
});

/* ---------- controls ---------- */
$('#spin').addEventListener('click', pressSpin);
$('#turboBtn').addEventListener('click', () => { S.turbo = !S.turbo; renderMeters(); save(); });
$('#sndBtn').addEventListener('click', () => { S.sound = !S.sound; audio(); renderMeters(); save(); });
$('#infoBtn').addEventListener('click', openInfo);
$('#oC').addEventListener('click', () => $('#outOv').classList.remove('on'));
addEventListener('pageshow', e => { if (e.persisted) { renderMeters(); arrive(); } });
document.addEventListener('keydown', e => {
 if (e.code === 'Space' && !e.repeat && !document.querySelector('.ov.on')) { e.preventDefault(); pressSpin(); }
 if (e.key === 'Escape') document.querySelectorAll('.ov.on').forEach(o => o !== $('#bannerOv') && o !== $('#wheelOv') && (o === $('#prizeOv') ? closePrizes() : o.classList.remove('on')));
});

/* ---------- start ---------- */
renderMeters(); renderJps(); sizeCells();
renderGrid([
 [{ sym: 'MOUSE' }, { sym: 'CAT' }, { sym: 'BIRD' }], [{ sym: 'GLOBE' }, { sym: 'MINNOW', v: 2 }, { sym: 'YARN' }],
 [{ sym: 'TREE' }, { sym: 'CAT' }, { sym: 'WING' }], [{ sym: 'BELL' }, { sym: 'MINNOW', v: 5 }, { sym: 'PAW' }],
 [{ sym: 'BIRD' }, { sym: 'MOUSE' }, { sym: 'GLOBE' }],
]);
setTimeout(() => say(XMAS ? 'Merry Christmas!' : "Hi, I'm Pickle!", 2200), 600);
setTimeout(arrive, 1100);
}
