/* ==========================================================================
   π × ARCHITECT — Safe Offline & Instant-Launch Service Worker
   - Never interferes with POST requests or /__architect/* local APIs
   - Network-First on localhost (no stale dev files)
   - Stale-While-Revalidate for App Shell on deployed HTTPS (0ms launch)
   - Cache-First (capped) for CDN libraries, fonts, and card media
   ========================================================================== */

const SHELL_CACHE = 'pi-arch-shell-v4';
const RUNTIME_CACHE = 'pi-arch-runtime-v4';
const MEDIA_CACHE = 'pi-arch-media-v4';
const MAX_MEDIA_ENTRIES = 85;

const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

const CDN_HOSTS = new Set([
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdnjs.cloudflare.com',
  'cdn.jsdelivr.net'
]);

const OFFLINE_FALLBACK_HTML = `<!DOCTYPE html>
<html lang="ka">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>π × ARCHITECT — Offline</title>
  <style>
    body { margin:0; min-height:100vh; display:grid; place-items:center; background:#06080e; color:#f8fafc; font-family:system-ui,sans-serif; padding:24px; }
    .box { max-width:420px; padding:28px; border-radius:22px; background:rgba(19,25,42,.9); border:1px solid rgba(212,160,36,.36); text-align:center; }
    .mark { width:52px; height:52px; margin:0 auto 14px; border-radius:14px; display:grid; place-items:center; font-size:26px; font-weight:800; color:#f3c65f; border:1px solid rgba(212,160,36,.45); background:rgba(212,160,36,.12); }
    h1 { font-size:19px; margin:0 0 8px; }
    p { font-size:13.5px; color:#94a3b8; line-height:1.6; margin:0 0 18px; }
    a { display:inline-block; padding:11px 22px; border-radius:999px; background:linear-gradient(135deg,#f3c65f,#c48f17); color:#090d16; font-weight:700; text-decoration:none; font-size:13px; }
  </style>
</head>
<body>
  <div class="box">
    <div class="mark">π</div>
    <h1>ოფლაინ რეჟიმი / Offline</h1>
    <p>ეს გვერდი ჯერ არ არის შენახული ოფლაინ ქეშში. შეგიძლიათ დაბრუნდეთ მთავარ პორტფოლიოში.</p>
    <a href="./index.html#/projects">← პორტფოლიოში დაბრუნება</a>
  </div>
</body>
</html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map((u) => cache.add(new Request(u, { cache: 'reload' })))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const keep = new Set([SHELL_CACHE, RUNTIME_CACHE, MEDIA_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  const excess = keys.length - maxEntries;
  for (let i = 0; i < excess; i++) {
    await cache.delete(keys[i]);
  }
}

async function networkFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      cache.put(req, res.clone());
    }
    return res;
  } catch (_) {
    const cached = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
    if (cached) return cached;
    if (req.mode === 'navigate') {
      const shellHome = await caches.match('./index.html');
      if (req.url.indexOf('/Demo/') === -1 && shellHome) return shellHome;
      return new Response(OFFLINE_FALLBACK_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    return Response.error();
  }
}

async function staleWhileRevalidate(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
  const netPromise = fetch(req).then((res) => {
    if (res && (res.ok || res.type === 'opaque')) {
      cache.put(req, res.clone());
    }
    return res;
  }).catch(() => null);

  if (cached) return cached;
  const netRes = await netPromise;
  if (netRes) return netRes;
  if (req.mode === 'navigate') {
    return new Response(OFFLINE_FALLBACK_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
  return Response.error();
}

async function cacheFirst(req, cacheName, capEntries = 0) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req);
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      await cache.put(req, res.clone());
      if (capEntries > 0) trimCache(cacheName, capEntries);
    }
    return res;
  } catch (_) {
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  if (new URL(event.request.url).pathname.startsWith('/api/')) return;
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.pathname.startsWith('/__architect/')) return;

  const isLocalDev = self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1';

  // Same-origin files (App shell & generated Demo pages)
  if (url.origin === self.location.origin) {
    if (isLocalDev) {
      event.respondWith(networkFirst(req, SHELL_CACHE));
    } else if (/\/Demo\//i.test(url.pathname)) {
      event.respondWith(networkFirst(req, RUNTIME_CACHE));
    } else {
      event.respondWith(staleWhileRevalidate(req, SHELL_CACHE));
    }
    return;
  }

  // Card thumbnails (Unsplash) — capped cache
  if (url.hostname === 'images.unsplash.com') {
    event.respondWith(cacheFirst(req, MEDIA_CACHE, MAX_MEDIA_ENTRIES));
    return;
  }

  // Fonts & Three.js CDN
  if (CDN_HOSTS.has(url.hostname)) {
    event.respondWith(cacheFirst(req, RUNTIME_CACHE));
  }
});
