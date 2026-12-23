// Treasure Merge: put a piece on a matching neighbor and the two become the next treasure up. Win when one piece is left.
const MW = 5, MTOP = 8; // 5 by 5 board, eight steps from a pearl to the Crown Jewel
const MNB = [...Array(MW * MW)].map((_, i) => [i % MW ? i - 1 : -1, i % MW < MW - 1 ? i + 1 : -1, i - MW, i + MW < MW * MW ? i + MW : -1].filter(x => x >= 0));
const mmoves = b => b.flatMap((v, i) => v ? MNB[i].filter(j => b[j] === v).map(j => [i, j]) : []);
const mjoin = (b, [i, j]) => { const x = b.slice(); x[j]++; x[i] = 0; return x; };
// Pieces never cross a gap, so a board that has split in two can't be finished.
const mwhole = b => { const s = b.findIndex(Boolean), seen = new Set([s]), q = [s]; while (q.length) for (const j of MNB[q.pop()]) if (b[j] && !seen.has(j)) { seen.add(j); q.push(j); } return seen.size === b.filter(Boolean).length; };
// A list of moves that finishes this board, null if there is none, undefined if it gave up looking.
function msolve(b0, cap = 60000) {
  const dead = new Set(); let n = 0;
  const go = b => {
    if (b.filter(Boolean).length === 1) return [];
    const k = b.join(''); if (dead.has(k)) return null; if (++n > cap) return undefined;
    if (mwhole(b)) for (const m of mmoves(b)) { const r = go(mjoin(b, m)); if (r) return [m, ...r]; if (r === undefined) return r; }
    dead.add(k); return null;
  };
  return go(b0);
}
// Built backwards from the last piece by splitting, so every board can be finished. Of several, keep the one closest to the wanted difficulty.
function makeMerge(d) {
  const r = rng('merge' + d), hard = hardDay(d), size = hard ? 14 : 12, want = hard ? .1 : .2; let best = null;
  for (let t = 0; t < 24; t++) {
    const b = Array(MW * MW).fill(0), sol = [], end = r() * b.length | 0; b[end] = MTOP;
    for (let n = 1; n < size;) {
      const o = b.flatMap((v, i) => v > 1 ? MNB[i].filter(j => !b[j]).map(j => [j, i, v * v]) : []); if (!o.length) break;
      let x = r() * o.reduce((a, m) => a + m[2], 0); const [i, j] = o.find(m => (x -= m[2]) <= 0) || o[0]; b[i] = --b[j]; sol.unshift([i, j]); n++;
    }
    if (sol.length < size - 1) continue;
    // how often would a careful player, who never splits the board, finish by luck?
    let wins = 0; for (let k = 0; k < 60; k++) { let x = b, m; while ((m = mmoves(x).map(q => mjoin(x, q)).filter(mwhole)).length) x = m[r() * m.length | 0]; if (x.filter(Boolean).length === 1) wins++; }
    const off = Math.abs(wins / 60 - want); if (!best || off < best.off) best = { b, sol, end, off, rate: wins / 60 };
  }
  return best;
}

