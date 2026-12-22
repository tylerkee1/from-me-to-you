// Spins for Pickle's Minnow Madness, worked out from the puzzles solved on their own day. Used by the app and by the slot machine.
const SPINS = {
  KEY: 'from-me-to-you-slot-v1', EACH: 3, ALL: 5,
  load() { try { return JSON.parse(localStorage.getItem(this.KEY)) || {}; } catch { return {}; } },
  // days = the app's saved days, slot = the slot machine's own save
  count(days, slot) {
    let wins = 0, full = 0; const wonOn = d => Object.values(days[d] || {}).filter(r => r.done === d).length;
    for (const d in days) { const n = wonOn(d); wins += n; if (n >= 5) full++; }
    return { spins: Math.max(0, wins * this.EACH + full * this.ALL - (slot.used || 0)), wheels: Math.max(0, full - (slot.wheeled || 0)), wonOn };
  }
};
