// The five games. Each has: make(day) puzzle, init(p) blank state, solved(p) finished state, mount(el, c) screen.
// c.foot is the dock that stays on screen. side: true means a list that opens as a sheet on phones.
// c = {p, st, locked, push() for undo, save(), hint(), win(), bad flags}; mount returns {draw, key, check, hint}
const el = (t, h = '', c = '') => { const e = document.createElement(t); e.innerHTML = h; e.className = c; return e; };
const pad2 = a => [...a.children];

const Sudoku = {
  id: 'sudoku', name: 'Sugar Sudoku', art: art('heart', '#d3183f'), c: '#c22a86', s: '#8a1259', d: 'Numbers or gemstones, your pick',
  rule: 'Fill every row, column and box with 1 to 9. Tap Gems to swap the numbers for jewels.',
  make: makeSudoku, init: p => ({ v: p.g.slice(), n: Array(81).fill(0) }), solved: p => ({ v: p.sol.slice(), n: Array(81).fill(0) }),
  mount(a, b, c) {
    const { p } = c; let sel = -1, notes = false, wrong = new Set();
    const G = el('div', p.g.map((_, i) => `<button data-i="${i}" class=""></button>`).join(''), 'grid sud'), cells = pad2(G), base = cells.map(x => x.className);
    const P = el('div', '', 'pad'), T = el('div', '<button data-k="n">Notes</button><button data-k="e">Erase</button><button data-k="g">' + (xm() ? 'Pictures' : 'Gems') + '</button>', 'tools');
    a.append(G); b.append(P, T);
    const X = xm(), pics = () => X ? !S.nox : S.gem, NM = X ? XNAME : TNAME, show = d => pics() ? (X ? XTOK[d] : token(d)) : d;
    const set = d => {
      if (c.locked || sel < 0 || p.g[sel]) return; const s = c.st;
      if (d && notes) { if (s.v[sel]) return; c.push(); s.n[sel] ^= 1 << d; }
      else { if (!d && !s.v[sel] && !s.n[sel]) return; c.push(); s.v[sel] = s.v[sel] === d ? 0 : d; if (!d) s.n[sel] = 0; if (s.v[sel]) { s.n[sel] = 0; for (const x of PEER[sel]) s.n[x] &= ~(1 << d); ding(300 + d * 40); } }
      wrong.clear(); c.save(); draw(); if (s.v.every((x, i) => x === p.sol[i])) c.win(); else if (s.v.every(Boolean)) toast('Full, but something is off. Try Check.');
    };
    const draw = () => {
      const { v, n } = c.st, cur = v[sel];
      cells.forEach((e, i) => {
        const clash = v[i] && PEER[i].some(x => v[x] === v[i]);
        e.className = base[i] + (p.g[i] ? ' giv' : '') + (i === sel ? ' sel' : cur && v[i] === cur ? ' same' : sel >= 0 && PEER[sel].includes(i) ? ' peer' : '') + (clash || wrong.has(i) ? ' bad' : '');
        const h = v[i] ? show(v[i]) : n[i] ? '<i>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<b>${n[i] & 1 << d ? show(d) : ''}</b>`).join('') + '</i>' : ''; if (e._h !== h) e.innerHTML = e._h = h;
        e.ariaLabel = `Row ${(i / 9 | 0) + 1}, column ${i % 9 + 1}, ${v[i] ? (pics() ? NM[v[i]] : v[i]) : 'empty'}`;
      });
      P.className = 'pad' + (pics() ? ' gem' : ''); P.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button data-d="${d}" aria-label="${pics() ? NM[d] : d}, ${Math.max(0, 9 - v.filter(x => x === d).length)} left" class="${v.filter(x => x === d).length > 8 ? 'full' : ''}">${show(d)}<small>${Math.max(0, 9 - v.filter(x => x === d).length)}</small></button>`).join('');
      T.children[0].className = notes ? 'on' : ''; T.children[0].ariaPressed = notes; T.children[2].className = pics() ? 'on' : '';
    };
    G.onclick = e => { const x = e.target.closest('button'); if (x) { sel = +x.dataset.i; draw(); } };
    P.onclick = e => { const x = e.target.closest('button'); if (x) sel < 0 ? toast('Pick a square first') : set(+x.dataset.d); };
    T.onclick = e => { const k = e.target.dataset.k; if (k === 'n') { notes = !notes; draw(); } if (k === 'e') set(0); if (k === 'g') { X ? S.nox = !S.nox : S.gem = !S.gem; persist(); draw(); } };
    return {
      draw, key(e) {
        const m = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (m) { sel = sel < 0 ? 0 : (sel + m + 81) % 81; cells[sel].focus(); draw(); return true; }
        if (/^[1-9]$/.test(e.key)) { set(+e.key); return true; } if (/^(Backspace|Delete|0)$/.test(e.key)) { set(0); return true; } if (e.key === 'n') { notes = !notes; draw(); return true; }
      },
      check() { wrong = new Set(c.st.v.flatMap((x, i) => x && x !== p.sol[i] ? [i] : [])); draw(); return wrong.size; },
      hint() { const o = c.st.v.flatMap((x, i) => x === p.sol[i] ? [] : [i]); if (!o.length) return; if (!o.includes(sel)) sel = o[Math.random() * o.length | 0]; notes = false; if (c.st.v[sel]) c.st.v[sel] = 0; set(p.sol[sel]); }
    };
  }
};

const LC = ['#ff7ac0', '#ff9440', '#4fc7bd', '#b58cf0', '#ffc83d', '#f0637a'];
const Search = {
  id: 'search', name: 'Shell Search', art: art('scallop', '#ff9ccb', '#b3266f'), c: '#ffb35c', s: '#cf7424', t: '#46102f', d: '12 words and one secret',
  rule: 'Drag across the letters, or tap the first and last. Words run in all eight directions. One extra word is hidden: solve its clue.',
  make: makeSearch, init: () => ({ f: [] }),
  solved(p) { const f = [], n = p.n; for (const w of [...p.words, p.secret.w]) find: for (let i = 0; i < n * n; i++) for (const [y, x] of DIR) { const L = w.length - 1, a = (i / n | 0) + y * L, b = i % n + x * L; if (a >= 0 && b >= 0 && a < n && b < n && [...w].every((l, j) => p.g[i + (y * n + x) * j] === l)) { f.push([w, i, a * n + b]); break find; } } return { f }; },
  mount(a, b, c) {
    const { p } = c, n = p.n, all = [...p.words, p.secret.w]; let s = -1, e = -1, anchor = -1;
    const G = el('div', '<svg viewBox="0 0 ' + n + ' ' + n + '"></svg>' + p.g.map(l => `<span>${l}</span>`).join(''), 'grid ws'); G.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`; a.append(G);
    b.innerHTML = `<h2 style="font-size:24px;margin-bottom:8px">${THEMES[p.k][0]}</h2><ul class="words"></ul><div class="secret"></div>`;
    const line = (i, j, col) => `<line x1="${i % n + .5}" y1="${(i / n | 0) + .5}" x2="${j % n + .501}" y2="${(j / n | 0) + .5}" stroke="${col}" stroke-width=".78" stroke-linecap="round" opacity=".6"/>`;
    const got = w => c.st.f.some(x => x[0] === w);
    const draw = () => {
      G.firstChild.innerHTML = c.st.f.map((x, i) => line(x[1], x[2], x[0] === p.secret.w ? '#e8203f' : LC[i % 6])).join('') + (s >= 0 ? line(s, e, '#e557ae') : anchor >= 0 ? line(anchor, anchor, '#e557ae') : '');
      b.children[1].innerHTML = p.words.map(w => `<li class="${got(w) ? 'got' : ''}">${w}</li>`).join('');
      b.children[2].innerHTML = `<b>${got(p.secret.w) ? p.secret.w : '•'.repeat(p.secret.w.length)}</b>Secret word (${p.secret.w.length} letters): ${p.secret.c}`;
    };
    const at = v => { const r = G.getBoundingClientRect(), q = z => Math.max(0, Math.min(n - 1, z | 0)); return q((v.clientY - r.top) / r.height * n) * n + q((v.clientX - r.left) / r.width * n); };
    const snap = (i, j) => { let y = (j / n | 0) - (i / n | 0), x = j % n - i % n; const A = Math.round(Math.atan2(y, x) / (Math.PI / 4)), dy = Math.round(Math.sin(A * Math.PI / 4)), dx = Math.round(Math.cos(A * Math.PI / 4)); let L = Math.max(Math.abs(y), Math.abs(x)); while (L && ((i / n | 0) + dy * L < 0 || (i / n | 0) + dy * L >= n || i % n + dx * L < 0 || i % n + dx * L >= n)) L--; return [i + (dy * n + dx) * L, L, dy * n + dx]; };
    const attempt = (i, j) => {
      const [k, L, st] = snap(i, j); if (!L) return; let w = ''; for (let z = 0; z <= L; z++) w += p.g[i + st * z]; const rev = [...w].reverse().join(''), hit = all.find(x => (x === w || x === rev) && !got(x));
      if (!hit) return; c.st.f.push([hit, i, k]); ding(420 + c.st.f.length * 35); if (hit === p.secret.w) toast('You found the secret word!'); c.save(); if (c.st.f.length === all.length) { draw(); c.win(); }
    };
    G.onpointerdown = v => { if (c.locked) return; v.preventDefault(); G.setPointerCapture(v.pointerId); s = e = at(v); draw(); };
    G.onpointermove = v => { if (s < 0) return; const x = snap(s, at(v))[0]; if (x !== e) { e = x; draw(); } };
    G.onpointerup = v => { if (s < 0) return; const i = s, j = e; s = -1; if (i !== j) { anchor = -1; attempt(i, j); } else if (anchor >= 0 && anchor !== i) { const q = anchor; anchor = -1; attempt(q, i); } else anchor = anchor === i ? -1 : i; draw(); };
    G.onpointercancel = () => { s = -1; draw(); };
    return { draw, hint() { const f = Search.solved(p).f.find(x => !got(x[0])); if (f) { anchor = f[1]; draw(); toast(f[0] === p.secret.w ? 'The secret word starts at the marked letter' : `${f[0]} starts at the marked letter`); } } };
  }
};

const Cross = {
  id: 'cross', name: 'Criss-Cross', art: art('star', '#ff9b54', '#c4471f'), c: '#b0122f', s: '#730620', d: 'Muppets, parks, shells and sparkle',
  rule: 'Tap a square to start typing. Tap it again to switch between across and down.',
  side: true, make: d => d === FLING ? flingCross(makeCross(d)) : makeCross(d), init: p => ({ f: p.g.map(() => '') }), solved: p => ({ f: p.g.slice() }),
  mount(a, b, c) {
    const { p } = c; let en = p.e[0], cell = en.cells[0], wrong = new Set(), flying = false;
    if (p.old && c.st.f.length !== p.g.length) c.st = { f: p.g.map((l, i) => l && l === p.old[i] ? c.st.f[i] || '' : '') };
    const roy = p.old && p.e.find(e => e.w === FLUNG), tiny = () => { if (!roy) return; G.querySelector(`[data-i="${roy.at}"] small`).innerHTML = flingArt; const b1 = b.querySelector(`[data-e="${p.e.indexOf(roy)}"]`); b1.innerHTML = b1.innerHTML.replace(/^\d+\./, flingArt); };
    const launch = () => { if (!roy || flying || c.flung() || !roy.cells.every(i => c.st.f[i] === p.g[i])) return false; flying = true; c.flung(1); fling(() => { flying = false; if (G.isConnected) { tiny(); draw(); } if (p.g.every((x, i) => x === c.st.f[i])) c.win(); }); return true; };
    const G = el('div', p.g.map((l, i) => l ? `<button data-i="${i}">${p.num[i] ? `<small>${p.num[i]}</small>` : ''}<span></span></button>` : '<span class="x"></span>').join(''), 'grid xw'); G.style.gridTemplateColumns = `repeat(${p.w},minmax(0,1fr))`;
    const N = el('div', '<button aria-label="Previous clue">‹</button><p></p><button aria-label="Next clue">›</button>', 'now-clue');
    const K = el('div', ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM<'].map(r => '<div>' + [...r].map(k => `<button data-k="${k}" ${k === '<' ? 'class="w" aria-label="Delete"' : ''}>${k === '<' ? '⌫' : k}</button>`).join('') + '</div>').join(''), 'keys');
    a.append(G); c.foot.append(N); if (!c.locked) c.foot.append(K);
    b.innerHTML = [false, true].map(d => `<h3>${d ? 'Down' : 'Across'}</h3><ol>${p.e.map((e, i) => e.dn === d ? `<li><button data-e="${i}">${e.n}. ${e.c} (${e.w.length})</button></li>` : '').join('')}</ol>`).join(''); b.classList.add('clues');
    const go = (e, at) => { en = e; cell = at ?? e.cells.find(i => !c.st.f[i]) ?? e.cells[0]; draw(); };
    const step = d => { const i = p.e.indexOf(en); go(p.e[(i + d + p.e.length) % p.e.length]); };
    const type = l => {
      if (c.locked || flying) return; const f = c.st.f; c.push(); wrong.clear(); let k = en.cells.indexOf(cell);
      if (!l) { if (!f[cell] && k) cell = en.cells[k - 1]; f[cell] = ''; }
      else { f[cell] = l; ding(500, .03); const nx = en.cells.slice(k + 1).find(i => !f[i]) ?? en.cells[k + 1]; if (en.cells.every(i => f[i])) { const u = p.e.slice(p.e.indexOf(en) + 1).concat(p.e).find(e => e.cells.some(i => !f[i])); if (k === en.cells.length - 1 && u) { en = u; cell = u.cells.find(i => !f[i]); } else if (nx != null) cell = nx; } else cell = nx ?? en.cells.find(i => !f[i]); }
      c.save(); draw(); if (launch()) return; if (p.g.every((x, i) => x === f[i])) c.win(); else if (l && p.g.every((x, i) => !x || f[i])) toast('Full, but something is off. Try Check.');
    };
    const draw = () => {
      pad2(G).forEach((x, i) => { if (!p.g[i]) return; x.className = (i === cell ? 'sel' : en.cells.includes(i) ? 'in' : '') + (wrong.has(i) ? ' bad' : ''); x.lastChild.textContent = c.st.f[i]; x.ariaLabel = `Row ${(i / p.w | 0) + 1}, column ${i % p.w + 1}, ${c.st.f[i] || 'empty'}`; });
      N.children[1].textContent = `${en.n} ${en.dn ? 'down' : 'across'}: ${en.c}`;
      b.querySelectorAll('[data-e]').forEach(x => { const e = p.e[x.dataset.e]; x.className = (e === en ? 'on' : '') + (e.cells.every(i => c.st.f[i]) ? ' fin' : ''); });
    };
    if (roy && !c.flung()) flingLoad();
    if (roy) c.flung() ? tiny() : setTimeout(() => G.isConnected && launch(), 900);
    G.onclick = v => { const x = v.target.closest('button'); if (!x) return; const i = +x.dataset.i, o = p.e.filter(e => e.cells.includes(i)); if (i === cell && o.length > 1) en = o.find(e => e !== en); else if (!o.includes(en)) en = o[0]; cell = i; draw(); };
    N.children[0].onclick = () => step(-1); N.children[2].onclick = () => step(1);
    K.onclick = v => { const k = v.target.dataset.k; if (k) type(k === '<' ? '' : k); };
    b.onclick = v => { const e = v.target.closest('[data-e]')?.dataset.e; if (e != null) { go(p.e[e]); sheet(false); } };
    return {
      draw, key(e) {
        if (/^[a-z]$/i.test(e.key)) { type(e.key.toUpperCase()); return true; } if (e.key === 'Backspace') { type(''); return true; }
        if (e.key === 'Tab') { step(e.shiftKey ? -1 : 1); return true; }
        const m = { ArrowUp: -p.w, ArrowDown: p.w, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!m) return; const dn = Math.abs(m) > 1, o = p.e.find(x => x.cells.includes(cell) && x.dn === dn);
        if (o && o !== en) en = o; else if (o) cell = o.cells[Math.max(0, Math.min(o.w.length - 1, o.cells.indexOf(cell) + Math.sign(m)))]; draw(); return true;
      },
      check() { wrong = new Set(c.st.f.flatMap((x, i) => x && x !== p.g[i] ? [i] : [])); draw(); return wrong.size; },
      hint() { if (c.st.f[cell] === p.g[cell]) { const i = p.g.findIndex((x, i) => x && x !== c.st.f[i]); en = p.e.find(e => e.cells.includes(i)); cell = i; } type(p.g[cell]); }
    };
  }
};

const BEDS = ['#ffa9d6', '#ffb673', '#fff0b8', '#a9e3dc', '#cdb2f5', '#f58a8f', '#ffffff', '#a9cdf7', '#c9dc8a'];
const Pearls = {
  id: 'pearls', name: 'Pearl Diver', art: art('pearl'), c: '#7d3fa8', s: '#532177', d: 'Logic: one pearl in every bed',
  rule: 'Place one pearl in every row, every column and every colored oyster bed. Pearls never touch, not even at the corners. Tap once for ×, twice for a pearl. Drag to mark several ×.',
  make: makePearls, init: p => ({ m: Array(p.n * p.n).fill(0) }), solved: p => { const m = Array(p.n * p.n).fill(0); p.sol.forEach((x, i) => m[i * p.n + x] = 2); return { m }; },
  mount(a, b, c) {
    const { p } = c, n = p.n, X = xm(), what = X ? 'ornament' : 'pearl', beds = X ? XBEDS : BEDS, face = skin(Pearls).art; let wrong = new Set(), s = -1, drag = false, cur = 0;
    const G = el('div', p.reg.map((r, i) => { const e = (x, ok) => ok && p.reg[x] === r ? '.5px' : '2.5px'; return `<button data-i="${i}" style="background:${beds[r]};--bw:${e(i - n, i >= n)} ${e(i + 1, i % n < n - 1)} ${e(i + n, i < n * n - n)} ${e(i - 1, i % n)}"></button>`; }).join(''), 'grid prl'), cells = pad2(G); G.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`; a.append(G);
    const P = el('p'); b.append(P);
    const draw = () => {
      const m = c.st.m, q = m.flatMap((x, i) => x === 2 ? [i] : []), Y = i => i / n | 0, X = i => i % n;
      const bad = new Set(q.filter(i => q.some(j => j !== i && (Y(i) === Y(j) || X(i) === X(j) || p.reg[i] === p.reg[j] || Math.abs(Y(i) - Y(j)) < 2 && Math.abs(X(i) - X(j)) < 2))));
      cells.forEach((e, i) => { e.className = (m[i] === 1 ? 'x1' : '') + (bad.has(i) || wrong.has(i) ? ' bad' : ''); const h = m[i] === 2 ? face : m[i] ? '×' : ''; if (e._h !== h) e.innerHTML = e._h = h; e.ariaLabel = `Row ${Y(i) + 1}, column ${X(i) + 1}, bed ${p.reg[i] + 1}, ${['empty', 'marked out', what][m[i]]}`; });
      P.textContent = `${q.length} of ${n} ${what}s placed`; return q.length === n && !bad.size;
    };
    const done = () => { wrong.clear(); c.save(); if (draw()) c.win(); };
    const tap = i => { if (c.locked) return; c.push(); c.st.m[i] = (c.st.m[i] + 1) % 3; if (c.st.m[i] === 2) ding(660); done(); };
    G.onpointerdown = v => { const x = v.target.closest('button'); if (!x || c.locked) return; x.releasePointerCapture?.(v.pointerId); s = cur = +x.dataset.i; drag = false; };
    G.onpointermove = v => { if (s < 0) return; const x = document.elementFromPoint(v.clientX, v.clientY)?.closest('.prl button'); if (!x || +x.dataset.i === cur) return; if (!drag) { drag = true; c.push(); if (!c.st.m[s]) c.st.m[s] = 1; } cur = +x.dataset.i; if (!c.st.m[cur]) c.st.m[cur] = 1; draw(); };
    G.onpointerup = G.onpointercancel = v => { if (s >= 0) { const i = s; s = -1; if (drag) { c.save(); } else if (v.type === 'pointerup') tap(i); } };
    G.onpointerleave = () => { if (drag) { s = -1; c.save(); } };
    G.onclick = e => { if (!e.detail) { const x = e.target.closest('button'); if (x) tap(+x.dataset.i); } };
    return {
      draw, key(e) { const i = cells.indexOf(document.activeElement), m = { ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (m) { cells[(Math.max(i, 0) + m + n * n) % (n * n)].focus(); return true; } },
      check() { wrong = new Set(c.st.m.flatMap((x, i) => x === 2 !== (p.sol[i / n | 0] === i % n) && x ? [i] : [])); draw(); return wrong.size; },
      hint() { const r = shuf([...Array(n).keys()], Math.random).find(r => c.st.m[r * n + p.sol[r]] !== 2); if (r == null) return; c.push(); c.st.m[r * n + p.sol[r]] = 2; done(); }
    };
  }
};

const Box = {
  id: 'box', name: 'Jewel Box', art: art('emerald', '#14a06a'), c: '#ff7d66', s: '#c44334', t: '#46102f', d: 'Logic: who had which?',
  rule: 'Match everyone using the clues. Swipe through the clues at the bottom, and tap one to cross it off. In the grid, tap once for ×, twice for a gem. A gem crosses out the rest of its row and column. Use the tabs to compare any two groups.',
  side: true, make: makeBox, init: () => ({ m: {}, x: [] }), solved: p => { const m = {}; for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) for (let k = 0; k < p.n; k++) m[[a, p.P[a].indexOf(k), b, p.P[b].indexOf(k)]] = 2; return { m, x: [] }; },
  mount(a, b, c) {
    const { p } = c, face = skin(Box).art, R = [...Array(p.n).keys()]; let col = 0, wrong = new Set();
    const key = (A, i, B, j) => String(A < B ? [A, i, B, j] : [B, j, A, i]), truth = k => { const [A, i, B, j] = k.split(','); return p.P[A][i] === p.P[B][j]; };
    const auto = (A, i, B, j) => R.some(k => k !== i && c.st.m[key(A, k, B, j)] === 2 || k !== j && c.st.m[key(A, i, B, k)] === 2);
    a.innerHTML = `<div class="tabs" role="group" aria-label="Columns">${p.cats.map((x, i) => `<button data-t="${i}">${x.l}</button>`).join('')}</div><table class="lg"></table>`;
    b.innerHTML = `<h2 style="font-size:24px">${p.title}</h2><p style="margin-top:6px">${p.intro}</p><ol class="hints">${p.clues.map((x, i) => `<li><button data-x="${i}">${x}</button></li>`).join('')}</ol><p class="rule" style="margin-top:8px">Tap a clue to cross it off.</p>`;
    c.foot.innerHTML = `<div class="cbar"><button data-s="-1" aria-label="Previous clue">‹</button><div class="cs" tabindex="0" aria-label="Clues, swipe to browse">${p.clues.map((x, i) => `<div><button data-x="${i}"><small>Clue ${i + 1} of ${p.clues.length}</small>${x}</button></div>`).join('')}</div><button data-s="1" aria-label="Next clue">›</button></div>`;
    const C = c.foot.querySelector('.cs');
    const cross = e => { const s = e.target.closest('[data-s]'), x = e.target.closest('[data-x]'); if (s) return C.scrollBy({ left: s.dataset.s * C.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); if (!x || c.locked) return; const i = +x.dataset.x; c.st.x = c.st.x.includes(i) ? c.st.x.filter(y => y !== i) : [...c.st.x, i]; c.save(); draw(); };
    const draw = () => {
      a.querySelectorAll('.tabs button').forEach((x, i) => x.className = i === col ? 'on' : '');
      const f = document.activeElement?.dataset?.c;
      a.lastChild.innerHTML = `<thead><tr><th></th>${p.cats[col].it.map(x => `<th><span>${x}</span></th>`).join('')}</tr></thead>` + [0, 1, 2, 3].filter(x => x !== col).map(B => `<tbody><tr class="cat"><th colspan="${p.n + 1}">${p.cats[B].l}</th></tr>` + p.cats[B].it.map((nm, j) => `<tr><th>${nm}</th>${R.map(i => { const k = key(col, i, B, j), v = c.st.m[k] || 0, au = v !== 2 && auto(col, i, B, j); return `<td><button data-c="${k}" class="${v === 2 ? 'yes' : au && !v ? 'auto' : ''}${wrong.has(k) ? ' bad' : ''}" aria-label="${p.cats[col].it[i]} and ${nm}: ${v === 2 ? 'match' : v || au ? 'no match' : 'unknown'}">${v === 2 ? face : v || au ? '×' : ''}</button></td>`; }).join('')}</tr>`).join('') + '</tbody>').join('');
      for (const x of document.querySelectorAll('#B [data-x],.cbar [data-x]')) x.className = c.st.x.includes(+x.dataset.x) ? 'off' : ''; if (f) a.querySelector(`[data-c="${f}"]`)?.focus();
    };
    const done = () => {
      wrong.clear(); c.save(); draw(); const y = Object.keys(c.st.m).filter(k => k[0] === '0' && c.st.m[k] === 2);
      if (y.length === p.n * 3) y.every(truth) ? c.win() : toast('Everyone is matched, but something is off. Try Check.');
    };
    a.onclick = e => { const x = e.target.closest('button'); if (!x) return; if (x.dataset.t) { col = +x.dataset.t; draw(); return; } if (c.locked) return; const k = x.dataset.c, [A, i, B, j] = k.split(',').map(Number), v = c.st.m[k] || 0; if (!v && auto(A, i, B, j)) return toast(`Already ruled out by a ${xm() ? 'gift' : 'gem'}`); c.push(); c.st.m[k] = (v + 1) % 3; if (c.st.m[k] === 2 && auto(A, i, B, j)) c.st.m[k] = 0; if (c.st.m[k] === 2) ding(600); done(); };
    b.onclick = c.foot.onclick = cross;
    return {
      draw, check() { wrong = new Set(Object.keys(c.st.m).filter(k => c.st.m[k] && truth(k) !== (c.st.m[k] === 2))); const bad = [...wrong]; if (bad.length && !bad.some(k => k.split(',').includes(String(col)) && (k.split(',')[0] == col || k.split(',')[2] == col))) col = +bad[0][0]; draw(); return wrong.size; },
      hint() { const o = Object.keys(Box.solved(p).m).filter(k => k[0] === '0' && c.st.m[k] !== 2); if (!o.length) return; const k = o[Math.random() * o.length | 0], [, i, B, j] = k.split(',').map(Number); c.push(); for (const r of R) { if (r !== i && c.st.m[key(0, r, B, j)] === 2) c.st.m[key(0, r, B, j)] = 0; if (r !== j && c.st.m[key(0, i, B, r)] === 2) c.st.m[key(0, i, B, r)] = 0; } c.st.m[k] = 2; col = 0; done(); }
    };
  }
};
const GAMES = [Sudoku, Search, Cross, Pearls, Box];
