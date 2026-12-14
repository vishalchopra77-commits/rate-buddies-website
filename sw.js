/* Rate Buddies service worker: shows web push notifications and opens the site when one is tapped. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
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
