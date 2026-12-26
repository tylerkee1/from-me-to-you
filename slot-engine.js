/* Pickle's Minnow Madness — slot math engine (shared by the game and the simulator). */
(function (root) {
  'use strict';
  const REELS = 5, ROWS = 3;

  // Regular symbols. CAT (Pickle) is wild (substitutes for all regular symbols) and pays the most.
  const PAY_SYMS = ['CAT', 'MOUSE', 'GLOBE', 'TREE', 'BIRD', 'YARN', 'BELL', 'PAW'];
  // Pays per way, in multiples of the total bet, for 3 / 4 / 5 in a row from the left (243 ways).
  const PAYS = {
    CAT:   [0.55, 1.84, 5.52],
    MOUSE: [0.37, 1.10, 3.68],
    GLOBE: [0.28, 0.92, 2.76],
    TREE:  [0.23, 0.74, 1.84],
    BIRD:   [0.18, 0.55, 1.38],
    YARN:  [0.09, 0.28, 0.74],
    BELL:  [0.09, 0.23, 0.55],
    PAW:   [0.07, 0.18, 0.46],
  };
  // Per-cell weights for each reel (independent virtual-reel draws).
  const WEIGHTS = {
    CAT:   [2, 3, 3, 3, 3],
    MOUSE: [4, 4, 4, 4, 4],
    GLOBE: [5, 5, 5, 5, 5],
    TREE:  [6, 6, 6, 6, 6],
    BIRD:   [7, 7, 7, 7, 7],
    YARN:  [10, 10, 10, 10, 10],
    BELL:  [11, 11, 11, 11, 11],
    PAW:   [12, 12, 12, 12, 12],
  };
  // Chance a reel shows a minnow (max 1 per reel) / a chicken wing, per spin.
  const P_MINNOW = [0.115, 0.115, 0.115, 0.115, 0.115];
  const P_WING   = [0.018, 0.018, 0.018, 0.018, 0.018];
  const P_GOLD_BASE = 1 / 500;          // chance a base-game minnow is the golden minnow

  // Free games odds, per spot, per free game.
  // Empty spot: a new minnow may land. Spot with a cash catch: a minnow or chicken wing may land on it and upgrade it.
  const B_FISH = 0.038, B_UP = 0.065;
  const B_GOLD = 0.00008;
  // Free games awarded by how many minnows started the bonus.
  const GAMES = { 3: 6, 4: 8, 5: 10 };
  const gamesFor = n => GAMES[Math.min(5, Math.max(3, n))];

  // Upgrade ladder for a spot in the bonus. Multiplies that spot's cash.
  const LEVELS = [
    { key: 'minnow', name: 'Minnow',        mult: 1 },
    { key: 'bed',    name: 'Cat Bed',       mult: 2 },
    { key: 'condo',  name: 'Cat Condo',     mult: 4 },
    { key: 'palace', name: 'Golden Palace', mult: 8 },
  ];
  const MAX_LEVEL = LEVELS.length - 1;

  const JACKPOTS = { MINI: 10, MINOR: 25, MAJOR: 100, GRAND: 1000 };
  // Base cash spans at most a factor of two, so adjacent tiers never invert.
  const FISH_TABLE = [{v:1,w:1},{v:1.5,w:2},{v:2,w:1}];
  const COINS = [['GRAND',0.0001],["MAJOR",0.005],["MINOR",0.05],["MINI",0.24]];
  function finishPrizes(bs,rng){
    if(bs.settled)return;
    let floor=0;
    const best=bs.major?bs.cells.reduce((a,c)=>c&&c.lvl>(a?a.lvl:0)?c:a,null):null; // a gift bonus: the top catch holds a Major
    for(let level=0;level<=MAX_LEVEL;level++){
      let highest=floor;
      for(const c of bs.cells){
        if(!c||c.lvl!==level)continue;
        if(c===best && JACKPOTS.MAJOR>=floor)c.jp='MAJOR';
        else if(level){
          let x=rng();
          for(const [name,chance] of COINS){
            if((x-=chance)<0){
              if(JACKPOTS[name]>=floor && JACKPOTS[name]>=cellWin(c))c.jp=name;
              break;
            }
          }
        }
        c.award=Math.max(floor,cellWin(c));
        highest=Math.max(highest,c.award);
      }
      floor=highest;
    }
    bs.settled=true;
  }
  // Prize wheel: 2+ chicken wings on one spin. Outcomes are weighted like a real slot's wheel.
  const WHEEL = [
    { k: 'cash', v: 5, w: 30, label: '5×' },
    { k: 'cash', v: 10, w: 20, label: '10×' },
    { k: 'cash', v: 20, w: 9, label: '20×' },
    { k: 'super', w: 12, label: 'Super Madness' },
    { k: 'bonus', w: 16, label: 'Minnow Madness' },
    { k: 'jp', jp: 'MINI', w: 6, label: 'Mini' },
    { k: 'jp', jp: 'MINOR', w: 2.5, label: 'Minor' },
    { k: 'jp', jp: 'MAJOR', w: 0.6, label: 'Major' },
    { k: 'gold', w: 0.4, label: 'Golden minnow' },
  ];
  const WHEEL_TOTAL = WHEEL.reduce((a, b) => a + b.w, 0);
  const FISH_TOTAL = FISH_TABLE.reduce((a, b) => a + b.w, 0);

  function defaultRng() {
    if (root.crypto && root.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      return () => { root.crypto.getRandomValues(buf); return buf[0] / 4294967296; };
    }
    return Math.random;
  }

  const reelTotals = [0, 1, 2, 3, 4].map(r => PAY_SYMS.reduce((a, s) => a + WEIGHTS[s][r], 0));
  function drawSym(rng, r) {
    let x = rng() * reelTotals[r];
    for (const s of PAY_SYMS) { x -= WEIGHTS[s][r]; if (x < 0) return s; }
    return 'PAW';
  }

  function makeMinnow(rng, goldChance) {
    if (rng() < goldChance) return { sym: 'MINNOW', gold: true, v: 2, lvl: 0 };
    let x = rng() * FISH_TOTAL;
    for (const f of FISH_TABLE) {
      x -= f.w;
      if (x < 0) return { sym: 'MINNOW', v: f.v, lvl: 0 };
    }
    return { sym: 'MINNOW', v: 1, lvl: 0 };
  }

  function evaluate(grid) {
    const wins = [];
    for (const s of PAY_SYMS) {
      let ways = 1, n = 0;
      const cells = [];
      for (let r = 0; r < REELS; r++) {
        let c = 0;
        for (let row = 0; row < ROWS; row++) {
          const g = grid[r][row].sym;
          if (g === s || (g === 'CAT' && s !== 'CAT')) { c++; cells.push([r, row]); }
        }
        if (!c) break;
        ways *= c; n++;
      }
      if (n >= 3) {
        const keep = cells.filter(([r]) => r < n);
        wins.push({ sym: s, n, ways, pay: PAYS[s][n - 3] * ways, cells: keep });
      }
    }
    return wins;
  }

  /** One base spin. Every spin is independent: no memory, no schedule. */
  function spin(rng) {
    rng = rng || defaultRng();
    const grid = [];
    for (let r = 0; r < REELS; r++) {
      const col = [null, null, null];
      if (rng() < P_MINNOW[r]) col[(rng() * 3) | 0] = makeMinnow(rng, P_GOLD_BASE);
      if (rng() < P_WING[r]) {
        const free = [0, 1, 2].filter(i => !col[i]);
        col[free[(rng() * free.length) | 0]] = { sym: 'WING' };
      }
      for (let i = 0; i < 3; i++) if (!col[i]) col[i] = { sym: drawSym(rng, r) };
      grid.push(col);
    }
    const wins = evaluate(grid);
    const pay = wins.reduce((a, w) => a + w.pay, 0);
    let minnows = 0, wings = 0, gold = false;
    for (const col of grid) for (const c of col) {
      if (c.sym === 'MINNOW') { minnows++; if (c.gold) gold = true; }
      if (c.sym === 'WING') wings++;
    }
    return { grid, wins, pay, minnows, wings, gold, trigger: minnows >= 3, wheel: wings >= 2 };
  }

  function goldAll(bs) { bs.cells.forEach(c => { if (c && !c.jp) c.lvl = MAX_LEVEL; }); }

  /** Begin the Minnow Madness free games from a triggering grid. */
  function startBonus(grid, games) {
    const cells = new Array(REELS * ROWS).fill(null);
    let gold = false, n = 0;
    for (let r = 0; r < REELS; r++) for (let row = 0; row < ROWS; row++) {
      const c = grid[r][row];
      if (c.sym === 'MINNOW') { cells[r * ROWS + row] = Object.assign({ lvl: 0 }, c); n++; if (c.gold) gold = true; }
    }
    const total = games || gamesFor(n);
    const bs = { cells, games: total, total, played: 0, goldSeen: gold, done: false, grand: false };
    if (gold) goldAll(bs);
    return bs;
  }

  /** Spin the prize wheel. Returns the index into WHEEL. */
  function spinWheel(rng) {
    rng = rng || defaultRng();
    let x = rng() * WHEEL_TOTAL;
    for (let i = 0; i < WHEEL.length; i++) { x -= WHEEL[i].w; if (x < 0) return i; }
    return 0;
  }
  /** Start Minnow Madness from the wheel. kind: 'bonus' (3 minnows), 'super' (4 minnows already at Cat Bed), 'gold'. */
  function startBonusSeeded(kind, rng) {
    rng = rng || defaultRng();
    const n = kind === 'super' ? 4 : 3;
    const grid = [0, 1, 2, 3, 4].map(() => [{ sym: 'PAW' }, { sym: 'PAW' }, { sym: 'PAW' }]);
    const spots = [];
    while (spots.length < n) { const i = (rng() * 15) | 0; if (!spots.includes(i)) spots.push(i); }
    spots.forEach((i, k) => {
      const m = kind === 'gold' && !k ? { sym: 'MINNOW', gold: true, v: 2, lvl: 0 } : makeMinnow(rng, 0);
      if (kind === 'super' && !m.jp) m.lvl = 1;
      grid[(i / 3) | 0][i % 3] = m;
    });
    return startBonus(grid);
  }

  /**
   * Play one free game. Every spot spins. Returns what landed on each spot:
   * land[i] = null (nothing), or { sym: 'MINNOW' | 'WING' | 'GOLD', act: 'new' | 'upgrade' | 'gold' }.
   */
  function freeGame(bs, rng) {
    rng = rng || defaultRng();
    const land = new Array(bs.cells.length).fill(null);
    let goldNow = false;
    // Fewer new minnows land as the screen fills, so the Grand (all 15) stays very rare.
    const filled = bs.cells.filter(Boolean).length;
    const fishP = B_FISH * (filled >= 12 ? 0.3 : filled >= 9 ? 0.7 : 1);
    for (let i = 0; i < bs.cells.length; i++) {
      const c = bs.cells[i], x = rng();
      if (!c) {
        if (!bs.goldSeen && x < B_GOLD) {
          bs.cells[i] = { sym: 'MINNOW', gold: true, v: 2, lvl: 0 };
          bs.goldSeen = true; goldNow = true; land[i] = { sym: 'GOLD', act: 'gold' };
        } else if (x < B_GOLD + fishP) {
          bs.cells[i] = makeMinnow(rng, 0); land[i] = { sym: 'MINNOW', act: 'new' };
          if (bs.goldSeen && !bs.cells[i].jp) bs.cells[i].lvl = MAX_LEVEL;   // after the golden minnow, every catch is a palace
        }
      } else if (!c.jp && c.lvl < MAX_LEVEL && x < B_UP) {
        c.lvl++;
        land[i] = { sym: rng() < 0.5 ? 'MINNOW' : 'WING', act: 'upgrade', lvl: c.lvl };
      }
    }
    if (bs.major && bs.played >= 2 && !bs.cells.some(c => c && c.lvl)) { // a gift bonus always gets at least one upgrade
      const i = bs.cells.findIndex((c, j) => c && !land[j]);
      if (i >= 0) { bs.cells[i].lvl++; land[i] = { sym: 'WING', act: 'upgrade', lvl: 1 }; }
    }
    if (goldNow) goldAll(bs);
    // Every new minnow that lands adds one more free game.
    const extra = land.filter(l => l && (l.act === 'new' || l.act === 'gold')).length;
    bs.games += extra - 1; bs.total += extra; bs.played++;
    if (bs.cells.every(Boolean)) bs.grand = true;
    if (bs.games <= 0 || bs.grand) bs.done = true;
    if(bs.done)finishPrizes(bs,rng);
    return { land, goldNow, extra };
  }

  function cellWin(c) { return c.award ?? (c.jp ? JACKPOTS[c.jp] : c.v * LEVELS[c.lvl].mult); }

  /** Final bonus payout in multiples of total bet. */
  function bonusTotal(bs) {
    let total = 0;
    const jps = [];
    for (const c of bs.cells) {
      if (!c) continue;
      if (c.jp) jps.push(c.jp);
      total += cellWin(c);
    }
    if (bs.grand) { jps.push('GRAND'); total += JACKPOTS.GRAND; }
    return { total, jps };
  }

  const api = {
    REELS, ROWS, GAMES, PAY_SYMS, PAYS, LEVELS, MAX_LEVEL, JACKPOTS, FISH_TABLE, COINS, finishPrizes, WHEEL,
    spin, startBonus, startBonusSeeded, spinWheel, freeGame, bonusTotal, cellWin, evaluate, defaultRng,
    _tune: { WEIGHTS, P_MINNOW, P_WING },
  };
  root.SlotEngine = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
