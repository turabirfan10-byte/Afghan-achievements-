const V = 'v1';
const SHELL = ['/', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/1796061114585.jpg'];
const IMG_MAX = 150;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('shell-' + V)
      .then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.endsWith(V)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function offlineResponse() {
  return new Response('آفلاین یاست. لومړی یو ځل د انټرنیټ سره پاڼه خلاصه کړئ.', {
    status: 503,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}

function networkFirst(req, cacheName, timeout) {
  return caches.open(cacheName).then((cache) =>
    new Promise((resolve) => {
      let done = false;
      const fallback = () => cache.match(req, { ignoreSearch: true });
      const timer = setTimeout(() => {
        fallback().then((r) => { if (r && !done) { done = true; resolve(r); } });
      }, timeout);
      fetch(req).then((res) => {
        clearTimeout(timer);
        if (res && res.ok) cache.put(req, res.clone());
        if (!done) { done = true; resolve(res); }
      }).catch(() => {
        clearTimeout(timer);
        fallback().then((r) => { if (!done) { done = true; resolve(r || offlineResponse()); } });
      });
    })
  );
}

function trim(cache, max) {
  return cache.keys().then((keys) => {
    if (keys.length > max) return cache.delete(keys[0]).then(() => trim(cache, max));
  });
}

function cacheFirst(req, cacheName, max) {
  return caches.open(cacheName).then((cache) =>
    cache.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) cache.put(req, res.clone()).then(() => trim(cache, max));
        return res;
      });
    })
  );
}

function swr(req, cacheName) {
  return caches.open(cacheName).then((cache) =>
    cache.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(() => hit || offlineResponse());
      return hit || net;
    })
  );
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const p = url.pathname;
  if (p.startsWith('/admin') || p === '/sw.js') return;
  if (p.startsWith('/.well-known/')) return;
  if (p === '/api/posts') { e.respondWith(networkFirst(req, 'api-' + V, 4000)); return; }
  if (p.startsWith('/img/')) { e.respondWith(cacheFirst(req, 'img-' + V, IMG_MAX)); return; }
  if (req.mode === 'navigate' || p === '/') { e.respondWith(networkFirst(req, 'shell-' + V, 4000)); return; }
  e.respondWith(swr(req, 'shell-' + V));
}); 
