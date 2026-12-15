// Runeveil as an app: keeps a copy of the game so it also opens without internet.
// The newest version always comes first when there is a connection.
const CACHE = 'runeveil-app-1';
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

async function extras(cache) {
  const page = await (await cache.match('./')).text();
  const urls = [...page.matchAll(/(?:href|src)="(https:\/\/(?:fonts\.googleapis\.com|unpkg\.com)\/[^"]+)"/g)].map(m => m[1].replace(/&amp;/g, '&'));
  for (const url of urls) {
    const res = await fetch(url);
    if (!res.ok) continue;
    await cache.put(url, res.clone());
    if (url.includes('fonts.googleapis.com')) {
      const css = await res.text();
      await Promise.allSettled([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => cache.add(m[1])));
    }
  }
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(CORE);
  await extras(cache).catch(() => {});
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  // other pages on this address have their own caches: only remove ours
  for (const k of await caches.keys()) if (k.startsWith('runeveil-app-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res.ok) e.waitUntil(cache.put('./', res.clone()));
        return res;
      } catch (err) {
        return (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  const own = url.origin === location.origin && url.href.startsWith(self.registration.scope);
  if (!own && !['fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com'].includes(url.hostname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreVary: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok) e.waitUntil(cache.put(req, res.clone()));
    return res;
  })());
});
