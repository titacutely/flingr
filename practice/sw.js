/* PRACTICE by FLINGR: offline copy, build c0f2f2f070 */
const C = 'fam-practice-c0f2f2f070', P = 'fam-practice-photos-773b56d4c0', BASE = new URL('./', location.href).pathname;
const page = () => caches.open(C).then(c => c.match('./', { ignoreSearch: true }));
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './manifest.webmanifest', './icon-192.png'])).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fam-practice-') && k !== C && k !== P).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== location.origin || !u.pathname.startsWith(BASE)) return;
  const rel = u.pathname.slice(BASE.length);
  if (r.mode === 'navigate' || rel === '' || rel === 'index.html') {
    e.respondWith(fetch(r).then(res => { if (res.ok && (rel === '' || rel === 'index.html')) { const cp = res.clone(); caches.open(C).then(c => c.put('./', cp)); } return res; }).catch(() => page().then(m => m || Response.error())));
    return;
  }
  if (/^photos\/|^icon-\d+\.png$|\.webmanifest$/.test(rel)) { const name = /^photos\//.test(rel) ? P : C;
    e.respondWith(caches.open(name).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.status === 200 && !/text\/html/i.test(res.headers.get('content-type') || '')) c.put(r, res.clone()).catch(() => {}); return res; })))); }
});
