var V = 'app-v3';
var SHELL = ['/', '/1796061114585.jpg', '/icon-192.png', '/icon-512.png', '/manifest.webmanifest'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V).then(function (c) {
      return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== V && k !== 'img-v1'; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.indexOf('/api/') === 0 || url.pathname === '/admin') return;

  // page: network first, fall back to cached "/"
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (r) {
        if (r && r.ok) {
          var copy = r.clone();
          caches.open(V).then(function (c) { c.put('/', copy); });
        }
        return r;
      }).catch(function () {
        return caches.match('/', { ignoreSearch: true }).then(function (hit) {
          return hit || new Response('Offline', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
        });
      })
    );
    return;
  }

  // images and static files: cache first
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(req).then(function (r) {
        if (r && r.ok) {
          var copy = r.clone();
          caches.open(url.pathname.indexOf('/img/') === 0 ? 'img-v1' : V)
            .then(function (c) { c.put(req, copy); });
        }
        return r;
      }).catch(function () {
        return new Response('', { status: 504 });
      });
    })
  );
}); 
