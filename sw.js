/* Sudden Victory service worker: the whole game plays offline once it has loaded on a connection.
   Every game file is stored per version (a new version replaces the old set when it installs); the newspaper's
   web fonts are stored the first time they load. Built by tools/make_app.py, which fills in VERSION and FILES. */
const VERSION = "62c18019ed2d";
const CACHE = 'sv-' + VERSION, FONTS = 'sv-fonts';
const FILES = [
"./",
"./index.html",
"./manifest.webmanifest",
"./models/mbody.json",
"./models/fbody.json",
"./states/nat.json",
"./icons/icon-180.png",
"./icons/icon-192.png",
"./icons/icon-512.png",
"./icons/icon-maskable-512.png",
"./states/ak-b.json",
"./states/ak-g.json",
"./states/al-b.json",
"./states/al-g.json",
"./states/ar-b.json",
"./states/ar-g.json",
"./states/az-b.json",
"./states/az-g.json",
"./states/ca-b.json",
"./states/ca-g.json",
"./states/co-b.json",
"./states/co-g.json",
"./states/ct-b.json",
"./states/ct-g.json",
"./states/de-b.json",
"./states/de-g.json",
"./states/fl-b.json",
"./states/fl-g.json",
"./states/ga-b.json",
"./states/ga-g.json",
"./states/hi-b.json",
"./states/hi-g.json",
"./states/id-b.json",
"./states/id-g.json",
"./states/il-b.json",
"./states/il-g.json",
"./states/in-b.json",
"./states/in-g.json",
"./states/ks-b.json",
"./states/ks-g.json",
"./states/ky-b.json",
"./states/ky-g.json",
"./states/la-b.json",
"./states/la-g.json",
"./states/ma-b.json",
"./states/ma-g.json",
"./states/md-b.json",
"./states/md-g.json",
"./states/me-b.json",
"./states/me-g.json",
"./states/mi-b.json",
"./states/mi-g.json",
"./states/mn-b.json",
"./states/mn-g.json",
"./states/mo-b.json",
"./states/mo-g.json",
"./states/ms-b.json",
"./states/ms-g.json",
"./states/mt-b.json",
"./states/mt-g.json",
"./states/nc-b.json",
"./states/nc-g.json",
"./states/nd-b.json",
"./states/nd-g.json",
"./states/ne-b.json",
"./states/ne-g.json",
"./states/nh-b.json",
"./states/nh-g.json",
"./states/nj-b.json",
"./states/nj-g.json",
"./states/nm-b.json",
"./states/nm-g.json",
"./states/nv-b.json",
"./states/nv-g.json",
"./states/ny-b.json",
"./states/ny-g.json",
"./states/oh-b.json",
"./states/oh-g.json",
"./states/ok-b.json",
"./states/ok-g.json",
"./states/or-b.json",
"./states/or-g.json",
"./states/pa-b.json",
"./states/pa-g.json",
"./states/ri-b.json",
"./states/ri-g.json",
"./states/sc-b.json",
"./states/sc-g.json",
"./states/sd-b.json",
"./states/sd-g.json",
"./states/tn-b.json",
"./states/tn-g.json",
"./states/tx-b.json",
"./states/tx-g.json",
"./states/ut-b.json",
"./states/ut-g.json",
"./states/va-b.json",
"./states/va-g.json",
"./states/vt-b.json",
"./states/wa-b.json",
"./states/wa-g.json",
"./states/wi-b.json",
"./states/wi-g.json",
"./states/wv-b.json",
"./states/wv-g.json",
"./states/wy-b.json",
"./states/wy-g.json",
"./models/skin/body_normal.webp",
"./models/skin/hair_mask.png",
"./models/skin/skin_brown.webp",
"./models/skin/skin_dark.webp",
"./models/skin/skin_dark_f.webp",
"./models/skin/skin_fair.webp",
"./models/skin/skin_fair_f.webp",
"./models/skin/skin_freckle.webp",
"./models/skin/skin_freckle_f.webp",
"./models/skin/skin_light.webp",
"./models/skin/skin_light_f.webp",
"./models/skin/skin_tan.webp",
"./models/skin/skin_tan_f.webp"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const n of await caches.keys()) if (n.startsWith('sv-') && n !== CACHE && n !== FONTS) await caches.delete(n);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const c = await caches.open(FONTS), hit = await c.match(req);
      if (hit) return hit;
      try { const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; } catch (err) { return Response.error(); }
    })());
    return;
  }
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = req.mode === 'navigate' ? await c.match('./index.html') : await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    return fetch(req);
  })());
});
