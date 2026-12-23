// Paycal service worker
// VERSION ändras vid varje ny utgåva (just nu för hand, i steg 2 automatiskt).
// Det är ändringen i den här filen som får telefonen att upptäcka en ny version.
const VERSION = '2026.12.23-3';
const CACHE = `paycal-${VERSION}`;

const ASSETS = [
    './app.html',
    './manifest.webmanifest',
    './version.json',
    './icons/icon-192.png',
    './icons/icon-512.png'
];

// Installera: förladda filerna i den nya cachen.
// Ingen skipWaiting här: den nya versionen väntar tills användaren trycker på "Uppdatera"
// (eller tills appen stängs helt), så sidan aldrig byts ut mitt i användningen.
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            Promise.all(ASSETS.map(url =>
                fetch(url, { cache: 'no-store' })
                    .then(res => { if (res.ok) return cache.put(url, res); })
                    .catch(() => {})
            ))
        )
    );
});

// Aktivera: rensa gamla Paycal-cacher och ta över öppna sidor.
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(k => k.startsWith('paycal-') && k !== CACHE)
                    .map(k => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

// Network-first: hämta alltid från nätet (förbi webbläsarens 10-minuterscache),
// och använd cachen bara när telefonen är offline.
self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(url.href, { cache: 'no-store' })
            .then(res => {
                if (res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE).then(cache => cache.put(req, copy));
                }
                return res;
            })
            .catch(() =>
                caches.match(req, { ignoreSearch: true }).then(hit => {
                    if (hit) return hit;
                    if (req.mode === 'navigate') return caches.match('./app.html');
                    return Response.error();
                })
            )
    );
});

// Meddelanden från appen
self.addEventListener('message', event => {
    const data = event.data || {};
    if (data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    } else if (data.type === 'GET_VERSION' && event.source) {
        event.source.postMessage({ type: 'VERSION', version: VERSION });
    }
});
