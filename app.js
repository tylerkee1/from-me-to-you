const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg'), KEY = 'from-me-to-you-v1';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => iso(new Date()), dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }, plus = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const nice = (s, o = { weekday: 'long', month: 'long', day: 'numeric' }) => dt(s).toLocaleDateString('en-US', o);
const clock = t => `${t / 60 | 0}:${String(t % 60).padStart(2, '0')}`;

/* saved progress: S = {days: {date: {game: {t, done, h, st}}}, read: {date: 1}, gem, mute} */
let S = { days: {}, read: {} }; try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { }
let day = today(), was = day, cur = null, cloud = null, notes = {}, noteState = 'wait', owner = !!conn(), file = null;
const persist = () => { for (const d in S.days) if (d < plus(today(), -31)) for (const g in S.days[d]) delete S.days[d][g].st; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } cloud?.(); };
// Treasure Merge took Jewel Box's place on Dec 23, 2026, so a day's old Jewel Box win still counts as its fifth game.
const rec = (d, g) => { const D = S.days[d]; return g === 'merge' && D?.box?.done && !D.merge?.done ? D.box : D?.[g]; }, doneOn = d => GAMES.filter(g => rec(d, g.id)?.done).map(g => g.id);
const onTime = d => GAMES.some(g => rec(d, g.id)?.done === d);
// Every fifth day of a streak earns a spare pearl (two at most). A missed day uses one up instead of ending the streak.
function streaks() {
  const t = today(), first = Object.keys(S.days).filter(onTime).sort()[0]; let n = 0, best = 0, spare = 0, saved = '', earned = false;
  if (first) for (let d = first; d <= t; d = plus(d, 1)) {
    earned = false;
    if (onTime(d)) { n++; best = Math.max(best, n); if (n % 5 === 0 && spare < 2) { spare++; earned = true; } }
    else if (d < t) { if (n && spare) { spare--; saved = d; } else n = 0; }
  }
  return { n, best, spare, earned, saved: saved === plus(t, -1) };
}
// three wins in a day earns a shell, all five earns a gem
const treasures = () => { const n = Object.keys(S.days).map(d => doneOn(d).length); return { shell: n.filter(x => x > 2).length, gem: n.filter(x => x > 4).length }; };

let ac; const ding = (f, v = .07) => { if (S.mute) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(v, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .28); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .3); } catch { } };
let tt; const toast = s => { const t = $('#toast'); t.textContent = s; t.className = 'on'; clearTimeout(tt); tt = setTimeout(() => t.className = '', 2600); };
const confetti = () => { for (let i = 0; i < 46; i++) { const e = el('div', xm() ? XTOK[1 + i % 9] : token(1 + i % 9), 'pc'); e.style.cssText = `left:${Math.random() * 100}vw;--dx:${Math.random() * 160 - 80}px;animation-duration:${1.8 + Math.random() * 2}s;animation-delay:${Math.random() * .5}s;width:${14 + Math.random() * 16}px`; (dlg.open ? dlg : document.body).append(e); setTimeout(() => e.remove(), 4600); } };
const modal = h => { dlg.innerHTML = '<div class="edge"></div>' + h; if (!dlg.open) dlg.showModal(); };
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
const BACK = '<svg class="art" viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches, phone = /iPhone|iPad|Android/.test(navigator.userAgent);
const money = n => '$' + Math.floor(n).toLocaleString('en-US');
const goTo = h => { dlg.open && dlg.close(); if (location.hash.slice(1) === h) route(); else location.hash = h; };

