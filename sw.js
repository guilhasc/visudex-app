const VERSAO="a89dc3efd14b";
const ARQUIVOS=["./","./assets/ceu-Bh_YpXup.webp","./assets/confiante-BH73GFsr.webp","./assets/feliz-BURT8Fh_.webp","./assets/index-D_rhQc_B.js","./assets/index-Wg6ru3NN.css","./assets/pensa-PyM9T-Ap.webp","./assets/rubik-latin-400-normal-BIoZfF3N.woff2","./assets/rubik-latin-700-normal-DOyuzJTX.woff2","./assets/shrikhand-latin-400-normal-Cigj4J3y.woff2","./assets/surpresa-szUtsyeQ.webp","./assets/timida-B1ux5E1j.webp","./icone-192.png","./icone-512.png","./icone-mascara.png","./manifest.webmanifest"];
// Faz o app abrir sem rede. VERSAO e ARQUIVOS são preenchidos no build (vite.config.js).
const CACHE = 'visudex-' + VERSAO;

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' }))))));

// Só apaga caches do VisuDex: o mesmo domínio pode servir outros sites
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('visudex-') && k !== CACHE).map(k => caches.delete(k))))));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async c => await c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true, ignoreVary: true }) || fetch(r)));
});
