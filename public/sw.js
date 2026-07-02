/* ATS Service Worker — cache-first for assets, network-first for HTML */

const CACHE  = 'ats-v1';
const BASE = '/associatedtrainingservices';
const ASSETS = [
  `${BASE}/`,
  `${BASE}/index.html`,
  `${BASE}/manifest.json`,
  `${BASE}/logo.png`,
  `${BASE}/hero.jpg`,
  `${BASE}/veterans.jpg`,
  `${BASE}/equip.jpg`,
  `${BASE}/crane.jpg`,
  `${BASE}/cdl.jpg`,
  `${BASE}/favicon.svg`,
];

/* ── Install: precache static assets ─────────────────────────────────────── */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

/* ── Activate: purge old caches ───────────────────────────────────────────── */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

/* ── Fetch strategy ───────────────────────────────────────────────────────── */
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Skip non-GET and cross-origin API calls
  if (request.method !== 'GET') return;
  if (request.url.includes('/api/')) return;

  // Navigation requests → serve cached index.html (SPA fallback)
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match(`${BASE}/index.html`).then((cached) => cached || fetch(request))
    );
    return;
  }

  // Static assets → cache-first with background revalidation
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, clone));
        }
        return response;
      });
      return cached || networkFetch;
    })
  );
});
