/* =========================================
   CEVIFISH SERVICE WORKER
========================================= */

const CACHE_NAME = "cevifish-v3";

const urlsToCache = [

  "./",
  "./index.html",
  "./style.css",
  "./funcion.js",
  "./manifest.json",

];

/* =========================================
   INSTALL
========================================= */

self.addEventListener("install", event => {

  self.skipWaiting();

  event.waitUntil(

    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))

  );

});

/* =========================================
   ACTIVATE
========================================= */

self.addEventListener("activate", event => {

  event.waitUntil(

    caches.keys().then(keys => {

      return Promise.all(

        keys.map(key => {

          if (key !== CACHE_NAME) {

            return caches.delete(key);

          }

        })

      );

    })

  );

  self.clients.claim();

});

/* =========================================
   FETCH
========================================= */

self.addEventListener("fetch", event => {

  event.respondWith(

    caches.match(event.request)
      .then(response => {

        return response || fetch(event.request);

      })

  );

});