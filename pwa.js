/* Rate Buddies: home-screen icon only. No install pop-up and no "Install App" links.
   This just registers the service worker so phones can add the site to the home screen with the Rate Buddies icon
   (manifest.webmanifest + apple-touch-icon.png provide the icon and the full-screen app look). */
(function () {
  "use strict";
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
