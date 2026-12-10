const ASSET_CACHE_NAME = 'dimensa-offline-video-v3';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('dimensa-offline-video-') && key !== ASSET_CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

function isThumbnailAssetRequest(url) {
  const path = url.pathname.toLowerCase();
  return path.includes('/assets/aistudio/pendulum_3d_thumb');
}

// Keep .mp4 Range streaming completely untouched by the Service Worker so Chrome's
// native C++ media pipeline and hardware decoder stream without SW IPC overhead.
// Offline/fallback .mp4 playback uses Blob URLs from Cache API / IndexedDB / authenticated fetch.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !isThumbnailAssetRequest(url)) {
    return;
  }

  const canonicalKey = `${url.origin}${url.pathname}${url.search}`;

  event.respondWith(
    (async () => {
      const cache = await caches.open(ASSET_CACHE_NAME);
      const cached = await cache.match(canonicalKey);
      if (cached) {
        return cached;
      }

      try {
        const networkResponse = await fetch(request, { credentials: 'include' });
        if (networkResponse.ok && networkResponse.status === 200) {
          cache.put(canonicalKey, networkResponse.clone()).catch(() => {});
        }
        return networkResponse;
      } catch {
        return new Response('', { status: 404 });
      }
    })()
  );
});
