// Puzzle makers. Everything is seeded by the date, so everyone gets the same puzzle on the same day.
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = s => { let a = hash(s); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dnum = d => { const [y, m, x] = d.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, x) / 864e5); };
const wday = d => (dnum(d) + 4) % 7; // 0 = Sunday
const hardDay = d => [0, 4, 5, 6].includes(wday(d));
// deals a list out in non-repeating hands, reshuffled once it runs out
const deal = (list, i, size, salt) => { const per = Math.floor(list.length / size), cyc = Math.floor(i / per), k = i % per; 
  const base = shuf(list, rng(salt)), h = base.length >> 1, r = rng(salt + cyc); // two halves keep a repeat at least about half a cycle away
  return [...shuf(base.slice(0, h), r), ...shuf(base.slice(h), r)].slice(k * size, k * size + size); };

/* sudoku */
const UN = []; for (let i = 0; i < 9; i++) { UN.push([...Array(9)].map((_, j) => i * 9 + j)); UN.push([...Array(9)].map((_, j) => j * 9 + i)); UN.push([...Array(9)].map((_, j) => (i / 3 | 0) * 27 + (i % 3) * 3 + (j / 3 | 0) * 9 + j % 3)); }
const CU = [...Array(81)].map((_, c) => UN.filter(u => u.includes(c)));
const PEER = CU.map((us, c) => [...new Set(us.flat())].filter(x => x !== c));
const bits = m => { let n = 0; while (m) { m &= m - 1; n++; } return n; };
// solves by human techniques only: 1 = singles, 2 = + locked candidates, 3 = + pairs
function logicSolve(g, lv) {
  const c = Array(81).fill(511), v = Array(81).fill(0); let left = 81, bad = false;
  const put = (i, m) => { v[i] = m; c[i] = 0; left--; for (const p of PEER[i]) if (c[p] & m) { c[p] &= ~m; if (!c[p] && !v[p]) bad = true; } };
  for (let i = 0; i < 81; i++) if (g[i]) put(i, 1 << g[i] - 1);
  for (let go = true; go && left && !bad;) {
    go = false;
    for (let i = 0; i < 81; i++) if (!v[i] && bits(c[i]) === 1) { put(i, c[i]); go = true; }
    for (const u of UN) for (let d = 1; d < 512; d <<= 1) { let n = 0, at = 0; for (const i of u) if (c[i] & d) { n++; at = i; } if (n === 1) { put(at, d); go = true; } }
    if (go || lv < 2) continue;
    for (const u of UN) for (let d = 1; d < 512; d <<= 1) {
      const s = u.filter(i => c[i] & d); if (s.length < 2 || s.length > 3) continue;
      for (const w of CU[s[0]]) if (w !== u && s.every(i => w.includes(i))) for (const i of w) if (c[i] & d && !s.includes(i)) { c[i] &= ~d; go = true; }
    }
    if (go || lv < 3) continue;
    for (const u of UN) {
      for (const a of u) if (bits(c[a]) === 2) for (const b of u) if (b > a && c[b] === c[a]) for (const i of u) if (i !== a && i !== b && c[i] & c[a]) { c[i] &= ~c[a]; go = true; }
      for (let d = 1; d < 512; d <<= 1) for (let e = d << 1; e < 512; e <<= 1) { const s = u.filter(i => c[i] & (d | e)); if (s.length === 2 && u.filter(i => c[i] & d).length === 2 && u.filter(i => c[i] & e).length === 2) for (const i of s) if (c[i] & ~(d | e)) { c[i] &= d | e; go = true; } }
    }
  }
  return !left && !bad;
}
function fullGrid(r) {
  const g = Array(81).fill(0);
  const go = () => {
    let best = -1, bo = null;
    for (let i = 0; i < 81; i++) if (!g[i]) { const u = new Set(PEER[i].map(p => g[p])), o = []; for (let d = 1; d < 10; d++) if (!u.has(d)) o.push(d); if (!bo || o.length < bo.length) { bo = o; best = i; if (o.length < 2) break; } }
    if (best < 0) return true;
    for (const d of shuf(bo, r)) { g[best] = d; if (go()) return true; } g[best] = 0; return false;
  };
  go(); return g;
}
function sudokuBase(d) {
  const lv = hardDay(d) ? 3 : 2; let out;
  for (let t = 0; t < 30; t++) {
    const r = rng('sud' + d + t), sol = fullGrid(r), g = sol.slice(); let n = 81;
    for (const i of shuf([...Array(81).keys()], r)) { if (n <= 25) break; const k = g[i]; g[i] = 0; if (logicSolve(g, lv)) n--; else g[i] = k; }
    out = { g, sol, lv }; if (!logicSolve(g, lv - 1)) return out;
  }
  return out;
}