/* home */
function noteCard() {
  const n = notes[day], isT = day === today(), read = S.read[day];
  const [h, s] = n ? (read ? ['Your note', 'Tap to read it again'] : ['A note for you', 'Tap to open the envelope'])
    : noteState === 'wait' ? ['Your note', 'Checking the mail…'] : noteState === 'off' ? ['Your note', 'You look offline. The games still work.'] : noteState === 'lock' ? ['A locked note', 'Tap to enter your passcode'] : [isT ? 'No note yet' : 'No note this day', isT ? 'Check back a little later' : 'The games are still here, though'];
  return `<button class="note" id="note" ${n || noteState === 'lock' ? '' : 'disabled'}><span>${ENVELOPE(n && read)}</span><span><h2>${h}</h2><small>${s}</small></span></button>`;
}
function openNote(n) {
  modal(`<div class="big" style="width:130px;height:95px">${ENVELOPE(true)}</div><p class="letter"></p><p class="sign"></p><div class="row"><button class="b" data-close>Keep it safe</button></div>`);
  dlg.querySelector('.letter').textContent = n.text; dlg.querySelector('.sign').textContent = n.sign || '';
}
function home() {
  document.body.classList.toggle('xmas', xm());
  const K = streaks(), D = doneOn(day), T = treasures(), isT = day === today(), L = D.length, slot = SPINS.load(), P = SPINS.count(S.days, slot), bank = (slot.bal || 0) + (slot.owed || 0);
  const next = L < 3 ? `${3 - L} more ${L === 2 ? 'win' : 'wins'} for a shell` : L < 5 ? `${5 - L} more ${L === 4 ? 'win' : 'wins'} for a gem` : 'Shell and gem both earned';
  const box = Object.entries(TREASURES).flatMap(([k, a]) => a.map((x, i) => ({ k, i, x, on: i < T[k] })));
  const start = plus(today(), -27), blanks = wday(start);
  app.innerHTML = `<header class="hero">${hero(D)}${xm() ? SNOW : ''}<div><h1>From Me To You</h1><p>${xm() ? `Merry Christmas${day.endsWith('24') ? ' Eve' : ''}! ${nice(day, { month: 'long', day: 'numeric' })}` : nice(day)}</p></div></header>
  <div class="wrap">${phone && !standalone && !S.hide ? `<div class="inst" id="inst"><p><b>Make this an app.</b> ${/Android/.test(navigator.userAgent) ? "Open the browser menu and choose Add to Home screen." : "In Safari, tap Share, then Add to Home Screen."} Then always play from the icon, because progress is saved there.</p><button class="link" id="hide">Hide</button></div>` : ""}<div id="noteslot">${noteCard()}</div>
  <div class="stats"><span><b>${K.n}</b>day streak</span><button id="sp"><i>${art('pearl')}</i><b>${K.spare}</b>spare</button><span><b>${T.shell + T.gem}</b>treasures</span></div>${K.saved ? '<p class="saved">A spare pearl saved your streak yesterday.</p>' : ''}
  <div class="own">${isT ? '' : '<button class="link" id="back">Back to today</button>'}<button class="link" id="towrite" ${owner ? '' : 'hidden'}>Write notes</button></div>
  <section class="tiles" aria-label="Games">${GAMES.map(skin).map(g => { const r = rec(day, g.id); return `<button class="tile" data-g="${g.id}" style="--c:${g.c};--s:${g.s};${g.t ? `--t:${g.t}` : ''}"><span>${g.art}</span><span><h2>${g.name}</h2><small>${g.d}</small><em class="${r?.done ? 'ok' : ''}">${r?.done ? (S.noclock ? 'Solved' : 'Solved ' + clock(r.t)) : r?.st ? 'Keep going' : 'Play'}</em></span></button>`; }).join('')}
  <a class="tile sum pick" href="slot.html" style="--c:var(--card);--s:var(--line);--t:var(--ink)"><span>${xm() ? PICKLE.replace('</svg>', XHAT + '</svg>') : PICKLE}</span><span><h2>Minnow Madness</h2>${bank || !(P.spins || P.wheels) ? `<small>${bank ? money(bank) : 'Win a puzzle to spin'}</small>` : ''}<em class="${P.spins || P.wheels ? 'go' : ''}">${P.wheels ? 'Prize wheel!' : P.spins ? `${P.spins} ${P.spins > 1 ? 'spins' : 'spin'}` : bank ? 'No spins left' : 'Meet Pickle'}</em></span></a></section></div>
  <div class="edge"></div><section class="box"><div class="wrap"><h2>Treasure box</h2><p>Three wins in a day earns a shell. All five earns a gemstone. ${next}. Your best streak is ${K.best}.</p><div class="g">${box.map((t, i) => `<button data-t="${i}" class="${t.on ? '' : 'no'}" aria-label="${t.on ? t.x[0] : 'Undiscovered ' + t.k}">${art(t.x[1], t.x[2], t.x[3])}</button>`).join('')}</div></div></section><div class="edge"></div>
  <section class="cal"><div class="wrap"><h2>Past four weeks</h2><p>Missed one? Play it any time. Only same-day wins count toward the streak.</p><div class="g">${'Sun Mon Tue Wed Thu Fri Sat'.split(' ').map(x => `<span>${x}</span>`).join('')}${'<span></span>'.repeat(blanks)}${[...Array(28)].map((_, i) => { const d = plus(start, i), n = doneOn(d).length; return `<button data-d="${d}" class="${d === day ? 'now' : ''}" aria-label="${nice(d)}, ${n} of 5 solved">${dt(d).getDate()}<i>${[0, 1, 2, 3, 4].map(k => `<s class="${k < n ? 'on' : ''}"></s>`).join('')}</i></button>`; }).join('')}</div>
  <p style="margin-top:20px"><button class="b alt" id="mute">${S.mute ? 'Turn sounds on' : 'Turn sounds off'}</button></p></div></section>`;
  app.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.g) goTo(d.g); else if (d.d) { day = d.d; loadNote(day); home(); scrollTo(0, 0); }
    else if (d.t) { const t = box[d.t]; modal(t.on ? `<div class="big">${art(t.x[1], t.x[2], t.x[3])}</div><h2>${t.x[0]}</h2><p>${t.x[4]}</p><div class="row"><button class="b" data-close>Back in the box</button></div>` : `<h2>Still buried</h2><p>${t.k === 'shell' ? 'Win three games in a day to dig up the next shell.' : 'Win all five games in a day to find the next gemstone.'}</p><div class="row"><button class="b" data-close>Got it</button></div>`); }
    else if (b.id === 'back') { day = today(); home(); scrollTo(0, 0); } else if (b.id === 'towrite') goTo('notes'); else if (b.id === 'mute') { S.mute = !S.mute; persist(); b.textContent = S.mute ? 'Turn sounds on' : 'Turn sounds off'; }
    else if (b.id === 'sp') modal(`<div class="big">${art('pearl')}</div><h2>Spare pearls</h2><p>Every five days of your streak earns a spare pearl, and you can hold two. Miss a day and one is used automatically to keep your streak going.</p><p>You have ${K.spare} right now.</p><div class="row"><button class="b" data-close>Got it</button></div>`);
    else if (b.id === 'hide') { S.hide = 1; persist(); $('#inst').remove(); } else if (b.id === 'note' && !notes[day]) askPass(); else if (b.id === 'note') { S.read[day] = 1; persist(); ding(520); openNote(notes[day]); drawNote(); }
  };
}
const drawNote = () => { const s = $('#noteslot'); if (s) s.innerHTML = noteCard(); };

