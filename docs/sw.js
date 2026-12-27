// Legt die ganze App im Gerät ab. Eine neue Version lädt im Hintergrund und gilt ab dem nächsten Öffnen.
const CACHE = 'klavierstunde-8f75d99a25', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('klavierstunde-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Unterordner gehören nicht zu dieser App: Dort liegt die Unterricht-Version mit eigenem Speicher, und deren Notenleser legt seine Dateien selbst ab
const mine = u => u.href.startsWith(registration.scope) && !u.pathname.slice(new URL(registration.scope).pathname.length).includes('/');
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && mine(new URL(e.request.url))) e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