// the day's board with extra numbers filled in, always solvable by simple elimination
function makeSudoku(d) {
  const { g, sol } = sudokuBase(d), r = rng('sudeasy' + d), want = hardDay(d) ? 34 : 38; let n = g.filter(Boolean).length;
  while (n < want || !logicSolve(g, 1)) { // the emptiest neighbourhoods get help first
    const o = shuf([...Array(81).keys()].filter(i => !g[i]), r), k = i => PEER[i].filter(x => g[x]).length;
    const i = o.reduce((a, b) => k(b) < k(a) ? b : a); g[i] = sol[i]; n++;
  }
  return { g, sol };
}

/* pearl diver: one pearl per row, column and bed, none touching */
function pearlSolutions(reg, n, max, not) {
  const out = [], cur = [];
  const go = (r, cols, beds) => {
    if (r === n) { if (!not || cur.some((c, i) => c !== not[i])) out.push(cur.slice()); return out.length >= max; }
    for (let c = 0; c < n; c++) { const b = 1 << reg[r * n + c]; if (cols & 1 << c || beds & b || r && Math.abs(cur[r - 1] - c) < 2) continue; cur[r] = c; if (go(r + 1, cols | 1 << c, beds | b)) return true; }
    cur.length = r; return false;
  };
  go(0, 0, 0); return out;
}
const near = (i, n) => { const r = i / n | 0, c = i % n, o = []; if (r) o.push(i - n); if (r < n - 1) o.push(i + n); if (c) o.push(i - 1); if (c < n - 1) o.push(i + 1); return o; };
function makePearls(d) {
  const n = hardDay(d) ? 9 : 8;
  for (let t = 0; t < 400; t++) {
    const r = rng('prl' + d + t); let sol;
    do sol = shuf([...Array(n).keys()], r); while (sol.some((c, i) => i && Math.abs(c - sol[i - 1]) < 2));
    const reg = Array(n * n).fill(-1); sol.forEach((c, i) => reg[i * n + c] = i);
    for (let left = n * n - n; left;) { const i = r() * n * n | 0; if (reg[i] >= 0) continue; const o = near(i, n).filter(x => reg[x] >= 0); if (o.length) { reg[i] = reg[o[r() * o.length | 0]]; left--; } }
    const linked = (b, skip) => { const cells = []; reg.forEach((x, i) => { if (x === b && i !== skip) cells.push(i); }); if (!cells.length) return false; const seen = new Set([cells[0]]), q = [cells[0]]; while (q.length) for (const x of near(q.pop(), n)) if (reg[x] === b && x !== skip && !seen.has(x)) { seen.add(x); q.push(x); } return seen.size === cells.length; };
    for (let k = 0; k < 150; k++) {
      const alt = pearlSolutions(reg, n, 1, sol)[0];
      if (!alt) { const sz = Array(n).fill(0); reg.forEach(b => sz[b]++); if (sz.filter(x => x < 2).length < 2) return { n, reg, sol }; break; }
      let moved = false;
      for (const row of shuf([...Array(n).keys()].filter(i => alt[i] !== sol[i]), r)) {
        const i = row * n + alt[row], o = near(i, n).filter(x => reg[x] !== reg[i]);
        if (o.length && linked(reg[i], i)) { reg[i] = reg[o[r() * o.length | 0]]; moved = true; break; }
      }
      if (!moved) break;
    }
  }
}

