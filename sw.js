/* Rate Buddies service worker: shows web push notifications and opens the site when one is tapped. */
var CACHE = "rb-shell-v1";
var SHELL = ["./", "index.html", "site.css", "home.css", "skylearn.css", "modern-member.css", "web.js", "live.js", "icon-192.png", "icon-512.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
/* Network first so members always get the latest version; the saved copy is only used when offline. Data calls (other origins) are never cached. */
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET") return;
  var u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(r).then(function (hit) { return hit || (r.mode === "navigate" ? caches.match("index.html") || caches.match("./") : Response.error()); });
  }));
});
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  var url = typeof d.url === "string" && d.url.charAt(0) === "#" ? d.url : "#notifications";
  e.waitUntil(self.registration.showNotification(String(d.title || "Rate Buddies").slice(0, 80), {
    body: String(d.body || "").slice(0, 200), tag: d.tag ? String(d.tag).slice(0, 40) : undefined,
    icon: "logo-192.png", badge: "logo-192.png", data: { url: url }
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var target = self.registration.scope + ((e.notification.data && e.notification.data.url) || "#notifications");
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.indexOf(self.registration.scope) === 0 && "focus" in list[i]) { list[i].navigate(target); return list[i].focus(); }
    }
    return self.clients.openWindow(target);
  }));
});
