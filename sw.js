// Minimal Service Worker for What's Ye Desktop/Mobile PWA installability
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function () {
  // Pass-through to network so live Apps Script & wrapper updates always load fresh
});
