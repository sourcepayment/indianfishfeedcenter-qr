const cacheName = 'iffc-pay-v1';
const assets = ['./', './index.html'];

// ইন্সটল ইভেন্ট
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(cacheName).then((cache) => {
      cache.addAll(assets);
    })
  );
});

// ফেচ ইভেন্ট (ইন্সটল অপশন দেখানোর জন্য এটি প্রয়োজন)
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
