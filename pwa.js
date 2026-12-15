/* Rate Buddies: installable web app (PWA). Registers the service worker, shows a one-time, non-pushy
   "Install" card on phones and tablets, and adds a permanent "Install App" link. */
(function () {
  "use strict";
  var KEY = "rb_install_pref";
  var deferred = null;

  function standalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  }
  function ua() { return navigator.userAgent || ""; }
  function isIOS() { return /iPad|iPhone|iPod/.test(ua()) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function isAndroid() { return /Android/i.test(ua()); }
  /* Only touch phones and tablets get the install card; desktop browsers keep their own install button. */
  function eligible() {
    var touch = (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) || navigator.maxTouchPoints > 0;
    return touch && (isIOS() || isAndroid());
  }
  function pref() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function setPref(o) { try { var p = pref(); for (var k in o) p[k] = o[k]; localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function busyRoute() { return /^#(join|signin|forgot|reset|subscription|billing)/.test(location.hash || ""); }

  /* Service worker: needs https (or localhost). */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener("appinstalled", function () { setPref({ installed: true }); close(); deferred = null; });

  var ICON_SHARE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"/><path d="m8 7 4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  var ICON_PLUS = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';
  var ICON_MENU = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';

  function steps() {
    if (isIOS()) {
      return '<ol class="inst-steps"><li><span class="inst-ico">' + ICON_SHARE + '</span><span>Tap the <b>Share</b> button in Safari (the square with an arrow, at the bottom or top of the screen).</span></li>' +
        '<li><span class="inst-ico">' + ICON_PLUS + '</span><span>Scroll down and tap <b>Add to Home Screen</b>.</span></li>' +
        '<li><span class="inst-ico">&#10003;</span><span>Tap <b>Add</b>. Rate Buddies now opens like an app from your home screen.</span></li></ol>';
    }
    return '<ol class="inst-steps"><li><span class="inst-ico">' + ICON_MENU + '</span><span>Tap the <b>menu</b> (three dots) in Chrome.</span></li>' +
      '<li><span class="inst-ico">' + ICON_PLUS + '</span><span>Tap <b>Install app</b> or <b>Add to Home screen</b>.</span></li>' +
      '<li><span class="inst-ico">&#10003;</span><span>Tap <b>Install</b>. Rate Buddies opens in its own window.</span></li></ol>';
  }

  function close() { var el = document.getElementById("rbInstall"); if (el) el.remove(); }

  function open(manual) {
    if (standalone() || document.getElementById("rbInstall")) return;
    var useNative = !!deferred && !isIOS();
    var el = document.createElement("div");
    el.id = "rbInstall"; el.className = "inst-wrap"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Install Rate Buddies");
    el.innerHTML = '<div class="inst-card"><div class="inst-head"><img src="icon-192.png" alt="" width="48" height="48"><div><h2>Install Rate Buddies on Your Device</h2><p>Add our app to your home screen for faster access and a better experience. No App Store download required.</p></div></div>' +
      (useNative ? "" : '<div class="inst-how">' + steps() + "</div>") +
      '<div class="inst-btns">' + (useNative ? '<button type="button" class="btn btn-primary btn-sm" data-i="install">Install App</button>' : '<button type="button" class="btn btn-primary btn-sm" data-i="later">Got it</button>') +
      (manual ? '<button type="button" class="btn btn-ghost btn-sm" data-i="close">Close</button>' : '<button type="button" class="btn btn-ghost btn-sm" data-i="later">Maybe Later</button><button type="button" class="btn btn-ghost btn-sm" data-i="never">Don’t Show Again</button>') + "</div></div>";
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-i]"); if (!b) return;
      var a = b.getAttribute("data-i");
      if (a === "install" && deferred) { deferred.prompt(); deferred.userChoice.then(function (c) { if (c && c.outcome === "accepted") setPref({ installed: true }); else if (!manual) setPref({ until: Date.now() + 7 * 864e5 }); deferred = null; close(); }); return; }
      if (a === "later") { if (!manual) setPref({ until: Date.now() + 7 * 864e5 }); close(); }
      else if (a === "never") { setPref({ never: true }); close(); }
      else close();
    });
    document.body.appendChild(el);
  }

  function auto() {
    if (standalone() || !eligible()) return;
    var p = pref(); if (p.installed || p.never || (p.until && p.until > Date.now())) return;
    if (busyRoute()) return;
    var f = document.activeElement; if (f && /INPUT|TEXTAREA|SELECT/.test(f.tagName)) return;
    open(false);
  }
  setTimeout(auto, 6000);

  /* Permanent "Install App" link (account menu, footer). */
  function addLinks() {
    if (standalone() || !eligible()) return;
    [".acct-nav", ".nav-acct"].forEach(function (sel) {
      var host = document.querySelector(sel); if (!host || host.querySelector(".inst-link")) return;
      var a = document.createElement("a"); a.href = "#"; a.className = "inst-link"; a.textContent = "Install App";
      a.addEventListener("click", function (e) { e.preventDefault(); open(true); });
      host.appendChild(a);
    });
    var ft = document.querySelector("footer"); if (ft && !ft.querySelector(".inst-link")) {
      var b = document.createElement("button"); b.type = "button"; b.className = "inst-link inst-foot"; b.textContent = "Install App";
      b.addEventListener("click", function () { open(true); }); ft.appendChild(b);
    }
  }
  new MutationObserver(addLinks).observe(document.documentElement, { childList: true, subtree: true });
  window.RBPWA = { open: function () { open(true); }, standalone: standalone, eligible: eligible };
})();
