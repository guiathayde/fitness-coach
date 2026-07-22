/* Service worker do FORJA — app funciona offline após a primeira visita */
const CACHE = 'forja-v2';

const PRECACHE = [
  './',
  './index.html',
  './prototipo-app.html',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/react@18.3.1/umd/react.production.min.js',
  'https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js',
  'https://unpkg.com/@babel/standalone@7/babel.min.js',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(PRECACHE.map(u => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.includes('youtube')) return; // vídeos sempre exigem rede

  // HTML do app: network-first (pega sempre a versão mais nova; offline cai no cache)
  if (req.mode === 'navigate' || (url.origin === self.location.origin && url.pathname.endsWith('.html'))) {
    e.respondWith(
      fetch(req)
        .then(res => { const cl = res.clone(); caches.open(CACHE).then(c => c.put(req, cl)); return res; })
        .catch(() => caches.match(req).then(r => r || caches.match('./index.html')).then(r => r || caches.match('./prototipo-app.html')))
    );
    return;
  }

  // Estáticos (CDNs, fontes, ícones): cache-first com preenchimento em runtime
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        const cl = res.clone();
        caches.open(CACHE).then(c => c.put(req, cl));
      }
      return res;
    }))
  );
});