/* game screen */
const HARD = d => hardDay(d) ? 'hard' : 'medium';
function play(g) {
  document.body.classList.toggle('xmas', xm()); g = skin(g);
  S.days[day] ||= {}; let r = rec(day, g.id); const p = g.make(day), D = day; r ||= S.days[day][g.id] = { t: 0, h: 0 };
  const stack = [];
  const c = {
    p, foot: el('div', '', 'foot'), locked: !!r.done, st: r.done ? g.solved(p) : r.st || g.init(p),
    push() { stack.push(JSON.stringify(c.st)); if (stack.length > 200) stack.shift(); }, save() { r.st = c.st; persist(); }, flung(x) { if (x) { r.flung = 1; persist(); } return r.flung; },
    win() {
      if (c.locked) return; c.locked = true; const b4 = doneOn(D).length; r.done = today(); delete r.st; persist(); const n = b4 + 1, T = treasures(), nx = GAMES.map(skin).find(x => !rec(D, x.id)?.done);
      const k = n === 3 ? 'shell' : n === 5 ? 'gem' : null, t = k && TREASURES[k][T[k] - 1];
      [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => ding(f, .09), i * 110));
      setTimeout(() => {
        const K = streaks();
        modal(`<svg class="neck" viewBox="0 156 400 104" role="img" aria-label="${n} of 5 charms on your necklace">${strand(doneOn(D), 164, g.id)}</svg>${t ? `<div class="big">${art(t[1], t[2], t[3])}</div>` : ''}<h2>${t ? `You found a ${k}!` : ['Gorgeous!', 'Dazzling!', 'So shiny!', 'What a gem!'][n % 4]}</h2>${t ? `<p><b>${t[0]}.</b> ${t[4]}</p>` : ''}<p>${S.noclock ? 'Solved' : 'Solved in ' + clock(r.t)}${r.h ? ` with ${r.h} ${r.h > 1 ? 'hints' : 'hint'}` : ', no hints'}.${D === today() ? ` ${K.n} day streak.` : ''}</p>${D === today() && n === 1 && K.earned ? '<p><b>You earned a spare pearl.</b> It will save your streak if you miss a day.</p>' : ''}${D === today() ? `<p class="spun"><span>${xm() ? PICKLE.replace('</svg>', XHAT + '</svg>') : PICKLE}</span><b>${SPINS.count(S.days, {}).wonOn(D) === 5 ? `+${SPINS.EACH + SPINS.ALL} spins and the prize wheel!` : `+${SPINS.EACH} spins with Pickle`}</b></p>` : ''}<div class="row">${nx ? `<button class="b" id="nx">Next: ${nx.name}</button>` : D === today() ? '<button class="b" id="sl">Spin the prize wheel</button>' : ''}<button class="b ${nx || D === today() ? 'alt' : ''}" id="hm">Back to my cake</button></div>`);
        confetti(); if (nx) $('#nx').onclick = () => goTo(nx.id); if ($('#sl')) $('#sl').onclick = () => location.href = 'slot.html'; $('#hm').onclick = () => goTo('');
      }, 450); bar(); face();
    }
  };
  const tip = ['sudoku', 'pearls', 'merge'].includes(g.id) ? ` ${D === today() ? 'Today' : nice(D)} is ${g.id === 'sudoku' ? hardDay(D) ? 'medium' : 'easy' : HARD(D)}.` : '';
  const bar = () => { $('#tools').innerHTML = (c.locked ? '' : (g.id === 'search' ? '' : '<button data-k="u">Undo</button><button data-k="c">Check</button>') + '<button data-k="h">Hint</button>' + (g.id === 'merge' ? '<button data-k="r">Start over</button>' : '')) + (g.side ? '<button data-k="l" class="lst">All clues</button>' : ''); };
  const face = () => { $('#tm').textContent = S.noclock ? 'Pause' : clock(r.t); $('#tm').hidden = c.locked && S.noclock; };
  app.innerHTML = `<header class="top"><div class="wrap"><button id="bk" class="rnd" aria-label="Back to all games">${BACK}</button><h1>${g.name}</h1><button id="tm" aria-label="Timer. Tap to pause"></button><button id="hp" class="rnd" aria-label="How to play">?</button></div></header><div class="edge"></div>
  <div class="wrap play g-${g.id}"><div id="A"></div><div id="shade"></div><div id="B" class="side ${g.side ? 'sheet' : ''}"></div><div class="dock"><div class="tools" id="tools"></div></div></div>`;
  $('.dock').prepend(c.foot);
  const m = g.mount($('#A'), $('#B'), c); m.draw(); cur = { m, r, c, d: D, g: g.id, face }; app.onclick = null; scrollTo(0, 0); bar(); face();
  $('#bk').onclick = () => goTo(''); $('#shade').onclick = () => sheet(false);
  const help = () => {
    modal(`<div class="big">${g.art}</div><h2>${g.name}</h2><p>${g.rule}${tip}</p><div class="row"><button class="b" data-close>${c.locked ? 'Close' : 'Play'}</button>${c.locked || !r.st ? '' : '<button class="b alt" id="so">Start over</button>'}</div>`); let sure = false;
    if ($('#so')) $('#so').onclick = e => { if (!sure) { sure = true; e.target.textContent = 'Yes, clear it'; return; } c.push(); c.st = g.init(p); c.save(); m.draw(); dlg.close(); toast('Cleared. Undo brings it back.'); };
  };
  $('#hp').onclick = help; if (!(S.seen ||= {})[g.id] && !c.locked) { S.seen[g.id] = 1; persist(); help(); }
  $('#tm').onclick = () => { if (c.locked) return; modal(`<h2>Paused</h2><p>Take your time. The clock is stopped.</p><div class="row"><button class="b" data-close>Keep playing</button><button class="b alt" id="nc">${S.noclock ? 'Show the timer' : 'Hide the timer'}</button></div>`); $('#nc').onclick = () => { S.noclock = !S.noclock; persist(); face(); dlg.close(); }; };
  $('#tools').onclick = e => {
    const k = e.target.dataset.k; if (k === 'l') return sheet(true); if (!k || c.locked) return;
    if (k === 'u') { if (stack.length) { c.st = JSON.parse(stack.pop()); c.save(); m.draw(); } else toast('Nothing to undo'); }
    if (k === 'c') { const n = m.check(); if (n != null) toast(n ? `${n} ${n > 1 ? 'spots need' : 'spot needs'} another look` : 'Looking good so far!'); }
    if (k === 'r') { c.push(); c.st = g.init(p); c.save(); m.draw(); toast('Back to the start. Undo returns you.'); }
    if (k === 'h') { r.h++; m.hint(); persist(); }
  };
}
const sheet = on => { $('#B')?.classList.toggle('open', on); $('#shade')?.classList.toggle('open', on); };
setInterval(() => { if (!cur || cur.c.locked || document.hidden || dlg.open) return; cur.r.t++; cur.face(); if (cur.r.t % 10 === 0) persist(); }, 1000);
addEventListener('keydown', e => { if (e.key === 'Escape') sheet(false); if (!cur || dlg.open || e.target.closest?.('#tools,.top') && /^(Enter| |Tab)$/.test(e.key) || e.metaKey || e.ctrlKey || e.altKey || cur.c.locked) return; if (cur.m.key?.(e)) e.preventDefault(); });