const CROWN = svg(`<path d="M50 96C22 96 4 76 6 50 8 28 24 14 38 20 42 8 58 8 62 20 76 14 92 28 94 50 96 76 78 96 50 96Z" fill="#ffc93a" stroke="#a86f00" stroke-width="3" stroke-linejoin="round"/><path d="M50 92L16 40M50 92L30 24M50 92L70 24M50 92L84 40" stroke="#d99a16" stroke-width="3.5" stroke-linecap="round"/>${put(art('round', '#ff5fb4'), 50, 53, 58)}${[[13, 74], [29, 89], [50, 94], [71, 89], [87, 74]].map(([x, y]) => put(art('pearl'), x, y, 15)).join('')}<path d="M82 4l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM14 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff" stroke="#a86f00" stroke-width="1.5" stroke-linejoin="round"/>`);
const RUNGS = [null, ['pearl', art('pearl'), '#ffe9f4'], ['cowrie', art('cowrie', '#fff3dc', '#a56a35'), '#f3dcc0'], ['scallop', art('scallop', '#ff9ccb', '#b3266f'), '#ffd3e6'], ['starfish', art('star', '#ff9b54', '#c4471f'), '#ffe0c2'], ['amethyst', art('hex', '#9150d0'), '#e4d3f8'], ['emerald', art('emerald', '#14a06a'), '#c8ecd9'], ['ruby', art('heart', '#d3183f'), '#ffc9cf'], ['Crown Jewel', CROWN, '#fff0b0']];
const XRUNGS = [null, ['snowflake', XA.snow, '#e3f4ff'], ['candy cane', XA.cane, '#ffe3e6'], ['gingerbread', XA.ginger, '#f3dcc0'], ['bell', XA.bell, '#fff0b8'], ['stocking', XA.stocking, '#d6efe0'], ['ornament', XA.ornament, '#ffcdd3'], ['gift', XA.gift, '#c9ead6'], ['Christmas tree', XA.tree, '#fff0b0']];
const Merge = {
  id: 'merge', name: 'Treasure Merge', art: CROWN, c: '#ff7d66', s: '#c44334', t: '#46102f', d: 'Combine shells into the Crown Jewel',
  rule: 'Drag a piece onto a matching one right beside it. The two become the next treasure up. Pieces cannot jump over gaps. Keep going until only the Crown Jewel is left.',
  make: makeMerge, init: p => ({ b: p.b.slice(), h: [] }), solved: p => { const b = Array(MW * MW).fill(0); b[p.end] = MTOP; return { b, h: [] }; },
  mount(a, b, c) {
    const { p } = c, K = xm() ? XRUNGS : RUNGS; let sel = -1, s = -1, tip = null, x0, y0, to = -1, sent = 0;
    const G = el('div', p.b.map((_, i) => `<button data-i="${i}"><span></span></button>`).join(''), 'grid mrg'), cells = pad2(G); a.append(G);
    const P = el('p', '', 'rule'); b.append(P);
    c.foot.append(el('div', K.slice(1).map((k, i) => `<span data-l="${i + 1}" title="${k[0]}">${k[1]}</span>`).join('<i>›</i>'), 'rungs'));
    c.foot.firstChild.setAttribute('role', 'img'); c.foot.firstChild.ariaLabel = 'Order: ' + K.slice(1).map(k => k[0]).join(', ');
    const left = () => c.st.b.filter(Boolean).length;
    const draw = () => {
      const v = c.st.b, top = Math.max(...v);
      cells.forEach((e, i) => {
        e.className = (v[i] ? '' : 'mt') + (i === sel ? ' sel' : '') + (tip?.includes(i) ? ' tip' : ''); e.style.background = v[i] ? K[v[i]][2] : '';
        const f = e.firstChild; f.style.transform = ''; f.style.setProperty('--z', 54 + v[i] * 5 + '%'); if (e._v !== v[i]) { f.innerHTML = v[i] ? K[v[i]][1] : ''; e._v = v[i]; }
        e.ariaLabel = `Row ${(i / MW | 0) + 1}, column ${i % MW + 1}, ${v[i] ? K[v[i]][0] : 'empty'}`; e.tabIndex = v[i] ? 0 : -1;
      });
      pad2(c.foot.firstChild).forEach(e => { if (e.dataset.l) e.className = +e.dataset.l === top ? 'on' : ''; });
      const n = left(); P.textContent = n > 1 ? `${n} pieces left. Get down to one.` : `You made the ${K[MTOP][0]}!`;
    };
    const anim = (i, k) => { const f = cells[i].firstChild; f.className = ''; void f.offsetWidth; f.className = k; };
    const join = (i, j) => {
      const v = c.st.b; sel = -1; tip = null; if (c.locked) return draw();
      if (!v[j] || v[i] !== v[j]) { draw(); anim(i, 'no'); toast(v[j] ? 'Only matching pieces combine' : 'There is nothing there to match'); return; }
      c.push(); c.st.h.push([i, j]); c.st.b = mjoin(v, [i, j]); ding(300 + v[j] * 75); c.save(); draw(); anim(j, 'up');
      if (left() === 1) c.win(); else if (!mmoves(c.st.b).length) toast('No matches left. Undo, or start over.');
    };
    const tap = i => { const v = c.st.b; if (c.locked) return; tip = null; if (sel >= 0 && sel !== i && MNB[sel].includes(i) && v[i]) return join(sel, i); sel = sel === i || !v[i] ? -1 : i; draw(); };
    const drop = go => { if (s < 0) return; const i = s, j = to; s = to = -1; cells[i].classList.remove('drag'); cells[i].firstChild.style.transform = ''; if (go) j >= 0 ? join(i, j) : tap(i); };
    G.onpointerdown = v => { const x = v.target.closest('button'); if (!x || c.locked || s >= 0) return; const i = +x.dataset.i; if (!c.st.b[i]) { sel = -1; return draw(); } G.setPointerCapture(v.pointerId); s = i; to = -1; x0 = v.clientX; y0 = v.clientY; };
    G.onpointermove = v => {
      if (s < 0) return; const w = cells[0].offsetWidth, dx = v.clientX - x0, dy = v.clientY - y0, H = Math.abs(dx) > Math.abs(dy), q = H ? dx : dy, j = s + Math.sign(q) * (H ? 1 : MW), ok = MNB[s].includes(j), m = Math.max(-w, Math.min(w, q)) * (ok ? 1 : .15);
      to = ok && Math.abs(q) > w * .35 ? j : -1; cells[s].classList.add('drag'); cells[s].firstChild.style.transform = H ? `translateX(${m}px)` : `translateY(${m}px)`;
    };
    G.onpointerup = v => { const far = Math.hypot(v.clientX - x0, v.clientY - y0) > 10; if (s >= 0) sent = Date.now(); drop(to >= 0 || !far); };
    G.onpointercancel = () => drop(false);
    G.onclick = v => { const x = v.target.closest('button'); if (x && !v.detail && Date.now() - sent > 400) tap(+x.dataset.i); };
    // the known answer when still on it, otherwise look for one
    const answer = () => { let q = p.b; for (const m of p.sol) { if (q.join() === c.st.b.join()) return m; q = mjoin(q, m); } return msolve(c.st.b)?.[0]; };
    return {
      draw, key(e) { const i = cells.indexOf(document.activeElement), m = { ArrowUp: -MW, ArrowDown: MW, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!m) return; let j = Math.max(i, 0); do j = (j + m + MW * MW) % (MW * MW); while (!c.st.b[j]); cells[j].focus(); return true; },
      check() { toast(answer() ? 'You can still win from here!' : 'This path is a dead end. Undo a few moves.'); return null; },
      hint() { // from a dead end, go back to the last spot that works
        let n = 0; const before = JSON.stringify(c.st); while (!answer() && c.st.h.length) { const [i, j] = c.st.h.pop(); c.st.b = c.st.b.slice(); c.st.b[i] = --c.st.b[j]; n++; }
        if (n) { const now = c.st; c.st = JSON.parse(before); c.push(); c.st = now; c.save(); toast(`That path was stuck, so I went back ${n} ${n > 1 ? 'moves' : 'move'}`); }
        sel = -1; tip = answer(); draw(); cells[tip[0]].firstChild.style.setProperty('--dx', (tip[1] % MW - tip[0] % MW) * 26 + '%'); cells[tip[0]].firstChild.style.setProperty('--dy', ((tip[1] / MW | 0) - (tip[0] / MW | 0)) * 26 + '%'); anim(tip[0], 'nudge');
      }
    };
  }
};
