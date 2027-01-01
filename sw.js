// Offline support: keeps the app and GIFs on the phone so it opens without internet.
// Google sign-in and Sheets requests always go to the network and are never cached.
const CACHE = 'workout-v15';
const SHELL = [
  './', './index.html', './config.js', './manifest.json',
  './apple-touch-icon.png', './icon-192.png', './icon-512.png',
  './gif/01_band_pull_apart.gif', './gif/02_band_external_rotation.gif',
  './gif/03_leg_press.gif', './gif/04_seated_cable_row.gif',
  './gif/20_lying_chest_press.gif', './gif/07_dead_bug.gif',
  './gif/08_lat_pulldown.gif', './gif/10_dumbbell_rdl.gif',
  './gif/11_cable_face_pull.gif', './gif/26_suitcase_carry.gif',
  './gif/25_dumbbell_lateral_raise.gif', './gif/22_cable_external_rotation.gif'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Fonts: use the saved copy if there is one, refresh in the background
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  // Anything else on another site (Google sign-in, Sheets API): straight to the network
  if (url.origin !== self.location.origin) return;

  // Images: saved copy first
  if (/\.(gif|png)$/.test(url.pathname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r;
    })));
    return;
  }

  // Page, config and scripts: try the network so your edits show, fall back to the saved copy.
  // no-cache checks with the server each time; GitHub Pages otherwise lets the browser reuse a page for 10 minutes.
  e.respondWith(
    fetch(req, {cache: 'no-cache'}).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html')))
  );
});