/* jewel box: deduction grid */
const perms = n => { const o = [], go = (a, rest) => { if (!rest.length) o.push(a); rest.forEach((x, i) => go([...a, x], rest.filter((_, j) => j !== i))); }; go([], [...Array(n).keys()]); return o; };
const PERM = { 4: perms(4), 5: perms(5) };
const clueOK = (k, P, I) => { // P[cat][item] = person, I[person] = rank in the ordered category
  const at = x => P[x[0]][x[1]];
  switch (k.t) {
    case 'eq': return at(k.a) === at(k.b);
    case 'not': return at(k.a) !== at(k.b);
    case 'or': return at(k.a) === at(k.b) || at(k.a) === at(k.c);
    case 'pair': return at(k.a) === at(k.c) && at(k.b) === at(k.d) || at(k.a) === at(k.d) && at(k.b) === at(k.c);
    case 'lt': return I[at(k.a)] < I[at(k.b)];
    case 'gap': return I[at(k.a)] + 1 === I[at(k.b)];
  }
};
const clueLv = k => k.t === 'lt' || k.t === 'gap' ? 3 : Math.max(...['a', 'b', 'c', 'd'].filter(x => k[x]).map(x => k[x][0]));
function countBoxes(cl, n) {
  const by = [[], [], [], []]; cl.forEach(k => by[Math.max(1, clueLv(k))].push(k));
  const P = [[...Array(n).keys()]]; let c = 0;
  for (const p1 of PERM[n]) { P[1] = p1; if (!by[1].every(k => clueOK(k, P))) continue;
    for (const p2 of PERM[n]) { P[2] = p2; if (!by[2].every(k => clueOK(k, P))) continue;
      for (const p3 of PERM[n]) { P[3] = p3; const I = []; p3.forEach((x, i) => I[x] = i); if (by[3].every(k => clueOK(k, P, I)) && ++c > 1) return c; } } }
  return c;
}
function makeBox(d) {
  const n = hardDay(d) ? 5 : 4, r = rng('box' + d), N = dnum(d), st = isXmas(d) ? XSTORIES[d.endsWith('24') ? 0 : 1] : STORIES[N % STORIES.length];
  const cats = [{ l: 'Friend', it: shuf(FRIENDS, r).slice(0, n), np: x => x }, ...st.c.map(([l, it, np], i) => ({ l, it: i === 2 ? it.slice(0, n) : shuf(it, r).slice(0, n), np }))];
  const P = [[...Array(n).keys()], ...[1, 2, 3].map(() => shuf([...Array(n).keys()], r))], I = []; P[3].forEach((x, i) => I[x] = i);
  const R = k => r() * k | 0, who = (cat, p) => [cat, P[cat].indexOf(p)];
  const other = (...x) => { let c; do c = R(4); while (x.includes(c)); return c; };
  const pool = [], make = {
    eq() { const p = R(n), A = R(4); return { a: who(A, p), b: who(other(A), p) }; },
    not() { const p = R(n), q = (p + 1 + R(n - 1)) % n, A = R(4); return { a: who(A, p), b: who(other(A), q) }; },
    or() { const p = R(n), q = (p + 1 + R(n - 1)) % n, A = R(4), B = other(A), x = shuf([who(B, p), who(B, q)], r); return { a: who(A, p), b: x[0], c: x[1] }; },
    pair() { const p = R(n), q = (p + 1 + R(n - 1)) % n, A = R(4), x = shuf([who(other(A), p), who(other(A), q)], r); return { a: who(A, p), b: who(A, q), c: x[0], d: x[1] }; },
    lt() { let p = R(n), q; do q = R(n); while (q === p); if (I[p] > I[q]) [p, q] = [q, p]; return { a: who(R(3), p), b: who(R(3), q) }; },
    gap() { const x = R(n - 1); return { a: who(R(3), P[3][x]), b: who(R(3), P[3][x + 1]) }; }
  };
  const mix = ['pair', 'lt', 'or', 'not', 'gap', 'lt', 'pair', 'not', 'or', 'not'], sig = new Set();
  const add = t => { const k = { t, ...make[t]() }, s = JSON.stringify(k); if (!sig.has(s)) { sig.add(s); pool.push(k); } };
  let cl = pool;
  for (let i = 0; i < 200; i++) { add(mix[i % mix.length]); if (i > (n > 4 ? 13 : 7) && countBoxes(pool, n) === 1) break; }
  for (const k of shuf(pool, r).sort((a, b) => (b.t === 'not') - (a.t === 'not'))) { const y = cl.filter(x => x !== k); if (countBoxes(y, n) === 1) cl = y; }
  const np = x => cats[x[0]].np(cats[x[0]].it[x[1]]), cap = s => s[0].toUpperCase() + s.slice(1);
  const say = k => cap({ eq: () => `${np(k.a)} is ${np(k.b)}.`, not: () => `${np(k.a)} is not ${np(k.b)}.`, or: () => `${np(k.a)} is either ${np(k.b)} or ${np(k.c)}.`,
    pair: () => `Of ${np(k.a)} and ${np(k.b)}, one is ${np(k.c)} and the other is ${np(k.d)}.`, lt: () => `${np(k.a)} ${st.lt} ${np(k.b)}.`, gap: () => `${np(k.a)} ${st.gap} ${np(k.b)}.` }[k.t]());
  const nm = cats[0].it;
  return { n, title: st.t, intro: `${nm.slice(0, -1).join(', ')} and ${nm[n - 1]} ${st.i}`, cats: cats.map(c => ({ l: c.l, it: c.it })), P, clues: shuf(cl, r).map(say), raw: cl };
}

