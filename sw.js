// PDF Hunter app: keeps the pages and the PDF tools available without internet.
const CACHE = 'pdf-hunter-v20';
const FILES = ['./', 'index.html', 'links.html', 'nepal.html', 'apps.html', 'about.html', 'app.html', 'patro.html', 'panchanga.html', 'patro.webmanifest', 'patro-icon-192.png', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'pdf-hunter-logo.png', 'photo.jpg', 'common.js?v=20261218search2'];
// Code libraries the tools need. The main ones are saved when the app is installed.
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/pdf.min.mjs',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/pdf.worker.min.mjs'
];
const LIB_HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    ...FILES.map(f => c.add(new Request(f, {cache: 'reload'})).catch(() => {})),
    ...LIBS.map(u => fetch(u).then(r => r.ok && c.put(u, r)).catch(() => {}))
  ])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (LIB_HOSTS.includes(url.hostname)) {
    // Libraries never change at a fixed version: use the saved copy first.
    e.respondWith(caches.match(url.href).then(hit => hit || fetch(url.href).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(url.href, c)); }
      return r;
    })));
    return;
  }
  if (url.origin !== location.origin) return;
  // Own pages: newest copy when online, saved copy when offline. Always answer with something, never with nothing.
  e.respondWith((async () => {
    try {
      const r = await fetch(req, {cache: 'no-cache'});
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)).catch(() => {}); }
      return r;
    } catch (err) {
      const hit = (await caches.match(req, {ignoreSearch: true})) || (req.mode === 'navigate' && ((await caches.match('index.html')) || (await caches.match('./'))));
      return hit || new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:20px system-ui;padding:24px"><h2>No internet</h2><p>PDF HunterR could not load. Check your internet and <a href="">try again</a>.</p>', {status: 503, headers: {'content-type': 'text/html'}});
    }
  })());
});
