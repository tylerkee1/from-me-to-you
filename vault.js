// Daily notes. They sit in notes.json next to this page, locked with a passcode (AES-GCM, key from PBKDF2).
// Reading needs the passcode. Writing also needs a GitHub access key, which stays in the writer's own browser.
const PASS = 'from-me-to-you-pass', GHK = 'from-me-to-you-github', ITER = 600000;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { } } };
const toB = a => btoa(String.fromCharCode(...new Uint8Array(a))), fromB = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const utf = s => new TextEncoder().encode(s), tidy = s => s.normalize('NFKC').replace(/[‘’]/g, "'").trim().replace(/\s+/g, ' ').toLowerCase();
const keys = {};
const keyFor = (pass, salt) => keys[salt + pass] ||= crypto.subtle.importKey('raw', utf(pass), 'PBKDF2', false, ['deriveKey'])
  .then(k => crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: fromB(salt), iterations: ITER }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']));
// the date is bound to each note, so one cannot be moved to another day
const lock = async (key, tag, obj) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: toB(iv), ct: toB(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: utf(tag) }, key, utf(JSON.stringify(obj)))) }; };
const unlock = async (key, tag, x) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB(x.iv), additionalData: utf(tag) }, key, fromB(x.ct))));
const passOK = async (file, pass) => { try { return await unlock(await keyFor(pass, file.salt), 'check', file.check) === 'ok'; } catch { return false; } };

const conn = () => { try { return JSON.parse(store.get(GHK)); } catch { return null; } };
const oops = (code, m) => Object.assign(new Error(m), { code });
async function gh(path, c, opt = {}) {
  let r; try { r = await fetch(`https://api.github.com/repos/${c.repo}${path}`, { cache: 'no-store', ...opt, headers: { Authorization: `Bearer ${c.token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } }); } catch { throw oops(0, 'No connection to GitHub. Try again in a moment.'); }
  if (r.status === 401) throw oops(401, 'GitHub did not accept that access key. It may have expired.');
  if (r.status === 403) throw oops(403, 'That access key cannot write to this repository. It needs Contents set to Read and write.');
  return r;
}
async function remoteFile(c) {
  const r = await gh('/contents/notes.json', c); if (r.status === 404) return { file: {}, sha: undefined }; if (!r.ok) throw oops(r.status, 'GitHub had a problem. Try again in a moment.');
  const j = await r.json(); return { file: JSON.parse(new TextDecoder().decode(fromB(j.content.replace(/\s/g, '')))), sha: j.sha };
}
// change one day's note (or remove it with null), keeping everything else in the file
let chain = Promise.resolve();
const saveRemote = (date, note) => chain = chain.catch(() => { }).then(async () => {
  const c = conn(), pass = store.get(PASS); if (!c || !pass) throw oops(1, 'Connect to GitHub first.');
  for (let t = 0; ; t++) {
    const { file, sha } = await remoteFile(c);
    if (!file.salt) { file.salt = toB(crypto.getRandomValues(new Uint8Array(16))); file.check = await lock(await keyFor(pass, file.salt), 'check', 'ok'); }
    else if (!await passOK(file, pass)) throw oops(2, 'The passcode on this device does not match the saved notes.');
    file.notes ||= {}; if (note) file.notes[date] = await lock(await keyFor(pass, file.salt), date, note); else delete file.notes[date];
    const r = await gh('/contents/notes.json', c, { method: 'PUT', body: JSON.stringify({ message: 'Update notes', content: toB(utf(JSON.stringify(file))), sha }) });
    if (r.ok) return; if ((r.status === 409 || r.status === 422) && t < 2) continue; throw oops(r.status, r.status === 404 ? 'That access key cannot write to this repository. It needs Contents set to Read and write.' : 'GitHub had a problem. Try again in a moment.');
  }
});
const db = {
  doc: p => ({ set: v => saveRemote(p.split('/')[1], v), delete: () => saveRemote(p.split('/')[1], null) }),
  collection: () => ({ async get() { const { file } = await remoteFile(conn()), k = file.salt && await keyFor(store.get(PASS), file.salt); return { docs: await Promise.all(Object.keys(file.notes || {}).map(async id => { const v = await unlock(k, id, file.notes[id]); return { id, data: () => v }; })) }; } })
};