/* word search */
const TH = ['disney', 'gems', 'muppets', 'shells', 'sweets'];
function searchWords(d) {
  const X = isXmas(d), N = dnum(d), k = X ? 'xmas' : dccSearch(d) ? 'dcc' : TH[N % 5], src = X ? [] : BANK[k].filter(e => e.w.length > 3 && e.w.length < 12);
  const w = X ? xmasWords(d).search : deal(src, Math.floor(N / (k === 'dcc' ? 7 : 5)), 15, 'ws' + k), out = [];
  for (const e of w) if (!out.some(o => o.w.includes(e.w) || e.w.includes(o.w)) && out.length < 13) out.push(e);
  return { k, out };
}
const DIR = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
function makeSearch(d) {
  const { k, out } = searchWords(d), n = 13;
  for (let t = 0; ; t++) {
    const r = rng('wsg' + d + t), g = Array(n * n).fill(''); let ok = true;
    for (const { w } of out.slice().sort((a, b) => b.w.length - a.w.length)) {
      let best = null, bs = -1;
      for (let i = 0; i < 160; i++) {
        const [y, x] = DIR[r() * 8 | 0], a = r() * n | 0, b = r() * n | 0, L = w.length - 1; if (a + y * L < 0 || a + y * L >= n || b + x * L < 0 || b + x * L >= n) continue;
        const cs = [...w].map((_, j) => (a + y * j) * n + b + x * j); if (cs.some((c, j) => g[c] && g[c] !== w[j])) continue;
        const s = cs.filter(c => g[c]).length + r() * .9 + (y && x ? .4 : 0); if (s > bs) { bs = s; best = cs; }
      }
      if (!best) { ok = false; break; } best.forEach((c, j) => g[c] = w[j]);
    }
    if (!ok) continue;
    const L = out.map(e => e.w).join(''); for (let i = 0; i < g.length; i++) g[i] ||= L[r() * L.length | 0]; // decoy letters come from the words
    const secret = out.filter(e => e.w.length > 4 && e.w.length < 10)[0] || out[0];
    return { n, g, k, words: out.filter(e => e !== secret).map(e => e.w).sort(), secret };
  }
}

