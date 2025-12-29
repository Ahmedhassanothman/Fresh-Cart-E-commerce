// Service Worker للـ Image Caching
const CACHE_NAME = 'freshcart-images-v1';
const API_CACHE_NAME = 'freshcart-api-v1';

// Strategy: Cache First for Images
self.addEventListener('fetch', (event) => {
    const { request } = event;

    // فقط للصور من الـ API
    if (request.url.includes('ecommerce.routemisr.com') &&
        (request.url.includes('.jpg') ||
            request.url.includes('.jpeg') ||
            request.url.includes('.png') ||
            request.url.includes('.webp'))) {

        event.respondWith(
            caches.open(CACHE_NAME).then((cache) => {
                return cache.match(request).then((cachedResponse) => {
                    // لو موجود في الـ cache، استخدمه
                    if (cachedResponse) {
                        return cachedResponse;
                    }

                    // لو مش موجود، حمله واحفظه في الـ cache
                    return fetch(request).then((networkResponse) => {
                        // احفظ نسخة في الـ cache
                        cache.put(request, networkResponse.clone());
                        return networkResponse;
                    }).catch(() => {
                        // لو الـ network فشل، ارجع placeholder
                        return new Response(
                            '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect fill="#f3f4f6" width="400" height="400"/></svg>',
                            { headers: { 'Content-Type': 'image/svg+xml' } }
                        );
                    });
                });
            })
        );
    }
});

// تنظيف الـ cache القديم
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((name) => name !== CACHE_NAME && name !== API_CACHE_NAME)
                    .map((name) => caches.delete(name))
            );
        })
    );
});
