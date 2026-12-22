// Every shell, gem and frosting swirl is drawn here.
const svg = s => `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
const ring = (n, rx, ry, off = 0) => [...Array(n)].map((_, i) => { const a = (i + off) / n * Math.PI * 2 - Math.PI / 2; return [50 + rx * Math.cos(a), 50 + ry * Math.sin(a)]; });
const CUTS = {
  round: ring(12, 43, 43, .5), hex: ring(6, 45, 45), cushion: ring(8, 47, 47, .5),
  emerald: [[28, 6], [72, 6], [86, 20], [86, 80], [72, 94], [28, 94], [14, 80], [14, 20]],
  marquise: [[50, 2], [66, 20], [77, 42], [77, 58], [66, 80], [50, 98], [34, 80], [23, 58], [23, 42], [34, 20]],
  pear: [[50, 3], [64, 27], [79, 50], [82, 68], [72, 86], [50, 95], [28, 86], [18, 68], [21, 50], [36, 27]],
  heart: [[50, 26], [62, 11], [78, 9], [92, 20], [95, 38], [86, 57], [68, 77], [50, 94], [32, 77], [14, 57], [5, 38], [8, 20], [22, 9], [38, 11]],
};
function gem(cut, c) {
  const o = CUTS[cut], cy = cut === 'heart' ? 46 : cut === 'pear' ? 58 : 50, q = o.map(([x, y]) => [50 + (x - 50) * .56, cy + (y - cy) * .56]), pt = a => a.map(p => p.map(v => v.toFixed(1)).join()).join(' ');
  let s = `<polygon points="${pt(o)}" fill="${c}"/>`;
  o.forEach((p, i) => { const j = (i + 1) % o.length, mx = (p[0] + o[j][0]) / 2 - 50, my = (p[1] + o[j][1]) / 2 - cy, L = Math.hypot(mx, my) || 1, l = -(mx * .5 + my * .86) / L; s += `<polygon points="${pt([p, o[j], q[j], q[i]])}" fill="${l > 0 ? '#fff' : '#2b0030'}" opacity="${(Math.abs(l) * (l > 0 ? .55 : .34)).toFixed(2)}"/>`; });
  return svg(s + `<polygon points="${pt(q)}" fill="#fff" opacity=".2"/><polygon points="${pt(q.slice(0, 2).concat([[50, cy]]))}" fill="#fff" opacity=".35"/><polygon points="${pt(o)}" fill="none" stroke="#2b0030" stroke-opacity=".35" stroke-width="2.5" stroke-linejoin="round"/>`);
}
const SH = {
  scallop(a, b) {
    const n = 7, H = [50, 88], P = [...Array(n + 1)].map((_, i) => { const t = (-72 + 144 * i / n) * Math.PI / 180, R = 70 + 8 * Math.cos(t); return [50 + R * .62 * Math.sin(t) * 1.05, 84 - R * Math.cos(t) * .98 + (i === 0 || i === n ? -6 : 0)]; });
    let d = `M44 88L${P[0]}`; for (let i = 1; i <= n; i++) d += `A9 9 0 0 1 ${P[i]}`; d += 'L56 88Z';
    return `<path d="M30 82L70 82 64 95 36 95Z" fill="${b}"/><path d="${d}" fill="${a}" stroke="${b}" stroke-width="3" stroke-linejoin="round"/>${P.slice(1, -1).map(p => `<path d="M${H}L${p}" stroke="${b}" stroke-width="2.6"/>`).join('')}<path d="M22 47Q50 26 78 47M32 64Q50 52 68 64" fill="none" stroke="${b}" stroke-width="5" opacity=".35"/><path d="M27 38Q36 23 47 20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/>`;
  },
  cowrie: (a, b) => `<ellipse cx="50" cy="50" rx="34" ry="46" fill="${a}" stroke="${b}" stroke-width="3"/><path d="M71 20Q90 50 68 84Q80 50 71 20" fill="${b}" opacity=".45"/><path d="M50 12Q40 50 52 89Q62 50 50 12Z" fill="#46102f"/>${[...Array(8)].map((_, i) => `<path d="M${45 - (i > 1 && i < 6 ? 2 : 0)} ${22 + i * 8}h-8M${55 + (i > 1 && i < 6 ? 1 : 0)} ${22 + i * 8}h8" stroke="${b}" stroke-width="3" stroke-linecap="round"/>`).join('')}<path d="M27 30Q21 45 24 60" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>`,
  whelk: (a, b) => `<path d="M50 3L60 16 72 26 84 42Q86 62 66 78L52 98 46 97Q44 80 28 66 12 52 18 40L30 25 41 15Z" fill="${a}" stroke="${b}" stroke-width="3" stroke-linejoin="round"/><path d="M41 15Q52 21 60 16M30 25Q50 36 72 26M18 40Q48 58 84 42" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round"/><path d="M77 50Q52 54 47 92 72 78 77 50Z" fill="${b}" opacity=".8"/><path d="M27 50Q32 62 40 70M36 29l-4 7" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`,
  star(a, b) {
    const p = ring(5, 40, 40), v = [...Array(5)].map((_, i) => { const t = (i + .5) / 5 * Math.PI * 2 - Math.PI / 2; return [50 + 17 * Math.cos(t), 52 + 17 * Math.sin(t)]; });
    const d = 'M' + p.map((x, i) => `${x[0]} ${x[1] + 2}L${v[i][0]} ${v[i][1]}`).join('L') + 'Z';
    return `<path d="${d}" fill="${b}" stroke="${b}" stroke-width="17" stroke-linejoin="round"/><path d="${d}" fill="${a}" stroke="${a}" stroke-width="11" stroke-linejoin="round"/>${p.flatMap(x => [.28, .55, .82].map(t => `<circle cx="${50 + (x[0] - 50) * t}" cy="${52 + (x[1] - 50) * t}" r="${3.8 - t * 1.6}" fill="#fff" opacity=".85"/>`)).join('')}<circle cx="50" cy="52" r="4" fill="#fff"/>`;
  },
  dollar: (a, b) => `<circle cx="50" cy="50" r="45" fill="${a}" stroke="${b}" stroke-width="3"/>${[0, 72, 144, 216, 288].map(r => `<ellipse cx="50" cy="29" rx="7.5" ry="15" fill="none" stroke="${b}" stroke-width="3.5" transform="rotate(${r} 50 50)"/><ellipse cx="50" cy="82" rx="2.4" ry="6" fill="${b}" transform="rotate(${r} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="4" fill="${b}"/>`,
  moon: (a, b) => `<path d="M50 6C82 6 96 32 94 56 92 80 72 95 48 94 20 93 5 72 6 48 7 24 26 6 50 6Z" fill="${a}" stroke="${b}" stroke-width="3"/><path d="M93 58C78 40 60 60 64 74 68 88 84 82 93 58Z" fill="${b}" opacity=".55"/><path d="M66 72C40 84 18 64 24 42 29 24 54 20 64 36 72 50 58 62 47 56 39 51 44 41 51 44" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/><path d="M20 30Q28 16 42 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`,
  pearl: () => `<circle cx="50" cy="50" r="44" fill="#fff8f0"/><path d="M93 41A44 44 0 0 1 21 83 52 52 0 0 0 93 41Z" fill="#e9b9d6"/><path d="M94 54A44 44 0 0 1 36 92 54 54 0 0 0 94 54Z" fill="#cf93bd"/><ellipse cx="35" cy="31" rx="13" ry="9" fill="#fff" transform="rotate(-38 35 31)"/><circle cx="50" cy="50" r="44" fill="none" stroke="#a95f91" stroke-opacity=".5" stroke-width="2.5"/>`,
};
const art = (k, a, b) => CUTS[k] ? gem(k, a) : svg(SH[k](a, b));
const TOKENS = [null, ['heart', '#d3183f'], ['emerald', '#14a06a'], ['round', '#ffb02e'], ['pear', '#2f6be0'], ['hex', '#9150d0'], ['pearl'], ['star', '#ff9b54', '#c4471f'], ['scallop', '#ff9ccb', '#b3266f'], ['cowrie', '#fff3dc', '#a56a35']];
const TNAME = ['', 'ruby', 'emerald', 'topaz', 'sapphire', 'amethyst', 'pearl', 'starfish', 'scallop', 'cowrie'];
const token = d => art(...TOKENS[d]);
const put = (s, x, y, w, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${w / 100}) translate(-50 -50)">${s.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`;
const ENVELOPE = open => `<svg class="art" viewBox="0 0 120 88" aria-hidden="true"><rect x="3" y="${open ? 30 : 8}" width="114" height="${open ? 55 : 76}" rx="8" fill="#ff9ccb"/>${open ? '<path d="M5 34L60 0 115 34Z" fill="#e557ae"/><rect x="16" y="12" width="88" height="56" rx="4" fill="#fffaf5"/><path d="M28 26h64M28 36h50" stroke="#e9a6cd" stroke-width="4" stroke-linecap="round"/><path d="M4 36L60 68 116 36V78q0 7-7 7H11q-7 0-7-7Z" fill="#ff9ccb"/><path d="M6 82L50 58M114 82L70 58" stroke="#e557ae" stroke-width="3"/>' : `<path d="M5 80L48 44M115 80L72 44" stroke="#e557ae" stroke-width="3"/><path d="M4 14Q5 8 11 8H109Q115 8 116 14L60 56Z" fill="#e557ae"/>${put(art('heart', '#d3183f'), 60, 50, 34)}`}</svg>`;

