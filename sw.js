// Makes the games work offline. Change VERSION whenever any file below changes, or phones keep the old one.
const VERSION = 'fmty-11', FONTS = 'fmty-fonts', NOTES = 'fmty-notes';
const FILES = ['./', 'style.css', 'bank.js', 'xmas.js', 'fling.js', 'fling.webp', 'fling.m4a', 'gen.js', 'dcc.js', 'art.js', 'merge.js', 'games.js', 'vault.js', 'app.js', 'spins.js', 'slot.html', 'slot.css', 'slot-pickle.png', 'slot-home.png', 'slot-engine.js', 'slot.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('fmty-') && ![VERSION, FONTS, NOTES].includes(x)).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (u.origin === location.origin && u.pathname.endsWith('/notes.json')) { // newest note first, last known one when offline
    const k = u.origin + u.pathname;
    e.respondWith(fetch(e.request).then(async r => { if (r.ok) (await caches.open(NOTES)).put(k, r.clone()); return r; }).catch(async () => await caches.match(k) || Response.error()));
  } else if (u.origin === location.origin) e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.open(FONTS).then(async c => await c.match(e.request.url) || fetch(e.request).then(r => { if (r.ok) c.put(e.request.url, r.clone()); return r; })));
});
