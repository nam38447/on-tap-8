const CACHE_NAME = "on-tap-8-v10";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./rieng.html",
  "./style.css",
  "./app.js",
  "./icon.svg",
  "./manifest.webmanifest",
  "./music/tracks.js",
  "./subjects/registry.js",
  "./subjects/toan-8.js",
  "./subjects/su-dia-8.js",
  "./subjects/khtn-8.js",
  "./subjects/tieng-anh-8.js",
  "./subjects/cong-nghe-8.js",
  "./subjects/tin-hoc-8.js",
  "./subjects/gdcd-8.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(PRECACHE_URLS.map(u => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("on-tap-8-") && k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  let url;
  try {
    url = new URL(req.url);
  } catch (_) {
    return;
  }

  // Skip audio files (especially ~29MB study music MP3s) so cache stays lightweight
  if (url.origin === self.location.origin && url.pathname.includes("/audio/")) {
    return;
  }

  // Same-origin app shell & subject data: network-first, fallback to cache (ignoring ?v= query)
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy).catch(() => {}));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true })
            .then(cached => cached || (req.mode === "navigate" ? caches.match("./index.html") : undefined))
            .then(res => res || new Response("Offline", { status: 503, statusText: "Offline" }))
        )
    );
    return;
  }

  // External assets (Google Fonts, MathJax): cache-if-seen, network-first
  if (
    url.hostname.includes("fonts.googleapis.com") ||
    url.hostname.includes("fonts.gstatic.com") ||
    url.hostname.includes("cdn.jsdelivr.net")
  ) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy).catch(() => {}));
          }
          return res;
        })
        .catch(() => caches.match(req).then(c => c || Response.error()))
    );
  }
});

self.addEventListener("push", event => {
  let data = { title: "Nhắc học lớp 8 🔔", body: "Không học đi, coi TikTok hoài à? 👀", url: "./index.html", tag: "on-tap-8-push" };
  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === "object") data = { ...data, ...parsed };
    } catch (_) {
      data.body = event.data.text() || data.body;
    }
  }
  event.waitUntil(
    self.registration.showNotification(data.title || "Nhắc học lớp 8 🔔", {
      body: data.body || "",
      icon: "icon.svg",
      badge: "icon.svg",
      tag: data.tag || "on-tap-8-push",
      renotify: true,
      vibrate: data.nag ? [260, 110, 260, 110, 260] : [220, 120, 220],
      data: { url: data.url || "./index.html" }
    })
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./index.html";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if ("focus" in client) {
          if (targetUrl && client.navigate && client.url !== targetUrl) {
            return client.navigate(targetUrl).then(c => (c ? c.focus() : client.focus())).catch(() => client.focus());
          }
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