/* note writer, owner only */
async function writer() {
  app.onclick = null; let d = today(), all = {}; const drafts = (() => { try { return JSON.parse(localStorage.getItem(KEY + '-drafts') || '{}'); } catch { return {}; } })();
  const keep = () => { try { localStorage.setItem(KEY + '-drafts', JSON.stringify(drafts)); } catch { } };
  app.innerHTML = `<header class="top"><div class="wrap"><button id="bk" class="rnd" aria-label="Back"><svg class="art" viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h1>Write notes</h1></div></header><div class="edge"></div>
  <div class="wrap write"><p>Pick a day and write. Each note appears in the app when its day arrives. New notes take a minute or two to arrive.</p><div class="days" id="days"></div><label for="nt" id="nl"></label><textarea id="nt" maxlength="2000"></textarea><label for="ns">Sign off</label><input id="ns" maxlength="80" placeholder="Love, me"><div class="tools" style="gap:12px"><button class="on" id="sv">Save note</button><button id="pv">Preview</button><button id="rm">Delete note</button></div><button class="link" id="dc" style="margin-top:22px">Disconnect this device</button><p id="st" style="margin-top:14px" role="status">Loading saved notes…</p></div>`;
  $('#bk').onclick = () => goTo('');
  const chips = () => { $('#days').innerHTML = [...Array(30)].map((_, i) => { const x = plus(today(), i); return `<button data-d="${x}" class="${x === d ? 'on' : ''} ${all[x] ? 'has' : ''}">${nice(x, { weekday: 'short' })}<br>${nice(x, { month: 'short', day: 'numeric' })}<small>${drafts[x] ? 'Draft' : all[x] ? 'Written' : 'Empty'}</small></button>`; }).join(''); };
  const load = () => { const n = drafts[d] || all[d]; $('#nl').textContent = 'Note for ' + nice(d); $('#nt').value = n?.text || ''; $('#ns').value = n?.sign ?? S.sign ?? ''; };
  $('#days').onclick = e => { const b = e.target.closest('button'); if (b) { const x = $('#days').scrollLeft; d = b.dataset.d; chips(); load(); $('#days').scrollLeft = x; } };
  $('#nt').oninput = $('#ns').oninput = () => { drafts[d] = { text: $('#nt').value, sign: $('#ns').value }; keep(); };
  const val = () => ({ text: $('#nt').value.trim(), sign: $('#ns').value.trim() });
  $('#pv').onclick = () => { const v = val(); v.text ? openNote(v) : toast('Write something first'); };
  $('#sv').onclick = async () => {
    const v = val(), D = d; if (!v.text) return toast('Write something first'); $('#sv').disabled = true;
    try { await db.doc('notes/' + D).set(v); all[D] = v; notes[D] = v; delete drafts[D]; keep(); S.sign = v.sign; persist(); if ($('#st')) { $('#st').textContent = `Saved for ${nice(D)}.`; chips(); } toast('Note saved'); } catch (x) { if ($('#st')) $('#st').textContent = `That did not save, but your draft is kept here. ${x.message}`; }
    if ($('#sv')) $('#sv').disabled = false;
  };
  let arm = 0; $('#rm').onclick = async e => { const b = e.target, D = d; if (Date.now() - arm > 3000) { arm = Date.now(); b.textContent = 'Tap again to delete'; setTimeout(() => b.textContent = 'Delete note', 3000); return; } arm = 0; try { if (all[D]) await db.doc('notes/' + D).delete(); delete all[D]; delete notes[D]; delete drafts[D]; keep(); if ($('#st')) { $('#st').textContent = 'Note deleted.'; chips(); load(); } } catch (x) { toast('That did not delete. ' + x.message); } };
  $('#dc').onclick = () => { store.set(GHK, null); owner = false; goTo(''); };
  chips(); load();
  try { const q = await db.collection('notes').get(); q.docs.forEach(x => all[x.id] = x.data()); if ($('#st')) { $('#st').textContent = ''; chips(); if (!$('#nt').value) load(); } } catch (x) { if ($('#st')) $('#st').textContent = 'Could not load saved notes. ' + (x.message || ''); }
}

