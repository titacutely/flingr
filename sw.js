/* FLINGR: offline copy, build 05577d7bf8 */
const C = 'fam-flingr-05577d7bf8', P = 'fam-flingr-photos-86250b4e76', BASE = new URL('./', location.href).pathname;
const page = () => caches.open(C).then(c => c.match('./', { ignoreSearch: true }));
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './manifest.webmanifest', './icon-192.png'])).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fam-flingr-') && k !== C && k !== P).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== location.origin || !u.pathname.startsWith(BASE)) return;
  const rel = u.pathname.slice(BASE.length);
  if (/^(practice|velvet)(\/|$)/.test(rel)) return;   // another site's folder: its own worker looks after it
  if (r.mode === 'navigate' || rel === '' || rel === 'index.html') {
    e.respondWith(fetch(r).then(res => { if (res.ok && (rel === '' || rel === 'index.html')) { const cp = res.clone(); caches.open(C).then(c => c.put('./', cp)); } return res; }).catch(() => page().then(m => m || Response.error())));
    return;
  }
  if (/^photos\/|^icon-\d+\.png$|\.webmanifest$/.test(rel)) e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(/^photos\//.test(rel) ? P : C).then(c => c.put(r, cp)); } return res; })));
});
