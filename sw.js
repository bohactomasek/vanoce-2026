// Po každé změně obsahu zvyš verzi. Mezipaměť je vlastní každému umístění hry.
const prefix = 'vanoce-2026-' + self.registration.scope + '-';
const version = prefix + '2';
const files = [
  './index.html', './styles.css', './script.js',
  './assets/favicon.svg', './assets/grain.svg', './assets/fir.svg',
  './assets/red.svg', './assets/gold.svg', './assets/christmas-home.svg',
  './assets/christmas-ship.svg', './assets/christmas-puzzle.svg',
  './assets/serif-latin.woff2', './assets/serif-latin-ext.woff2',
  './assets/italic-latin.woff2', './assets/italic-latin-ext.woff2',
  './assets/script-latin.woff2', './assets/script-latin-ext.woff2'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const update = (await caches.keys()).some(key => key.startsWith(prefix));
    const cache = await caches.open(version);
    // Při prvním spuštění lze využít soubory právě stažené prohlížečem.
    await cache.addAll(files.map(path => new Request(path, {cache:update ? 'reload' : 'default'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  // Oslovení i postup vybírá stránka podle URL. Pro obě varianty stačí jedno HTML.
  const path = request.url.slice(self.registration.scope.length).split('?')[0];
  const file = './' + (path || 'index.html');
  if (files.includes(file)) {
    event.respondWith(caches.open(version).then(cache => cache.match(file)).then(response => response || fetch(request)));
  }
});
