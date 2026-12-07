// PDF Hunter app: keeps the pages and the PDF tools available without internet.
const CACHE = 'pdf-hunter-v3';
const FILES = ['./', 'index.html', 'links.html', 'nepal.html', 'apps.html', 'about.html', 'app.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'pdf-hunter-logo.png', 'photo.jpg', 'common.js'];
// Code libraries the tools need. The main ones are saved when the app is installed.
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/pdf.min.mjs',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.2.108/legacy/build/pdf.worker.min.mjs'
];
const LIB_HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    ...FILES.map(f => c.add(f).catch(() => {})),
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
  // Own pages: newest copy when online, saved copy when offline.
  e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return r; })
    .catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || caches.match('index.html'))));
});
