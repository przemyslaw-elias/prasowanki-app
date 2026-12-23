const CACHE = 'prasowanki-e8df2d84f86b'
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']

self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))))
})

/* Inne strony pod tym samym adresem mają własne pamięci, dlatego usuwamy tylko swoje. */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(names => Promise.all(
  names.filter(n => n.startsWith('prasowanki-') && n !== CACHE).map(n => caches.delete(n)))).then(() => clients.claim())))

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const wanted = e.request.mode === 'navigate' ? './' : e.request
  e.respondWith(caches.open(CACHE).then(c => c.match(wanted)).then(found => found ?? fetch(e.request)))
})
