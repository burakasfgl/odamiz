// Odamız service worker: uygulama kabuğunu önbelleğe alır, internet yokken de açılır.
const CACHE = 'odamiz-v1.0.0';
const SHELL = [
  './',
  './index.html',
  './config.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('odamiz-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

const put = (req, res) => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Kendi dosyalarımız: önce internet (güncel kalsın), yoksa önbellek.
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => put(req, res)).catch(async () =>
        (await caches.match(req, { ignoreSearch: true })) ||
        (req.mode === 'navigate' ? (await caches.match('./index.html')) || (await caches.match('./')) : Response.error()))
    );
    return;
  }

  // Firebase SDK dosyaları sürüm numaralı, değişmez: önce önbellek.
  if (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => put(req, res))));
  }
  // Firestore istekleri ve diğer her şey: tarayıcıya bırak.
});