/* crossword */
function makeCross(d) {
  const N = dnum(d), used = new Set(searchWords(d).out.map(e => e.w)), n = 12;
  const pool = []; // an even deal from every topic each day
  if (isXmas(d)) { const x = xmasWords(d); pool.push(...x.mv.flat(), ...x.gen.slice(0, 20)); } else for (const k of TH) pool.push(...deal(BANK[k].filter(e => e.w.length > 2 && e.w.length < 12), N, 10, 'xw' + k));
  const own = isDcc(d) ? deal(BANK.dcc, N, 10, 'xwdcc').filter(e => !used.has(e.w)) : []; own.forEach(e => used.add(e.w)); // Dungeon Crawler Carl clues
  const list = [...own, ...pool.filter(e => !used.has(e.w))]; let best = null;
  for (let t = 0; t < (isXmas(d) ? 160 : 60); t++) {
    const r = rng('xwg' + d + t), g = Array(n * n).fill(''), pl = []; let cross = 0;
    const fit = (w, y, x, dn) => {
      const sy = dn ? 1 : 0, sx = dn ? 0 : 1, L = w.length; if (y < 0 || x < 0 || y + sy * (L - 1) >= n || x + sx * (L - 1) >= n) return 0;
      const G = (a, b) => a < 0 || b < 0 || a >= n || b >= n ? '' : g[a * n + b]; if (G(y - sy, x - sx) || G(y + sy * L, x + sx * L)) return 0;
      let h = 0; for (let i = 0; i < L; i++) { const a = y + sy * i, b = x + sx * i, c = G(a, b); if (c) { if (c !== w[i]) return 0; h++; } else if (G(a + sx, b + sy) || G(a - sx, b - sy)) return 0; }
      return h === L ? 0 : h;
    };
    const put = (e, y, x, dn) => { [...e.w].forEach((c, i) => g[(y + (dn ? i : 0)) * n + x + (dn ? 0 : i)] = c); pl.push({ ...e, y, x, dn }); };
    let rest = shuf(list, r).sort((a, b) => b.w.length - a.w.length + (r() - .5) * 5); const f = rest.shift(); put(f, 4 + (r() * 4 | 0), (n - f.w.length) >> 1, false);
    for (let pass = 0; pass < 3; pass++) rest = rest.filter(e => {
      let b = null, bs = 0;
      for (let i = 0; i < n * n; i++) if (g[i]) for (let j = 0; j < e.w.length; j++) if (e.w[j] === g[i]) for (const dn of [true, false]) { const y = (i / n | 0) - (dn ? j : 0), x = i % n - (dn ? 0 : j), h = fit(e.w, y, x, dn); if (h) { const s = h * 10 + r() * 6; if (s > bs) { bs = s; b = [y, x, dn, h]; } } }
      if (!b) return true; put(e, b[0], b[1], b[2]); cross += b[3]; return false;
    });
    const s = pl.length * 5 + cross * 3 + g.filter(Boolean).length * .3 + 12 * Math.min(4, pl.filter(p => p.k === 'dcc').length) + (isXmas(d) ? 14 * new Set(pl.map(p => p.mv).filter(Boolean)).size : 0); if (!best || s > best.s) best = { s, g, pl };
  }
  let y0 = n, x0 = n, y1 = 0, x1 = 0; best.g.forEach((c, i) => { if (c) { const y = i / n | 0, x = i % n; y0 = Math.min(y0, y); y1 = Math.max(y1, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); } });
  const h = y1 - y0 + 1, w = x1 - x0 + 1, g = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) g.push(best.g[(y + y0) * n + x + x0]);
  const num = {}; let k = 0; const e = best.pl.map(p => ({ w: p.w, c: p.c, dn: p.dn, at: (p.y - y0) * w + p.x - x0 })).sort((a, b) => a.at - b.at || a.dn - b.dn);
  e.forEach(p => { num[p.at] ||= ++k; p.n = num[p.at]; p.cells = [...p.w].map((_, i) => p.at + i * (p.dn ? w : 1)); });
  return { w, h, g, num, e: [...e.filter(p => !p.dn), ...e.filter(p => p.dn)] };
}