/* routing */
function route() {
  const h = location.hash.slice(1), g = GAMES.find(x => x.id === h); cur = null; if (dlg.open) dlg.close();
  if (g) play(g); else if (h === 'notes') owner ? writer() : setup(); else home();
}
addEventListener('hashchange', route);
document.addEventListener('visibilitychange', () => { if (document.hidden) return persist(); const t = today(); if (t !== was) { if (day === was && !cur && location.hash.slice(1) !== 'notes') { day = t; loadNote(t); route(); } was = t; } });
addEventListener('pagehide', persist); addEventListener('pageshow', e => { if (e.persisted) { if (!cur && !location.hash) home(); } });

/* the daily note: fetched locked, opened here with the passcode */
async function loadNote(d, fresh) {
  if (!file || fresh) { try { const x = await fetch('notes.json?' + Date.now(), { cache: 'no-store' }); if (x.ok) file = await x.json(); else if (x.status === 404) file = {}; else throw 0; } catch { if (!file) { noteState = 'off'; return drawNote(); } } }
  const x = file.notes?.[d], pass = store.get(PASS); noteState = 'none';
  if (!x) delete notes[d]; else if (!pass) noteState = 'lock'; else try { notes[d] = await unlock(await keyFor(pass, file.salt), d, x); } catch { noteState = 'lock'; }
  if (d === day) drawNote();
}
function askPass() {
  modal(`<div class="big" style="width:130px;height:95px">${ENVELOPE(false)}</div><h2>What's the passcode?</h2><p>You only need to type it once on this phone.</p><form id="pf"><input id="pc" aria-label="Passcode" autocomplete="off" autocapitalize="off" spellcheck="false"><p id="pe" role="status"></p><div class="row"><button class="b">Open my note</button></div></form>`);
  $('#pc').focus();
  $('#pf').onsubmit = async e => {
    e.preventDefault(); const v = tidy($('#pc').value); if (!v) return; $('#pe').textContent = 'Trying the lock…';
    if (!await passOK(file, v)) { if ($('#pe')) $('#pe').textContent = 'That is not it. Try again.'; return; }
    store.set(PASS, v); await loadNote(day); dlg.close(); $('#note')?.click();
  };
}

