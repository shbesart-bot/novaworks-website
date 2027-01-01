// App-Shell offline verfügbar machen. Datenbank-/Login-Anfragen (supabase.co) werden NIE zwischengespeichert.
const BASIS = 66, CACHE = "hotel-office-v" + BASIS;
const ASSETS = ["./", "./index.html", "./styles.css", "./app.js", "./supabase.min.js", "./qrcode.js", "./schulung.js", "./standards.js", "./azubi.js", "./tag1.js", "./sprachen.js", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && !(k.startsWith("hb-neu-") && +k.slice(7) > BASIS)).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// v35: Eine neuere, geprüfte Fassung liegt in „hb-neu-<Version>“ (siehe neuHolen in app.js). Sie wird statt der Website-Fassung ausgeliefert.
// Meldet sie sich dreimal hintereinander nicht als gestartet, wird sie gesperrt und die vorige kommt zurück.
const u = n => new URL(n, self.registration.scope).href;
let wahl = null; // gilt bis zum nächsten Laden der Seite, damit nie Dateien aus zwei Fassungen gemischt werden
async function waehlen(zaehlen) {
  const l = (await caches.keys()).filter(k => k.startsWith("hb-neu-") && +k.slice(7) > BASIS).sort((a, b) => b.slice(7) - a.slice(7));
  for (const k of l) {
    const c = await caches.open(k); if (!await c.match(u("__fertig")) || await c.match(u("__gesperrt"))) continue;
    if (zaehlen) { const n = +(await (await c.match(u("__versuche")))?.text() || 0); if (n >= 3) { await c.put(u("__gesperrt"), new Response("1")); continue; } await c.put(u("__versuche"), new Response(String(n + 1))); }
    return k;
  }
  return "";
}
self.addEventListener("message", e => { if (e.data?.laeuft) e.waitUntil((async () => { if (!wahl) return; await (await caches.open(wahl)).put(u("__versuche"), new Response("0")); for (const k of await caches.keys()) if (k.startsWith("hb-neu-") && +k.slice(7) < +wahl.slice(7)) await caches.delete(k); })()); });
const ausNetz = (req, c = CACHE) => fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(c).then(x => x.put(req, copy)); } return r; });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const own = url.origin === self.location.origin;
  if (!own || url.pathname.startsWith('/__') || url.search.startsWith('?v=') && !/\/w-[a-z]+\.html$/.test(url.pathname)) return; // z. B. Supabase: immer direkt ans Netz
  const pfad = url.origin + url.pathname, start = pfad === u("./") || pfad === u("index.html"), teil = start ? u("index.html") : pfad, dabei = ASSETS.some(a => u(a) === pfad), werk = /\/w-[a-z]+\.html$/.test(url.pathname);
  e.respondWith((async () => {
    if (werk) { if (wahl === null) wahl = await waehlen(false); const c = await caches.open(wahl || CACHE), h = await c.match(pfad); if (h) return h; try { const r = await fetch(e.request); if (r.ok) c.put(pfad, r.clone()); return r; } catch { return Response.error(); } }
    if (dabei) {
      if (e.request.mode === "navigate" && start) wahl = await waehlen(true); else if (wahl === null) wahl = await waehlen(false);
      if (wahl) { const hit = await (await caches.open(wahl)).match(teil); if (hit) return hit; }
    }
    // Netz zuerst (immer aktuelle App), ohne Verbindung aus dem Zwischenspeicher
    try { return await ausNetz(e.request); } catch { return await caches.match(e.request, { cacheName: CACHE, ignoreSearch: start }) || await caches.match(u("index.html"), { cacheName: CACHE }) || Response.error(); }
  })());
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
