/* «Чат с ИИ» — service worker (0.8.10).
   Кэшируется только оболочка приложения (index.html и манифест) — чтобы приложение открывалось без сети.
   Запросы к API и любым другим сайтам и всё не-GET идут только в сеть и НИКОГДА не кэшируются.
   Обновление (0.8.10): новая версия активируется сразу (skipWaiting + clients.claim), старые кэши удаляются;
   страница открывается из сети (свежая версия), а кэш нужен только когда сети нет или она не ответила за 4 с.
   Открытая страница перезагружается сама, если в ней не идёт ответ; иначе показывает «Обновить». VER меняется с каждым выпуском. */
const VER = 'chatai-0.8.10-1';
const SHELL = ['./', './manifest.webmanifest'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VER).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return c.put(u, r); })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
function shell(q, key) {
  // сеть первой (без HTTP-кэша), запасной вариант — кэш этой версии
  return caches.open(VER).then(c => {
    const net = fetch(new Request(q.url, { cache: 'no-store', credentials: 'same-origin' })).then(r => { if (r && r.ok) c.put(key, r.clone()); return r; });
    const timeout = new Promise(res => setTimeout(res, 4000));
    return Promise.race([net.catch(() => null), timeout]).then(r => r || c.match(key).then(m => m || net));
  });
}
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET') return;                                   // POST и пр. — только сеть
  const u = new URL(q.url);
  if (u.origin !== self.location.origin) return;                    // API, CDN — только сеть, без кэша
  const path = u.pathname.replace(/\/index\.html$/, '/');
  const scope = new URL(self.registration.scope).pathname;
  if (q.mode === 'navigate' || path === scope) { e.respondWith(shell(q, './')); return; }
  if (path === scope + 'manifest.webmanifest') { e.respondWith(shell(q, './manifest.webmanifest')); return; }
  // остальное (sw.js, lib/ и пр.) — сеть
});