/* one-time setup for whoever writes the notes. Open the page with #notes at the end of the address. */
function setup() {
  app.onclick = null; const guess = location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] + '/' + (location.pathname.split('/')[1] || location.hostname) : '';
  app.innerHTML = `<header class="top"><div class="wrap"><button id="bk" class="rnd" aria-label="Back">${BACK}</button><h1>Connect to write</h1></div></header><div class="edge"></div>
  <form class="wrap write" id="sf"><p>This is for the person who writes the notes. Do it once on your own phone or computer. Never on the phone the notes are for.</p>
  <label for="gr">GitHub repository</label><input id="gr" class="plain" placeholder="username/repository" autocapitalize="off" autocomplete="off" spellcheck="false">
  <label for="gt">GitHub access key</label><input id="gt" class="plain" type="password" autocomplete="off">
  <label for="gp">Notes passcode</label><input id="gp" class="plain" autocapitalize="off" autocomplete="off" spellcheck="false"><p class="rule">Use at least four random words. The locked notes are public, so a short or guessable passcode could be cracked. Capital letters do not matter.</p>
  <div class="tools"><button class="on" id="go">Connect</button></div><p id="st" role="status" style="margin-top:14px"></p></form>`;
  $('#gr').value = guess; $('#bk').onclick = () => goTo('');
  $('#sf').onsubmit = async e => {
    e.preventDefault(); const c = { repo: $('#gr').value.trim().replace(/^https:\/\/github\.com\//, '').replace(/\/$/, ''), token: $('#gt').value.trim() }, pass = tidy($('#gp').value), st = $('#st');
    if (!/^[\w.-]+\/[\w.-]+$/.test(c.repo)) return st.textContent = 'The repository should look like username/repository.'; if (!c.token) return st.textContent = 'Paste your access key.';
    if (pass.length < 16 || pass.split(' ').length < 4) return st.textContent = 'Make the passcode at least four words and 16 characters.';
    st.textContent = 'Connecting…'; $('#go').disabled = true;
    try {
      const x = await gh('', c); if (!x.ok) throw oops(404, 'GitHub could not find that repository with this access key.');
      const { file: f } = await remoteFile(c); if (f.salt && !await passOK(f, pass)) throw oops(2, 'Notes already exist with a different passcode. Use that one.');
      store.set(GHK, JSON.stringify(c)); store.set(PASS, pass); owner = true; route();
    } catch (x) { if ($('#st')) { $('#st').textContent = x.message; $('#go').disabled = false; } }
  };
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) loadNote(day, true); });
route(); loadNote(day);
navigator.storage?.persist?.().catch(() => { });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
