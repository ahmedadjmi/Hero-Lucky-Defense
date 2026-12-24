/* Offline support: precache the whole game. Code and page are network-first so updates
   arrive as soon as the player is online; images and fonts are served from the cache. */
const VERSION = "hpd-v2";
const CORE = [
  "./",
  "index.html",
  "game.js",
  "manifest.webmanifest",
  "assets/fonts/fredoka-500.woff2",
  "assets/fonts/fredoka-600.woff2",
  "assets/fonts/fredoka-700.woff2",
  "assets/fonts/lilita-one.woff2",
  "assets/heroes/monkey.png",
  "assets/icons/icon-180.png",
  "assets/icons/icon-192-maskable.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512-maskable.png",
  "assets/icons/icon-512.png",
  "assets/maps/aqua.jpg",
  "assets/maps/astral.jpg",
  "assets/maps/celestial.jpg",
  "assets/maps/clock.jpg",
  "assets/maps/crystal.jpg",
  "assets/maps/flora.jpg",
  "assets/maps/forge.jpg",
  "assets/maps/ruins.jpg",
  "assets/maps/sand.jpg",
  "assets/maps/shadow.jpg",
  "assets/maps/wasteland.jpg",
  "assets/monsters/aqua_0.png",
  "assets/monsters/aqua_1.png",
  "assets/monsters/aqua_2.png",
  "assets/monsters/aqua_3.png",
  "assets/monsters/aqua_4.png",
  "assets/monsters/aqua_5.png",
  "assets/monsters/aqua_6.png",
  "assets/monsters/aqua_7.png",
  "assets/monsters/aqua_8.png",
  "assets/monsters/aqua_boss.png",
  "assets/monsters/astral_0.png",
  "assets/monsters/astral_1.png",
  "assets/monsters/astral_2.png",
  "assets/monsters/astral_3.png",
  "assets/monsters/astral_4.png",
  "assets/monsters/astral_5.png",
  "assets/monsters/astral_6.png",
  "assets/monsters/astral_7.png",
  "assets/monsters/astral_8.png",
  "assets/monsters/astral_boss.png",
  "assets/monsters/celestial_0.png",
  "assets/monsters/celestial_1.png",
  "assets/monsters/celestial_2.png",
  "assets/monsters/celestial_3.png",
  "assets/monsters/celestial_4.png",
  "assets/monsters/celestial_5.png",
  "assets/monsters/celestial_6.png",
  "assets/monsters/celestial_7.png",
  "assets/monsters/celestial_8.png",
  "assets/monsters/celestial_boss.png",
  "assets/monsters/clock_0.png",
  "assets/monsters/clock_1.png",
  "assets/monsters/clock_2.png",
  "assets/monsters/clock_3.png",
  "assets/monsters/clock_4.png",
  "assets/monsters/clock_5.png",
  "assets/monsters/clock_6.png",
  "assets/monsters/clock_7.png",
  "assets/monsters/clock_8.png",
  "assets/monsters/clock_boss.png",
  "assets/monsters/crystal_0.png",
  "assets/monsters/crystal_1.png",
  "assets/monsters/crystal_2.png",
  "assets/monsters/crystal_3.png",
  "assets/monsters/crystal_4.png",
  "assets/monsters/crystal_5.png",
  "assets/monsters/crystal_6.png",
  "assets/monsters/crystal_7.png",
  "assets/monsters/crystal_8.png",
  "assets/monsters/crystal_boss.png",
  "assets/monsters/flora_0.png",
  "assets/monsters/flora_1.png",
  "assets/monsters/flora_2.png",
  "assets/monsters/flora_3.png",
  "assets/monsters/flora_4.png",
  "assets/monsters/flora_5.png",
  "assets/monsters/flora_6.png",
  "assets/monsters/flora_7.png",
  "assets/monsters/flora_8.png",
  "assets/monsters/flora_boss.png",
  "assets/monsters/forge_0.png",
  "assets/monsters/forge_1.png",
  "assets/monsters/forge_2.png",
  "assets/monsters/forge_3.png",
  "assets/monsters/forge_4.png",
  "assets/monsters/forge_5.png",
  "assets/monsters/forge_6.png",
  "assets/monsters/forge_7.png",
  "assets/monsters/forge_8.png",
  "assets/monsters/forge_boss.png",
  "assets/monsters/ruins_0.png",
  "assets/monsters/ruins_1.png",
  "assets/monsters/ruins_2.png",
  "assets/monsters/ruins_3.png",
  "assets/monsters/ruins_4.png",
  "assets/monsters/ruins_5.png",
  "assets/monsters/ruins_6.png",
  "assets/monsters/ruins_7.png",
  "assets/monsters/ruins_8.png",
  "assets/monsters/ruins_boss.png",
  "assets/monsters/sand_0.png",
  "assets/monsters/sand_1.png",
  "assets/monsters/sand_2.png",
  "assets/monsters/sand_3.png",
  "assets/monsters/sand_4.png",
  "assets/monsters/sand_5.png",
  "assets/monsters/sand_6.png",
  "assets/monsters/sand_7.png",
  "assets/monsters/sand_8.png",
  "assets/monsters/sand_boss.png",
  "assets/monsters/shadow_0.png",
  "assets/monsters/shadow_1.png",
  "assets/monsters/shadow_2.png",
  "assets/monsters/shadow_3.png",
  "assets/monsters/shadow_4.png",
  "assets/monsters/shadow_5.png",
  "assets/monsters/shadow_6.png",
  "assets/monsters/shadow_7.png",
  "assets/monsters/shadow_8.png",
  "assets/monsters/shadow_boss.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const isAsset = new URL(req.url).pathname.includes("/assets/");
  if (isAsset) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(VERSION).then((c) => c.put(req, copy));
      return res;
    })));
    return;
  }
  e.respondWith(fetch(req).then((res) => {
    const copy = res.clone();
    caches.open(VERSION).then((c) => c.put(req, copy));
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("index.html"))));
});
