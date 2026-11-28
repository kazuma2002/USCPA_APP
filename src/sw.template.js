// FAR学習帳のサービスワーカー（src/build.js が生成する。直接編集しない）
const VERSION = 'far-__VERSION__';
const FONT_CACHE = 'far-fonts';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './mock/far-mock-sample.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(k => k.startsWith('far-') && k !== VERSION && k !== FONT_CACHE)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// ページ本体: ネットワーク優先（最新版を取得）。つながらない・遅いときはキャッシュを返す
function networkFirst(req) {
  return new Promise(resolve => {
    let done = false;
    const fallback = () => caches.match('./index.html').then(r => { if (!done && r) { done = true; resolve(r); } });
    const timer = setTimeout(fallback, 4000);
    fetch(req).then(res => {
      clearTimeout(timer);
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); }
      if (!done) { done = true; resolve(res); }
    }).catch(() => { clearTimeout(timer); fallback().then(() => { if (!done) { done = true; resolve(Response.error()); } }); });
  });
}
// Google Fonts: キャッシュを先に返し、裏で更新する
function fontCache(req) {
  return caches.open(FONT_CACHE).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname))) {
    e.respondWith(networkFirst(req)); return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') { e.respondWith(fontCache(req)); return; }
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