// today's necklace. "fresh" is the charm just won, which drops into place.
function strand(done, y0, fresh) {
  const at = t => [14 + 372 * t, y0 + 4 * 34 * t * (1 - t)]; let beads = '';
  for (let i = 0; i <= 58; i++) { const [x, y] = at(i / 58); beads += i % 4 ? `<circle cx="${x}" cy="${y}" r="3.6" fill="#ffcf4a" stroke="#b86a10"/>` : put(art('pearl'), x, y, 10); }
  return hue(beads) + GAMES.map(skin).map((g, i) => { const [x, y] = at(.1 + i * .2), on = done.includes(g.id), hook = `<path d="M${x} ${y}v10" stroke="#b86a10" stroke-width="3"/>`, gap = `<circle cx="${x}" cy="${y + 29}" r="19" fill="#ffb77d" stroke="#a94c10" stroke-width="2.5" stroke-dasharray="5 5"/>`;
    return on ? (g.id === fresh ? gap : '') + `<g class="${g.id === fresh ? 'drop' : ''}">${hook}<circle cx="${x}" cy="${y + 32}" r="27" fill="#fff3a8" opacity=".6"/>${put(g.art, x, y + 32, 46)}</g>` : hue(hook + gap); }).join('');
}
// the cake: piped border, cherries, ruffled swags, and the necklace across the front
function hero(done) {
  const X = []; for (let x = -800; x < 1200; x += 34) X.push(x);
  const swirl = x => `<g transform="translate(${x} 58)"><path d="M-30 16C-30-14-4-24 12-12 28 0 30 12 34 18Z" fill="#ff8a2b"/><path d="M-24 12C-20-8-4-14 8-6M-14 14C-10 0 0-4 10 4M-2 15C2 8 8 6 16 12" fill="none" stroke="#d9601a" stroke-width="3" stroke-linecap="round"/><path d="M-22 0C-14-14-2-17 8-13" fill="none" stroke="#ffc48a" stroke-width="3" stroke-linecap="round"/></g>`;
  const cherry = x => `<g transform="translate(${x} 33)"><path d="M0-14C4-30 16-36 30-34" fill="none" stroke="#7a1230" stroke-width="3" stroke-linecap="round"/><circle r="19" fill="#b80f33"/><path d="M18-6A19 19 0 1 1-12 15 24 24 0 0 0 18-6Z" fill="#7d0a2a"/><ellipse cx="-7" cy="-8" rx="6" ry="4" fill="#ffc2cd" transform="rotate(-35 -7 -8)"/></g>`;
  const shell = x => `<path d="M${x - 20} 82c2-12 22-15 33-5 10 9 6 20-4 20-17 1-24-4-29-15z" fill="#e557ae"/><path d="M${x - 14} 83c8-6 17-5 24 2M${x - 9} 89c7-4 13-3 17 1" fill="none" stroke="#b92f87" stroke-width="2.4" stroke-linecap="round"/><path d="M${x - 11} 77c6-4 12-4 17-1" fill="none" stroke="#ffb4e0" stroke-width="2.4" stroke-linecap="round"/>`;
  const pearl = (x, y, w) => put(art('pearl'), x, y, w);
  let swag = '', joints = '';
  for (let s = -800; s < 1200; s += 200) {
    let a = '', b = '';
    for (let i = 0; i <= 25; i++) { const t = i / 25, x = s + 8 + 184 * t, y = 152 + 90 * t * (1 - t), l = 12 + 44 * t * (1 - t); a += `M${x} ${y}q7 ${l / 2} 0 ${l}`; b += `M${x + 3.6} ${y + 2}q5 ${l / 2} 0 ${l - 3}`; }
    swag += `<path d="${b}" stroke="#a82a7b" stroke-width="5"/><path d="${a}" stroke="#ee6fbd" stroke-width="4.6"/>`;
    joints += `<g transform="translate(${s} 152)"><circle cx="-8" r="11" fill="#d146a0"/><circle cx="8" r="11" fill="#e557ae"/></g>` + pearl(s, 154, 13);
  }
  return hue(`<svg viewBox="0 0 400 286" role="img" aria-label="Today's necklace has ${done.length} of 5 charms"><g transform="translate(0 -20)"><rect x="-800" width="2000" height="70" fill="#46102f"/>${X.filter((_, i) => i % 7 === 3).map(cherry).join('')}${X.map(swirl).join('')}${X.filter((_, i) => i % 3 === 0).map(x => pearl(x + 14, 47, 15)).join('')}${X.map(shell).join('')}</g><g fill="none" stroke-linecap="round">${swag}</g>${joints}`) + strand(done, 170) + hue(`<g transform="translate(0 190)">${X.map(shell).join('')}</g></svg>`);
}
const PICKLE = svg(`<path d="M17 44 Q13 16 22 9 Q34 13 45 27 Z" fill="#f39a3d" stroke="#5a2e0e" stroke-width="3" stroke-linejoin="round"/><path d="M23 36 Q21 20 25 16 Q32 19 38 27 Z" fill="#f7b8b0"/><path d="M83 44 Q87 16 78 9 Q66 13 55 27 Z" fill="#f39a3d" stroke="#5a2e0e" stroke-width="3" stroke-linejoin="round"/><path d="M77 36 Q79 20 75 16 Q68 19 62 27 Z" fill="#f7b8b0"/><ellipse cx="50" cy="58" rx="41" ry="34" fill="#f39a3d" stroke="#5a2e0e" stroke-width="3"/><g stroke="#d9742a" stroke-width="3.4" stroke-linecap="round" fill="none"><path d="M50 26 v8"/><path d="M42 28 q1.5 3.5 0 7"/><path d="M58 28 q-1.5 3.5 0 7"/><path d="M11 55 h8"/><path d="M89 55 h-8"/></g><ellipse cx="22" cy="69" rx="7" ry="4.2" fill="#ff8f9a" opacity=".55"/><ellipse cx="78" cy="69" rx="7" ry="4.2" fill="#ff8f9a" opacity=".55"/><circle cx="43" cy="73" r="9" fill="#fff4e6"/><circle cx="57" cy="73" r="9" fill="#fff4e6"/><ellipse cx="50" cy="79" rx="8" ry="6" fill="#fff4e6"/><g class="eyes"><circle cx="33" cy="55" r="11.5" fill="#a6cf63" stroke="#5a2e0e" stroke-width="2.4"/><circle cx="67" cy="55" r="11.5" fill="#a6cf63" stroke="#5a2e0e" stroke-width="2.4"/><ellipse cx="33" cy="56" rx="7" ry="8.5" fill="#1d1d1d"/><ellipse cx="67" cy="56" rx="7" ry="8.5" fill="#1d1d1d"/><circle cx="36.5" cy="51.5" r="3.6" fill="#fff"/><circle cx="70.5" cy="51.5" r="3.6" fill="#fff"/><circle cx="30" cy="60" r="1.7" fill="#fff"/><circle cx="64" cy="60" r="1.7" fill="#fff"/></g><path d="M46 66 h8 q0 2 -4 5 q-4 -3 -4 -5z" fill="#f59aa5" stroke="#5a2e0e" stroke-width="1.5" stroke-linejoin="round"/><path d="M50 71 q-2.5 4.5 -6.5 2 M50 71 q2.5 4.5 6.5 2" stroke="#5a2e0e" stroke-width="2" fill="none" stroke-linecap="round"/><g stroke="#fff" stroke-width="1.3" opacity=".9"><path d="M34 72 L10 69"/><path d="M34 75 L11 78"/><path d="M66 72 L90 69"/><path d="M66 75 L89 78"/></g>`);
