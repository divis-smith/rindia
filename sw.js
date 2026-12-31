/* Guarda la aplicación en el equipo para que abra sin internet. VERSION la cambia construir.py en cada versión. */
const VERSION = 'rindia-1a7cae597f69';
const ARCHIVOS = ['./', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png', 'icono-adaptable-512.png', 'privacidad.html'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('rindia-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => (await c.match(e.request.mode === 'navigate' && /\/(index\.html)?$/.test(new URL(e.request.url).pathname) ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
