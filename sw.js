const CACHE_NAME = 'homepage-offline-v1';
const urlsToCache = [
  '/', // এটি শুধুমাত্র হোমপেজকে সেভ করবে
  '/favicon.ico'
];

// সার্ভিস ওয়ার্কার ইন্সটল করা এবং হোমপেজ ক্যাশ করা
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Homepage cached for offline use');
        return cache.addAll(urlsToCache);
      })
  );
});

// অফলাইনে থাকলে ক্যাশ থেকে হোমপেজ দেখানো
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
