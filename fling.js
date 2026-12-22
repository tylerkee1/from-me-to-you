// One-day surprise in the December 22, 2026 crossword. Every other day ignores this file.
const FLING = '2026-12-22', FLUNG = atob('Uk9ZRkFCSUFO');
// The same puzzle with four words swapped out, so letters already typed into the other nine still count.
function flingCross(old) {
  const w = 12, h = 12, g = Array(w * h).fill(''), num = {}; let k = 0;
  const e = [['SANDPIPER', 'Little shorebird that runs from waves', 0, 0, 1], ['GELATO', 'Italian ice cream', 0, 2, 1], ['CONNECTION', '"The Rainbow ___"', 0, 8, 0], ['SELENITE', 'Clear gypsum named for the moon', 0, 10, 4], ['AVENTURINE', 'Green quartz with a sparkle', 1, 0, 2], ['ABALONE', 'Iridescent shell with a row of holes', 1, 2, 4], ['HEMATITE', 'Heavy, silvery-black iron ore', 1, 3, 7], ['EAGLE', 'Sam, for one', 1, 6, 11], ['ICE', 'Slang for diamonds', 1, 7, 0], [FLUNG, 'mf that be spamming "I don\'t know"', 1, 0, 9], ['PETAL', 'Flower part plucked in "loves me, loves me not"', 0, 4, 6], ['JANICE', 'Mellow lead guitarist of the Electric Mayhem', 1, 4, 0], ['JET', 'Black gem made from ancient wood', 0, 4, 0], ['CHEF', 'Swedish cook in the Muppet kitchen', 1, 8, 5]]
    .map(([W, c, dn, y, x]) => ({ w: W, c, dn: !!dn, at: y * w + x })).sort((a, b) => a.at - b.at || a.dn - b.dn);
  e.forEach(p => { num[p.at] ||= ++k; p.n = num[p.at]; p.cells = [...p.w].map((_, i) => p.at + i * (p.dn ? w : 1)); p.cells.forEach((c, i) => g[c] = p.w[i]); });
  return { w, h, g, num, old: old.g, e: [...e.filter(p => !p.dn), ...e.filter(p => p.dn)] };
}
const flingArt = '<img class="tiny" src="fling.webp" alt="">';
// His line, loaded early so it starts the moment he does. Plays through the same audio as the key sounds.
let flingClip; const flingLoad = () => flingClip ||= fetch('fling.m4a').then(r => r.arrayBuffer()).catch(() => null);
async function flingSay(started) {
  if (S.mute) return; const data = await flingLoad(); if (!data) return;
  try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') await ac.resume(); const s = ac.createBufferSource(); s.buffer = await ac.decodeAudioData(data.slice(0)); s.connect(ac.destination); const late = (performance.now() - started) / 1000; if (late < 1) s.start(0, late > .15 ? late : 0); } catch { }
}
// He tumbles across the screen for two seconds, then "then" runs.
function fling(then) {
  const m = el('div', '<img src="fling.webp" alt="">', 'fling'), i = m.firstChild; m.ariaHidden = true; document.body.append(m);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, f = (x, y, r, sx, sy, offset, easing) => ({ transform: `translate(-50%,-50%) translate(${x}vw,${y}vh) rotate(${r}deg) scale(${sx},${sy})`, offset, easing });
  const go = () => {
    flingSay(performance.now());
    if (!calm) [[180, 0], [260, 90], [380, 180], [540, 270], [760, 360], [150, 640], [900, 760], [120, 1080], [1000, 1180], [760, 1340], [560, 1480], [400, 1620], [280, 1760]].forEach(([h, t]) => setTimeout(() => ding(h, .02), t));
    i.animate(calm ? [{ opacity: 0, transform: 'translate(-50%,-50%)' }, { opacity: 1, transform: 'translate(-50%,-50%)', offset: .2 }, { opacity: 1, transform: 'translate(-50%,-50%)', offset: .8 }, { opacity: 0, transform: 'translate(-50%,-50%)' }] : [
      f(-85, 45, -60, .5, .5, 0, 'cubic-bezier(.2,.7,.4,1)'), f(-5, -28, 300, .75, .75, .2, 'cubic-bezier(.6,0,.9,.5)'),
      f(38, 24, 540, .8, .8, .31, 'ease-out'), f(41, 26, 545, .35, 1.15, .36, 'ease-out'),       // splat on the right wall
      f(-30, -8, 200, .85, .85, .5, 'ease-in'), f(-36, 30, 90, 1.3, .3, .55, 'ease-out'),        // boing off the floor
      f(-14, 68, 6, 2.6, 2.6, .68, 'ease-in-out'), f(12, 74, -6, 2.8, 2.8, .8, 'ease-in'),          // face right up to the glass
      f(30, -75, 1500, .08, .08, 1, 'linear')], { duration: 2000, fill: 'both' });
    setTimeout(() => { m.remove(); then(); }, 2000);
  };
  i.decode().then(go, () => { m.remove(); then(); });
}
