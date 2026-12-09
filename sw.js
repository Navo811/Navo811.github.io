/* «Чат с ИИ» — service worker (0.8.0).
   Кэшируется только оболочка приложения (index.html и манифест) — чтобы приложение открывалось без сети.
   Запросы к API (МиксМедиа и любые другие сайты) и всё не-GET идут только в сеть и НИКОГДА не кэшируются.
   Обновление: новая версия ставится в фоне и ждёт; страница показывает «Обновить», и только после нажатия
   новая версия активируется (skipWaiting) и страница перезагружается. VER меняется с каждым выпуском. */
const VER = 'chatai-0.8.0-1';
const SHELL = ['./', './manifest.webmanifest'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return c.put(u, r); })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('chatai-') && k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET') return;                                   // POST и пр. — только сеть
  const u = new URL(q.url);
  if (u.origin !== self.location.origin) return;                    // API, CDN — только сеть, без кэша
  const path = u.pathname.replace(/\/index\.html$/, '/');
  const scope = new URL(self.registration.scope).pathname;
  if (q.mode === 'navigate' || path === scope) {
    // оболочка: из кэша этой версии (мгновенно и офлайн); если кэша нет — сеть
    e.respondWith(caches.open(VER).then(c => c.match('./').then(r => r || fetch(q))));
    return;
  }
  if (path === scope + 'manifest.webmanifest') e.respondWith(caches.open(VER).then(c => c.match('./manifest.webmanifest').then(r => r || fetch(q))));
  // остальное (sw.js и пр.) — сеть
});
