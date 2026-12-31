// Guarda el juego completo en el telefono para poder abrirlo sin internet.
const CACHE = 'brisco-1f996ddf4af4';
const ARCHIVOS = ["index.html", "index.js", "index.wasm", "index.pck", "index.png", "index.icon.png", "index.apple-touch-icon.png", "index.144x144.png", "index.180x180.png", "icono_192.png", "index.512x512.png", "index.manifest.json", "index.audio.worklet.js", "index.audio.position.worklet.js"];
self.addEventListener('install', (e) => {
	e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
	e.waitUntil(caches.keys()
		.then((k) => Promise.all(k.filter((n) => n.startsWith('brisco-') && n !== CACHE).map((n) => caches.delete(n))))
		.then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
	if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
	const pide = e.request.mode === 'navigate' ? 'index.html' : e.request;
	e.respondWith(caches.open(CACHE).then((c) => c.match(pide, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
