// PDF Hunter app: newest homepage first online, saved tools available offline.
const CACHE = 'pdf-hunter-v29-easytools';
const FILES = ['./', 'index.html', 'help.html', 'links.html', 'nepal.html', 'apps.html', 'about.html', 'app.html', 'patro.html', 'panchanga.html', 'patro.webmanifest', 'patro-icon-192.png', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'pdf-hunter-logo.png', 'photo.jpg', 'common.js?v=20261218top10'];
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/pdf.min.mjs',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/pdf.worker.min.mjs'
];
const LIB_HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('install', e => {
  // Activate immediately; do not make phones wait for precaching.
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    ...FILES.map(f => c.add(new Request(f, {cache: 'reload'})).catch(() => {})),
    ...LIBS.map(u => fetch(u, {cache: 'reload'}).then(r => r.ok && c.put(u, r)).catch(() => {}))
  ])));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(x => x !== CACHE).map(x => caches.delete(x)));
    await self.clients.claim();
    // One-time refresh of already-open homepage tabs still showing the old
    // cover/tabs, so the new tools-first page replaces it without cache clearing.
    const wins = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    await Promise.all(wins.map(w => {
      try {
        const u = new URL(w.url);
        if (u.origin === location.origin && (u.pathname === '/' || u.pathname === '/index.html')) return w.navigate(w.url).catch(() => {});
      } catch (err) {}
      return null;
    }));
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (LIB_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.match(url.href).then(hit => hit || fetch(url.href).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(url.href, c)); }
      return r;
    })));
    return;
  }
  if (url.origin !== location.origin) return;
  const fresh = req.mode === 'navigate' || /\.(?:html|js|css)$/.test(url.pathname);
  e.respondWith((async () => {
    try {
      // reload bypasses the phone HTTP cache for pages/code: newest first.
      const r = await fetch(req, {cache: fresh ? 'reload' : 'no-cache'});
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)).catch(() => {}); }
      return r;
    } catch (err) {
      const hit = (await caches.match(req, {ignoreSearch: true})) || (req.mode === 'navigate' && ((await caches.match('index.html', {ignoreSearch: true})) || (await caches.match('./'))));
      return hit || new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:20px system-ui;padding:24px"><h2>No internet</h2><p>PDF HunterR could not load. Check your internet and <a href="">try again</a>.</p>', {status: 503, headers: {'content-type': 'text/html'}});
    }
  })());
});
