const CACHE_NAME = 'deem-pwa-v3';
const PRECACHE_ASSETS = [
  './manifest.json',
  './pwa-192x192.png',
  './pwa-512x512.png',
  './pwa-maskable-512x512.png',
  './apple-touch-icon.png',
];

const AUTH_PATH_PATTERN =
  /^\/(__|_ah|auth|login|logout|signin|signout|oauth|callback|api\/auth)(\/|$)/i;

const OFFLINE_HTML = `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#064e3b" />
    <title>دِيم | غير متصل</title>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
        background: #f4f7f5;
        color: #152d2b;
        font-family: system-ui, -apple-system, sans-serif;
        text-align: center;
      }
      .card {
        max-width: 380px;
        background: #ffffff;
        border: 1px solid #dfe7e3;
        border-radius: 20px;
        padding: 28px 24px;
        box-shadow: 0 12px 30px rgba(6, 78, 59, 0.08);
      }
      h1 { margin: 0 0 8px; font-size: 20px; color: #064e3b; }
      p { margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #5d706c; }
      button {
        border: 0;
        border-radius: 12px;
        padding: 12px 20px;
        background: #064e3b;
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>لا يوجد اتصال بالإنترنت</h1>
      <p>تعذّر تحميل أحدث نسخة من منظومة دِيم الآن. تحقّق من الاتصال ثم أعد المحاولة.</p>
      <button onclick="location.reload()">إعادة المحاولة</button>
    </div>
  </body>
</html>`;

function isAuthOrRedirect(requestUrl, response) {
  if (requestUrl && AUTH_PATH_PATTERN.test(requestUrl.pathname)) {
    return true;
  }
  if (!response) {
    return true;
  }
  if (
    response.redirected ||
    response.type === 'opaqueredirect' ||
    (response.status >= 300 && response.status < 400) ||
    response.status === 401 ||
    response.status === 403
  ) {
    return true;
  }
  if (response.url) {
    try {
      const finalUrl = new URL(response.url);
      if (
        finalUrl.origin !== self.location.origin &&
        finalUrl.hostname !== 'fonts.googleapis.com' &&
        finalUrl.hostname !== 'fonts.gstatic.com'
      ) {
        return true;
      }
      if (AUTH_PATH_PATTERN.test(finalUrl.pathname)) {
        return true;
      }
    } catch {
      return true;
    }
  }
  const cacheControl = (response.headers.get('cache-control') || '').toLowerCase();
  if (cacheControl.includes('no-store') || cacheControl.includes('private')) {
    return true;
  }
  if (response.headers.has('set-cookie')) {
    return true;
  }
  return false;
}

function isValidHtmlResponse(requestUrl, response) {
  if (isAuthOrRedirect(requestUrl, response)) {
    return false;
  }
  if (response.status !== 200 || response.type !== 'basic') {
    return false;
  }
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  return contentType.includes('text/html');
}

function isValidAssetResponse(request, requestUrl, response) {
  if (isAuthOrRedirect(requestUrl, response)) {
    return false;
  }
  if (response.status !== 200) {
    return false;
  }
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const urlLower = request.url.toLowerCase();
  if (
    (urlLower.endsWith('.js') || urlLower.endsWith('.mjs') || urlLower.endsWith('.css')) &&
    contentType.includes('text/html')
  ) {
    return false;
  }
  return response.type === 'basic' || response.type === 'cors';
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_ASSETS.map((asset) =>
            fetch(asset, { cache: 'reload', redirect: 'error' })
              .then((res) => {
                const assetUrl = new URL(asset, self.location.href);
                if (!isAuthOrRedirect(assetUrl, res) && res.status === 200) {
                  return cache.put(asset, res);
                }
                return undefined;
              })
              .catch(() => undefined),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isGoogleFonts =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';

  // Never intercept auth/login/callback routes or unrelated external origins (e.g., Google Translate)
  if ((!isSameOrigin && !isGoogleFonts) || (isSameOrigin && AUTH_PATH_PATTERN.test(url.pathname))) {
    return;
  }

  const acceptHeader = request.headers.get('accept') || '';
  const isHtmlNavigation =
    request.mode === 'navigate' ||
    (isSameOrigin && acceptHeader.includes('text/html'));

  // Network-first for HTML navigation; never cache auth, redirect, failed, or non-HTML responses
  if (isHtmlNavigation) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          if (isValidHtmlResponse(url, response)) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
            return response;
          }
          // Return live redirect/auth response directly without caching it
          if (response && (response.redirected || response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400))) {
            return response;
          }
          return caches
            .match('./index.html')
            .then((cached) => (isValidHtmlResponse(url, cached) ? cached : response));
        })
        .catch(() =>
          caches.match('./index.html').then((cached) => {
            if (isValidHtmlResponse(url, cached)) {
              return cached;
            }
            return new Response(OFFLINE_HTML, {
              status: 503,
              statusText: 'Offline',
              headers: { 'Content-Type': 'text/html; charset=utf-8' },
            });
          }),
        ),
    );
    return;
  }

  // Google Fonts: cache-first
  if (isGoogleFonts) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (
            response &&
            !response.redirected &&
            (response.status === 200 || response.type === 'opaque')
          ) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      }),
    );
    return;
  }

  // Same-origin JS/CSS: network-first, skipping auth/redirect/HTML-fallback caching
  const isCodeAsset =
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.mjs') ||
    url.pathname.endsWith('.css');

  if (isCodeAsset) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (isValidAssetResponse(request, url, response)) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || Response.error())),
    );
    return;
  }

  // Static media/icons: cache-first, skipping auth/redirect responses
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (isValidAssetResponse(request, url, response)) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
