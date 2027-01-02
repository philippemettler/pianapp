// Legt die ganze App im Gerät ab. Eine neue Version lädt im Hintergrund und gilt ab dem nächsten Öffnen.
const CACHE = 'klavierstunde-40ec722df0', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('klavierstunde-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Unterordner gehören nicht zu dieser App: Dort liegt die Unterricht-Version mit eigenem Speicher, und deren Notenleser legt seine Dateien selbst ab
const mine = u => u.href.startsWith(registration.scope) && !u.pathname.slice(new URL(registration.scope).pathname.length).includes('/');
// Programmteile des Notenlesers beim ersten Gebrauch ablegen (seine Modelle legt er selbst ab) und die Seite abschotten, damit er mehrere Rechenkerne nutzen darf
// Er liegt im Ordner der Unterricht-Version; beide Versionen nutzen dieselbe Ablage, geladen wird also nur einmal.
const READER = 'notenleser-0.2.1', PARTS = registration.scope + ('klavierstunde' === 'unterricht' ? '' : 'unterricht/') + 'notenleser/';
const alone = r => { if (!r || r.type === 'opaque' || r.type === 'error') return r; const h = new Headers(r.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'require-corp'); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };
const reader = async q => { const c = await caches.open(READER), hit = await c.match(q.url); if (hit) return alone(hit); const r = await fetch(q); if (r.ok) await c.put(q.url, r.clone()).catch(() => {}); return alone(r); };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (u.href.startsWith(PARTS) && /\.(m?js|wasm)$/.test(u.pathname)) return e.respondWith(reader(e.request));
  if (mine(u)) e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)).then(alone));
});
