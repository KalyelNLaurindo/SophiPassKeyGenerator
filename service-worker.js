const CACHE_NAME = 'sophi-pass-cache-v1';
const urlsToCache = [
    './index.html',
    './assets/styles/main.css',
    './assets/styles/components.css',
    './src/main.js',
    './src/controller/Controller.js',
    './src/i18n/locales/pt-BR.json',
    './src/i18n/locales/en-US.json'
    // outros scripts seriam gerados no bundle pra valer.
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});
