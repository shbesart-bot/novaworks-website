// App-Shell offline verfügbar machen. Datenbank-/Login-Anfragen (supabase.co) werden NIE zwischengespeichert.
const CACHE = "hotel-office-v25";
const ASSETS = ["./", "./index.html", "./styles.css", "./app.js", "./supabase.min.js", "./qrcode.js", "./schulung.js", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const own = url.origin === self.location.origin;
  if (!own || url.pathname.startsWith('/__') || url.search.startsWith('?v=')) return; // z. B. Supabase: immer direkt ans Netz
  // Netz zuerst (immer aktuelle App), ohne Verbindung aus dem Zwischenspeicher
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request).then(hit => hit || caches.match("./index.html"))));
});

// Nachrichten vom Team-Push (gleicher Dienst wie die GuestFlow-Team-App)
const PAGES = { "/orders": "orders", "/concierge": "wishes", "/maintenance": "service", "/staff-tasks": "tasks" };
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch {}
  const page = String(d.url || "").startsWith("buero:") ? d.url.slice(6) : PAGES[d.url] || "overview";
  e.waitUntil(self.registration.showNotification(d.titel || "HausPilot", { body: d.text || "", icon: "icon-192.png", badge: "icon-192.png", tag: d.tag || d.kategorie || "hb", renotify: true, requireInteraction: d.kategorie === "sos", data: { page } }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close(); const page = /^[a-z_]+$/.test(e.notification.data?.page || "") ? e.notification.data.page : "overview";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async l => { const c = l.find(x => x.url.startsWith(self.registration.scope)); if (c) { await c.focus(); c.postMessage({ page }); } else await self.clients.openWindow("./index.html?seite=" + page); }));
});
