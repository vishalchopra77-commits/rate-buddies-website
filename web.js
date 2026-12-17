/* Rate Buddies v2.2.2-b23-web-r8 — desktop website (test site, fictional demo data only).
   Phase 1: Google Review swaps. Phase 2 Facebook vouches are parked behind PHASE2.
   No live Facebook sign-in, payments, push or AI. Nothing is sent anywhere. */
(function () {
  "use strict";
  var VERSION = "v2.2.2-b23-web-r11";
  var BUILD = "Version 2.2.2-b23-web-r8 test (build 23)";
  var KEY = "rb_web_test_v23";
  /* Phase 2 = Facebook vouches and related features. Parked, not deleted. Set true to show them again. */
  var PHASE2 = false;
  window.RB_PHASE2 = PHASE2;
  var PHASE2_SCREENS = ["recommendations", "rec-compose", "fb-recommend", "promo-queue", "badges", "rec-alerts", "rec-alert", "recommend-request", "fb-recommend-open", "my-vouches", "leave-vouch", "vouch-received", "badges-how"];
  function isPhase2Route(r) {
    r = String(r || "").split("/")[0];
    return PHASE2_SCREENS.indexOf(r) >= 0;
  }
  function visibleNotifs() {
    if (PHASE2) return S.notifs;
    return S.notifs.filter(function (n) {
      if (isPhase2Route(n.go)) return false;
      if (/facebook recommendation/i.test(n.t || "")) return false;
      return true;
    });
  }
  function fbLine(m) {
    if (!PHASE2) return "";
    return '<div class="fb-line">' + m.fb + " Facebook recommendations</div>";
  }

  /* ---------- demo data (fictional) ---------- */
  var REGIONS_DEMO = ["Hills", "North", "South", "East", "Central / CBD", "Fremantle", "Joondalup", "Rockingham", "Armadale", "Kwinana"];
  /* Directory filter chips: in the live site these come from the member's own areas and the other areas under the same heading (for example all of Perth Metro) */
  function dirRegionList() {
    if (!LIVE() || !window.RBLOC) return REGIONS_DEMO;
    var seen = {}, out = [];
    function add(l) { if (l && !seen[l]) { seen[l] = 1; out.push(l); } }
    ((S.loc && S.loc.regions) || []).forEach(function (id) { var rid = RBLOC.resolve(id); if (!rid) return; add(RBLOC.label(rid)); RBLOC.siblings(rid).forEach(function (a) { add(RBLOC.label(a.id)); }); });
    (S.myRegions || []).forEach(add);
    return out.sort(function (x, y) { return x.localeCompare(y); });
  }
  var REGIONS = REGIONS_DEMO;
  var M = [
    { id: "amelia", name: "Amelia Grant", trade: "Plumber", biz: "Grant Plumbing", rating: 4.8, reviews: 19, fb: 5, regions: ["Hills"], img: "img/illust-avatar-amelia-grant.jpg", joined: 3,
      bio: "Perth Hills plumber. Emergency call-outs and bathroom work." },
    { id: "liam", name: "Liam Patel", trade: "Plumber", biz: "Patel Plumbing Co", rating: 4.6, reviews: 9, fb: 2, regions: ["North"], img: "img/illust-avatar-liam-patel.jpg", joined: 8,
      bio: "Hot water systems, blocked drains and renovations in the northern suburbs." },
    { id: "jamie", name: "Jamie Hale", trade: "Pest Control", biz: "Hale Pest Control", rating: 4.9, reviews: 28, fb: 8, regions: ["Hills", "North"], img: "img/illust-avatar-jamie-hale.jpg", joined: 12,
      bio: "General pests, termites and rodent control across the Hills and North." },
    { id: "mei", name: "Mei Chen", trade: "Landscaper", biz: "West Coast Gardens", rating: 5.0, reviews: 14, fb: 6, regions: ["Hills", "East"], img: "img/illust-avatar-mei-chen.jpg", joined: 1,
      bio: "Native gardens, reticulation and tidy-ups for busy households." },
    { id: "luca", name: "Luca Moretti", trade: "Tiler", biz: "Moretti Tiling", rating: 4.7, reviews: 11, fb: 3, regions: ["North"], img: "img/illust-avatar-luca-moretti.jpg", joined: 6,
      bio: "Bathrooms, splashbacks and outdoor tiling." },
    { id: "tom", name: "Tom Reeves", trade: "Fencer", biz: "Reeves Fencing", rating: 4.5, reviews: 7, fb: 2, regions: ["Hills", "Armadale"], img: "img/illust-avatar-tom-reeves.jpg", joined: 9,
      bio: "Colorbond, timber and pool fencing, plus side gates." },
    { id: "priya", name: "Priya Sharma", trade: "Electrician", biz: "Sharma Electrical", rating: 4.9, reviews: 22, fb: 7, regions: ["North", "Joondalup"], img: "", joined: 15,
      bio: "Switchboards, lighting and safety inspections." },
    { id: "grace", name: "Grace Okafor", trade: "Cleaner", biz: "Sparkle Clean Co", rating: 4.9, reviews: 31, fb: 9, regions: ["Hills", "East"], img: "", joined: 20,
      bio: "End-of-lease and regular home cleans." },
    { id: "omar", name: "Omar Haddad", trade: "Handyman", biz: "Fix-It Omar", rating: 4.7, reviews: 15, fb: 3, regions: ["Hills", "South"], img: "", joined: 5,
      bio: "Small jobs, flat-pack assembly and repairs." },
    { id: "sofia", name: "Sofia Rossi", trade: "Painter", biz: "Rossi Painting", rating: 4.8, reviews: 12, fb: 4, regions: ["North", "Central / CBD"], img: "", joined: 11,
      bio: "Interior and exterior painting, feature walls." },
    { id: "ben", name: "Ben Walsh", trade: "Electrician", biz: "Brightline Electrical", rating: 4.4, reviews: 6, fb: 1, regions: ["South", "Fremantle"], img: "", joined: 2,
      bio: "Lighting upgrades, power points and ceiling fans." },
    { id: "noah", name: "Noah Kim", trade: "Roofer", biz: "Summit Roofing", rating: 4.6, reviews: 10, fb: 2, regions: ["Rockingham", "Kwinana"], img: "", joined: 14,
      bio: "Roof restorations, gutters and leak repairs." }
  ];
  var ME = { name: "Vishal Chopra", first: "Vishal", trade: "Pest Control", biz: "Ecofriendly Pest Control", initials: "VC" };
  var TRADES = M.map(function (m) { return m.trade; }).filter(function (t, i, a) { return a.indexOf(t) === i; }).sort();

  function byId(id) { for (var i = 0; i < M.length; i++) if (M[i].id === id) return M[i]; return null; }
  function first(m) { return m.name.split(" ")[0]; }

  var DEFAULT = {
    signedIn: false,
    myRegions: ["Hills", "North"],
    friends: { jamie: "friends" },
    settings: { newMembers: true, recAlerts: true, available: true, emailDigest: false, bigText: false },
    profile: { bio: "Family-run pest control covering the Hills and northern suburbs. Termites, general pests and pre-purchase inspections.", phone: "0400 000 000 (demo)", trade: "Pest Control" },
    received: [
      { from: "amelia", stars: 5, text: "Vishal sorted a termite inspection quickly and explained everything clearly.", when: "2 days ago" },
      { from: "mei", stars: 5, text: "On time, tidy and fair price for a general pest treatment.", when: "Last week" }
    ],
    deliv: [
      { id: "dv1", dir: "in", who: "luca", status: "submitted", url: "", text: "Vishal did a great job on our termite inspection. Turned up on time, explained everything and left the place spotless.", rev: 0, thread: [{ by: "them", kind: "submitted", note: "", att: [], w: "Today" }] },
      { id: "dv2", dir: "out", who: "tom", status: "revision", url: "", text: "Tom did a fine job on the side gate.", rev: 1, thread: [{ by: "me", kind: "submitted", note: "", att: [], w: "Yesterday" }, { by: "them", kind: "changes", note: "Could you mention what work was done (the side gate) and add a photo of the finished gate?", att: [], w: "Today" }] }
    ],
    requests: [
      { id: "rq1", from: "luca", text: "Luca would like a Google Business Review for the bathroom tiling he did for you.", status: "open" },
      { id: "rq2", from: "grace", text: "Grace asked for a Google Business Review after her end-of-lease clean.", status: "open" }
    ],
    pending: [
      { id: "pd1", to: "tom", text: "Asked Tom for a Google Business Review for the side-gate pest check.", status: "waiting", when: "3 days ago" }
    ],
    recs: [
      { id: "r1", kind: "fb", title: "Plumber · Hills", text: "Can anyone recommend a plumber in Mundaring this week? Leaking pipe under the kitchen sink.", meta: "Hills tradies group · Today 8:14 am · Shared by a member", region: "Hills", member: "amelia", mine: false },
      { id: "r2", kind: "member", title: "Jamie Hale is looking for a tiler", text: "Need a bathroom tiler in North this month. Happy to swap a Google Business Review.", meta: "Member request · Yesterday", region: "North", member: "jamie", mine: false },
      { id: "r3", kind: "new", title: "New member in your region", text: "Mei Chen, landscaper, just joined in Hills and East. Say hi and add her on Facebook.", meta: "New member alert · 2 days ago", region: "Hills", member: "mei", mine: false },
      { id: "r4", kind: "member", title: "Fencer · Armadale", text: "Looking for a fencer to quote a side gate this fortnight.", meta: "Member request · 3 days ago", region: "Armadale", member: "tom", mine: false }
    ],
    promo: [
      { id: "p1", member: "grace", text: "Grace Okafor (Sparkle Clean Co) — end-of-lease cleans in the Hills and East. 31 Google Reviews.", shared: false },
      { id: "p2", member: "priya", text: "Priya Sharma (Sharma Electrical) — switchboards and safety inspections in North and Joondalup.", shared: false }
    ],
    vouchesGot: [
      { from: "jamie", text: "Reliable and honest. Happy to vouch for Vishal." },
      { from: "amelia", text: "Turned up when he said he would." },
      { from: "omar", text: "Great to work alongside on a Hills job." }
    ],
    vouchesGave: [],
    threads: {
      jamie: [{ me: false, t: "Hey Vishal, thanks for the referral last week!", w: "Mon" }, { me: true, t: "No worries Jamie, happy to help.", w: "Mon" }],
      amelia: [{ me: false, t: "Could you leave a Google Business Review for the Mundaring job when you get a sec?", w: "Yesterday" }],
      group: [{ me: false, who: "Mei", t: "Anyone free for a reticulation job in Kalamunda Friday?", w: "9:02 am" }]
    },
    notifs: [
      { id: "n1", t: "Mei Chen joined in Hills and East", go: "member/mei", read: false, w: "2 days ago" },
      { id: "n2", t: "Luca asked you for a Google Business Review", go: "incoming-swap", read: false, w: "Yesterday" },
      { id: "n3", t: "New Facebook recommendation request: Plumber · Hills", go: "recommendations", read: false, w: "Today" },
      { id: "n4", t: "Amelia left you a Google Review", go: "reviews", read: true, w: "2 days ago" }
    ],
    features: [
      { id: "f1", t: "Calendar sync for jobs", d: "See member jobs in Google Calendar.", votes: 14, mine: false },
      { id: "f2", t: "Quote templates", d: "Reusable quote text for common jobs.", votes: 9, mine: false },
      { id: "f3", t: "Region heat map", d: "See where requests come from.", votes: 6, mine: false }
    ],
    ai: [{ me: false, t: "Hi " + ME.first + ", I can help you write a Google Review request, a Facebook recommendation or a profile bio. These are sample replies in this test site." }],
    ideas: []
  };

  var S = load();
  function LIVE() { return !!(window.RBL && RBL.live); }
  if (LIVE()) { S = clone(DEFAULT); S.signedIn = false; S.me = null; M.length = 0; S.received = []; S.requests = []; S.pending = []; S.deliv = []; S.vouchesGot = []; S.vouchesGave = []; S.promo = []; S.recs = []; S.notifs = []; S.threads = {}; S.friends = {}; S.myRegions = []; S.given = 0; S.pins = []; }
  if (S.me) Object.assign(ME, S.me);
  if (!S.deliv) S.deliv = LIVE() ? [] : clone(DEFAULT.deliv);
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw); return merge(clone(DEFAULT), o); } } catch (e) {}
    return clone(DEFAULT);
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function merge(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function initials(n) { return n.split(" ").map(function (p) { return p[0]; }).join("").slice(0, 2).toUpperCase(); }
  function myPhoto(kind) { return (S.profile && S.profile[kind]) || ""; }
  function meAv(cls) { var u = myPhoto("avatar"); return '<span class="' + cls + '">' + (u ? '<img src="' + esc(u) + '" alt="Your profile picture">' : esc(ME.initials)) + "</span>"; }
  function resizeImage(file, w, h, cb) {
    if (!file || !/^image\//.test(file.type)) { toast("Please choose a picture (JPG or PNG)."); return; }
    if (file.size > 12 * 1024 * 1024) { toast("That picture is too large. Choose one under 12 MB."); return; }
    var fr = new FileReader();
    fr.onerror = function () { toast("Could not read that picture."); };
    fr.onload = function () {
      var im = new Image();
      im.onerror = function () { toast("Could not open that picture."); };
      im.onload = function () {
        var c = document.createElement("canvas"); c.width = w; c.height = h; var x = c.getContext("2d");
        var sc = Math.max(w / im.width, h / im.height), dw = im.width * sc, dh = im.height * sc;
        x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
        c.toBlob(function (blob) { cb(blob, c.toDataURL("image/jpeg", 0.82)); }, "image/jpeg", 0.82);
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  function setPhoto(kind, file) {
    var dim = kind === "avatar" ? [480, 480] : [1200, 600];
    resizeImage(file, dim[0], dim[1], function (blob, dataUrl) {
      if (LIVE()) { RBL.savePhoto(kind, blob).then(function (ok) { if (ok) { toast((kind === "avatar" ? "Profile picture" : "Cover photo") + " updated."); rerender(); } }); return; }
      S.profile[kind] = dataUrl; save(); toast((kind === "avatar" ? "Profile picture" : "Cover photo") + " updated."); rerender();
    });
  }
  function photosCard() {
    var a = myPhoto("avatar"), c = myPhoto("cover");
    var blk = function (kind, title, hint, has, prev) {
      return '<div class="ph-row"><div class="ph-prev ph-' + kind + '">' + prev + '</div><div class="ph-t"><strong>' + title + "</strong><small>" + hint + '</small><div class="ph-btns"><button type="button" class="btn btn-primary btn-sm" data-act="photo-pick" data-v="' + kind + '">' + (has ? "Change picture" : "Upload picture") + "</button>" + (has ? '<button type="button" class="btn btn-ghost btn-sm" data-act="photo-remove" data-v="' + kind + '">Remove</button>' : "") + '</div><input type="file" accept="image/*" id="ph_' + kind + '" hidden></div></div>';
    };
    return '<div class="card ph-card"><h2 style="margin:0 0 4px;font-size:18px">Your pictures</h2><p class="muted" style="margin:0 0 16px">Two separate pictures. Change either one on its own.</p>' +
      blk("avatar", "Profile picture", "The small square next to your name. Square works best.", !!a, a ? '<img src="' + esc(a) + '" alt="Your profile picture">' : '<span>' + esc(ME.initials) + "</span>") +
      blk("cover", "Cover photo", "The big picture at the top of your profile. Wide works best.", !!c, c ? '<img src="' + esc(c) + '" alt="Your cover photo">' : "<span>No cover photo yet</span>") + "</div>";
  }
  function av(m, cls) {
    cls = cls || "av";
    if (!m) return '<span class="' + cls + '">' + esc(ME.initials) + '</span>';
    if (m.img) return '<span class="' + cls + '"><img src="' + m.img + '" alt="Illustrated fictional avatar of ' + esc(m.name) + '"></span>';
    return '<span class="' + cls + ' av-txt" aria-label="' + esc(m.name) + ' (fictional)">' + initials(m.name) + "</span>";
  }
  function short(t) { return t.length > 46 ? t.slice(0, t.lastIndexOf(" ", 44)) + "…" : t; }
  function stars(m) { return (m.rating ? m.rating.toFixed(1) + " · " : "") + m.reviews + " Google Review" + (m.reviews === 1 ? "" : "s"); }
  function gstars(m) {
    if (!m.rating) return '<div class="gr gr-none">' + m.reviews + " Google Review" + (m.reviews === 1 ? "" : "s") + "</div>";
    var pct = Math.max(0, Math.min(100, Math.round(m.rating / 5 * 100)));
    return '<div class="gr" aria-label="Rated ' + m.rating.toFixed(1) + ' out of 5 from ' + m.reviews + ' Google Reviews"><b>' + m.rating.toFixed(1) + '</b><span class="gr-stars" style="--p:' + pct + '%" aria-hidden="true">\u2605\u2605\u2605\u2605\u2605</span><span class="gr-n">(' + m.reviews + ")</span></div>";
  }
  function locPill(m) { var st = String(m.state || "WA").toUpperCase(), c = m.country || "Australia"; return '<span class="pill pill-loc"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>' + esc(c) + " (" + esc(st) + ")</span>"; }
  function myLocPill() {
    var L = S.loc || {}, c = L.country || "Australia", st = L.state || "Western Australia", ab = st;
    try { auStates().forEach(function (x) { if (x.name === st || String(x.abbrev).toLowerCase() === String(st).toLowerCase()) ab = x.abbrev; }); } catch (e) {}
    if (ab.length > 3) ab = ab.split(" ").map(function (w) { return w[0]; }).join("");
    return locPill({ country: c, state: ab });
  }
  function pills(arr) { return arr.map(function (r) { return '<span class="pill">' + esc(r) + "</span>"; }).join(""); }
  function mock() { return '<span class="mock">Fictional data</span>'; }
  function pageHero(title, sub, img) {
    return '<div class="ph"><div class="wrap"><h1>' + esc(title) + "</h1><p>" + esc(sub) + "</p></div></div>";
  }
  function crumb(parts) { return '<div class="crumb">' + parts.map(function (p) { return p[1] ? '<a href="#' + p[1] + '">' + esc(p[0]) + "</a>" : esc(p[0]); }).join(" / ") + "</div>"; }

  var toastTimer;
  function confetti() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var box = document.createElement("div"); box.className = "sl-confetti"; box.setAttribute("aria-hidden", "true");
    var cols = ["#3B82F6", "#FBBF24", "#22C55E", "#A855F7"];
    for (var i = 0; i < 48; i++) { var p = document.createElement("i"); p.style.left = (Math.random() * 100) + "%"; p.style.background = cols[i % 4]; p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px"); p.style.animationDelay = (Math.random() * 0.3) + "s"; box.appendChild(p); }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 2200);
  }
  window.RBConfetti = confetti;
  function starSvg() { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.2 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>'; }
  function progressCard(today, cap, given) {
    var pct = Math.round(today * 100 / cap), done = today >= cap, left = cap - today, steps = "";
    var chk = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l5 5L19 7"/></svg>';
    for (var i = 0; i < cap; i++) steps += '<li class="gs' + (i < today ? " on" : "") + '"><span class="gs-dot">' + (i < today ? chk : (i + 1)) + '</span><span>Review ' + (i + 1) + '</span></li>';
    var C = 2 * Math.PI * 44, off = C - (C * pct / 100);
    var title = done ? "Daily goal reached" : "Daily review goal";
    var msg = done ? "All " + cap + " Google Reviews are in for today. Nice work." : today ? left + " more review" + (left === 1 ? "" : "s") + " to reach today\u2019s goal." : "Ask a buddy for your first review today.";
    return '<section class="dash-card dash-goal' + (done ? " done" : "") + '"><div class="goal-ring" role="progressbar" aria-valuemin="0" aria-valuemax="' + cap + '" aria-valuenow="' + today + '" aria-label="Reviews received today">' +
      '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="gr-track"/><circle cx="50" cy="50" r="44" class="gr-bar" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 50 50)"/></svg>' +
      '<div class="gr-t"><b>' + today + '</b><span>of ' + cap + '</span></div></div>' +
      '<div class="goal-body"><p class="goal-eyebrow">Today &middot; <a href="#report/received">Full report</a></p><h2 class="goal-h">' + title + '</h2><p class="goal-msg">' + msg + '</p><ul class="goal-steps">' + steps + '</ul></div>' +
      '<div class="goal-side"><a class="goal-stat" href="#report/given"><b>' + given + '</b><span>Google Review' + (given === 1 ? "" : "s") + ' given</span></a>' + (done ? "" : '<a class="btn btn-primary" href="#directory">Find a buddy</a>') + "</div></section>";
  }
  function toast(msg) {
    var old = document.querySelector(".toast"); if (old) old.remove();
    var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.remove(); }, 3200);
  }
  var modalCb = null;
  function modal(title, bodyHtml, buttons, cb) {
    modalCb = cb || null;
    var b = (buttons || [["OK", "primary", "close"]]).map(function (x) {
      return '<button type="button" class="btn btn-' + (x[1] === "primary" ? "primary" : x[1] === "fb" ? "fb" : "ghost") + '" data-act="modal" data-v="' + esc(x[2]) + '">' + esc(x[0]) + "</button>";
    }).join("");
    document.getElementById("layer").innerHTML = '<div class="modal-bg" data-act="modal-bg"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mdlT"><h2 id="mdlT">' + esc(title) + "</h2>" + bodyHtml + '<div class="actions">' + b + "</div></div></div>";
    var f = document.querySelector(".modal input, .modal textarea, .modal select, .modal .btn"); if (f) f.focus();
  }
  function closeModal() { document.getElementById("layer").innerHTML = ""; modalCb = null; }
  function copy(text, label) {
    var done = function () { toast((label || "Copied") + " — paste it wherever you need it."); };
    try { if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, done); return; } } catch (e) {}
    var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {} ta.remove(); done();
  }
  function signinPrompt(what) {
    return '<div class="view-wrap"><div class="card prompt-card"><h2 style="margin:0 0 8px">Sign in to see ' + esc(what) + '</h2>' + (LIVE() ? '<p class="muted" style="margin:0 0 4px">Sign in with your Rate Buddies account, or start your 7-day free trial.</p><div class="actions"><a class="btn btn-primary" href="#signin">Sign in</a><a class="btn btn-ghost" href="#join">Sign up</a></div>' : '<p class="muted" style="margin:0 0 4px">This test site uses a fictional demo account. Live Facebook sign-in is not switched on.</p><div class="actions"><a class="btn btn-fb" href="#signin">Sign in with Facebook</a><button type="button" class="btn btn-primary" data-act="demo-signin">Continue with the demo</button></div>') + '</div></div>';
  }

  /* ---------- nav + footer ---------- */
  var NAVS = [["home", "Home"], ["directory", "Find a Buddie"], ["reviews", "Google Reviews"], ["recommendations", "Recommendations"], ["badges", "Badges"], ["inbox", "Inbox"], ["notifications", "Notifications"]];
  function navSection(r) {
    if (r === "member" || r === "directory") return "directory";
    if (r === "reviews" || r === "incoming-swap" || r === "pending" || r === "deliver" || r === "report") return "reviews";
    if (r === "recommendations" || r === "rec-compose" || r === "fb-recommend" || r === "promo-queue") return "recommendations";
    if (r === "badges") return "badges";
    if (r === "messages" || r === "inbox") return "inbox";
    if (r === "notifications") return "notifications";
    if (r === "home") return "home";
    return "";
  }
  /* one left menu: every account page is nested in the sidebar (no second menu inside the page) */
  function acctNavHtml(cur, ico, lk) {
    var skip = { reviews: 1, messages: 1 };
    var top = [["account", "My Profile"], ["ai-connect", "Connect your AI"], ["subscription", "Plan and Billing"], ["settings", "Settings"]];
    var subOf = { account: [["edit-profile", "Edit profile"], ["my-regions", "My regions"]] };
    var html = '<div class="side-grp">Account</div><nav class="nav-links nav-acct" aria-label="Account">';
    top.forEach(function (n) {
      var kids = subOf[n[0]] || [], open = cur === n[0] || kids.some(function (k) { return k[0] === cur; });
      html += lk(n, cur === n[0]);
      if (kids.length && open) html += kids.map(function (k) { return '<a class="nav-sub' + (cur === k[0] ? " on" : "") + '" href="#' + k[0] + '"' + (cur === k[0] ? ' aria-current="page"' : "") + "><span>" + k[1] + "</span></a>"; }).join("");
    });
    html += "</nav>";
    var shown = { notifications: 1 }; top.forEach(function (n) { shown[n[0]] = 1; }); subOf.account.forEach(function (k) { shown[k[0]] = 1; });
    ACCT.forEach(function (g) {
      if (g[0] === "You") return;
      var items = (PHASE2 ? g[1] : g[1].filter(function (l) { return !isPhase2Route(l[0]); })).filter(function (l) { return !skip[l[0]] && !shown[l[0]]; });
      if (!items.length) return;
      html += '<div class="side-grp">' + g[0] + '</div><nav class="nav-links nav-more" aria-label="' + g[0] + '">' + items.map(function (l) { return '<a class="nav-sub nav-sub0' + (cur === l[0] ? " on" : "") + '" href="#' + l[0] + '"' + (cur === l[0] ? ' aria-current="page"' : "") + "><span>" + l[1] + "</span></a>"; }).join("") + "</nav>";
    });
    return html;
  }
  function renderNav(r) {
    var on = navSection(r);
    var unread = visibleNotifs().filter(function (n) { return !n.read; }).length;
    var end = S.signedIn
      ? '<a class="btn btn-ghost btn-sm" href="#notifications" aria-label="Notifications, ' + unread + ' unread">Alerts' + (unread ? " · " + unread : "") + '</a><a class="who" href="#account">' + meAv("av") + ' ' + esc(ME.first) + '</a><button type="button" class="btn btn-ghost btn-sm" data-act="signout">Sign out</button>'
      : '<a class="btn btn-ghost" href="#signin">Sign in</a><a class="btn btn-primary" href="#join">Sign up</a>';
    var mid = "";
    var authR = !S.signedIn && (r === "join" || r === "signin");
    if (!authR && (S.signedIn || r !== "home")) {
      var items = NAVS.filter(function (n) { return PHASE2 || (n[0] !== "recommendations" && n[0] !== "badges"); });
      mid = '<nav class="nav-links" aria-label="Primary">' +
        items.map(function (n) { return '<a href="#' + n[0] + '"' + (on === n[0] ? ' class="on" aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
        "</nav>";
    }
    if (!S.signedIn) mid = '<nav class="home-links" aria-label="Page sections"><a href="#home" data-scroll="video">Video</a><a href="#home" data-scroll="how">How it works</a><a href="#home" data-scroll="why">Why join</a><a href="#waitlist">Join the waitlist</a></nav>';
    var navEl = document.getElementById("nav");
    var side = S.signedIn && !authR;
    document.body.classList.toggle("has-side", !!side);
    navEl.className = "nav" + (!S.signedIn ? " nav-home" : "");
    if (side) {
      var IC = {
        home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
        directory: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
        reviews: '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.2 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/>',
        recommendations: '<path d="M3 11v2a2 2 0 0 0 2 2h2l5 4V5L7 9H5a2 2 0 0 0-2 2zM16 8a5 5 0 0 1 0 8"/>',
        badges: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14.5L7 22l5-3 5 3-1.5-7.5"/>',
        messages: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        "ai-connect": '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
        notifications: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
        account: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
        subscription: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
        settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
      };
      var ico = function (k) { return '<svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[k] || IC.home) + "</svg>"; };
      var acct = [["account", "My Profile"], ["subscription", "Plan and Billing"], ["settings", "Settings"]];
      var main = NAVS.filter(function (n) { return PHASE2 || (n[0] !== "recommendations" && n[0] !== "badges"); });
      var cur = r;
      var ibN = 0, ntN = 0; try { if (S.signedIn) { ibN = ibCounts(ibItems()).act; ntN = visibleNotifs().filter(function (n) { return !n.read; }).length; } } catch (e) {}
      var lk = function (n, isOn) { return '<a href="#' + n[0] + '"' + (isOn ? ' class="on" aria-current="page"' : "") + ">" + ico(n[0]) + "<span>" + n[1] + "</span>" + (n[0] === "inbox" && ibN ? '<i class="nav-count">' + ibN + "</i>" : "") + (n[0] === "notifications" && ntN ? '<i class="nav-count">' + ntN + "</i>" : "") + "</a>"; };
      navEl.innerHTML = '<div class="nav-inner"><a class="brand" href="#home"><img src="logo-192.png" alt=""> Rate Buddies</a>' +
        '<div class="side-grp">Menu</div><nav class="nav-links" aria-label="Primary">' + main.map(function (n) { return lk(n, on === n[0]); }).join("") + "</nav>" +
        acctNavHtml(cur, ico, lk) +
        '<div class="nav-end"><a class="side-user" href="#account">' + meAv("av") + '<span class="side-user-t"><b>' + esc(ME.first) + '</b><small>' + esc(ME.biz || "Member") + '</small></span></a>' + (unread ? '<a class="side-alert" href="#notifications">' + unread + ' new alert' + (unread === 1 ? "" : "s") + '</a>' : "") + '<button type="button" class="side-out" data-act="signout">Sign out</button></div></div>';
      /* phone app shell (matches the mobile app): top bar + bottom tab bar, shown under 992px by CSS */
      var tt = (NAVS.filter(function (n) { return n[0] === on; })[0] || acct.filter(function (n) { return n[0] === cur; })[0] || ["", "Home"])[1];
      if (cur !== "home" && tt === "Home") { var fl = ""; ACCT.forEach(function (g) { g[1].forEach(function (l) { if (l[0] === cur) fl = l[1]; }); }); tt = fl || (/^member/.test(cur) ? "Member" : /^report/.test(cur) ? "Report" : tt); }
      var ucat = 0; try { Object.keys(S.threads).forEach(function (k) { var t = S.threads[k], l = t[t.length - 1]; if (l && !l.me) ucat++; }); } catch (e) {}
      var bdg = function (n) { return n ? '<i class="ab">' + n + "</i>" : ""; };
      navEl.insertAdjacentHTML("afterbegin", '<div class="app-top"><a class="app-logo" href="#home"><img src="logo-192.png" alt="Rate Buddies"></a><b class="app-title">' + esc(tt === "Find a Buddie" ? "Members" : tt === "Google Reviews" ? "Reviews" : tt) + '</b><a class="app-ic" href="#messages" data-pop="msg" aria-label="Messages">' + ico("messages") + bdg(ucat) + '</a><a class="app-ic" href="#notifications" data-pop="ntf" aria-label="Notifications">' + ico("notifications") + bdg(unread) + "</a></div>");
      var tabs = [["home", "Home", "home"], ["directory", "Members", "directory"], ["reviews", "Reviews", "reviews"], ["inbox", "Inbox", "messages"], ["account", "Me", "account"]];
      var tb = document.getElementById("apptabs");
      if (!tb) { tb = document.createElement("nav"); tb.id = "apptabs"; tb.setAttribute("aria-label", "App tabs"); document.body.appendChild(tb); }
      tb.innerHTML = tabs.map(function (t) { var a = (t[0] === on) || (t[0] === cur); return '<a href="#' + t[0] + '"' + (a ? ' class="on" aria-current="page"' : "") + ">" + ico(t[2]) + "<span>" + t[1] + "</span>" + (t[0] === "inbox" && ibN ? '<i class="nav-count">' + ibN + "</i>" : "") + "</a>"; }).join("");
      return;
    }
    var tb0 = document.getElementById("apptabs"); if (tb0) tb0.remove();
    navEl.innerHTML = '<div class="nav-inner"><a class="brand" href="#home"><img src="logo-192.png" alt=""> Rate Buddies</a>' + mid + '<div class="nav-end">' + end + "</div></div>";
  }
  function renderFoot(r) {
    r = r || (parse().r);
    var foot = document.getElementById("foot");
    if (!S.signedIn && (r === "home" || r === "join" || r === "signin")) {
      foot.className = "foot foot-home";
      foot.innerHTML = '<div class="hf"><div><a class="brand" href="#home"><img src="logo-192.png" alt=""> Rate Buddies</a><p>Find local buddies, refer business to each other, swap Google Reviews and boost your reputation.</p></div><div><h4>Get started</h4><ul><li><a href="#join">Sign up</a></li><li><a href="#signin">Sign in</a></li><li><a href="#waitlist">Join the waitlist</a></li></ul></div><div><h4>More</h4><ul>' + (LIVE() ? "" : '<li><a href="app.html?app=1">Phone version</a></li>') + '<li><a href="#home" data-scroll="how">How it works</a></li><li><a href="#privacy">Privacy</a></li><li><a href="#terms">Terms</a></li></ul></div></div><div class="hl"><div>' + (LIVE() ? "© Rate Buddies · Beta" : "Rate Buddies · " + VERSION + " · Desktop website · Test site · Fictional data · Not live") + '</div></div>';
      return;
    }
    foot.className = "foot";
    function ul(h, items) { return "<div><h3>" + h + "</h3><ul>" + items.map(function (i) { return '<li><a href="' + (i[1].indexOf(".html") > -1 ? i[1] : "#" + i[1]) + '">' + i[0] + "</a></li>"; }).join("") + "</ul></div>"; }
    var findWork = [["Find a Buddie", "directory"], ["Google Reviews", "reviews"], ["Recommendations", "recommendations"], ["Promo queue", "promo-queue"], ["Ask for a recommendation", "rec-compose"], ["Review swaps", "incoming-swap"]];
    var account = [["My profile", "account"], ["Edit profile", "edit-profile"], ["My regions", "my-regions"], ["Notifications", "notifications"], ["Settings", "settings"], ["Plan and billing", "subscription"], ["Badges and vouches", "badges"]];
    if (!PHASE2) {
      findWork = findWork.filter(function (i) { return ["recommendations", "promo-queue", "rec-compose"].indexOf(i[1]) === -1; });
      account = account.filter(function (i) { return i[1] !== "badges"; });
    }
    foot.innerHTML = '<div class="wrap"><div class="foot-grid">' +
      '<div><a class="brand" href="#home" style="color:#fff;margin:0 0 10px"><img src="logo-192.png" alt="" style="width:32px;height:32px;border-radius:9px"> Rate Buddies</a><p style="margin:0;opacity:.75;font-weight:650;font-size:13px;max-width:28ch">Find local buddies, refer business to each other, swap Google Reviews and boost your reputation.' + (LIVE() ? "" : " Test site with fictional demo data.") + '</p></div>' +
      ul("Find work", findWork) +
      (LIVE() && !S.signedIn ? "" : ul("Your account", account)) +
      (LIVE() && !S.signedIn ? "" : ul("Tools", [["AI assistant", "ai-assistant"], ["Review ideas", "review-ideas"], ["Feature board", "feature-board"], ["Messages", "messages"], ["Invite members", "invite"]])) +
      ul("Help", [["How it works", "how-it-works"], ["Tutorials", "tutorials"], ["FAQs", "faqs"], ["Support", "support"], ["Join the waitlist", "waitlist"], ["Privacy Policy", "privacy"], ["Terms of Use", "terms"]].concat(LIVE() ? [] : [["Phone version", "app.html?app=1"]])) +
      '</div><div class="legal">' + (LIVE() ? '<span>© Rate Buddies · Beta · Google Review swaps for local tradies</span><span>Illustrations are generated graphics.</span>' : '<span>Rate Buddies · ' + VERSION + ' · Test site · Fictional demo data · Not the live app</span><span>Computers (1024px and up) get this website; phones get the app layout. Illustrations are generated graphics.</span>') + '</div></div>';
  }

  function memberCardFeatured(m) {
    return '<a class="card feat-card tr" href="#member/' + m.id + '"><div class="who">' + av(m) + '<div class="who-t"><div class="nm">' + esc(m.name) + "</div>" + gstars(m) + '</div></div><div class="meta">' + esc(m.trade) + "</div>" + fbLine(m) + "<div>" + locPill(m) + pills(m.regions) + "</div></a>";
  }
  function pageHomeLegacy() {
    var feat = ["jamie", "amelia", "mei", "luca"].map(byId);
    var areaOpts = ["Hills", "North", "South", "East"].map(function (r) { return "<option value=\"" + r + "\">" + r + " · WA</option>"; }).join("") + '<option value="all">All my areas</option>';
    var tradeOpts = '<option value="">Any trade</option>' + TRADES.map(function (t) { return "<option" + (t === "Plumber" ? " selected" : "") + ">" + t + "</option>"; }).join("");
    return '<section class="hero"><div class="hero-bg" aria-hidden="true"><div class="hero-subjects" data-qa-subject="hero-buddies"></div></div><div class="wrap hero-grid"><div>' +
      '<p style="font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:12px;opacity:.7;margin:0 0 10px">Google Reviews · Perth · Australia</p>' +
      "<h1>Swap Google Business Reviews with Your Buddies</h1>" +
      '<form class="search" id="heroSearch"><div><label for="qTrade">Trade</label><select id="qTrade">' + tradeOpts + '</select></div><div><label for="qArea">Area</label><select id="qArea">' + areaOpts + '</select></div><button type="submit" class="btn btn-primary">Search tradies</button></form>' +
      '<div class="hero-meta"><div>46<span>Google Reviews this month</span></div><div>19<span>Google Review requests</span></div><div>12<span>Facebook recommendation requests</span></div><div>128<span>members in your areas</span></div></div></div>' +
      '<div class="hero-visual"><div class="g-card-back" data-qa-overlay="google-review-card-back" aria-hidden="true"></div><article class="g-card" data-qa-overlay="google-review-card"><div class="g-card-top"><span class="g-mark">G</span> Google Review ' + mock() + '</div><div class="stars-lg">★★★★★ 5.0</div><blockquote>“Amelia fixed a leak at short notice and left the place tidy. Would book again.”</blockquote><div class="g-who">Jamie Hale · Pest Control · Hills</div><div class="g-sub">A genuine Google Review for <a href="#member/amelia">Amelia Grant</a> · Today</div></article></div></div></section>' +
      '<section class="block"><div class="wrap"><h2>Google Reviews and Facebook recommendations</h2><p class="intro">Both pillars of Rate Buddies, side by side.</p><div class="pillars">' +
      '<div class="card pillar"><div class="pillar-photo"><img src="img/illust-panel-google-reviews.jpg" alt="Illustrated plumber working under a sink, fictional graphic"></div><div class="pillar-body"><div class="rstep">Google Reviews</div><h3>Genuine Google Reviews</h3><p>Write and request genuine Google Reviews for work that was really done, by real customers and tradies you know. Stars and Google Review counts show on every member profile card.</p><ul><li>46 Google Reviews left this month in your areas</li><li>19 Google Review requests waiting for a reply</li></ul><a class="btn btn-primary" href="#reviews">See Google Reviews</a></div></div>' +
      '<div class="card pillar"><div class="pillar-photo"><img src="img/illust-panel-facebook-recs.jpg" alt="Illustrated tradies talking beside a van, fictional graphic"></div><div class="pillar-body"><div class="rstep" style="color:var(--fb)">Facebook recommendations</div><h3>Requests from Facebook groups</h3><p>Pick up recommendation requests from Facebook groups you’re already in. When you know someone’s work, you can recommend them on Facebook.</p><ul><li>12 open Facebook recommendation requests nearby</li><li>We never post to Facebook unless you choose to</li></ul><a class="btn btn-fb" href="#recommendations">See recommendations</a></div></div></div></div></section>' +
      '<section class="block" style="padding-top:0"><div class="wrap"><h2>How it works</h2><p class="intro">The same tools as the Rate Buddies app, laid out as a website for desktop.</p><div class="cols-3">' + howSteps() + "</div></div></section>" +
      '<section class="block" style="padding-top:0"><div class="wrap"><h2>Browse by trade</h2><p class="intro">Jump into the directory by the work you do, or the work you need.</p><div class="trades">' +
      [["Plumber", "Plumbing", "illust-tile-plumbing.jpg", "Illustrated plumbing tools on a workbench"], ["Electrician", "Electrical", "illust-tile-electrical.jpg", "Illustrated electrical switchboard and screwdriver"], ["Landscaper", "Landscaping", "illust-tile-landscaping.jpg", "Illustrated garden at an Australian home"], ["Fencer", "Fencing", "illust-tile-fencing.jpg", "Illustrated timber fence"]].map(function (t) {
        return '<a class="trade-tile" href="#directory?trade=' + encodeURIComponent(t[0]) + '"><img src="img/' + t[2] + '" alt="' + t[3] + ', fictional graphic"><span>' + t[1] + "</span></a>";
      }).join("") + "</div></div></section>" +
      '<section class="block" style="padding-top:0"><div class="wrap"><h2>Featured tradies ' + mock() + '</h2><p class="intro">A preview of the directory. Sign in to message members and see everyone in your areas.</p><div class="cols-4">' + feat.map(memberCardFeatured).join("") + "</div></div></section>" +
      '<section class="block" style="padding-top:0"><div class="wrap"><h2>From members nearby ' + mock() + '</h2><p class="intro">Words from fictional demo members, used only on this test site.</p><div class="quotes">' +
      '<article class="card quote">' + av(byId("jamie"), "av") + '<div><p style="color:var(--text);font-size:15px">“Amelia left a genuine Google Review after a job we actually did together. That’s the kind of review I want on my profile.”</p><div class="g-who" style="margin-top:10px">Jamie Hale · Pest Control</div><div class="g-sub">Hills and North · Google Reviews</div></div></article>' +
      '<article class="card quote">' + av(byId("mei"), "av") + '<div><p style="color:var(--text);font-size:15px">“A Facebook group request in my area led to a new landscaping job. I only recommend people whose work I know.”</p><div class="g-who" style="margin-top:10px">Mei Chen · Landscaper</div><div class="g-sub">Hills and East · Facebook recommendations</div></div></article>' +
      "</div></div></section>";
  }

  function openReqFor(id) { return S.requests.filter(function (q) { return q.from === id && q.status === "open"; })[0]; }
  function greetHi() { var h = new Date().getHours(); return h >= 5 && h < 12 ? "Good morning" : h >= 12 && h < 17 ? "Good afternoon" : h >= 17 && h < 21 ? "Good evening" : "Hello"; }
  function stars5(n) { var o = ""; for (var i = 0; i < 5; i++) o += i < n ? "\u2605" : "\u2606"; return '<span class="stars" aria-label="' + n + ' out of 5">' + o + "</span>"; }
  function pageReport(kind) {
    var KINDS = { received: "Received reviews", given: "Given reviews", waiting: "Waiting for you", unread: "Unread messages", chats: "All chats" };
    if (!KINDS[kind]) kind = "received";
    var cap = 3, today = Math.min(S.received.length, cap), given = S.given == null ? 2 : S.given;
    var reqs = S.requests || [], open = reqs.filter(function (q) { return q.status === "open"; });
    var doneReqs = reqs.filter(function (q) { return q.status === "done"; });
    var keys = Object.keys(S.threads || {});
    var unreadKeys = keys.filter(function (k) { var t = S.threads[k], l = t[t.length - 1]; return l && !l.me; });
    var who = function (m, fallback) { return m ? '<a class="rp-who" href="#member/' + m.id + '">' + av(m) + "<span><strong>" + esc(m.name) + "</strong><small>" + esc(m.trade || "") + "</small></span></a>" : "<span>" + esc(fallback || "Member") + "</span>"; };
    var kpis, head, rows, empty;
    if (kind === "received") {
      var avg = S.received.length ? (S.received.reduce(function (a, r) { return a + (r.stars || 5); }, 0) / S.received.length).toFixed(1) : "0.0";
      var back = S.received.filter(function (r) { return doneReqs.some(function (q) { return q.from === r.from; }); }).length;
      kpis = [["Today", today + " of " + cap], ["Total received", S.received.length], ["Average rating", avg], ["Reviewed back", back + " of " + S.received.length]];
      head = ["Member", "Rating", "Comment", "When"];
      rows = S.received.map(function (r) { var m = byId(r.from); return [who(m), stars5(r.stars || 5), esc(r.text || ""), esc(r.when || "")]; });
      empty = "No reviews received yet. Ask a buddy to leave you one.";
    } else if (kind === "given") {
      var gl = S.givenList && S.givenList.length ? S.givenList : doneReqs.map(function (q) { return { to: q.from, when: q.when || "" }; });
      kpis = [["Total given", given], ["Total received", S.received.length], ["Balance", (S.received.length - given >= 0 ? "+" : "") + (S.received.length - given)], ["Listed below", gl.length]];
      head = ["Member", "Trade", "When"];
      rows = gl.map(function (g) { var m = byId(g.to); return [who(m), esc(m ? m.trade : ""), esc(g.when || "")]; });
      empty = "You have not given a review yet. Review back someone who reviewed you.";
    } else if (kind === "waiting") {
      kpis = [["Waiting for you", open.length], ["Reviewed back", doneReqs.length], ["Received today", today + " of " + cap], ["Total requests", reqs.length]];
      head = ["Member", "Request", "Status", ""];
      rows = reqs.map(function (q) { var m = byId(q.from); return [who(m), esc(q.text || ""), '<span class="rp-badge ' + (q.status === "done" ? "ok" : "wait") + '">' + (q.status === "done" ? "Done" : "Waiting") + "</span>", q.status === "open" ? '<a class="btn btn-primary btn-sm" href="#reviews">Review back</a>' : ""]; });
      empty = "No one is waiting for a review from you.";
    } else {
      var list = kind === "unread" ? unreadKeys : keys, total = keys.reduce(function (a, k) { return a + S.threads[k].length; }, 0);
      kpis = [["Chats", keys.length], ["Unread", unreadKeys.length], ["Messages", total], ["Groups", keys.filter(function (k) { return k === "group"; }).length]];
      head = ["Chat", "Last message", "When", "Status"];
      rows = list.map(function (k) { var t = S.threads[k], l = t[t.length - 1], m = byId(k), un = l && !l.me; return ['<a class="rp-who" href="#messages/' + k + '">' + (m ? av(m) : '<span class="bd">H</span>') + "<span><strong>" + esc(k === "group" ? "Hills tradies" : (m ? m.name : k)) + "</strong><small>" + esc(m ? m.trade : "Group") + "</small></span></a>", esc(l ? l.t : ""), esc(l ? l.w : ""), '<span class="rp-badge ' + (un ? "wait" : "ok") + '">' + (un ? "Unread" : "Read") + "</span>"]; });
      empty = kind === "unread" ? "No unread messages. You are all caught up." : "No conversations yet.";
    }
    var tabs = Object.keys(KINDS).map(function (k) { return '<a href="#report/' + k + '"' + (k === kind ? ' class="on" aria-current="page"' : "") + ">" + KINDS[k] + "</a>"; }).join("");
    return '<div class="ph"><div class="wrap"><h1>' + KINDS[kind] + '</h1><p>Full report. Every item behind the numbers on your home page.</p></div></div>' +
      '<div class="crumb"><a href="#home">Home</a> / Reports / ' + KINDS[kind] + "</div>" +
      '<div class="view-wrap"><nav class="rp-tabs" aria-label="Reports">' + tabs + "</nav>" +
      '<div class="rp-kpis">' + kpis.map(function (k) { return '<div class="rp-kpi"><b>' + k[1] + "</b><span>" + k[0] + "</span></div>"; }).join("") + "</div>" +
      '<div class="card rp-card"><div class="rp-bar"><strong>' + rows.length + " item" + (rows.length === 1 ? "" : "s") + '</strong><button type="button" class="btn btn-ghost btn-sm" data-act="report-csv" data-v="' + kind + '">Download CSV</button></div>' +
      (rows.length ? '<div class="rp-scroll"><table class="rp-table" id="reportTable" data-name="' + kind + '"><thead><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return '<td data-label="' + esc(head[i]) + '">' + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" : '<p class="rp-empty">' + empty + "</p>") + "</div></div>";
  }
  function capLine(today, cap) {
    if (today >= cap) { var n = new Date(), mid = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), mins = Math.max(1, Math.round((mid - n) / 60000)), left = Math.floor(mins / 60) + "h " + (mins % 60) + "m"; return '<div class="ov-lock"><strong>Daily limit reached: ' + today + " of " + cap + ' today</strong><span>Opens tomorrow \u00b7 Opens in ' + left + "</span></div>"; }
    return '<div class="ov-cap">Reviews on your listing today: <strong>' + today + " of " + cap + "</strong></div>";
  }
  function pageDashboard() {
    try { var dk = 'rb_goal_' + new Date().toDateString(); if (Math.min(S.received.length, 3) >= 3 && !sessionStorage.getItem(dk)) { sessionStorage.setItem(dk, '1'); setTimeout(confetti, 400); } } catch (e) {}
    var G = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
    var cap = 3, today = Math.min(S.received.length, cap), given = S.given == null ? 2 : S.given;
    var backs = S.received.map(function (r) { var m = byId(r.from); if (m && S.me && !openReqFor(m.id)) return ""; return m ? '<div class="dash-row"><a class="dash-who" href="#member/' + m.id + '">' + av(m) + "<span><strong>" + esc(m.name) + "</strong><em>left you a Google review</em></span></a><button type=\"button\" class=\"btn btn-primary btn-sm\" data-act=\"leave-review\" data-v=\"" + (openReqFor(m.id) ? openReqFor(m.id).id : "") + "\">Review back</button></div>" : ""; }).join("") || '<p class="dash-empty">No review-backs waiting.</p>';
    var keys = Object.keys(S.threads), unread = 0;
    var chats = keys.slice(0, 3).map(function (k) {
      var t = S.threads[k], last = t[t.length - 1], m = byId(k), name = k === "group" ? "Hills tradies" : (m ? m.name : k);
      var isUn = !!(last && !last.me); if (isUn) unread++;
      return '<a class="dash-row dash-chat" href="#messages/' + k + '"><span class="dash-who">' + (m ? av(m) : '<span class="ov-av-g">H</span>') + "<span><strong>" + esc(name) + "</strong><em>" + esc(last ? last.t : "") + "</em></span></span><small>" + esc(last ? last.w : "") + (isUn ? '<span class="ub">1</span>' : "") + "</small></a>";
    }).join("") || '<p class="dash-empty">No conversations yet.</p>';
    var tiles = function (a) { return '<div class="dash-tiles">' + a.map(function (x) { return x[2] ? '<a class="dash-tile link" href="#report/' + x[2] + '"><b>' + x[0] + "</b><span>" + x[1] + '</span><i class="tile-go">Full report &rarr;</i></a>' : '<div class="dash-tile"><b>' + x[0] + "</b><span>" + x[1] + "</span></div>"; }).join("") + "</div>"; };
    var acts = [["directory", "Find a Buddie"], ["reviews", "Google Reviews"], ["review-ideas", "Review ideas"], ["ai-assistant", "AI assistant"], ["invite", "Invite a tradie"]];
    var feed = visibleNotifs().slice(0, 5).map(function (n) { return '<a class="dash-feed" href="#' + esc(n.go || "notifications") + '"><i></i><span>' + esc(n.t) + "<small>" + esc(n.w || "") + "</small></span></a>"; }).join("") || '<p class="dash-empty">Nothing yet. Your activity will show here.</p>';
    return '<div class="dash"><div class="dash-hello">' + meAv("av av-lg") + '<div><p class="dash-greet">' + greetHi() + ", " + esc(ME.first) + '</p><p class="dash-biz">' + esc(ME.biz) + "</p></div></div>" +
      progressCard(today, cap, given) + '<div class="dash-grid"><section class="dash-card"><div class="dash-head"><span class="dash-ico">' + G + "</span><h2>Google Reviews</h2></div>" + tiles([[String(S.received.length), "Received", "received"], [String(given), "Given", "given"]]) + capLine(today, cap) +
      '<p class="dash-sub">Review back</p>' + backs + '<a class="dash-cta" href="#reviews">Open Reviews</a></section>' +
      '<section class="dash-card"><div class="dash-head"><span class="dash-ico msg">' + "&#9993;" + "</span><h2>Messages</h2></div>" + tiles([[String(unread), "Unread", "unread"], [String(keys.length), "Chats", "chats"]]) + chats + '<a class="dash-cta" href="#messages">Open chats</a></section></div>' +
      '<p class="dash-label">Quick actions</p><div class="dash-actions">' + acts.map(function (a) { return '<a class="dash-action" href="#' + a[0] + '">' + a[1] + "</a>"; }).join("") + "</div>" +
      '<p class="dash-label">Recent activity</p><div class="dash-feedbox">' + feed + "</div></div>";
  }
  function pageHome() {
    var chk = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l5 5L19 7"/></svg>';
    var x = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>';
    function ini(t, a, b) { return '<span class="bd" style="background:linear-gradient(135deg,' + a + ',' + b + ')">' + t + "</span>"; }
    return '<div class="rbh">' +
      '<section class="hero2" id="home"><div class="w hero2-grid"><div>' +
      '<span class="eyebrow"><i></i> 7 days free · Built for Perth tradies</span>' +
      "<h1>Swap Google Reviews from <em>Your Local Buddies</em></h1>" +
      '<p class="lead">Find local buddies, refer business to each other, swap Google Reviews and boost your reputation.</p>' +
      '<div class="cta-row"><a class="btn-lg btn-primary" href="#join">Sign up <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a><a class="btn-lg btn-line" href="#signin">Sign in</a></div>' +
      '<div class="proof"><span>' + chk + " Genuine reviews only</span><span>" + chk + " Local business buddies</span><span>" + chk + " Easy to get started</span></div>" +
      "</div>" +
      '<div class="stage" aria-hidden="true"><div class="glass"><div class="glass-top"><b>Google Review swaps</b><small>This week</small></div>' +
      '<div class="swap">' + ini("AG", "#1A5FD4", "#0D3F9C") + '<div><strong>Amelia Grant</strong><span>Plumber · asked for a Google Review</span></div><span class="tag go">Leave review</span></div>' +
      '<div class="swap">' + ini("JH", "#0F9F6E", "#066B4C") + '<div><strong>Jamie Hale</strong><span><b class="stars">★★★★★</b> left you a Google Review</span></div><span class="tag ok">Done</span></div>' +
      '<div class="swap">' + ini("MC", "#F5B942", "#C98410") + '<div><strong>Mei Chen</strong><span>Landscaper · request sent</span></div><span class="tag wait">Waiting</span></div>' +
      '<div class="swap">' + ini("TR", "#7A5AF8", "#4B2FC4") + '<div><strong>Tom Reeves</strong><span>Fencer · asked for a Google Review</span></div><span class="tag go">Leave review</span></div></div>' +
      '<div class="float f1"><span class="g">G</span><div><b>New Google Review</b><small><span class="stars">★★★★★</span> 5.0</small></div></div>' +
      '<div class="float f2"><span class="ic">' + chk + '</span><div><b>Swap complete</b><small>Both reviews are live</small></div></div>' +
      '<p class="fict">Illustration with fictional members</p></div></div></section>' +

      '<section class="sec" id="video"><div class="w explain"><div><p class="kicker">See it in action</p><h2>Google Review swaps, explained in 60 seconds</h2>' +
      '<ul class="checks"><li><i>' + chk + "</i>What a swap looks like</li><li><i>" + chk + "</i>How buddies are matched by area</li><li><i>" + chk + "</i>Keeping every review genuine</li></ul><p class=\"soon\">Explainer video coming soon</p></div>" +
      '<div class="vid" role="img" aria-label="Placeholder for a future explainer video about Google Review swaps. No video yet."><img src="img/graphic-review-swap.svg?v=11" alt="">' +
      '<button type="button" class="play" aria-label="Play explainer video (coming soon)" disabled><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>' +
      '<div class="cap">Watch how Google Review swaps work<span>Placeholder — explainer video coming soon</span></div></div></div></section>' +

      '<section class="strip"><div class="w"><p>Made for</p><ul><li>Plumbers</li><li>Electricians</li><li>Painters</li><li>Landscapers</li><li>Fencers</li><li>Cleaners</li><li>Pest control</li><li>Roofers</li><li>Tilers</li></ul></div></section>' +

      '<section class="sec alt" id="how"><div class="w head-c"><p class="kicker">How it works</p><h2>Three simple steps to a stronger Google profile</h2>' +
      '<p class="sub">No paid reviews and no strangers. Just local businesses that know each other’s work.</p>' +
      '<div class="steps" style="text-align:left">' +
      '<div class="rstep"><div class="n">1</div><h3>Join Rate Buddies</h3><p>Sign up in a minute with your email, trade and country. An admin approves new members so you only meet real local businesses.</p></div>' +
      '<div class="rstep"><div class="n">2</div><h3>Ask a buddy who knows your work</h3><p>Send a Google Review request to a member who has seen the job first hand. They can ask you back.</p></div>' +
      '<div class="rstep"><div class="n">3</div><h3>Swap genuine Google Reviews</h3><p>Leave an honest Google Review for each other and watch your profile build trust with new customers.</p></div>' +
      "</div></div></section>" +

      '<section class="sec" id="why"><div class="w head-c"><p class="kicker">Why Rate Buddies</p><h2>Good work deserves to be seen</h2>' +
      '<div class="vs" style="text-align:left">' +
      '<article class="vs-card vs-bad"><h3>The problem</h3><ul>' +
      "<li><i>" + x + "</i>Too few Google Reviews</li><li><i>" + x + "</i>Customers don’t trust a business they don’t know</li><li><i>" + x + "</i>Hard to stand out from competitors</li><li><i>" + x + "</i>Word-of-mouth never becomes a Google Review</li></ul></article>" +
      '<article class="vs-card vs-good"><h3>The Rate Buddies way</h3><ul>' +
      "<li><i>" + chk + "</i>Swap Google Reviews with your local buddies</li><li><i>" + chk + "</i>Get genuine Google Reviews, not paid ones</li><li><i>" + chk + "</i>Build trust with customers</li><li><i>" + chk + "</i>Easy to get started</li></ul></article>" +
      "</div></div></section>" +

      '<section class="final"><div class="w"><div class="band"><h2>Ready to grow your Google Reviews?</h2><p>Sign up Rate Buddies and start swapping genuine Google Reviews with local buddies.</p>' +
      '<div class="cta-row"><a class="btn-lg btn-primary" href="#join">Sign up</a><a class="btn-lg btn-line" href="#signin">Sign in</a></div></div></div></section></div>';
  }
  function pagePhase2Parked() {
    return '<div class="view-wrap"><div class="card prompt-card"><h2 style="margin:0 0 8px">Coming in phase 2</h2><p class="muted" style="margin:0 0 8px">Facebook vouches and recommendations are parked for phase 2. Nothing was deleted. This test site is phase 1: Google Review swaps only.</p><div class="actions"><a class="btn btn-primary" href="#home">Go home</a><a class="btn btn-ghost" href="#reviews">Google Reviews</a></div></div></div>';
  }
  function how1() { return '<div class="card"><div class="step">Step 1</div><h3>Sign up with your email</h3><p>Start your 7-day free trial with your email and trade details. An admin approves new members before they appear.</p></div>'; }
  function howStepsLegacy() {
    return how1() +
      '<div class="card"><div class="step">Step 2</div><h3>Choose your areas</h3><p>Pick the regions you work in. You’ll only see members and requests that overlap those areas.</p></div>' +
      '<div class="card"><div class="step">Step 3</div><h3>Connect and get work</h3><p>Say hi, swap a Google Business Review for work you’ve had done, and answer Facebook recommendation requests from people near you.</p></div>';
  }
  function howSteps() {
    if (PHASE2) return howStepsLegacy();
    return how1() +
      '<div class="card"><div class="step">Step 2</div><h3>Choose your areas</h3><p>Pick the regions you work in. You’ll only see members and Google Review requests that overlap those areas.</p></div>' +
      '<div class="card"><div class="step">Step 3</div><h3>Swap Google Reviews</h3><p>Say hi, and swap Google Reviews with your local buddies to boost your reputation.</p></div>';
  }

  var DIR = { q: "", trade: "", regions: null, sort: "reviews", need: false };
  function dirActiveN() {
    var n = (DIR.q.trim() ? 1 : 0) + (DIR.trade ? 1 : 0) + (DIR.need ? 1 : 0) + ((DIR.regions || []).length !== S.myRegions.length || !S.myRegions.every(function (r) { return (DIR.regions || []).indexOf(r) > -1; }) ? 1 : 0);
    return n ? ' <span class="side-n">' + n + "</span>" : "";
  }
  function pageDirectory(params) {
    if (DIR.regions === null) DIR.regions = S.myRegions.slice();
    if (params.trade !== undefined) DIR.trade = params.trade;
    if (params.area) DIR.regions = params.area === "all" ? S.myRegions.slice() : [params.area];
    return pageHero("Find a Buddie", (LIVE() ? "Search approved members by trade and area." : "Search members in your areas. Illustrations and members are fictional on this test site."), "img/illust-banner-directory.jpg") +
      crumb([["Home", "home"], ["Find a Buddie"]]) +
      '<div class="split"><aside class="side' + (DIR.fopen ? "" : " collapsed") + '" aria-label="Filters"><h2><button type="button" class="side-toggle" data-act="dir-filters" aria-expanded="' + (!!DIR.fopen) + '">Filters' + dirActiveN() + '<svg class="side-chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></h2>' +
      '<div class="seg" role="tablist"><button type="button" class="' + (DIR.regions.length === S.myRegions.length && S.myRegions.every(function (r) { return DIR.regions.indexOf(r) > -1; }) ? "on" : "") + '" data-act="dir-scope" data-v="mine">My areas</button><button type="button" class="' + (DIR.regions.length === dirRegionList().length && dirRegionList().every(function (r) { return DIR.regions.indexOf(r) > -1; }) ? "on" : "") + '" data-act="dir-scope" data-v="all">All nearby areas</button></div>' +
      '<div class="field auth-ac"><span>Search</span><input id="dirQ" autocomplete="off" value="' + esc(DIR.q) + '" placeholder="Name, business or trade"><div class="ac" id="dirQList" hidden></div></div>' +
      '<label class="field"><span>Trade</span><select id="dirTrade"><option value="">All trades</option>' + TRADES.map(function (t) { return "<option" + (t === DIR.trade ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></label>" +
      '<div class="field"><span>Regions</span><div class="chips">' + dirRegionList().map(function (r) { return '<button type="button" class="chip' + (DIR.regions.indexOf(r) > -1 ? " on" : "") + '" aria-pressed="' + (DIR.regions.indexOf(r) > -1) + '" data-act="dir-region" data-v="' + esc(r) + '">' + esc(r) + "</button>"; }).join("") + "</div></div>" +
      '<button type="button" class="btn btn-ghost btn-sm" data-act="dir-reset" style="width:100%">Reset filters</button>' +
      '<p class="note">2 free regions on your plan. <a href="#my-regions">Change my regions</a></p></aside>' +
      '<div><div class="toolbar"><div id="dirCount"></div><div class="vt" role="group" aria-label="View"><button type="button" class="' + (dview() === "grid" ? "on" : "") + '" data-act="dir-view" data-v="grid" aria-pressed="' + (dview() === "grid") + '">' + bico("list") + 'Cards</button><button type="button" class="' + (dview() === "swipe" ? "on" : "") + '" data-act="dir-view" data-v="swipe" aria-pressed="' + (dview() === "swipe") + '">' + bico("heart") + 'Swipe</button></div><label class="field" style="margin:0"><span>Sort</span><select id="dirSort"><option value="reviews"' + (DIR.sort === "reviews" ? " selected" : "") + '>Most Google Reviews</option><option value="name"' + (DIR.sort === "name" ? " selected" : "") + '>Name</option><option value="new"' + (DIR.sort === "new" ? " selected" : "") + ">Newest members</option></select></label></div>" +
      '<div id="dirChips"></div><div class="grid" id="dirGrid"></div></div></div>';
  }
  function rvBadge(m) {
    var st = reviewState(m);
    if (st === "need") return '<div class="rv-badge need"><i class="lg lg-r">' + GI + "</i> Needs your review</div>";
    if (st === "done") return '<div class="rv-badge done"><i class="lg lg-g">' + GI + "</i> Reviewed &#10003;</div>";
    return "";
  }
  function reviewState(m) {
    var got = S.received.some(function (r) { return r.from === m.id; }), open = !!openReqFor(m.id);
    return got ? (open ? "need" : "done") : "none";
  }
  var GI = '<svg viewBox="0 0 48 48" width="14" height="14" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
  function gG(sz) { return GI.replace('width="14" height="14"', 'width="' + sz + '" height="' + sz + '"'); }
  function rvBtn(kind, id, label) {
    return '<button type="button" class="btn rv-btn rv-' + kind + '" data-act="' + (kind === "ask" ? "ask-review" : "give-review") + '" data-v="' + id + '"><span class="rv-g">' + gG(18) + '</span><span class="rv-t">' + label + "</span></button>";
  }
  function dirChips() {
    var seen = {}, trades = [];
    M.forEach(function (m) { if (m.trade && !seen[m.trade]) { seen[m.trade] = 1; trades.push(m.trade); } });
    trades.sort();
    var tr = '<div class="dir-trades" role="group" aria-label="Trade"><button type="button" class="chip' + (!DIR.trade ? " on" : "") + '" data-act="dir-trade" data-v="">All</button>' + trades.map(function (t) { return '<button type="button" class="chip' + (DIR.trade === t ? " on" : "") + '" data-act="dir-trade" data-v="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") + "</div>";
    var st = '<div class="dir-status" role="group" aria-label="Review status"><button type="button" class="chip' + (!DIR.need ? " on" : "") + '" data-act="dir-need" data-v="0">All</button><button type="button" class="chip' + (DIR.need ? " on" : "") + '" data-act="dir-need" data-v="1">Need my review</button></div>';
    var lg = '<div class="dir-legend"><span><i class="lg lg-g">' + GI + '</i> They reviewed you</span><span><i class="lg lg-r">' + GI + '</i> Needs your review</span><span><i class="lg lg-ok">&#10003;</i> Reviewed</span></div>';
    return st + lg;
  }
  function dirResults() {
    var q = DIR.q.trim().toLowerCase();
    var list = M.filter(function (m) {
      if (DIR.trade && m.trade !== DIR.trade) return false;
      if (DIR.regions.length && !m.regions.some(function (r) { return DIR.regions.indexOf(r) > -1; })) return false;
      if (q && (m.name + " " + m.biz + " " + m.trade).toLowerCase().indexOf(q) === -1) return false;
      if (DIR.need && reviewState(m) !== "need") return false;
      return true;
    });
    list.sort(function (a, b) { return DIR.sort === "name" ? a.name.localeCompare(b.name) : DIR.sort === "new" ? a.joined - b.joined : b.reviews - a.reviews; });
    return list;
  }
  function noOrphans(root) {
    root.querySelectorAll("p, li, h1, h2, h3, blockquote, summary, .g-sub, .muted").forEach(function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, last = null;
      while ((n = w.nextNode())) if (n.nodeValue.trim()) last = n;
      if (!last) return;
      var v = last.nodeValue.replace(/\s+$/, ""), i = v.lastIndexOf(" ");
      if (i > 0 && v.length - i < 16) last.nodeValue = v.slice(0, i) + "\u00a0" + v.slice(i + 1) + last.nodeValue.slice(v.length);
      w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      while ((n = w.nextNode())) { if (n !== last) n.nodeValue = n.nodeValue.replace(/ ([^ ]{1,14}[.!?\u201d])(\s*)$/, "\u00a0$1$2"); }
    });
  }
  function dview() { try { return localStorage.getItem("rb_dir_view") === "swipe" ? "swipe" : "grid"; } catch (e) { return "grid"; } }
  var DECK = { idx: 0, sig: "", hist: [] };
  function deckSig() { return JSON.stringify([DIR.q, DIR.trade, (DIR.regions || []).slice().sort(), DIR.sort]); }
  function swActions(m) {
    return '<div class="sw-actions"><div class="sw-row">' + rvBtn("ask", m.id, "Ask for a swap") + rvBtn("leave", m.id, "Leave a review") + '</div><div class="sw-row"><a class="btn btn-ghost btn-sm sw-x" href="#member/' + m.id + '">' + bico("user") + 'View profile</a><button type="button" class="btn btn-ghost btn-sm sw-x" data-act="swipe" data-v="hi">' + bico("msg") + 'Say hi</button></div><button type="button" class="sw-pass" data-act="swipe" data-v="pass">Not now \u00b7 Pass</button></div>';
  }
  function deckHtml(list) {
    var sg = deckSig(); if (sg !== DECK.sig) { DECK.sig = sg; DECK.idx = 0; DECK.hist = []; }
    var n = list.length, i = DECK.idx;
    var undo = '<button type="button" class="sw-undo" data-act="swipe" data-v="undo"' + (DECK.hist.length ? "" : " disabled") + ">" + "Undo last</button>";
    if (!n) return '<div class="sw-empty card"><h3>No members match</h3><p>No matches in these areas. Try all nearby areas or adjust your filters.</p><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-act="dir-reset">Reset filters</button><button type="button" class="btn btn-primary btn-sm" data-act="dir-scope" data-v="all">Browse all nearby areas</button></div></div>';
    if (i >= n) return '<div class="sw-empty card"><h3>You have seen everyone</h3><p>That is all ' + n + " member" + (n === 1 ? "" : "s") + ' for these filters. Change the filters or start again.</p><div class="actions"><button type="button" class="btn btn-primary btn-sm" data-act="swipe" data-v="restart">Start again</button></div>' + undo + "</div>";
    var card = function (m, top) {
      return '<article class="sw-card card tr' + (top ? " top" : " back") + '" data-id="' + m.id + '"' + (top ? "" : ' aria-hidden="true"') + '><span class="sw-stamp sw-no">PASS</span><span class="sw-stamp sw-yes">SAY HI</span><div class="who">' + av(m) + '<div class="who-t"><div class="nm">' + esc(m.name) + "</div>" + gstars(m) + '</div></div><div class="meta">' + esc(m.trade) + " \u00b7 " + esc(m.biz) + "</div><div>" + locPill(m) + pills(m.regions) + "</div>" + rvBadge(m) + (m.bio ? '<p class="sw-bio">' + esc(short(m.bio)) + "</p>" : "") + (top ? swActions(m) : "") + dayCounts(m) + "</article>";
    };
    var m = list[i], nx = list[i + 1];
    return '<div class="sw-count">' + (i + 1) + " of " + n + ' · swipe right to say hi, left to pass</div><div class="sw-stack">' + (nx ? card(nx, false) : "") + card(m, true) + '</div>' +
      undo;
  }
  function swipeAct(kind) {
    var list = dirResults(), m = list[DECK.idx];
    if (kind === "undo") { if (DECK.hist.length) { DECK.idx = DECK.hist.pop(); fillDirectory(); } return; }
    if (kind === "restart") { DECK.idx = 0; DECK.hist = []; fillDirectory(); return; }
    if (!m) return;
    var card = document.querySelector(".sw-card.top"), dir = kind === "hi" ? 1 : -1;
    var done = function () { DECK.hist.push(DECK.idx); DECK.idx++; if (kind === "hi") { go("messages/" + m.id); } else fillDirectory(); };
    if (card && !matchMedia("(prefers-reduced-motion: reduce)").matches) { card.style.transition = "transform 260ms ease-out, opacity 260ms"; card.style.transform = "translateX(" + dir * 520 + "px) rotate(" + dir * 14 + "deg)"; card.style.opacity = "0"; setTimeout(done, 240); } else done();
  }
  function bindDeck() {
    var c = document.querySelector(".sw-card.top"); if (!c) return;
    var sx = 0, dx = 0, drag = false;
    var yes = c.querySelector(".sw-yes"), no = c.querySelector(".sw-no");
    c.addEventListener("pointerdown", function (e) { if (e.target.closest && e.target.closest("button, a")) return; drag = true; sx = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.style.transition = "none"; });
    c.addEventListener("pointermove", function (e) { if (!drag) return; dx = e.clientX - sx; c.style.transform = "translateX(" + dx + "px) rotate(" + dx / 22 + "deg)"; yes.style.opacity = Math.max(0, Math.min(1, dx / 110)); no.style.opacity = Math.max(0, Math.min(1, -dx / 110)); });
    var end = function () { if (!drag) return; drag = false; if (dx > 110) swipeAct("hi"); else if (dx < -110) swipeAct("pass"); else { c.style.transition = "transform 200ms ease-out"; c.style.transform = ""; yes.style.opacity = 0; no.style.opacity = 0; } };
    c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
  }
  document.addEventListener("keydown", function (e) {
    if (!document.querySelector(".sw-card.top") || /INPUT|SELECT|TEXTAREA/.test((e.target.tagName || ""))) return;
    if (e.key === "ArrowRight") { e.preventDefault(); swipeAct("hi"); } else if (e.key === "ArrowLeft") { e.preventDefault(); swipeAct("pass"); }
  });
  function fillDirectory() {
    var g = document.getElementById("dirGrid"); if (!g) return;
    var list = dirResults();
    var ch = document.getElementById("dirChips"); if (ch) ch.innerHTML = dirChips(); var tg = document.querySelector(".side-toggle"); if (tg && tg.querySelector(".side-chev")) tg.innerHTML = "Filters" + dirActiveN() + tg.querySelector(".side-chev").outerHTML;
    var where = !DIR.regions.length ? "all regions" : DIR.regions.length === dirRegionList().length && dirRegionList().every(function (r) { return DIR.regions.indexOf(r) > -1; }) ? "all nearby areas" : DIR.regions.length > 3 ? DIR.regions.length + " selected areas" : DIR.regions.join(", ");
    document.getElementById("dirCount").innerHTML = '<p style="margin:0;font-size:22px;font-weight:800;letter-spacing:-.03em">' + list.length + " member" + (list.length === 1 ? "" : "s") + " in " + esc(where) + "</p><p>" + (DIR.trade ? esc(DIR.trade) + " · " : "") + (DIR.regions.length === S.myRegions.length && S.myRegions.every(function (r) { return DIR.regions.indexOf(r) > -1; }) ? "Showing your selected areas. " : "Showing the areas in your current filters. ") + mock() + "</p>"; if (LIVE()) liveClean(document.getElementById("dirCount"));
    if (dview() === "swipe") { g.className = "sw-wrap"; g.innerHTML = deckHtml(list); bindDeck(); decorate(g); return; }
    g.className = "grid";
    g.innerHTML = list.length ? list.map(function (m) {
      return '<article class="card tr"><div class="who">' + av(m) + '<div class="who-t"><div class="nm">' + esc(m.name) + "</div>" + gstars(m) + '</div></div><div class="meta">' + esc(m.trade) + " · " + esc(m.biz) + "</div><div>" + locPill(m) + pills(m.regions) + '</div>' + rvBadge(m) + '<div class="actions act2">' + rvBtn("ask", m.id, "Ask for a swap") + rvBtn("leave", m.id, "Leave a review") + '</div><div class="actions"><a class="btn btn-primary btn-sm" href="#member/' + m.id + '">' + bico("user") + 'View profile</a><a class="btn btn-ghost btn-sm" href="#messages/' + m.id + '">' + bico("msg") + 'Message</a></div>' + dayCounts(m) + '</article>';
    }).join("") : '<div class="card" style="grid-column:1/-1"><h3>No members match</h3><p>No matches in these areas. Try all nearby areas or adjust your filters.</p><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-act="dir-reset">Reset filters</button><button type="button" class="btn btn-primary btn-sm" data-act="dir-scope" data-v="all">Browse all nearby areas</button></div></div>';
    noOrphans(g.parentNode);
  }

  function memberReviews(m) {
    var others = M.filter(function (x) { return x.id !== m.id && x.img; }).slice(0, 3);
    var lines = ["Fixed things at short notice and left the place tidy. Would book again.", "Clear quote and arrived when they said they would. Hills job, no fuss.", "Neat work and easy to coordinate with."];
    return others.map(function (o, i) { return '<div class="review">' + av(o) + '<div><div><a href="#member/' + o.id + '" style="font-weight:800;color:var(--ink);text-decoration:none">' + esc(o.name) + "</a> · " + esc(o.trade) + '</div><div class="stars">' + (i === 1 ? "4.0" : "5.0") + '</div><p style="margin:4px 0 0">' + lines[i] + "</p></div></div>"; }).join("");
  }
  function pageMember(id) {
    var m = byId(id); if (!m) return pageNotFound();
    var e = m.extras || {}, cv = m.cover, rq = openReqFor(m.id);
    var fr = S.friends[m.id];
    var sec = function (label, inner) { return '<section class="me-card"><h3 class="me-lbl">' + label + "</h3>" + inner + "</section>"; };
    var blocks = "";
    if (m.bio || e.about) blocks += sec("About my business", (m.bio ? '<p class="me-body">' + esc(m.bio) + "</p>" : "") + (e.about ? '<p class="me-body">' + esc(e.about) + "</p>" : "") + (e.years ? '<p class="me-k">Years in business</p><p class="me-strong">' + esc(e.years) + " years</p>" : "") + ((m.regions || []).length ? '<p class="me-k">Service areas</p><div class="me-pills">' + pills(m.regions) + "</div>" : ""));
    if ((e.expertise || []).length || e.licences) blocks += sec("Expertise", ((e.expertise || []).length ? '<div class="me-pills me-blue">' + pills(e.expertise) + "</div>" : "") + (e.licences ? '<p class="me-k">Licences</p><p class="me-body">' + esc(e.licences) + "</p>" : ""));
    if ((e.partners || []).length || e.partnerNote) blocks += sec("My ideal referral partner", ((e.partners || []).length ? '<div class="me-pills me-blue">' + pills(e.partners) + "</div>" : "") + (e.partnerNote ? '<p class="me-body">' + esc(e.partnerNote) + "</p>" : ""));
    blocks += sec("Google Reviews " + mock(), '<p class="me-note" style="margin:0 0 6px">Reviews members have left for ' + esc(first(m)) + " on Google. Ideas only \u2014 you write the real words.</p>" + memberReviews(m));
    var ln = LINKS.filter(function (l) { return e.links && e.links[l[0]]; });
    if (ln.length) blocks += sec("Links", linkIcons(e, ln));
    var status = rq ? '<div class="rv-msg mem-status"><div class="rv-line"><b>' + esc(first(m)) + ' left you a Google review.</b></div><button type="button" class="rv-back" data-act="leave-review" data-v="' + rq.id + '">Review back</button></div>' : "";
    var frBtn = !PHASE2 ? "" : fr === "friends" ? '<span class="status ok">Facebook friends</span>' : '<button type="button" class="btn btn-ghost" data-act="friend" data-v="' + m.id + '">' + (fr === "sent" ? "Request sent \u00b7 Undo" : "Add friend") + "</button>";
    return '<div class="me-page mem-page"><div class="me-cover"' + (cv ? ' style="background-image:url(' + esc(cv) + ')"' : "") + '><a class="me-edit" href="#directory">&lsaquo; Members</a></div>' +
      '<div class="me-head">' + av(m, "av me-av") + '<h1 class="me-name">' + esc(m.name) + '</h1><p class="me-biz">' + esc(m.biz) + '</p>' + gstars(m) +
      '<div class="me-pills me-center"><span class="pill pill-trade">' + esc(m.trade) + "</span>" + locPill(m) + pills(m.regions || []) + '<span class="pill pill-ok">Available now</span></div>' + dayCounts(m) +
      '<div class="me-actions mem-actions"><a class="btn btn-primary" href="#messages/' + m.id + '">Say hi</a>' + rvBtn("ask", m.id, "Ask for a swap") + rvBtn("leave", m.id, "Leave a review") + '' + frBtn + (PHASE2 ? '<button type="button" class="btn btn-ghost" data-act="vouch" data-v="' + m.id + '">Leave a vouch</button>' : "") + "</div></div>" +
      (status ? '<div class="me-card">' + status + "</div>" : "") + blocks + "</div>";
  }

  var REVTAB = "received";
  function revToday(m) { if (m.id === "__me") return m.recToday; if (LIVE()) return m.recToday != null ? m.recToday : null; return { liam: 3, jamie: 3 }[m.id] != null ? 3 : ({ tom: 0, grace: 1, mei: 2 }[m.id] || 0); }
  function gaveToday(m) { if (m.id === "__me") return m.gaveToday; if (LIVE()) return m.gaveToday != null ? m.gaveToday : null; return ({ liam: 1, jamie: 2, grace: 3, mei: 0, tom: 1, michael: 2 })[m.id] || 0; }
  function dayRow(cls, label, n) { var d = ""; for (var i = 1; i <= 3; i++) d += '<i class="' + (i <= n ? "on" : "") + '"></i>'; return '<div class="dc ' + cls + (n >= 3 ? " full" : "") + '"><span class="dc-l">' + label + '</span><span class="dc-d" aria-hidden="true">' + d + '</span><b>' + n + ' of 3</b></div>'; }
  function myDayCounts() { var r = LIVE() ? S.todayRec : Math.min(S.received.length, 3), g = LIVE() ? S.todayGave : (S.given == null ? 2 : Math.min(S.given, 3)); if (r == null || g == null) return ""; return dayCounts({ id: "__me", recToday: r, gaveToday: g }); }
  function dayCounts(m) { var r = revToday(m), g = gaveToday(m); if (r == null || g == null) return ""; return '<div class="day-count" aria-label="Today: ' + r + ' of 3 received, ' + g + ' of 3 left">' + dayRow("dc-in", "Received today", r) + dayRow("dc-out", "Left today", g) + "</div>"; }
  function revLockBox(n) { return '<div class="rv-lim"><span class="rv-lock"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span><span><b>Daily limit reached: ' + n + ' of 3 Google reviews today</b><small>Opens tomorrow</small></span></div><div class="rv-locked"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg> Locked today</div>'; }
  function revTodayLine(n) { return n == null ? "" : '<span class="rv-today' + (n >= 3 ? " full" : "") + '">Reviews today: ' + n + " of 3</span>"; }
  /* ---------- review delivery: submit -> accept / request changes -> resubmit ---------- */
  var DV_PICS = [];
  function shrinkImage(file, max, cb) {
    if (!file || !/^image\//.test(file.type)) { toast("Please choose a picture (JPG or PNG)."); return; }
    if (file.size > 15 * 1024 * 1024) { toast("That picture is too large. Choose one under 15 MB."); return; }
    var fr = new FileReader();
    fr.onerror = function () { toast("Could not read that picture."); };
    fr.onload = function () {
      var im = new Image();
      im.onerror = function () { toast("Could not open that picture."); };
      im.onload = function () {
        var sc = Math.min(1, max / Math.max(im.width, im.height)), w = Math.round(im.width * sc), h = Math.round(im.height * sc);
        var c = document.createElement("canvas"); c.width = w; c.height = h; var x = c.getContext("2d");
        x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
        c.toBlob(function (blob) { cb(blob, c.toDataURL("image/jpeg", 0.82)); }, "image/jpeg", 0.82);
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  function dvDraw() {
    var t = document.getElementById("dvThumbs"); if (!t) return;
    t.innerHTML = DV_PICS.map(function (p, i) { return '<span class="dv-th"><img src="' + p.u + '" alt="Picture ' + (i + 1) + '"><button type="button" data-act="dv-rm" data-v="' + i + '" aria-label="Remove picture ' + (i + 1) + '">&times;</button></span>'; }).join("");
  }
  function dvBind() {
    var f = document.getElementById("dvFile"); if (!f) return;
    f.addEventListener("change", function () {
      [].slice.call(f.files).forEach(function (file) {
        if (DV_PICS.length >= 3) { toast("Up to 3 pictures."); return; }
        shrinkImage(file, 1280, function (blob, u) { if (DV_PICS.length < 3) { DV_PICS.push({ blob: blob, u: u }); dvDraw(); } });
      });
      f.value = "";
    });
  }
  function dvModal(cfg) {
    if (cfg.fresh) DV_PICS = [];
    var v = cfg.init || {};
    var body = (cfg.intro ? '<p class="muted dv-intro">' + cfg.intro + "</p>" : "") +
      (cfg.showReview ? '<label class="field"><span>Link to your Google Review <i>(optional)</i></span><input id="dvUrl" type="url" inputmode="url" placeholder="https://" value="' + esc(v.url || "") + '"></label><label class="field"><span>What you wrote on Google</span><textarea id="dvText" rows="4" maxlength="2000">' + esc(v.text || "") + "</textarea></label>" : "") +
      (cfg.showNote ? '<label class="field"><span>' + esc(cfg.noteLabel) + '</span><textarea id="dvNote" rows="3" maxlength="1000">' + esc(v.note || "") + "</textarea></label>" : "") +
      '<div class="dv-pics"><label class="btn btn-ghost btn-sm dv-add"><input type="file" id="dvFile" accept="image/*" multiple hidden>Add pictures</label><div id="dvThumbs" class="dv-thumbs"></div><small class="muted">Up to 3 pictures. Screenshots help.</small></div>';
    modal(cfg.title, body, [["Cancel", "ghost", "close"], [cfg.ok, "primary", "go"]], null);
    var eUrl = document.getElementById("dvUrl"), eText = document.getElementById("dvText"), eNote = document.getElementById("dvNote");
    dvBind(); dvDraw();
    modalCb = function () {
      var vals = { url: eUrl ? eUrl.value.trim() : "", text: eText ? eText.value.trim() : "", note: eNote ? eNote.value.trim() : "" };
      if (vals.url && !/^https?:\/\//i.test(vals.url)) { toast("The link should start with https://"); dvModal({ title: cfg.title, intro: cfg.intro, showReview: cfg.showReview, showNote: cfg.showNote, noteLabel: cfg.noteLabel, ok: cfg.ok, onOk: cfg.onOk, check: cfg.check, init: vals }); return; }
      var bad = cfg.check ? cfg.check(vals) : "";
      if (bad) { toast(bad); dvModal({ title: cfg.title, intro: cfg.intro, showReview: cfg.showReview, showNote: cfg.showNote, noteLabel: cfg.noteLabel, ok: cfg.ok, onOk: cfg.onOk, check: cfg.check, init: vals }); return; }
      cfg.onOk(vals);
    };
  }
  function dvPicUrls() { return DV_PICS.map(function (p) { return p.u; }); }
  function dvBlobs() { return DV_PICS.map(function (p) { return p.blob; }); }
  function dvFind(id) { return (S.deliv || []).filter(function (d) { return d.id === id; })[0]; }
  function giveReview(toId, swapId) {
    var rm = byId(toId); if (!rm) { toast("Choose a member first."); return; }
    var dup = (S.deliv || []).filter(function (d) { return d.dir === "out" && d.who === toId && ["submitted", "revision", "done"].indexOf(d.status) >= 0; })[0];
    if (dup) { toast("You have already reviewed " + first(rm) + ". Each member can only be reviewed once."); go("deliver"); return; }
    var gv = LIVE() ? S.todayGave : null; if (gv != null && gv >= 3) { toast("You have already left 3 Google Reviews today. You can leave more tomorrow."); return; }
    dvModal({ fresh: true, title: "Leave a Google Review for " + first(rm), intro: "Post your genuine review on " + esc(rm.name) + "’s Google Business profile first, then submit it here. " + esc(first(rm)) + " checks it and can accept it or ask for changes.", showReview: true, showNote: false, ok: "Submit for approval",
      check: function (v) { return (!v.url && !v.text && !DV_PICS.length) ? "Add your review link, the text you wrote, or a screenshot." : ""; },
      onOk: function (v) {
        if (LIVE()) { RBL.submitReview(toId, swapId, v.url, v.text, dvBlobs()).then(function (ok) { if (ok) { toast("Submitted. " + first(rm) + " will check your review."); REVTAB = "deliver"; go("deliver"); } }); return; }
        S.deliv.unshift({ id: "dv" + Date.now(), dir: "out", who: toId, status: "submitted", url: v.url, text: v.text, rev: 0, thread: [{ by: "me", kind: "submitted", note: "", att: dvPicUrls(), w: "Just now" }] });
        save(); toast("Submitted. " + first(rm) + " will check your review (demo)."); REVTAB = "deliver"; go("deliver");
      } });
  }
  function dvAccept(id) {
    var d = dvFind(id); if (!d) return; var m = byId(d.who);
    if (LIVE()) { RBL.acceptReview(id).then(function (ok) { if (ok) { toast("Accepted. Thanks for checking " + (m ? first(m) : "it") + "’s review."); rerender(); } }); return; }
    d.status = "done"; d.thread.push({ by: "me", kind: "accepted", note: "", att: [], w: "Just now" });
    S.received.unshift({ from: d.who, stars: 5, text: d.text || "Left you a Google Review.", when: "Just now" });
    S.requests.forEach(function (q) { if (q.from === d.who && q.status === "open") q.status = "done"; });
    save(); toast("Accepted (demo)."); rerender();
  }
  function dvChanges(id) {
    var d = dvFind(id); if (!d) return; var m = byId(d.who);
    dvModal({ fresh: true, title: "Ask " + (m ? first(m) : "them") + " for changes", intro: "Say what needs to change. You can attach pictures. They fix it and send it back for you to check.", showReview: false, showNote: true, noteLabel: "What should they change?", ok: "Send request",
      check: function (v) { return v.note.length < 3 ? "Please say what to change." : ""; },
      onOk: function (v) {
        if (LIVE()) { RBL.requestChanges(id, v.note, dvBlobs()).then(function (ok) { if (ok) { toast("Sent. " + (m ? first(m) : "They") + " can update the review."); rerender(); } }); return; }
        d.status = "revision"; d.rev = (d.rev || 0) + 1; d.thread.push({ by: "me", kind: "changes", note: v.note, att: dvPicUrls(), w: "Just now" });
        save(); toast("Change request sent (demo)."); rerender();
      } });
  }
  function dvResubmit(id) {
    var d = dvFind(id); if (!d) return; var m = byId(d.who);
    var last = d.thread.filter(function (e) { return e.kind === "changes"; }).slice(-1)[0];
    dvModal({ fresh: true, title: "Update your review for " + (m ? first(m) : "them"), intro: last && last.note ? "They asked: “" + esc(last.note) + "”" : "Update your review and send it back.", showReview: true, showNote: true, noteLabel: "Note to " + (m ? first(m) : "them") + " (optional)", ok: "Resubmit", init: { url: d.url, text: d.text },
      onOk: function (v) {
        if (LIVE()) { RBL.resubmitReview(id, v.url, v.text, v.note, dvBlobs()).then(function (ok) { if (ok) { toast("Sent back for approval."); rerender(); } }); return; }
        d.status = "submitted"; d.url = v.url || d.url; d.text = v.text || d.text; d.thread.push({ by: "me", kind: "resubmitted", note: v.note, att: dvPicUrls(), w: "Just now" });
        save(); toast("Sent back for approval (demo)."); rerender();
      } });
  }
  function dvNeeds() { return (S.deliv || []).filter(function (d) { return (d.dir === "in" && d.status === "submitted") || (d.dir === "out" && d.status === "revision"); }); }
  function dvEvent(d, e) {
    var who = e.by === "me" ? "You" : (byId(d.who) ? first(byId(d.who)) : "They");
    var what = { submitted: "submitted the review", resubmitted: "sent an update", changes: "asked for changes", accepted: "accepted the review" }[e.kind] || e.kind;
    return '<li class="dv-ev dv-' + e.kind + '"><span class="dv-evh"><b>' + esc(who) + "</b> " + what + ' <small>' + esc(e.w || "") + "</small></span>" + (e.note ? '<p class="dv-note">' + esc(e.note) + "</p>" : "") +
      (e.att && e.att.length ? '<span class="dv-atts">' + e.att.map(function (u) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(u) + '" alt="Attached picture"></a>'; }).join("") + "</span>" : "") + "</li>";
  }
  function dvCard(d) {
    var m = byId(d.who); if (!m) return "";
    var inb = d.dir === "in";
    var pill = { submitted: inb ? ["wait", "Waiting for you"] : ["wait", "Waiting for approval"], revision: inb ? ["wait", "Waiting for their update"] : ["bad", "Changes requested"], done: ["ok", "Accepted"] }[d.status] || ["wait", d.status];
    var acts = "";
    if (inb && d.status === "submitted") acts = '<button type="button" class="btn btn-primary btn-sm" data-act="dv-accept" data-v="' + d.id + '">Accept review</button><button type="button" class="btn btn-ghost btn-sm" data-act="dv-changes" data-v="' + d.id + '"' + ((d.rev || 0) >= 3 ? ' disabled title="Up to 3 change requests"' : "") + '>Request changes</button>';
    if (!inb && d.status === "revision") acts = '<button type="button" class="btn btn-primary btn-sm" data-act="dv-resubmit" data-v="' + d.id + '">Update and resubmit</button>';
    return '<article class="rv-card dv-card"><div class="dv-top"><a class="rv-who" href="#member/' + m.id + '">' + av(m) + "<span><strong>" + esc(m.name) + "</strong><small>" + (inb ? "Reviewed you" : "You reviewed them") + " · " + esc((m.biz ? m.biz + " · " : "") + m.trade) + '</small></span></a><span class="status ' + pill[0] + '">' + pill[1] + "</span></div>" +
      (d.text ? '<blockquote class="dv-q">' + esc(d.text) + "</blockquote>" : "") + (d.url && /^https?:\/\//i.test(d.url) ? '<p class="dv-link"><a href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer">Open the Google review</a></p>' : "") +
      '<ul class="dv-thread">' + d.thread.map(function (e) { return dvEvent(d, e); }).join("") + "</ul>" + (acts ? '<div class="dv-acts">' + acts + "</div>" : "") + "</article>";
  }
  function dvBody() {
    var L = S.deliv || [], need = dvNeeds(), needIds = need.map(function (d) { return d.id; });
    var wait = L.filter(function (d) { return needIds.indexOf(d.id) < 0 && d.status !== "done"; }), done = L.filter(function (d) { return d.status === "done"; });
    var sec = function (lbl, arr) { return arr.length ? '<p class="rv-lbl">' + lbl + "</p>" + arr.map(dvCard).join("") : ""; };
    return sec("Needs your attention (" + need.length + ")", need) + sec("Waiting on them", wait) + sec("Accepted", done) || '<p class="muted">Nothing here yet. When a buddy submits a Google Review for you, or you submit one, it shows up here to accept or update.</p>';
  }
  function pageReviews(tab) {
    if (tab) REVTAB = tab;
    if (!S.signedIn) return pageHero("Google Reviews", "Genuine Google Reviews and Google Business Review swaps with your buddies.", "img/illust-panel-google-reviews.jpg") + signinPrompt("your Google Reviews");
    var open = S.requests.filter(function (r) { return r.status === "open"; }).length;
    var needN = dvNeeds().length; var tabs = [["received", "Received (" + S.received.length + ")"], ["deliver", "Approvals (" + needN + ")"], ["swaps", "Swap requests (" + open + ")"], ["pending", "You asked (" + S.pending.length + ")"]];
    var body = "";
    if (REVTAB === "received") {
      body = '<p class="rv-lbl">They left you a Google review</p>' + (S.received.map(function (r) { var m = byId(r.from); if (!m) return ""; var rq = openReqFor(r.from);
        return '<article class="rv-card"><div class="rv-msg"><div class="rv-line">' + (rq ? '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>' : '<span class="rv-tick">&#10003;</span>') + "<b>" + esc(first(m)) + " left you a Google review.</b></div>" +
          dayCounts(m) + (rq && revToday(m) >= 3 ? revLockBox(3) : "") + (rq && !(revToday(m) >= 3) ? '<button type="button" class="rv-back" data-act="leave-review" data-v="' + rq.id + '"><svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Review back</button>' : "") + (rq ? "" : '<span class="rv-done">Reviewed &#10003;</span>') + '</div>' +
          '<a class="rv-who" href="#member/' + m.id + '">' + av(m) + "<span><strong>" + esc(m.name) + "</strong><small>" + esc((m.biz ? m.biz + " \u00b7 " : "") + m.trade) + "</small></span></a></article>"; }).join("") || '<p class="muted">No reviews received yet. Ask a buddy to leave you one.</p>');
      var rr = S.requests.filter(function (r) { return r.status === "open" && byId(r.from); });
      if (rr.length) body += '<p class="rv-lbl" style="margin-top:18px">Requests received</p>' + rr.map(function (r) { var m = byId(r.from), n = revToday(m), lk = n >= 3;
        return '<article class="rv-card"><a class="rv-who" href="#member/' + m.id + '">' + av(m) + "<span><strong>" + esc(m.name) + "</strong><small>" + esc((m.biz ? m.biz + " \u00b7 " : "") + (r.when || "Today")) + "</small></span></a>" + revTodayLine(n) + (lk ? revLockBox(n) : '<button type="button" class="rv-write" data-act="leave-review" data-v="' + r.id + '">Write review</button>') + "</article>"; }).join("");
    } else if (REVTAB === "deliver") {
      body = dvBody();
    } else if (REVTAB === "swaps") {
      body = S.requests.map(function (r) { var m = byId(r.from); return '<div class="review">' + av(m) + '<div><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><a href="#member/' + m.id + '" style="font-weight:800;color:var(--ink);text-decoration:none">' + esc(m.name) + "</a>" + (r.status === "open" ? '<span class="status wait">Waiting for you</span>' : '<span class="status ok">Google Review left</span>') + '</div><p style="margin:4px 0 0">' + esc(r.text) + "</p>" + (r.status === "open" ? '<div class="actions"><button type="button" class="btn btn-navy btn-sm" data-act="leave-review" data-v="' + r.id + '">Leave Google Review</button><a class="btn btn-ghost btn-sm" href="#messages/' + m.id + '">Message</a></div>' : "") + "</div></div>"; }).join("");
    } else {
      body = S.pending.length ? S.pending.map(function (r) { var m = byId(r.to); return '<div class="review">' + av(m) + '<div><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><a href="#member/' + m.id + '" style="font-weight:800;color:var(--ink);text-decoration:none">' + esc(m.name) + '</a><span class="status ' + (r.status === "waiting" ? "wait" : "ok") + '">' + ({ waiting: "Waiting", reminded: "Reminded", replied: "Reviewed you" }[r.status] || r.status) + '</span> <span class="muted">' + esc(r.when) + '</span></div><p style="margin:4px 0 0">' + esc(r.text) + '</p><div class="actions">' + (r.status === "replied" ? "" : '<button type="button" class="btn btn-ghost btn-sm" data-act="remind" data-v="' + r.id + '">Send a reminder</button>' + (LIVE() ? "" : '<button type="button" class="btn btn-ghost btn-sm" data-act="demo-reply" data-v="' + r.id + '">Demo: buddy reviews me</button>')) + '</div></div></div>'; }).join("") : '<p class="muted">You haven’t asked anyone yet.</p>';
    }
    if (S.settings.swapOn === undefined) S.settings.swapOn = true;
    var swapOn = !!S.settings.swapOn, gc = !!S.settings.googleConnected;
    var head = '<div class="view-wrap" style="padding-bottom:0"><div class="dash-tiles rv-tiles"><a class="dash-tile link" href="#report/received"><b>' + (LIVE() && S.todayRec != null ? S.todayRec : Math.min(S.received.length, 3)) + ' of 3</b><span>Received today</span><i class="tile-go">Full report &rarr;</i></a><a class="dash-tile link" href="#report/given"><b>' + (LIVE() ? (S.todayGave != null ? S.todayGave : 0) : (S.given == null ? 2 : Math.min(S.given, 3))) + ' of 3</b><span>Left today</span><i class="tile-go">Full report &rarr;</i></a><a class="dash-tile link" href="#report/waiting"><b>' + open + '</b><span>Waiting for you</span><i class="tile-go">Full report &rarr;</i></a></div>' + capLine((LIVE() && S.todayRec != null ? S.todayRec : Math.min(S.received.length, 3)), 3) +
      '<div class="card rv-swap">' + toggleRow("swapOn", "Swap Google Reviews", swapOn ? "On: buddies in your areas can ask you for a Google Review, and you can ask them." : "Off: you won’t get new swap requests until you turn this back on.") +
      '<div class="row"><div><strong>Google Business Profile</strong><p class="muted">' + (gc ? "Connected (demo)" : "Connect so members can link straight to your Google reviews.") + '</p></div><a class="btn ' + (gc ? "btn-ghost" : "btn-primary") + ' btn-sm" href="#google-connect">' + (gc ? "Manage" : "Connect") + "</a></div></div></div>";
    return pageHero("Google Reviews", "Genuine Google Reviews and Google Business Review swaps with your buddies.", "") + crumb([["Home", "home"], ["Google Reviews"]]) + head +
      '<div class="view-wrap"><div class="sec-title"><div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button type="button" role="tab" aria-selected="' + (REVTAB === t[0]) + '" class="chip' + (REVTAB === t[0] ? " on" : "") + '" data-act="rev-tab" data-v="' + t[0] + '">' + t[1] + "</button>"; }).join("") + '</div><button type="button" class="btn btn-primary" data-act="ask-review" data-v="">Ask for a Google Review</button></div>' +
      (needN && REVTAB !== "deliver" ? '<a class="dv-banner" href="#deliver"><b>' + needN + (needN === 1 ? " review needs" : " reviews need") + ' your attention</b><span>Accept it, ask for changes, or send an update &rarr;</span></a>' : "") + '<div class="card">' + body + '</div><p class="note">Only ask buddies you’ve actually worked with. Google Reviews should describe real work.</p></div>';
  }

  var RECF = { show: "open", area: "all" };
  function pageRecs(show) {
    if (show) RECF.show = show;
    var areas = ["all"].concat(S.myRegions);
    var list;
    if (RECF.show === "promo") {
      var promos = S.promo.filter(function (p) { return RECF.area === "all" || byId(p.member).regions.indexOf(RECF.area) > -1; });
      list = !promos.length ? '<div class="card"><h3>Nothing in the promo queue here</h3><p>No members in this area asked to be shared yet.</p></div>' : promos.map(function (p) { var m = byId(p.member); return '<article class="card rec">' + av(m) + '<div><div style="font-weight:800">' + esc(m.name) + ' · Promo queue</div><p style="margin:4px 0 0">' + esc(p.text) + '</p><p class="muted" style="margin:6px 0 0;font-size:13px">' + (p.shared ? "Marked as shared by you" : "Waiting for you to share, if you know their work") + '</p></div><div class="actions" style="margin:0;flex-direction:column"><button type="button" class="btn btn-fb btn-sm" data-act="promo-share" data-v="' + p.id + '">' + (p.shared ? "Shared ✓" : "Copy post for Facebook") + '</button><a class="btn btn-ghost btn-sm" href="#member/' + m.id + '">View profile</a></div></article>'; }).join("");
    } else {
      var items = S.recs.filter(function (r) { return (RECF.show === "mine" ? r.mine : !r.mine) && (RECF.area === "all" || r.region === RECF.area); });
      list = items.length ? items.map(function (r) {
        var m = byId(r.member);
        var acts = r.mine ? '<button type="button" class="btn btn-ghost btn-sm" data-act="rec-close" data-v="' + r.id + '">Mark as filled</button>'
          : (r.kind === "fb" ? '<a class="btn btn-fb btn-sm" href="#fb-recommend/' + r.id + '">Recommend on Facebook</a>' : '<a class="btn btn-primary btn-sm" href="#messages/' + m.id + '">Say hi</a>') + '<a class="btn btn-ghost btn-sm" href="#member/' + m.id + '">View profile</a>' + (r.kind === "new" && S.friends[m.id] !== "friends" ? '<button type="button" class="btn btn-fb btn-sm" data-act="friend" data-v="' + m.id + '">' + (S.friends[m.id] === "sent" ? "Request sent" : "Add friend") + "</button>" : "");
        return '<article class="card rec">' + (r.mine ? av(null) : av(m)) + '<div><div style="font-weight:800">' + esc(r.title) + '</div><p style="margin:4px 0 0;color:var(--text)">' + esc(r.text) + '</p><p class="muted" style="margin:6px 0 0;font-size:13px">' + esc(r.meta) + '</p></div><div class="actions" style="margin:0;flex-direction:column">' + acts + "</div></article>";
      }).join("") : '<div class="card"><h3>Nothing here yet</h3><p>' + (RECF.show === "mine" ? "You haven’t asked for a recommendation yet." : "No requests in this area right now.") + '</p><div class="actions"><a class="btn btn-primary btn-sm" href="#rec-compose">Ask for a recommendation</a></div></div>';
    }
    function chip(act, v, label, on) { return '<button type="button" class="chip' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-act="' + act + '" data-v="' + esc(v) + '">' + esc(label) + "</button>"; }
    return pageHero("Recommendations", "Requests in your areas, including ones members shared from Facebook groups.", "img/illust-panel-facebook-recs.jpg") + crumb([["Home", "home"], ["Recommendations"]]) +
      '<div class="split"><aside class="side" aria-label="Recommendation filters"><h2>Recommendations</h2><div class="field"><span>Show</span><div class="chips">' + chip("rec-show", "open", "Open requests", RECF.show === "open") + chip("rec-show", "mine", "My posts", RECF.show === "mine") + chip("rec-show", "promo", "Promo queue", RECF.show === "promo") + '</div></div>' +
      '<div class="field"><span>Areas</span><div class="chips">' + areas.map(function (a) { return chip("rec-area", a, a === "all" ? "All my areas" : a, RECF.area === a); }).join("") + '</div></div><a class="btn btn-primary" style="width:100%" href="#rec-compose">Ask for a recommendation</a></aside>' +
      '<div><p class="muted" style="margin:0 0 12px">' + (RECF.show === "promo" ? "Members who asked to be shared. Only share people whose work you know." : "Requests in your areas, including ones members shared from Facebook groups.") + " " + mock() + '</p><div class="feed">' + list + "</div></div></div>";
  }
  function pageRecCompose() {
    return pageHero("Ask for a recommendation", "Post a request to members in your areas. Nothing is posted to Facebook.", "img/illust-panel-facebook-recs.jpg") + crumb([["Home", "home"], ["Recommendations", "recommendations"], ["Ask for a recommendation"]]) +
      '<div class="view-wrap" style="max-width:720px"><form class="card" id="recForm"><label class="field"><span>Trade you need</span><select id="rcTrade">' + TRADES.map(function (t) { return "<option>" + t + "</option>"; }).join("") + '</select></label><label class="field"><span>Area</span><select id="rcArea">' + dirRegionList().map(function (r) { return "<option" + (r === S.myRegions[0] ? " selected" : "") + ">" + r + "</option>"; }).join("") + '</select></label><label class="field"><span>Details</span><textarea id="rcText" placeholder="What’s the job, and when?">Need a quote this week for a small job.</textarea></label><div class="actions"><button type="submit" class="btn btn-primary">Post request</button><a class="btn btn-ghost" href="#recommendations">Cancel</a></div></form></div>';
  }
  function pageFbRecommend(id) {
    var r = S.recs.filter(function (x) { return x.id === id; })[0] || S.recs[0];
    var cands = M.filter(function (m) { return r.title.indexOf(m.trade) === 0 || m.trade === "Plumber"; }).filter(function (m, i, a) { return a.indexOf(m) === i; });
    var pick = cands[0];
    return pageHero("Recommend on Facebook", "Pick someone whose work you know. You post it yourself — Rate Buddies never posts for you.", "img/illust-panel-facebook-recs.jpg") + crumb([["Home", "home"], ["Recommendations", "recommendations"], ["Recommend on Facebook"]]) +
      '<div class="view-wrap" style="max-width:820px"><div class="card"><div class="rstep" style="color:var(--fb)">Request from a Facebook group</div><h3>' + esc(r.title) + "</h3><p>" + esc(r.text) + '</p><p class="muted" style="font-size:13px;margin-top:6px">' + esc(r.meta) + "</p></div>" +
      '<form class="card" id="fbrForm" style="margin-top:16px"><label class="field"><span>Who do you recommend?</span><select id="fbrWho">' + cands.map(function (m) { return '<option value="' + m.id + '">' + esc(m.name) + " · " + esc(m.biz) + "</option>"; }).join("") + '</select></label><label class="field"><span>Your recommendation (edit it)</span><textarea id="fbrText">' + esc(fbText(pick)) + '</textarea></label><div class="actions"><button type="button" class="btn btn-fb" data-act="fbr-copy">Copy text</button><button type="button" class="btn btn-ghost" data-act="fbr-open">Open the Facebook group</button><a class="btn btn-ghost" href="#recommendations">Back to requests</a></div></form></div>';
  }
  function fbText(m) { return "I can recommend " + m.name + " from " + m.biz + " — " + m.trade.toLowerCase() + " in " + m.regions.join(" and ") + ". " + m.reviews + " Google Reviews. Happy to vouch for their work."; }

  function pageBadges() {
    var gave = S.vouchesGave.map(function (v) { var m = byId(v.to); return '<div class="review">' + av(m) + '<div><div style="font-weight:800">To ' + esc(m.name) + '</div><p style="margin:4px 0 0">' + esc(v.text) + "</p></div></div>"; }).join("") || '<p class="muted">You haven’t left a vouch yet.</p>';
    return pageHero("Badges and vouches", "Badges show members who turn up, do good work and help others in the circle.", "img/illust-banner-directory.jpg") + crumb([["Home", "home"], ["Badges"]]) +
      '<div class="view-wrap"><h2 style="margin:0 0 12px">How badges work</h2><div class="badge-tiles">' +
      '<div class="card"><span class="badge-ico" style="background:#FFF6E0;color:#8A5A00">★</span><h3>Trusted</h3><p>3 vouches from members in your areas.</p></div>' +
      '<div class="card"><span class="badge-ico" style="background:#E8F1FD;color:#0D3F9C">G</span><h3>Reviewer</h3><p>Left 5 genuine Google Reviews for real work.</p></div>' +
      '<div class="card"><span class="badge-ico" style="background:#E7F8F1;color:#066B4C">✓</span><h3>Connector</h3><p>Answered 5 recommendation requests.</p></div></div>' +
      (S.signedIn ? '<div class="cols-3" style="grid-template-columns:1fr 1fr;margin-top:18px"><div class="card"><div class="sec-title"><h2>Vouches you received</h2><span class="status ok">Trusted badge</span></div>' + S.vouchesGot.map(function (v) { var m = byId(v.from); return '<div class="review">' + av(m) + '<div><div style="font-weight:800">' + esc(m.name) + '</div><p style="margin:4px 0 0">' + esc(v.text) + "</p></div></div>"; }).join("") + '</div><div class="card"><div class="sec-title"><h2>Vouches you gave</h2><button type="button" class="btn btn-primary btn-sm" data-act="vouch" data-v="">Leave a vouch</button></div>' + gave + "</div></div>" : signinPrompt("your vouches")) + "</div>";
  }

  var THREAD = null;
  function threadName(k) { return k === "group" ? "Hills tradies (group)" : byId(k).name; }


  /* ---------- Connect an AI assistant (paid plans) ---------- */
  var AI = { tokens: [], pending: [], audit: [], newToken: null, loaded: false, busy: false };
  window.RB_AI = AI;
  if (!LIVE()) { AI.pending = [{ id: "ai-demo-1", status: "pending", summary: "Review swap request to Luca Moretti (asks for a picture)", to: "luca", note: "Hi Luca, would you like to swap Google reviews?", kind: "swap", picture: true, created: "Just now" }]; AI.loaded = true; }
  function aiPaid() { if (!LIVE()) return true; var b = (RBL.billing || {}).row; return !!(b && (b.status === "active" || b.status === "trialing")) || !!(S.me && S.me.role === "admin"); }
  function aiUrl() { return (LIVE() && RBL.mcpUrl) ? RBL.mcpUrl : "https://gbkammdluulczowcergu.supabase.co/functions/v1/mcp"; }
  function aiDate(iso) { try { return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Perth" }); } catch (e) { return ""; } }
  function pageAiConnect() {
    if (!S.signedIn) return pageHero("Connect your AI", "Let your own AI assistant help you find buddies.", "img/illust-banner-account.jpg") + signinPrompt("Connect your AI");
    var url = aiUrl(), paid = aiPaid();
    var gate = paid ? "" : '<div class="card ai-gate"><h3>Part of the paid plan</h3><p>Connecting an AI assistant is included with a Rate Buddies plan. Start your plan to turn it on.</p><div class="actions"><a class="btn btn-primary btn-sm" href="#subscription">See plans</a></div></div>';
    var how = '<div class="card ai-how"><h3>What your assistant can do</h3><ul class="ai-list"><li><b>Find buddies.</b> "Who nearby has not left a review today?"</li><li><b>Check your day.</b> Your counts, waiting requests and reviews to check.</li><li><b>Propose a request.</b> It never sends on its own. You approve every request in your Inbox.</li></ul><p class="muted">Pictures for reviews are always added by you in the app. Assistants only see public profile details. Limits still apply: 3 received and 3 left per day.</p></div>';
    var form = paid ? '<div class="card ai-new"><h3>Connect an assistant</h3><label class="field"><span>Name (so you can tell them apart)</span><input id="aiName" maxlength="60" placeholder="e.g. Claude on my laptop"></label>' +
      '<div class="ai-perm"><label class="ai-opt"><input type="radio" name="aiScope" value="read" checked><span class="ai-box"></span><span><b>Read only</b><small>Find buddies and see your counts.</small></span></label><label class="ai-opt"><input type="radio" name="aiScope" value="act"><span class="ai-box"></span><span><b>Read and propose requests</b><small>It can draft swap requests. You still approve each one.</small></span></label></div>' +
      '<div class="actions"><button type="button" class="btn btn-primary btn-sm" data-act="ai-create"' + (AI.busy ? " disabled" : "") + ">Create connection</button></div></div>" : "";
    var tok = AI.newToken ? '<div class="card ai-token"><h3>Your access token</h3><p><b>Copy it now.</b> It is shown only once. Paste it into your assistant as the Authorization header: <code>Bearer</code> then the token.</p><div class="ai-copy"><input readonly id="aiTok" value="' + esc(AI.newToken) + '"><button type="button" class="btn btn-ghost btn-sm" data-act="ai-copy" data-v="aiTok">Copy</button></div><p class="muted">Server address</p><div class="ai-copy"><input readonly id="aiUrl" value="' + esc(url) + '"><button type="button" class="btn btn-ghost btn-sm" data-act="ai-copy" data-v="aiUrl">Copy</button></div><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-act="ai-done">I have saved it</button></div></div>' : "";
    var live = AI.tokens.filter(function (t) { return !t.revoked_at; });
    var list = '<div class="card ai-conns"><h3>Connected assistants</h3>' + (live.length ? live.map(function (t) { return '<div class="ai-row"><div><b>' + esc(t.name) + '</b><small>' + (t.scope === "act" ? "Read and propose" : "Read only") + " · created " + esc(aiDate(t.created_at)) + (t.last_used_at ? " · last used " + esc(aiDate(t.last_used_at)) : " · not used yet") + '</small></div><button type="button" class="btn btn-ghost btn-sm" data-act="ai-revoke" data-v="' + esc(t.id) + '">Disconnect</button></div>'; }).join("") : '<p class="muted">Nothing connected yet.</p>') + "</div>";
    var act = '<div class="card ai-act"><h3>Recent assistant activity</h3>' + (AI.audit.length ? AI.audit.slice(0, 8).map(function (a) { return '<div class="ai-row"><div><b>' + esc(a.tool.replace(/_/g, " ")) + (a.ok ? "" : " (failed)") + "</b><small>" + esc(aiDate(a.created_at)) + (a.detail ? " · " + esc(a.detail) : "") + "</small></div></div>"; }).join("") : '<p class="muted">Nothing yet. Every request your assistant makes is listed here.</p>') + "</div>";
    var setup = '<div class="card ai-setup"><h3>How to connect</h3><ol class="ai-list"><li>Create a connection above and copy the token and server address.</li><li><b>Claude Code:</b> run <code>claude mcp add --transport http rate-buddies ' + esc(url) + ' --header "Authorization: Bearer YOUR_TOKEN"</code></li><li><b>Other assistants</b> that let you add a custom MCP server with a header (Claude, ChatGPT and Grok all support custom servers): add the address and the Authorization header.</li></ol><p class="muted">Apps that support sign-in-with-approval (no token to paste) will send you to a page here to approve the connection. ChatGPT currently allows custom servers on Business and Enterprise workspaces only.</p></div>';
    return acctShell("ai-connect", "Connect your AI", "Let your own AI assistant find buddies and draft requests. You stay in control.", gate + how + form + tok + list + act + setup);
  }

  /* ---------- Approve an AI app (OAuth consent) ---------- */
  var AZ = { name: "", busy: false, err: "", demoDone: false };
  function azParams(p) {
    var q = p.q || {};
    if (q.client_id) { try { sessionStorage.setItem("rb_ai_auth", JSON.stringify(q)); } catch (e) {} return q; }
    try { return JSON.parse(sessionStorage.getItem("rb_ai_auth") || "null") || {}; } catch (e) { return {}; }
  }
  function azBack(q, extra) {
    try { sessionStorage.removeItem("rb_ai_auth"); } catch (e) {}
    var u = q.redirect_uri + (q.redirect_uri.indexOf("?") > -1 ? "&" : "?") + extra + (q.state ? "&state=" + encodeURIComponent(q.state) : "");
    location.href = u;
  }
  function pageAiAuthorize(p) {
    var q = azParams(p);
    if (!q.client_id || !q.redirect_uri || !q.code_challenge) return pageHero("Approve an AI app", "Connect an AI assistant to your account.", "img/illust-banner-account.jpg") + '<div class="view-wrap"><div class="card prompt-card"><h2 style="margin:0 0 8px">Nothing to approve</h2><p class="muted">Start the connection from your AI app, then come back here to approve it.</p><div class="actions"><a class="btn btn-ghost" href="#ai-connect">Connect your AI</a></div></div></div>';
    if (!S.signedIn) return pageHero("Approve an AI app", "Sign in first, then approve the connection.", "img/illust-banner-account.jpg") + signinPrompt("this request");
    if (!AZ.name && LIVE() && RBL.aiOauthInfo) { RBL.aiOauthInfo(q.client_id, q.redirect_uri).then(function (n) { AZ.name = n || "Unknown app"; rerender(); }); }
    var nm = AZ.name || (LIVE() ? "this app" : "Claude");
    if (!LIVE() && !AZ.name) AZ.name = "Claude";
    var paid = aiPaid(), wantAct = (q.scope || "") === "act";
    if (AZ.demoDone) return '<div class="view-wrap"><div class="card prompt-card"><h2 style="margin:0 0 8px">Connected (demo)</h2><p class="muted">In the live site this sends you back to ' + esc(nm) + '.</p><div class="actions"><a class="btn btn-ghost" href="#ai-connect">Back to Connect your AI</a></div></div></div>';
    var body = '<div class="card ai-new"><h3>' + esc(nm) + ' wants to connect to your Rate Buddies account</h3>' +
      '<p class="muted">Only approve if you started this from your own AI app.</p>' +
      '<ul class="ai-list"><li>Find buddies and see your daily counts.</li><li>Draft swap requests. <b>Nothing is sent until you approve it in your Inbox.</b></li><li>It never sees your password, messages or private details.</li></ul>' +
      (paid ? '<div class="ai-perm"><label class="ai-opt"><input type="radio" name="azScope" value="read"' + (wantAct ? "" : " checked") + '><span class="ai-box"></span><span><b>Read only</b><small>Find buddies and see your counts.</small></span></label><label class="ai-opt"><input type="radio" name="azScope" value="act"' + (wantAct ? " checked" : "") + '><span class="ai-box"></span><span><b>Read and propose requests</b><small>You still approve each one.</small></span></label></div>' +
      (AZ.err ? '<p class="muted" style="color:#B91C1C">' + esc(AZ.err) + "</p>" : "") +
      '<div class="actions"><button type="button" class="btn btn-primary btn-sm" data-act="az-approve"' + (AZ.busy ? " disabled" : "") + '>Approve</button><button type="button" class="btn btn-ghost btn-sm" data-act="az-deny">Cancel</button></div>'
        : '<div class="ai-gate"><p>Connecting an AI assistant is part of the paid plan.</p><div class="actions"><a class="btn btn-primary btn-sm" href="#subscription">See plans</a><button type="button" class="btn btn-ghost btn-sm" data-act="az-deny">Cancel</button></div></div>') + "</div>";
    return acctShell("ai-connect", "Approve an AI app", "Check the app name, choose what it can do, then approve.", body);
  }
  function aiPendingItems() {
    return (AI.pending || []).filter(function (p) { return p.status === "pending"; }).map(function (p) {
      var m = byId(p.to || (p.payload && p.payload.to)); if (!m) return null;
      var pl = p.payload || p, kind = pl.kind === "one_way" ? "one" : "swap";
      return { k: "ai:" + p.id, st: "new", ai: p.id, who: m.id, w: p.created && /\d{4}/.test(p.created) ? aiDate(p.created) : (p.created || "Recently"), kind: kind, pic: !!pl.picture, line: "Your assistant drafted a request for " + first(m), text: pl.note || "", tl: [["Your assistant drafted: " + (p.summary || ""), ""]] };
    }).filter(function (x) { return x; });
  }
  function aiDecide(id, ok) {
    var p = AI.pending.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    if (LIVE()) { RBL.aiDecide(id, ok).then(function (res) { if (res) { toast(ok ? (/^failed/.test(res) ? res : "Approved. Your request was sent.") : "Declined. Nothing was sent."); rerender(); } }); return; }
    p.status = ok ? "approved" : "declined";
    if (ok) S.pending.unshift({ id: "pd" + Date.now(), to: p.to, text: "Asked " + first(byId(p.to)) + (p.kind === "one_way" ? " for a Google Business Review." : " for a Google review swap."), status: "waiting", when: "Just now" });
    save(); toast(ok ? "Approved (demo). Your request would be sent now." : "Declined. Nothing was sent."); rerender();
  }

  /* ---------- Inbox: requests, approvals and messages in one place ---------- */
  var IB = { tab: "all", sel: null, q: "", open: false };
  var IBCAT = { new: "act", todo: "act", check: "act", msg: "act", sent: "wait", changes: "wait", out: "wait", done: "done" };
  var IBLAB = { new: ["Needs your answer", "act"], todo: ["Your turn", "act"], check: ["Check their review", "act"], msg: ["Message", "msg"], sent: ["Waiting for them", "wait"], changes: ["Changes requested", "wait"], out: ["Waiting for their answer", "wait"], done: ["Done", "ok"] };
  function ibWho(it) { var m = byId(it.who); if (m) return { m: m, n: m.name, f: first(m) }; return { m: null, n: it.who === "group" ? "Hills tradies" : String(it.who), f: it.who === "group" ? "The group" : String(it.who) }; }
  function ibItems() {
    var out = [];
    (S.requests || []).forEach(function (q) {
      if (q.status !== "open") return; var m = byId(q.from); if (!m) return;
      var sw = /swap/i.test(q.text || ""), pic = /picture|photo/i.test(q.text || "");
      out.push({ k: "rq:" + q.id, st: "new", who: q.from, w: q.when || "Recently", kind: sw ? "swap" : "one", pic: pic, line: sw ? "Wants to swap Google reviews" : "Asked for a Google review", text: q.text || "", rq: q.id, tl: [[first(m) + " asked you for a " + (sw ? "review swap" : "Google review"), q.when || ""]] });
    });
    aiPendingItems().forEach(function (x) { out.push(x); });
    (S.deliv || []).forEach(function (d) {
      var m = byId(d.who); if (!m) return; var f = first(m), st, line;
      if (d.dir === "in" && d.status === "submitted") { st = "check"; line = f + " submitted a review"; }
      else if (d.dir === "out" && d.status === "revision") { st = "todo"; line = f + " asked you for changes"; }
      else if (d.dir === "out" && d.status === "submitted") { st = "sent"; line = "Review sent. Waiting for " + f; }
      else if (d.dir === "in" && d.status === "revision") { st = "changes"; line = "You asked " + f + " for changes"; }
      else if (d.status === "done") { st = "done"; line = d.dir === "in" ? "You accepted " + f + "’s review" : f + " accepted your review"; }
      else return;
      var th = d.thread || [], last = th[th.length - 1];
      out.push({ k: "dv:" + d.id, st: st, who: d.who, w: (last && last.w) || "Recently", kind: "review", line: line, dv: d.id, text: d.text || "", link: d.url || "",
        tl: th.map(function (e) { var by = e.by === "me" ? "You" : f, what = { submitted: "submitted the review", resubmitted: "sent an update", changes: "asked for changes", accepted: "accepted the review" }[e.kind] || e.kind; return [by + " " + what + (e.note ? ": " + e.note : ""), e.w || ""]; }) });
    });
    (S.pending || []).forEach(function (pd) {
      var m = byId(pd.to); if (!m || pd.status !== "waiting") return;
      out.push({ k: "pd:" + pd.id, st: "out", who: pd.to, w: pd.when || "Recently", kind: /swap/i.test(pd.text || "") ? "swap" : "one", line: "You asked " + first(m) + " for a review", text: pd.text || "", tl: [["You asked " + first(m) + " for a review", pd.when || ""]] });
    });
    Object.keys(S.threads || {}).forEach(function (k) {
      var t = S.threads[k]; if (!t || !t.length) return; if (k !== "group" && !byId(k)) return;
      var l = t[t.length - 1];
      out.push({ k: "ch:" + k, st: "msg", who: k, w: l.w || "", unread: !l.me, kind: "msg", line: (l.me ? "You: " : "") + (l.t || ""), chat: t.slice(-5), tl: [] });
    });
    return out;
  }
  function ibPass(it, t) { var c = IBCAT[it.st]; if (t === "all") return true; if (t === "act") return c === "act"; if (t === "wait") return c === "wait"; if (t === "msg") return it.kind === "msg"; if (t === "done") return c === "done"; return true; }
  function ibCounts(list) { var c = { all: list.length, act: 0, wait: 0, msg: 0, done: 0 }; list.forEach(function (it) { var k = IBCAT[it.st]; if (it.st === "msg" && !it.unread) { c.msg++; return; } if (k === "act") c.act++; if (k === "wait") c.wait++; if (k === "done") c.done++; if (it.kind === "msg") c.msg++; }); return c; }
  function ibChips(it) {
    var h = ""; if (it.kind === "swap") h += '<span class="ib-chip swap">Review swap</span>'; if (it.kind === "one") h += '<span class="ib-chip one">One-way review</span>'; if (it.pic) h += '<span class="ib-chip pic">Picture requested</span>';
    var l = IBLAB[it.st]; if (it.st === "msg" && !it.unread) l = ["Chat", "msg"]; if (it.ai) { h = '<span class="ib-chip ai">From your assistant</span>' + h; l = ["Needs your approval", "act"]; } return h + '<span class="ib-chip ' + l[1] + '">' + l[0] + "</span>";
  }
  function ibRows() {
    var list = ibItems(), q = (IB.q || "").toLowerCase();
    var rows = list.filter(function (it) { if (!ibPass(it, IB.tab)) return false; if (it.st === "msg" && IB.tab === "act" && !it.unread) return false; return !q || (ibWho(it).n + " " + it.line).toLowerCase().indexOf(q) > -1; });
    var ord = { act: 0, wait: 1, done: 2 }; rows.forEach(function (it, i) { it._i = i; });
    rows.sort(function (a, b) { var ca = (a.st === "msg" && !a.unread) ? "wait" : IBCAT[a.st], cb = (b.st === "msg" && !b.unread) ? "wait" : IBCAT[b.st]; return (ord[ca] - ord[cb]) || (a._i - b._i); });
    return rows;
  }
  function ibListHtml() {
    var rows = ibRows(), h = "", last = "";
    rows.forEach(function (it) {
      var k = (it.st === "msg" && !it.unread) ? "wait" : IBCAT[it.st];
      if (k !== last) { last = k; h += '<div class="ib-grp">' + ({ act: "Needs your action", wait: "Waiting on others", done: "Done" })[k] + "</div>"; }
      var p = ibWho(it);
      h += '<div class="ib-it' + (it.k === IB.sel ? " sel" : "") + (it.unread ? " unr" : "") + '" role="button" tabindex="0" data-act="ib-sel" data-v="' + esc(it.k) + '">' + (p.m ? av(p.m) : '<span class="av">HT</span>') + '<div class="ib-im"><div class="ib-l1"><span class="ib-nm">' + esc(p.n) + '</span><span class="ib-wh">' + esc(it.w) + '</span></div><div class="ib-l2">' + esc(it.line) + '</div><div class="ib-chips">' + ibChips(it) + "</div></div></div>";
    });
    return h || '<div class="ib-empty"><b>Nothing here</b>Requests, approvals and messages will show up in this list.</div>';
  }
  function ibActions(it) {
    var p = ibWho(it), f = p.f;
    if (it.ai) return '<div class="ib-acts"><button type="button" class="btn btn-primary btn-sm" data-act="ai-approve" data-v="' + esc(it.ai) + '">Approve and send</button><button type="button" class="btn btn-ghost btn-sm" data-act="ai-decline" data-v="' + esc(it.ai) + '">Decline</button></div><p class="ib-hint">Nothing has been sent. It is only sent if you approve.</p>';
    if (it.st === "new") return '<div class="ib-acts"><button type="button" class="btn btn-primary btn-sm" data-act="leave-review" data-v="' + it.rq + '">' + gG(16) + ' Leave my review</button>' + (LIVE() ? "" : '<button type="button" class="btn btn-ghost btn-sm" data-act="ib-skip" data-v="' + it.rq + '">Not now</button>') + '<a class="btn btn-ghost btn-sm" href="#messages/' + it.who + '">Message ' + esc(f) + '</a></div><p class="ib-hint">' + (it.kind === "swap" ? esc(f) + " is notified when you submit. Then " + esc(f) + " leaves one for you." : "You leave a review for " + esc(f) + ". You will not get one back.") + "</p>";
    if (it.st === "check") return '<div class="ib-acts"><button type="button" class="btn btn-primary btn-sm" data-act="dv-accept" data-v="' + it.dv + '">Accept review</button><button type="button" class="btn btn-ghost btn-sm" data-act="dv-changes" data-v="' + it.dv + '">Request changes</button></div><p class="ib-hint">You can ask for changes up to 3 times.</p>';
    if (it.st === "todo") return '<div class="ib-acts"><button type="button" class="btn btn-primary btn-sm" data-act="dv-resubmit" data-v="' + it.dv + '">Update my review</button></div>';
    if (it.st === "msg") return '<div class="ib-acts"><a class="btn btn-primary btn-sm" href="#messages/' + it.who + '">Open chat</a></div>';
    if (it.st === "done") return "";
    return '<div class="ib-banner"><b>Nothing to do right now</b>You will be notified as soon as ' + esc(f) + " replies.</div>";
  }
  function ibDetailHtml() {
    var it = ibItems().filter(function (x) { return x.k === IB.sel; })[0];
    if (!it) return '<div class="ib-empty" style="padding-top:90px"><b>Select an item</b>Pick a request or message on the left to see the details.</div>';
    var p = ibWho(it), m = p.m, f = p.f;
    var head = '<button type="button" class="ib-back" data-act="ib-back">&lsaquo; Inbox</button><div class="ib-dh">' + (m ? av(m, "av ib-big") : '<span class="av ib-big">HT</span>') + '<div class="ib-dt"><h2>' + esc(p.n) + "</h2>" + (m ? '<div class="ib-m">' + esc(m.trade) + " · " + esc(m.biz) + "</div>" + gstars(m) + '<div class="ib-links"><a href="#member/' + m.id + '">View profile</a></div>' : "") + "</div></div>" + (m ? dayCounts(m) : "");
    var ban = it.ai ? '<div class="ib-banner ai"><b>Drafted by your AI assistant</b>Review it, then approve or decline. It has not been sent.</div>' : it.kind === "swap" ? '<div class="ib-banner swap"><b>Review swap</b>You review ' + esc(f) + " and " + esc(f) + " reviews you." + (it.pic ? " " + esc(f) + " asked for a picture with the review." : "") + "</div>" : it.kind === "one" ? '<div class="ib-banner one"><b>One-way review</b>' + esc(f) + " is asking for a review only. You will not get one back." + (it.pic ? " A picture was requested." : "") + "</div>" : "";
    var tl = it.tl && it.tl.length ? '<ul class="ib-tl">' + it.tl.map(function (e, i) { return '<li' + (i === it.tl.length - 1 ? ' class="now"' : "") + ">" + esc(e[0]) + (e[1] ? "<small>" + esc(e[1]) + "</small>" : "") + "</li>"; }).join("") + "</ul>" : "";
    var body = "";
    if (it.chat) body = '<div class="ib-chat">' + it.chat.map(function (c) { return '<div class="ib-bub' + (c.me ? " me" : "") + '">' + esc(c.t || "") + "</div>"; }).join("") + "</div>";
    else if (it.text) body = '<div class="ib-msg">' + esc(it.text) + (it.link ? '<br><small>' + esc(it.link) + "</small>" : "") + "</div>";
    return head + '<div class="ib-db">' + ban + tl + body + ibActions(it) + "</div>";
  }
  function ibTabsHtml() {
    var c = ibCounts(ibItems()), T = [["all", "All"], ["act", "Needs action"], ["wait", "Waiting"], ["msg", "Messages"], ["done", "Done"]];
    return T.map(function (t) { var n = c[t[0]]; return '<button type="button" class="ib-tab' + (IB.tab === t[0] ? " on" : "") + '" data-act="ib-tab" data-v="' + t[0] + '">' + t[1] + "<i" + (n ? "" : ' class="z"') + ">" + n + "</i></button>"; }).join("");
  }
  function ibFill() {
    var l = document.getElementById("ibList"); if (!l) return;
    l.innerHTML = ibListHtml(); var t = document.getElementById("ibTabs"); if (t) t.innerHTML = ibTabsHtml(); var d = document.getElementById("ibDetail"); if (d) d.innerHTML = ibDetailHtml();
    var lay = document.getElementById("ibLayout"); if (lay) lay.classList.toggle("open", !!IB.open);
  }
  function pageInbox() {
    if (!S.signedIn) return pageHero("Inbox", "Your requests, approvals and messages in one place.", "img/illust-banner-directory.jpg") + signinPrompt("your inbox");
    var list = ibItems(), c = ibCounts(list);
    if (!IB.sel || !list.some(function (x) { return x.k === IB.sel; })) { var first_ = ibRows()[0]; IB.sel = first_ ? first_.k : null; }
    var sub = c.act ? c.act + " thing" + (c.act === 1 ? " needs" : "s need") + " your attention." : "You are all caught up.";
    return '<div class="view-wrap ib-wrap"><div class="ib-head"><div><h1 class="ib-h1">Inbox</h1><p class="ib-sub">' + sub + '</p></div></div>' + myDayCounts() +
      '<div class="ib-bar"><div class="ib-tabs" id="ibTabs">' + ibTabsHtml() + '</div><input class="ib-search" id="ibQ" placeholder="Search people or messages" aria-label="Search inbox" value="' + esc(IB.q) + '"></div>' +
      '<div class="ib-layout' + (IB.open ? " open" : "") + '" id="ibLayout"><div class="ib-list" id="ibList">' + ibListHtml() + '</div><div class="ib-detail" id="ibDetail">' + ibDetailHtml() + "</div></div></div>";
  }
  document.addEventListener("input", function (e) { if (e.target && e.target.id === "ibQ") { IB.q = e.target.value; var l = document.getElementById("ibList"); if (l) l.innerHTML = ibListHtml(); } });

  /* ---------- Top bar popovers (desktop): compact notifications + messages ---------- */
  function popHtml(kind) {
    var ns = visibleNotifs(), nUn = ns.filter(function (n) { return !n.read; }).length;
    var allK = Object.keys(S.threads || {}).filter(function (k) { var t = S.threads[k]; return t && t.length; });
    var mUn = allK.filter(function (k) { var t = S.threads[k], l = t[t.length - 1]; return l && !l.me; }).length;
    var tabs = '<div class="pp-h"><b>' + (kind === "ntf" ? "Notifications" : "Messages") + "</b></div>", h;
    if (kind === "ntf") {
      h = ns.slice(0, 6).map(function (n) { return '<a class="pp-i' + (n.read ? "" : " unr") + '" href="#' + esc(n.go || "notifications") + '" data-act="notif" data-v="' + esc(n.id) + '"><span class="pp-t">' + esc(n.t) + '</span><small>' + esc(n.w || "") + "</small></a>"; }).join("") || '<div class="pp-e">Nothing new yet.</div>';
      h += '<div class="pp-ft">' + (nUn ? '<button type="button" data-act="notif-all">Mark all read</button>' : "<span></span>") + '<a href="#notifications">See all</a></div>';
    } else {
      h = allK.slice(0, 6).map(function (k) { var t = S.threads[k], l = t[t.length - 1], m = byId(k), un = l && !l.me; return '<a class="pp-i' + (un ? " unr" : "") + '" href="#messages/' + esc(k) + '"><span class="pp-t"><b>' + esc(k === "group" ? "Hills tradies" : (m ? m.name : k)) + "</b> " + esc((l.me ? "You: " : "") + (l.t || "")) + "</span><small>" + esc(l.w || "") + "</small></a>"; }).join("") || '<div class="pp-e">No conversations yet.</div>';
      h += '<div class="pp-ft"><span></span><a href="#inbox">Open Inbox</a></div>';
    }
    return tabs + h;
  }
  function closePop() { var p = document.getElementById("topPop"); if (p) p.remove(); }
  document.addEventListener("click", function (e) {
    var ic = e.target.closest && e.target.closest(".app-ic[data-pop]");
    if (ic && window.innerWidth >= 992) {
      e.preventDefault(); var had = document.getElementById("topPop"), same = had && had.dataset.k === ic.dataset.pop; closePop(); if (same) return;
      var p = document.createElement("div"); p.id = "topPop"; p.className = "top-pop"; p.dataset.k = ic.dataset.pop; p.innerHTML = popHtml(ic.dataset.pop); document.body.appendChild(p); return;
    }
    var pt = e.target.closest && e.target.closest("[data-ptab]");
    if (pt) { var pp = document.getElementById("topPop"); if (pp) { pp.dataset.k = pt.dataset.ptab; pp.innerHTML = popHtml(pt.dataset.ptab); } return; }
    if (document.getElementById("topPop") && !(e.target.closest && e.target.closest("#topPop")) ) closePop();
    else if (e.target.closest && e.target.closest("#topPop a")) setTimeout(closePop, 0);
  }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePop(); });
  window.addEventListener("hashchange", closePop);
  function pageMessages(id) {
    if (!S.signedIn) return pageHero("Messages", "Chat with members in your areas.", "img/illust-banner-directory.jpg") + signinPrompt("your messages");
    var prefill = "";
    if (id) { if (!S.threads[id] && byId(id)) { S.threads[id] = []; save(); } THREAD = id; if (S.threads[id] && !S.threads[id].length) prefill = "Hi " + first(byId(id)) + "! "; }
    var keys = Object.keys(S.threads);
    if (!keys.length) return acctShell("messages", "Messages", "Chat with members in your areas.", '<div class="card"><p class="muted">No conversations yet. Open a member’s profile and tap <strong>Say hi</strong> to start one.</p><div class="actions"><a class="btn btn-primary" href="#directory">Find a Buddie</a></div></div>');
    if (!THREAD || !S.threads[THREAD]) THREAD = keys[0];
    var ONLINE = ["jamie", "amelia", "mei"]; S.pins = S.pins || ["group"];
    keys.sort(function (a, b) { return (S.pins.indexOf(b) > -1) - (S.pins.indexOf(a) > -1); });
    var rowOf = function (k) { var last = S.threads[k][S.threads[k].length - 1]; var m = k === "group" ? null : byId(k); var un = last && !last.me;
      return '<a class="thread' + (k === THREAD && id ? " on" : "") + '" href="#messages/' + k + '">' + (m ? av(m) : '<span class="av">HT</span>') + (ONLINE.indexOf(k) > -1 ? '<i class="online" title="Online"></i>' : "") + '<div class="th-mid"><div class="nm">' + esc(threadName(k)) + '</div><div class="pv">' + esc(last ? short(last.t) : "New conversation") + '</div></div><div class="th-end"><span class="tw">' + esc(last ? last.w : "") + "</span>" + (un ? '<i class="ub2">1</i>' : "") + "</div></a>"; };
    var pinK = keys.filter(function (k) { return S.pins.indexOf(k) > -1; }), othK = keys.filter(function (k) { return S.pins.indexOf(k) < 0; });
    var list = (pinK.length ? '<p class="th-lbl">Pinned</p>' + pinK.map(rowOf).join("") : "") + (othK.length ? '<p class="th-lbl">Chats</p>' + othK.map(rowOf).join("") : "");
    var msgs = S.threads[THREAD].map(function (x, i) { return '<div class="msg' + (x.me ? " me" : "") + '">' + (x.who ? "<b>" + esc(x.who) + ":</b> " : "") + esc(x.t) + "<small>" + esc(x.w) + (x.me ? ' <span class="ticks" title="Read">&#10003;&#10003;</span>' : "") + '</small><div class="react">' + (x.r ? '<span class="rx">' + x.r + "</span>" : "") + ["\uD83D\uDC4D", "\u2764\uFE0F", "\uD83D\uDE02"].map(function (e) { return '<button type="button" class="rxb" data-act="react" data-v="' + i + "|" + e + '" aria-label="React ' + e + '">' + e + "</button>"; }).join("") + "</div></div>"; }).join("") || '<p class="muted">Say hi to start the conversation.</p>';
    var m = THREAD === "group" ? null : byId(THREAD);
    return pageHero("Messages", "Chat with members in your areas. Messages stay on this test site.", "img/illust-banner-directory.jpg") + crumb([["Home", "home"], ["Messages"]]) +
      '<div class="view-wrap"><div class="chat ' + (id ? "is-open" : "is-list") + '"><nav class="threads" aria-label="Conversations"><input type="search" id="thSearch" class="th-search" placeholder="Search chats" aria-label="Search chats" autocomplete="off">' + list + '<button type="button" class="btn btn-ghost btn-sm" data-act="new-chat">New message</button></nav><section class="card chat-panel" aria-label="Conversation"><a class="chat-back" href="#messages">&lsaquo; Chats</a><div class="sec-title"><h2>' + esc(threadName(THREAD)) + "</h2>" + '<button type="button" class="btn btn-ghost btn-sm" data-act="chat-opts" aria-label="Chat options">&middot;&middot;&middot;</button><button type="button" class="btn btn-ghost btn-sm" data-act="pin" data-v="' + THREAD + '">' + (S.pins.indexOf(THREAD) > -1 ? "Unpin" : "Pin") + "</button>" + (m ? '<a class="btn btn-ghost btn-sm" href="#member/' + m.id + '">View profile</a>' : '<span class="status info">Group chat</span>') + '</div><div class="msgs" id="msgs">' + msgs + '</div>' + (THREAD === "group" ? '<div class="chips mentions"><span class="muted" style="font-size:12px">Mention:</span>' + ["Mei", "Omar", "Grace", "Amelia"].map(function (n) { return '<button type="button" class="chip" data-act="mention" data-v="' + n + '">@' + n + "</button>"; }).join("") + "</div>" : "") + '<div class="chat-quick"><button type="button" class="chip" data-act="chat-review">' + bico("star") + 'Send review request</button><button type="button" class="chip" data-act="chat-profile">Share my profile</button><button type="button" class="chip" data-act="chat-loc">Share location</button></div><form class="composer" id="chatForm"><button type="button" class="btn btn-ghost" data-act="chat-attach" aria-label="Attach">&#128206;</button><button type="button" class="btn btn-ghost" data-act="chat-emoji" aria-label="Emoji">&#128522;</button><button type="button" class="btn btn-ghost voice-note" data-act="voice-note" aria-label="Voice note">&#127908;</button><input id="chatIn" aria-label="Message" placeholder="Write a message" value="' + esc(prefill) + '"><button type="submit" class="btn btn-primary">Send</button></form></section></div></div>';
  }

  /* ---------- account ---------- */
  var ACCT = [["You", [["account", "My profile"], ["edit-profile", "Edit profile"], ["my-regions", "My regions"], ["notifications", "Notifications"], ["settings", "Settings"], ["ai-connect", "Connect your AI"], ["subscription", "Plan and billing"]]],
    ["Work", [["reviews", "Google Reviews"], ["recommendations", "Recommendations"], ["promo-queue", "Promo queue"], ["badges", "Badges and vouches"], ["review-ideas", "Review ideas"], ["ai-assistant", "AI assistant"]]],
    ["Community", [["feature-board", "Feature board"], ["invite", "Invite members"], ["messages", "Messages"]]],
    ["Help", [["how-it-works", "How it works"], ["tutorials", "Tutorials"], ["faqs", "FAQs"], ["support", "Support"]]]];
  function acctShell(route, title, sub, inner, action) {
    if (!S.signedIn) return pageHero("Your account", "Profile, settings and every tool from the Rate Buddies app.", "img/illust-banner-account.jpg") + signinPrompt("your account");
    var nav = ACCT.map(function (g) {
      var items = PHASE2 ? g[1] : g[1].filter(function (l) { return !isPhase2Route(l[0]); });
      if (!items.length) return "";
      return '<div class="grp">' + g[0] + "</div>" + items.map(function (l) { return '<a href="#' + l[0] + '"' + (l[0] === route ? ' class="on" aria-current="page"' : "") + ">" + l[1] + "</a>"; }).join("");
    }).join("");
    return pageHero("Your account", "Profile, settings and every tool from the Rate Buddies app.", "img/illust-banner-account.jpg") + crumb([["Home", "home"], ["Account", "account"], [title]]) +
      '<div class="split"><aside class="side acct-nav" aria-label="Account"><h2>Account</h2>' + nav + '</aside><div><div class="toolbar"><div><h1>' + esc(title) + "</h1><p>" + sub + "</p></div>" + (action || "") + "</div>" + inner + "</div></div>";
  }
  function linkIcons(e, ln) {
    var C = { website: ["#0A1328", "\u25CE"], instagram: ["#E1306C", "\u25A3"], linkedin: ["#0A66C2", "in"], tiktok: ["#111", "\u266A"], youtube: ["#FF0000", "\u25B6"], google: ["#1A73E8", "G"], other: ["#5A6780", "\u2197"] };
    return '<div class="me-links">' + ln.map(function (l) { var c = C[l[0]] || C.other; return '<a class="me-lk" style="background:' + c[0] + '" href="' + esc(e.links[l[0]]) + '" target="_blank" rel="noopener nofollow" aria-label="' + esc(l[1].replace(" / review link", "")) + '" title="' + esc(l[1].replace(" / review link", "")) + '">' + c[1] + "</a>"; }).join("") + "</div>";
  }
  function pageMe() {
    var e = S.profile.extras || {}, cov = myPhoto("cover"), n = S.received.length;
    var gG = '<svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
    var L = S.loc || {}, st = L.state || "WA"; try { auStates().forEach(function (x) { if (x.name === st) st = x.abbrev; }); } catch (er) {}
    var sec = function (label, inner) { return '<section class="me-card"><h3 class="me-lbl">' + label + "</h3>" + inner + "</section>"; };
    var blocks = "";
    blocks += sec("My areas", '<p class="me-strong">' + esc((L.country && L.country !== "Australia" ? L.country + " \u00b7 " : "") + st + " \u00b7 " + (S.myRegions || []).join(", ")) + "</p>" + '<div class="me-pills">' + pills(S.myRegions || []) + '</div><p class="me-note">These are the regions on your profile. <a href="#my-regions">Change them here anytime</a>.</p>');
    var about = (S.profile.bio ? '<p class="me-body">' + esc(S.profile.bio) + "</p>" : "") + (e.about ? '<p class="me-body">' + esc(e.about) + "</p>" : "");
    if (e.years) about += '<p class="me-k">Years in business</p><p class="me-strong">' + esc(e.years) + " years</p>";
    if (about) blocks += sec("About my business", about);
    if ((e.expertise || []).length || e.licences) blocks += sec("Expertise", ((e.expertise || []).length ? '<div class="me-pills me-blue">' + pills(e.expertise) + "</div>" : "") + (e.licences ? '<p class="me-k">Licences</p><p class="me-body">' + esc(e.licences) + "</p>" : ""));
    if ((e.partners || []).length || e.partnerNote) blocks += sec("My ideal referral partner", ((e.partners || []).length ? '<div class="me-pills me-blue">' + pills(e.partners) + "</div>" : "") + (e.partnerNote ? '<p class="me-body">' + esc(e.partnerNote) + "</p>" : ""));
    var ln = LINKS.filter(function (l) { return e.links && e.links[l[0]]; });
    if (ln.length) blocks += sec("Links", linkIcons(e, ln));
    var pr = pxProgress(e);
    var prog = pr.done < 7 ? '<a class="me-prog" href="#edit-profile"><span><b>' + pr.pct + '% complete</b> \u00b7 ' + pr.done + ' of 7 sections</span><i class="px-bar"><i style="width:' + pr.pct + '%"></i></i><em>Finish your profile</em></a>' : "";
    return '<div class="me-page"><div class="me-cover"' + (cov ? ' style="background-image:url(' + esc(cov) + ')"' : "") + '><a class="me-edit" href="#edit-profile">Edit</a></div>' +
      '<div class="me-head">' + meAv("av me-av") + '<h1 class="me-name">' + esc(ME.name) + ' <span class="me-you">YOU</span></h1><p class="me-biz">' + esc(ME.biz) + '</p>' +
      '<div class="me-pills me-center">' + '<span class="pill pill-trade">' + esc(S.profile.trade) + "</span>" + myLocPill() + pills(S.myRegions || []) + "</div>" +
      '<a class="me-gr" href="#reviews">' + gG + " <b>" + (n ? "5.0 \u00b7 " : "") + n + " Google review" + (n === 1 ? "" : "s") + "</b></a>" +
      myDayCounts() + '<div class="me-actions"><button type="button" class="btn btn-ghost btn-sm" data-act="preview-profile">Preview public profile</button></div></div>' + prog + blocks + '<section class="me-card me-more"><h3 class="me-lbl">More</h3>' + [["settings", "Settings"], ["subscription", "Plan and billing"], ["notifications", "Notifications"], ["review-ideas", "Review ideas"], ["ai-assistant", "AI assistant"], ["invite", "Invite members"], ["how-it-works", "How it works"], ["tutorials", "Tutorials"], ["faqs", "FAQs"], ["support", "Support"]].filter(function (l) { return PHASE2 || !isPhase2Route(l[0]); }).map(function (l) { return '<a class="me-link" href="#' + l[0] + '">' + l[1] + "<i>&rsaquo;</i></a>"; }).join("") + '<button type="button" class="me-link me-out" data-act="signout">Sign out</button></section>' + "</div>";
  }
  function toggleRow(k, t, d) { var on = !!S.settings[k]; return '<div class="row"><div><strong>' + t + '</strong><p class="muted">' + d + '</p></div><button type="button" class="toggle' + (on ? " on" : "") + '" role="switch" aria-checked="' + on + '" aria-label="' + esc(t) + '" data-act="toggle" data-v="' + k + '"><i></i></button></div>'; }
  var EXPERT = { "Pest Control": ["Termite inspections", "General pests", "Rodent control", "Commercial", "Residential", "Emergency call-outs", "Pre-purchase inspections"], "Plumber": ["Blocked drains", "Hot water systems", "Bathroom renovations", "Gas fitting", "Emergency call-outs", "Commercial", "Residential"], "Electrician": ["Switchboards", "Lighting", "Safety inspections", "Solar", "Emergency call-outs", "Commercial", "Residential"] };
  var EXPERT_DEF = ["Residential", "Commercial", "Emergency call-outs", "Renovations", "New builds", "Repairs and maintenance", "Free quotes"];
  var PARTNERS = ["Plumber", "Electrician", "Builder", "Carpenter", "Roofer", "Painter", "Landscaper", "Air conditioning", "Tiler", "Handyman", "Cleaner", "Pest Control"];
  var LINKS = [["website", "Website", "https://"], ["instagram", "Instagram", "https://instagram.com/"], ["linkedin", "LinkedIn", "https://linkedin.com/company/"], ["tiktok", "TikTok", "https://tiktok.com/@"], ["youtube", "YouTube", "https://youtube.com/"], ["google", "Google Business / review link", "https://search.google.com/local/writereview?placeid="], ["other", "Other link", "https://"]];
  function xp() { S.profile.extras = S.profile.extras || {}; return S.profile.extras; }
  function pxChips(group, opts, sel) { return '<div class="chips" data-pxg="' + group + '">' + opts.map(function (o) { var on = (sel || []).indexOf(o) > -1; return '<button type="button" class="chip' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-act="px-chip" data-v="' + esc(o) + '">' + esc(o) + "</button>"; }).join("") + "</div>"; }
  function pxText(id, label, max, val, rows, hint) { return '<label class="field"><span>' + label + '</span>' + (rows ? '<textarea id="' + id + '" rows="' + rows + '" maxlength="' + max + '" data-max="' + max + '">' + esc(val || "") + "</textarea>" : '<input id="' + id + '" maxlength="' + max + '" data-max="' + max + '" value="' + esc(val || "") + '">') + '<small class="px-count" data-for="' + id + '">' + (val || "").length + " / " + max + "</small>" + (hint ? '<small class="px-hint">' + hint + "</small>" : "") + "</label>"; }
  function profileExtrasForm() {
    var e = xp(), L = Object.assign({}, e.links || {}), tr = S.profile.trade || "", ex = EXPERT[tr] || EXPERT_DEF; if (!L.website && S.profile.web) L.website = S.profile.web; if (!L.google && S.profile.google) L.google = S.profile.google;
    return '<p class="au-group">About you</p>' +
      pxText("pxHead", "A short sentence", 80, e.headline, 0, "A one-line headline that sits at the top of your profile.") +
      pxText("pxGoal", "My goal", 140, e.goal, 3, "What you hope to get from Rate Buddies.") +
      pxText("pxAbout", "About my business", 400, e.about, 4) +
      '<div class="au-two"><label class="field"><span>Years in business <em class="opt">(optional)</em></span><input id="pxYears" type="number" min="0" max="80" value="' + esc(e.years || "") + '"></label><label class="field"><span>Licences <em class="opt">(optional)</em></span><input id="pxLic" maxlength="120" value="' + esc(e.licences || "") + '" placeholder="e.g. Pest management technician licence (WA)"></label></div>' +
      '<p class="au-group">Expertise</p><p class="px-hint">Pick the work you are known for.</p>' + pxChips("expertise", ex, e.expertise) +
      '<p class="au-group">My ideal referral partner</p><p class="px-hint">Who would you most like to swap work with?</p>' + pxChips("partners", PARTNERS, e.partners) +
      pxText("pxNote", "A short note", 160, e.partnerNote, 0, "Optional. One sentence is enough.") +
      '<p class="au-group">Links <em class="opt">(optional)</em></p><p class="px-hint">Only the ones you fill in will show on your profile.</p>' +
      LINKS.map(function (l) { return '<label class="field"><span>' + l[1] + '</span><input id="pxl_' + l[0] + '" type="url" inputmode="url" placeholder="' + esc(l[2]) + '" value="' + esc(L[l[0]] || "") + '"></label>'; }).join("");
  }
  function readExtras() {
    var e = xp(), g = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
    e.headline = g("pxHead"); e.goal = g("pxGoal"); e.about = g("pxAbout"); e.years = g("pxYears"); e.licences = g("pxLic"); e.partnerNote = g("pxNote");
    ["expertise", "partners"].forEach(function (k) { var box = document.querySelector('[data-pxg="' + k + '"]'); if (box) e[k] = [].map.call(box.querySelectorAll(".chip.on"), function (c) { return c.getAttribute("data-v"); }); });
    e.links = {}; LINKS.forEach(function (l) { var v = g("pxl_" + l[0]); if (v) e.links[l[0]] = /^https?:\/\//i.test(v) ? v : "https://" + v; });
    return e;
  }
  function pxProgress(e) {
    e = e || {}; var p = S.profile || {};
    var done = [e.links && Object.keys(e.links).length, e.headline, p.bio, e.goal, e.about, (e.expertise || []).length, (e.partners || []).length].filter(Boolean).length;
    return { done: done, pct: Math.round(done / 7 * 100) };
  }
  function extrasView(e, mine) {
    if (!e) return "";
    var parts = [];
    if (e.headline) parts.push('<p class="px-head">' + esc(e.headline) + "</p>");
    if (e.about) parts.push('<div class="px-sec"><h4>About my business</h4><p>' + esc(e.about) + "</p></div>");
    if (e.goal) parts.push('<div class="px-sec"><h4>My goal</h4><p>' + esc(e.goal) + "</p></div>");
    var facts = []; if (e.years) facts.push("<b>" + esc(e.years) + " years</b> in business"); if (e.licences) facts.push(esc(e.licences));
    if (facts.length) parts.push('<div class="px-sec"><h4>Experience</h4><p>' + facts.join("<br>") + "</p></div>");
    if ((e.expertise || []).length) parts.push('<div class="px-sec"><h4>Expertise</h4>' + pills(e.expertise) + "</div>");
    if ((e.partners || []).length) parts.push('<div class="px-sec"><h4>My ideal referral partner</h4>' + pills(e.partners) + (e.partnerNote ? "<p>" + esc(e.partnerNote) + "</p>" : "") + "</div>");
    var ln = LINKS.filter(function (l) { return e.links && e.links[l[0]]; });
    if (ln.length) parts.push('<div class="px-sec"><h4>Links</h4><p class="px-links">' + ln.map(function (l) { return '<a href="' + esc(e.links[l[0]]) + '" target="_blank" rel="noopener nofollow">' + l[1].replace(" / review link", "") + "</a>"; }).join(" · ") + "</p></div>");
    var pr = pxProgress(e);
    if (mine && pr.done < 7 && parts.length) parts.unshift('<div class="px-prog"><b>' + pr.pct + '% complete</b> \u00b7 ' + pr.done + ' of 7 sections <a href="#edit-profile">Continue</a><div class="px-bar"><i style="width:' + pr.pct + '%"></i></div></div>');
    if (!parts.length) return mine ? '<div class="card px-card" style="margin-top:16px"><h3>Finish your profile</h3><div class="px-prog"><b>0% complete</b> \u00b7 0 of 7 sections<div class="px-bar"><i style="width:0%"></i></div></div><p class="muted">Add a short bio, your goal, expertise and links so other members can get to know you.</p><div class="actions"><a class="btn btn-primary btn-sm" href="#edit-profile">Continue</a></div></div>' : "";
    return '<div class="card px-card" style="margin-top:16px">' + parts.join("") + "</div>";
  }
  function pageEditProfile() {
    var p = S.profile, nm = ME.name.split(" ");
    return acctShell("edit-profile", "Edit profile", "Changes are saved in this browser only (demo).",
      photosCard() + '<form class="card" id="profForm" novalidate style="margin-top:16px"><div class="au-two"><label class="field"><span>First name</span><input id="pfFirst" value="' + esc(p.first || nm[0]) + '" autocomplete="given-name"></label><label class="field"><span>Last name</span><input id="pfLast" value="' + esc(p.last || nm.slice(1).join(" ")) + '" autocomplete="family-name"></label></div>' +
      '<label class="field"><span>Business name</span><input id="pfBiz" value="' + esc(p.business || ME.biz) + '"></label>' +
      acField("Trade or business type", "auTrade", "Start typing, e.g. Plumber", p.trade) +
      '<label class="field"><span>Short bio</span><textarea id="pfBio" rows="4" placeholder="e.g. I’m Sam, based in Joondalup. I’m on time and I explain everything clearly.">' + esc(p.bio) + '</textarea></label>' +
      '<label class="field"><span>Phone <em class="opt">(optional)</em></span><input id="pfPhone" type="tel" placeholder="e.g. 0400 123 456" value="' + esc(p.phone) + '"></label>' +
      profileExtrasForm() +
      '<p class="au-group">My areas</p><div class="au-submitted" style="margin:0 0 14px">' + esc((S.myRegions || []).join(", ") || "None chosen") + ' <a href="#my-regions">Change</a></div>' +
      '<div class="actions"><button type="submit" class="btn btn-primary">Save changes</button><a class="btn btn-ghost" href="#account">Cancel</a></div></form>');
  }
  function pageRegions() {
    if (!S.loc) S.loc = { country: "Australia", state: "Western Australia", regions: ["hills", "north"] };
    AUTH_LOC = { country: S.loc.country, state: S.loc.state, regions: S.loc.regions.slice() };
    var n = AUTH_LOC.regions.length;
    return acctShell("my-regions", "My regions", "Pick the country, state and areas you work in. 2 areas are free on your plan.",
      '<div class="card"><div id="auWhere">' + whereHTML() + '</div><p class="au-count" id="auCount">' + countTxt(n) + '</p><p class="note" id="regNote">' + regNote(n) + '</p><div class="actions"><a class="btn btn-primary" href="#directory?area=all&amp;trade=">See members in my areas</a></div></div>');
  }
  function regNote(n) { return n > 2 ? (n - 2) + " extra area" + (n - 2 === 1 ? "" : "s") + " would follow your plan rates. Payments aren’t live on this test site." : "You’re using " + n + " of 2 free areas."; }
  function pageNotifs() {
    var NI = { g: '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>', lock: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#D64545" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>', msg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1A2744" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>', usr: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1A5FD4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/></svg>' };
    var nIco = function (n) { var t = (n.t || "") + " " + (n.go || ""); return /limit/i.test(t) ? ["lock", NI.lock] : /google|review/i.test(t) ? ["g", NI.g] : /mention|message|chat/i.test(t) ? ["m", NI.msg] : ["u", NI.usr]; };
    var list = visibleNotifs().map(function (n) { var ic = nIco(n); return '<button type="button" class="notif nrow' + (n.read ? "" : " unread") + '" data-act="notif" data-v="' + n.id + '"><span class="nic nic-' + ic[0] + '">' + ic[1] + '</span><span class="nbody"><b>' + esc(n.t) + '</b><small>' + esc(n.w) + '</small></span></button>'; }).join("");
    if (LIVE()) return acctShell("notifications", "Notifications", "Alerts from your regions and your account.",
      '<div class="card" id="pushCard"><p class="muted">Checking notifications on this device…</p></div><div class="card" style="margin-top:16px">' + (list || '<p class="muted">Nothing new yet. Alerts will show here.</p>') + "</div>", '<button type="button" class="btn btn-ghost btn-sm" data-act="notif-all">Mark all as read</button>');
    return acctShell("notifications", "Notifications", "Alerts from your regions. Push notifications are not live on this test site.",
      '<div class="card">' + (list || '<p class="muted">Nothing new yet. Alerts will show here.</p>') + "</div>", '<button type="button" class="btn btn-ghost btn-sm" data-act="notif-all">Mark all as read</button>');
  }
  function pageSettings() {
    return acctShell("settings", "Settings", "Saved in this browser only (demo).",
      '<div class="set-menu"><p class="set-lbl">Account</p><div class="set-group"><a class="set-row2" href="#account"><span class="set-ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1A5FD4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg></span><span class="set-tx"><b>View my profile</b><small>Your public profile</small></span></a><a class="set-row2" href="#edit-profile"><span class="set-ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#5A6780" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></span><span class="set-tx"><b>Edit profile and regions</b><small>Name, trade, links, areas</small></span></a><a class="set-row2" href="#reviews"><span class="set-ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1A5FD4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.2 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg></span><span class="set-tx"><b>Google Business Profile</b><small>Members can open your review link</small></span></a><a class="set-row2" href="#subscription"><span class="set-ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#5A6780" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></span><span class="set-tx"><b>Plan and billing</b><small>Your plan and regions</small></span></a></div><p class="set-lbl">Notifications</p></div>' + '<div class="card">' + toggleRow("newMembers", "New members in my regions", "Alert me when someone new joins an area I work in.") + toggleRow("recAlerts", "Recommendation alerts", "Tell me about new requests in my areas.") + toggleRow("available", "Available for work", "Show “Available now” on your profile.") + (LIVE() ? '<div class="row"><div><strong>Password</strong><p class="muted">Change the password you sign in with.</p></div><a class="btn btn-ghost btn-sm" href="#change-password">Change password</a></div><div class="row"><div><strong>Delete my account</strong><p class="muted">Ask us to remove your account and data.</p></div><button type="button" class="btn btn-ghost btn-sm" data-act="delete-account">Delete account</button></div>' : "") + toggleRow("emailDigest", "Weekly email summary", "A short email each Monday (not sent from this test site).") + toggleRow("notifReviews", "Google Review alerts", "Tell me when a buddy leaves or asks for a Google Review.") + toggleRow("notifMessages", "Message alerts", "Tell me about new messages.") + toggleRow("quiet", "Quiet hours", "Pause alerts overnight.") + '<div class="row qh"><div><strong>Quiet hours window</strong><p class="muted">Alerts wait until the end of this window.</p></div><div class="qh-sel"><label>From <select id="qhFrom">' + ["8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"].map(function (t) { return "<option" + (t === (S.settings.qhFrom || "9:00 pm") ? " selected" : "") + ">" + t + "</option>"; }).join("") + '</select></label><label>To <select id="qhTo">' + ["5:00 am", "6:00 am", "7:00 am", "8:00 am"].map(function (t) { return "<option" + (t === (S.settings.qhTo || "7:00 am") ? " selected" : "") + ">" + t + "</option>"; }).join("") + '</select></label></div></div>' + '<div class="row"><div><strong>Reset demo</strong><p class="muted">Put the demo data back to how it started.</p></div><button type="button" class="btn btn-ghost btn-sm" data-act="reset-demo">Reset demo data</button></div></div>' +
      '<div class="set-menu set-extra"><p class="set-lbl">How the circle works</p><div class="card set-how"><p>Only recommend members you have actually met or worked with, and say so in your comment. Weekly catch-ups are organised in person, not in this app. Only leave a Google review after a real job, in your own words.</p></div><p class="set-lbl">About</p><div class="set-group"><div class="set-row2"><span class="set-tx"><b>App name</b><small>Rate Buddies</small></span></div><div class="set-row2"><span class="set-tx"><b>Version</b><small>' + BUILD + '</small></span></div></div><button type="button" class="set-out" data-act="signout">Sign out</button><p class="set-fine">' + (LIVE() ? "" : "Fictional demo data only.") + '</p></div>');
  }
  function pagePlanLive() {
    var b = RBL.billing || {}, r = b.row, st = (r && r.status) || "none";
    function d(iso) { try { return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Perth" }); } catch (e) { return ""; } }
    var label = { trialing: "Free trial", active: "Active", past_due: "Payment failed", canceled: "Cancelled", unpaid: "Unpaid", incomplete: "Not finished", incomplete_expired: "Expired", paused: "Paused", none: "Not started" }[st] || "Not started";
    var has = st === "trialing" || st === "active" || st === "past_due";
    var rows = "<dt>Price</dt><dd>7 days free, then $18/month</dd><dt>Regions</dt><dd>2 free · " + S.myRegions.length + " in use</dd>";
    if (st === "trialing" && r.trial_end) rows += "<dt>" + (r.cancel_at_period_end ? "Ends on" : "First payment") + "</dt><dd>" + esc(d(r.trial_end)) + "</dd>";
    if ((st === "active" || st === "past_due") && r.current_period_end) rows += "<dt>" + (r.cancel_at_period_end ? "Ends on" : "Next bill") + "</dt><dd>" + esc(d(r.current_period_end)) + "</dd>";
    var acts = !b.loaded ? "" : has ? '<button type="button" class="btn btn-primary" data-act="bill-manage">Manage billing</button>' : '<button type="button" class="btn btn-primary" data-act="bill-start">Start 7-day free trial</button>';
    var note = !b.loaded ? "Loading your plan…" : has ? "Update your card, see invoices or cancel any time in Manage billing." : "You pay nothing for 7 days. After that it is $18/month (AUD, incl. GST). Cancel any time. Payments are handled securely by Stripe.";
    return acctShell("subscription", "Plan and billing", "Your Rate Buddies membership.",
      '<div class="card"><div class="sec-title"><h2>Membership</h2><span class="status' + (st === "trialing" || st === "active" ? " ok" : "") + '">' + label + '</span></div><dl class="kv">' + rows + '</dl><div class="actions">' + acts + '<a class="btn btn-ghost" href="#my-regions">Change regions</a></div><p class="note" style="margin-top:12px">' + note + "</p></div>");
  }
  function pagePlan() {
    if (LIVE()) return pagePlanLive();
    return acctShell("subscription", "Plan and billing", "Payments are not live on this test site. Nothing is charged.",
      '<div class="card"><div class="sec-title"><h2>BizPro</h2><span class="status ok">Active (demo)</span></div><dl class="kv"><dt>Price</dt><dd>7 days free, then $18/month</dd><dt>Regions</dt><dd>2 free · ' + S.myRegions.length + " in use</dd><dt>Next bill</dt><dd>Not live — demo only</dd></dl><div class=\"actions\"><button type=\"button\" class=\"btn btn-primary\" data-act=\"manage-plan\">Manage plan</button><a class=\"btn btn-ghost\" href=\"#my-regions\">Change regions</a></div></div>");
  }
  var RJOBS = { "Pest Control": ["Termite inspection", "General pest treatment", "Rodent control"], Electrician: ["Power points", "Safety switch upgrade", "Lighting installation"], Plumber: ["Blocked drain", "Hot water system", "Bathroom leak"], Carpenter: ["Kitchen joinery", "New deck", "Home renovation"] };
  var RSUB = ["Midland", "Ellenbrook", "Joondalup", "Mundaring", "Wanneroo", "Scarborough"], RMON = ["July", "August", "September", "October", "November", "December"], RTAG = ["On time", "Left it clean", "Explained clearly", "Fair price", "Friendly"];
  function ridState() { var m = (S.ideaFor && byId(S.ideaFor)) || (S.received || []).map(function (x) { return byId(x.from); }).filter(Boolean)[0] || byId("amelia") || M[0]; var jobs = RJOBS[m.trade] || ["Repair job", "Installation", "Maintenance visit"]; var r = S.rid; if (!r || r.mid !== m.id) r = S.rid = { mid: m.id, job: jobs[0], sub: (m.regions && RSUB[0]) || RSUB[0], when: "December", tags: ["On time", "Explained clearly"], seed: 0, text: "" }; return { m: m, r: r, jobs: jobs }; }
  function ridIdeas(m, r) {
    var t = (r.tags || []).map(function (x) { return x.toLowerCase(); }), line = t.length ? " " + t.join(", ").replace(/^./, function (c) { return c.toUpperCase(); }) + "." : "";
    var job = r.job.toLowerCase(), nm = m.biz || m.name;
    var all = [nm + " looked after our " + job + " in " + r.sub + " this " + r.when + "." + line + " The next steps were easy to follow.", "Had a " + job + " done by " + m.name + " at " + nm + " in " + r.sub + " in " + r.when + "." + line, "Needed a " + job + " around " + r.sub + " and called " + m.name + " at " + nm + "." + line + " Talked us through the job clearly.", "We used " + nm + " for a " + job + " in " + r.sub + "." + line + " Would use them again.", m.name + " sorted our " + job + " in " + r.sub + " this " + r.when + "." + line];
    var o = r.seed % all.length; return [all[o], all[(o + 1) % all.length], all[(o + 2) % all.length]];
  }
  function pageIdeas() {
    var st = ridState(), m = st.m, r = st.r;
    var chips = function (grp, list, on) { return '<div class="rid-chips">' + list.map(function (x) { var a = Array.isArray(on) ? on.indexOf(x) > -1 : on === x; return '<button type="button" class="chip' + (a ? " on" : "") + '" aria-pressed="' + a + '" data-act="rid-pick" data-v="' + grp + "|" + esc(x) + '">' + esc(x) + "</button>"; }).join("") + "</div>"; };
    var ideas = ridIdeas(m, r).map(function (t, i) { return '<button type="button" class="rid-idea" data-act="rid-use" data-v="' + i + '">' + esc(t) + "</button>"; }).join("");
    var G = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
    return acctShell("review-ideas", "Review ideas", "",
      '<div class="rid"><a class="rv-who rid-who" href="#member/' + m.id + '">' + av(m) + "<span><strong>" + esc(m.name) + "</strong><small>" + esc((m.biz ? m.biz + " · " : "") + m.trade) + '</small></span></a>' +
      '<div class="me-card rid-note">Only review businesses you have actually used. These are ideas and sentence starters, not finished reviews. Write in your own words.</div>' +
      '<p class="me-lbl">What job did they do?</p>' + chips("job", st.jobs, r.job) + '<p class="me-lbl">Suburb</p>' + chips("sub", RSUB, r.sub) + '<p class="me-lbl">When</p>' + chips("when", RMON, r.when) + '<p class="me-lbl">What stood out?</p>' + chips("tag", RTAG, r.tags) +
      '<p class="me-lbl">Ideas you can start from</p>' + ideas + '<button type="button" class="rid-more" data-act="rid-more">Show different ideas</button>' +
      '<label class="field"><span>Write or edit your review</span><textarea id="ridText" rows="5" placeholder="Use an idea as a starting point, then write it in your own words.">' + esc(r.text || "") + '</textarea></label><p class="rid-warn">Write the review in your own words before you copy it.</p>' +
      '<button type="button" class="btn btn-primary rid-copy" data-act="rid-copy">' + G + ' Copy and open Google</button><p class="rid-fine">The text is copied so you can paste it into Google and change it before you post.</p></div>');
  }
  function pageAI() {
    var msgs = S.ai.map(function (x) { return '<div class="msg' + (x.me ? " me" : "") + '">' + esc(x.t) + "</div>"; }).join("");
    var AIS = [["Grok", "G", "#0A1328", "Use your own Grok account"], ["ChatGPT", "C", "#10A37F", "Use your own ChatGPT account"], ["Claude", "C", "#D97757", "Use your own Claude account"], ["Other", "+", "#5A6780", "Paste a compatible assistant later"]];
    var sel = S.aiSel || "Grok";
    var cards = AIS.map(function (x) { return '<button type="button" class="ai-opt' + (sel === x[0] ? " on" : "") + '" data-act="ai-pick" data-v="' + x[0] + '"><span class="ai-lg" style="background:' + x[2] + '">' + x[1] + '</span><span class="ai-tx"><b>' + x[0] + "</b><small>" + x[3] + "</small></span>" + (sel === x[0] ? "<em>CONNECTED (demo)</em>" : "") + "</button>"; }).join("");
    var cmds = ["Who left me a Google review?", "Read my latest messages", "Any new members in my areas?", "Remind me to review Jack tomorrow"].map(function (c) { return '<a class="ai-cmd" href="#ai-voice">\u201c' + c + "\u201d</a>"; }).join("");
    var top = '<div class="ai-top"><h2 class="ai-h">Hands-free help while you drive</h2><p class="ai-p">Connect your own assistant, then use voice commands for reminders and navigation. This screen is a prototype: nothing is sent to Grok, ChatGPT or Claude.</p><p class="ai-lbl">Connect your assistant</p>' + cards + '<p class="ai-note">Google reviews are never sent automatically. The assistant opens the right page, and you tap the button yourself.</p><p class="ai-lbl">Try a voice command</p><a class="ai-mic" href="#ai-voice" aria-label="Start voice command demo"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg></a><p class="ai-hint">Tap the mic, then say a command.</p>' + cmds + "</div>";
    return acctShell("ai-assistant", "AI assistant", "Sample replies only — no AI keys are connected on this test site.",
      top + '<section class="card chat-panel" style="min-height:320px"><h3 class="me-lbl">Ask the assistant</h3><div class="msgs" id="aiMsgs">' + msgs + '</div><div class="chips" style="margin:0 0 10px"><button type="button" class="chip" data-act="ai-q" data-v="Write a Google Review request for Amelia">Google Review request</button>' + (PHASE2 ? '<button type="button" class="chip" data-act="ai-q" data-v="Write a Facebook recommendation for Jamie">Facebook recommendation</button>' : '') + '<button type="button" class="chip" data-act="ai-q" data-v="Improve my profile bio">Improve my bio</button></div><form class="composer" id="aiForm"><input id="aiIn" aria-label="Ask the assistant" placeholder="Ask the assistant"><button type="submit" class="btn btn-primary">Send</button></form></section>');
  }
  function pageFeatures() {
    var list = S.features.slice().sort(function (a, b) { return b.votes - a.votes; }).map(function (f) { return '<div class="idea"><div><strong>' + esc(f.t) + '</strong><p class="muted">' + esc(f.d) + '</p></div><button type="button" class="btn btn-ghost btn-sm vote' + (f.mine ? " on" : "") + '" aria-pressed="' + f.mine + '" data-act="vote" data-v="' + f.id + '">▲ ' + f.votes + "</button></div>"; }).join("");
    return acctShell("feature-board", "Feature board", "Vote for what we build next. Votes stay in this browser (demo).",
      '<div class="card">' + list + '</div><form class="card" id="featForm" style="margin-top:16px"><label class="field"><span>Suggest a feature</span><input id="ftT" placeholder="Short title"></label><label class="field"><span>Details</span><textarea id="ftD" placeholder="What would it help you do?"></textarea></label><button type="submit" class="btn btn-primary">Add suggestion</button></form>');
  }
  function pageInvite() {
    if (LIVE()) return acctShell("invite", "Invite members", "Invitations are coming soon.", '<div class="card"><p>You will be able to invite tradies you trust from here. For now, tell them to start a 7-day free trial on this website.</p></div>');
    var link = "https://ratebuddies.com/invite/VC-DEMO";
    var msg = encodeURIComponent("Join me on Rate Buddies and swap Google Reviews with local tradies: " + link);
    var ic = function (d) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
    return acctShell("invite", "Invite someone you know", "Share a join link with a tradie you have actually met. They will set up their profile and pick their Perth regions. Demo link \u2014 it isn\u2019t live.",
      '<div class="inv"><label class="field"><span>Invite link</span><input id="invLink" value="' + link + '" readonly></label>' +
      '<button type="button" class="btn btn-primary inv-main" data-act="inv-copy">' + ic('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>') + ' Copy invite link</button>' +
      '<a class="inv-btn" href="sms:?&body=' + msg + '">' + ic('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>') + ' Share by SMS</a>' +
      '<a class="inv-btn" href="https://wa.me/?text=' + msg + '" target="_blank" rel="noopener">' + ic('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>') + ' Share on WhatsApp</a>' +
      '<button type="button" class="inv-btn" data-act="inv-msg">' + ic('<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>') + ' Write an invite message</button><p class="note">Invites you send from the live app will show here.</p></div>');
  }
  /* ---------- help ---------- */
  function helpShell(route, title, sub, inner) {
    return pageHero(title, sub, "img/illust-banner-account.jpg") + crumb([["Home", "home"], ["Help", "faqs"], [title]]) + '<div class="view-wrap">' + inner + "</div>";
  }
  function pageHow() {
    return helpShell("how-it-works", "How it works", "Three steps, the same as the app.", '<div class="cols-3">' + howSteps() + '</div><div class="actions" style="margin-top:20px">' + (LIVE() ? '<a class="btn btn-primary" href="#join">Start free trial</a>' : '<a class="btn btn-fb" href="#signin">Sign in with Facebook</a>') + '<a class="btn btn-ghost" href="#directory">Find a Buddie</a><a class="btn btn-ghost" href="#tutorials">Watch tutorials</a></div>');
  }
  var TUTS = [["Set up your profile", "Add your trade, bio and photo so members know who you are."], ["Choose your regions", "Pick up to 2 free regions where you work."], ["Swap Google Business Reviews", "Ask buddies you’ve worked with, and leave honest reviews back."], ["Answer Facebook requests", "Recommend people whose work you know. You post it yourself."], ["Earn badges", "Collect vouches and help others to earn badges."]];
  function tuts() { return TUTS.filter(function (t) { return PHASE2 || !/Facebook|badges/i.test(t[0]); }); }
  function pageTutorials() {
    return helpShell("tutorials", "Tutorials", "Short guides to every part of Rate Buddies.", '<div class="cols-3">' + tuts().map(function (t, i) { return '<div class="card"><div class="rstep">Tutorial ' + (i + 1) + "</div><h3>" + t[0] + "</h3><p>" + t[1] + '</p><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-act="tut" data-v="' + i + '">Watch</button></div></div>'; }).join("") + "</div>");
  }
  var FAQS_DEMO = ["Is this the live app?", "No. This is a test site with fictional demo data. Nothing you do here is sent to Facebook, Google or the live app."], FAQS_LIVE = ["Is Rate Buddies open to everyone?", "Rate Buddies is in beta for local tradies. Start your 7-day free trial and an admin approves your profile before you appear to other members."]; var FAQS = [["Does Rate Buddies post to my Facebook?", "Never, unless you choose to post something yourself."], ["How many regions do I get?", "2 regions are free on your plan. Extra regions follow your plan rates."], ["What counts as a genuine Google Review?", "A review written in your own words about real work you’ve had done or seen."], ["How do I get a badge?", "Collect vouches from members, leave genuine Google Reviews and answer recommendation requests."]];
  function pageFaqs() {
    return helpShell("faqs", "FAQs", "Quick answers to common questions.", '<div class="faq">' + (LIVE() ? [FAQS_LIVE] : [FAQS_DEMO]).concat(FAQS.filter(function (f) { return !(LIVE() && /Facebook/.test(f[0])); })).map(function (f) { return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("") + '</div><div class="actions"><a class="btn btn-primary" href="#support">Still stuck? Contact support</a></div>');
  }
  function pageSupport() {
    return helpShell("support", "Support", LIVE() ? (S.signedIn ? "Tell us what you need and we will get back to you." : "Sign in first, then tell us what you need.") : "Messages from this test site are not sent.", '<form class="card" id="supForm" style="max-width:720px"><label class="field"><span>Topic</span><select id="spTopic"><option>Account and sign-in</option><option>Google Reviews</option><option>Recommendations</option><option>Billing</option><option>Something else</option></select></label><label class="field"><span>Message</span><textarea id="spMsg" placeholder="How can we help?"></textarea></label><div class="actions"><button type="submit" class="btn btn-primary">Send message</button><a class="btn btn-ghost" href="#faqs">Read the FAQs</a></div></form>');
  }
  var COUNTRIES = ["Australia", "New Zealand", "Canada", "United Kingdom", "United States"];
  function syncCountries() { if (window.RBLOC && RBLOC.ready()) { var n = RBLOC.countries().map(function (c) { return c.name; }); COUNTRIES.length = 0; n.forEach(function (x) { COUNTRIES.push(x); }); } }
  syncCountries(); if (window.RBLOC) RBLOC.onChange(function () { syncCountries(); if (typeof whereRefresh === "function") whereRefresh(); });
  var AUTH_LOC = { country: "", state: "", regions: [] };
  var UNIT = { "Australia": ["area", "areas"], "New Zealand": ["city or district", "cities or districts"], "Canada": ["city or region", "cities or regions"], "United Kingdom": ["county or city", "counties or cities"], "United States": ["metro area or region", "metro areas or regions"] };
  var SIGNUP_MAX = 2;
  function signupLimit() { return parse().r === "join"; }
  function limitToast() { toast("You can pick up to " + SIGNUP_MAX + " areas when you join. You can add more later from your account."); }
  function townShow(inp) {
    var tb = document.getElementById("auTownList"); if (!tb) return; var q = inp.value, tr = townSearch(q), st = curState();
    var amb = tr.some(function (x) { return x.ambiguous; });
    tb.innerHTML = (q.trim() ? (amb ? '<div class="ac-group">More than one area matches. Pick yours.</div>' : "") : '<div class="ac-group">All suburbs, towns &amp; areas (A\u2013Z)</div>') +
      (tr.length ? tr.map(function (x) { var a = x.area; return '<button type="button" class="ac-item" data-act="au-town" data-v="' + esc(a.id) + '">' + esc(x.text) + (x.alias ? " <small>&rarr; " + esc(a.name) + (a.heading && a.heading !== a.name ? " \u00b7 " + esc(a.heading) : "") + "</small>" : (a.heading && a.heading !== a.name ? " <small>&middot; " + esc(a.heading) + "</small>" : "")) + "</button>"; }).join("") : '<div class="ac-empty">No match yet. Pick the closest area from the list below. Your suburb may sit inside a bigger area.</div>');
    tb.hidden = false;
    /* postcodes and suburbs not in the built-in list come from the database */
    var qq = q.trim(), pc = /^\d{3,4}$/.test(qq);
    if (qq.length >= 2 && (pc || !tr.length) && window.RBLOC && RBLOC.places && st) {
      var seq = (townShow.seq = (townShow.seq || 0) + 1);
      RBLOC.places(st.name, qq).then(function (pl) {
        if (seq !== townShow.seq || inp.value !== q || !pl.length) return;
        var cur = document.getElementById("auTownList"); if (!cur) return;
        cur.innerHTML = '<div class="ac-group">Suburbs and postcodes. Check the area is right for you.</div>' + pl.map(function (x) { var a = x.area; return '<button type="button" class="ac-item" data-act="au-town" data-v="' + esc(a.id) + '">' + esc(x.text) + (x.postcode ? " " + esc(x.postcode) : "") + " <small>&rarr; " + esc(a.name) + (a.heading && a.heading !== a.name ? " \u00b7 " + esc(a.heading) : "") + "</small></button>"; }).join("");
        cur.hidden = false;
      });
    }
  }
  function townSearch(q) { var st = curState(); if (!st || !window.RBLOC) return []; return RBLOC.search(AUTH_LOC.country, st.name, q, q && q.trim() ? 60 : 3000); }
  function countTxt(n) { var u = UNIT[AUTH_LOC.country] || ["region", "regions"]; return n ? n + " " + u[n > 1 ? 1 : 0] + " selected" : ""; }
  function auStates() { return (window.TC_LOCATIONS && window.TC_LOCATIONS.states) || []; }
  function srt(a, k) { return a.slice().sort(function (x, y) { return String(k ? x[k] : x).localeCompare(String(k ? y[k] : y)); }); }
  function worldStates(c) {
    var rl = window.RBLOC && RBLOC.ready() ? RBLOC.states(c) : null; if (rl) return rl;
    var out = null;
    if (c === "Australia") out = auStates().map(function (x) { return { name: x.name, abbrev: x.abbrev, regions: x.regions }; });
    else { var w = window.RB_WORLD && window.RB_WORLD[c]; if (!w) return null;
      out = w.map(function (l) { var p = l.split("|"), rs = []; (p[1] || "").split(";").forEach(function (n) { if (n) rs.push({ id: n, name: n, type: "metro" }); }); (p[2] || "").split(";").forEach(function (n) { if (n) rs.push({ id: n, name: n, type: "regional" }); }); return { name: p[0], regions: rs }; }); }
    return srt(out, "name").map(function (x) { return { name: x.name, abbrev: x.abbrev, regions: srt(x.regions, "name") }; });
  }
  var TERMS = { "Australia": ["State or territory", "Areas"], "New Zealand": ["Region", "Cities & districts"], "Canada": ["Province or territory", "Cities & regions"], "United Kingdom": ["Nation or region", "Counties & cities"], "United States": ["State", "Metro areas & regions"] };
  function term(c, i) { if (i === 0 && window.RBLOC && RBLOC.country(c)) { var t = RBLOC.stateTerm(c); return t.charAt(0).toUpperCase() + t.slice(1).replace(/ \/ /g, " or "); } return (TERMS[c] || ["Region", "Areas"])[i]; }
  function regionNames() {
    var sts = curState() ? [curState()] : (worldStates(AUTH_LOC.country) || []);
    return AUTH_LOC.regions.map(function (id) { var nm = (window.RBLOC && RBLOC.label(id)) || id; if (nm === id) sts.some(function (st) { var r = st.regions.filter(function (x) { return x.id === id; })[0]; if (r) { nm = r.name; return true; } return false; }); return nm; });
  }
  var AREA_OPEN = {};
  function syncStateFromRegions() {
    var sts = worldStates(AUTH_LOC.country) || [], found = "";
    for (var i = 0; i < AUTH_LOC.regions.length && !found; i++) sts.some(function (st) { if (st.regions.some(function (r) { return r.id === AUTH_LOC.regions[i]; })) { found = st.name; return true; } return false; });
    AUTH_LOC.state = found;
  }
  function curState() { var l = worldStates(AUTH_LOC.country) || []; return l.filter(function (x) { return x.name.toLowerCase() === (AUTH_LOC.state || "").toLowerCase(); })[0] || null; }
  function selField(label, id, names, val) {
    var found = !val || names.indexOf(val) > -1;
    return '<label class="field"><span>' + label + '</span><select id="' + id + '" data-ac="' + id + '"><option value="">Select…</option>' + (found ? "" : '<option value="' + esc(val) + '" selected>' + esc(val) + "</option>") + names.map(function (n) { return '<option value="' + esc(n) + '"' + (n === val ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</select></label>";
  }
  function tradeSelect(val) {
    var groups = (window.TC_BUSINESS_CATEGORIES && window.TC_BUSINESS_CATEGORIES.groups) || [], all = tradeList(), seen = {}, h = '<select id="auTrade"><option value="">Select…</option>';
    groups.forEach(function (g) {
      var items = (g.items || []).map(function (i) { return i.name; }).filter(function (n) { return n && !seen[n] && (seen[n] = 1); }); if (!items.length) return;
      h += '<optgroup label="' + esc(g.name) + '">' + items.map(function (n) { return '<option value="' + esc(n) + '"' + (n === val ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</optgroup>";
    });
    var rest = all.filter(function (n) { return !seen[n]; });
    if (rest.length) h += '<optgroup label="Other">' + rest.map(function (n) { seen[n] = 1; return '<option value="' + esc(n) + '"' + (n === val ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</optgroup>";
    if (val && !seen[val]) h += '<option value="' + esc(val) + '" selected>' + esc(val) + "</option>";
    return h + "</select>";
  }
  var DIALS = [["+61", "Australia"], ["+64", "New Zealand"], ["+1", "United States / Canada"], ["+44", "United Kingdom"], ["+353", "Ireland"], ["+27", "South Africa"], ["+65", "Singapore"], ["+60", "Malaysia"], ["+62", "Indonesia"], ["+63", "Philippines"], ["+66", "Thailand"], ["+81", "Japan"], ["+82", "South Korea"], ["+86", "China"], ["+852", "Hong Kong"], ["+91", "India"], ["+92", "Pakistan"], ["+94", "Sri Lanka"], ["+971", "United Arab Emirates"], ["+49", "Germany"], ["+33", "France"], ["+39", "Italy"], ["+34", "Spain"], ["+31", "Netherlands"], ["+679", "Fiji"], ["+675", "Papua New Guinea"]];
  var DIAL_BY = { "India": "+91", "Australia": "+61", "New Zealand": "+64", "Canada": "+1", "United States": "+1", "United Kingdom": "+44" };
  function dialField(label, id, phVal) {
    var cur = DIAL_BY[AUTH_LOC.country] || "+61";
    return '<div class="field"><span>' + label + '</span><div class="au-phone"><select id="jnDial" aria-label="Country code">' + DIALS.map(function (d) { return '<option value="' + d[0] + '"' + (d[0] === cur ? " selected" : "") + ">" + d[0] + " " + d[1] + "</option>"; }).join("") + '</select><input type="tel" id="' + id + '" aria-label="' + esc(label) + '" placeholder="Mobile number" autocomplete="tel-national" inputmode="tel" value="' + esc(phVal || "") + '"></div></div>';
  }
  function acField(label, id, ph, val) { return '<div class="field auth-ac"><span>' + label + '</span><input type="text" id="' + id + '" aria-label="' + esc(label) + '" data-ac="' + id + '" autocomplete="off" placeholder="' + ph + '" value="' + esc(val || "") + '"><div class="ac" id="' + id + 'List" hidden></div></div>'; }
  /* Area chips grouped by metro/regional heading, then display group (for example Perth Metro > Northern Suburbs) */
  function areaSections(st, L, all) {
    var reg = st.regions, h = "";
    function chip(r) { var on = L.regions.indexOf(r.id) > -1, tip = (r.aliases || []).slice(0, 12).join(", "); return '<button type="button" class="chip' + (on ? " on" : "") + '" aria-pressed="' + on + '"' + (tip ? ' title="' + esc(tip) + '"' : "") + ' data-act="au-region" data-v="' + esc(r.id) + '">' + esc(r.name) + "</button>"; }
    function selAll(ls, kind, hd) { if (signupLimit()) return ""; var on = ls.every(function (r) { return L.regions.indexOf(r.id) > -1; }); return '<button type="button" class="au-all' + (on ? " on" : "") + '" data-act="au-regall" data-v="' + kind + '" data-h="' + esc(hd || "") + '"' + (all ? ' data-st="' + esc(st.name) + '"' : "") + ">" + (on ? "Clear all" : "Select all") + "</button>"; }
    function fold(key, title, ls, inner) { var sel = ls.filter(function (r) { return L.regions.indexOf(r.id) > -1; }).length, open = AREA_OPEN["g:" + st.name + key] || sel > 0; return '<details class="au-grp" data-gk="' + esc("g:" + st.name + key) + '"' + (open ? " open" : "") + "><summary><span>" + esc(title) + '</span><span class="au-n">' + (sel ? '<b>' + sel + " selected</b> " : "") + ls.length + "</span></summary>" + inner + "</details>"; }
    function group(ls) { var out = {}, ord = []; ls.forEach(function (r) { var g = r.group && r.group !== "Regional" ? r.group : ""; if (!out[g]) { out[g] = []; ord.push(g); } out[g].push(r); }); return srt(ord).map(function (g) { return [g, srt(out[g], "name")]; }); }
    function section(title, ls, kind, hd) {
      var o = '<div class="au-kind"><div class="au-kind-h"><strong>' + esc(title) + " (" + ls.length + ")</strong>" + selAll(ls, kind, hd) + "</div>";
      var gs = group(ls); gs.forEach(function (g) { var ch = '<div class="chips">' + g[1].map(chip).join("") + "</div>"; o += g[0] && gs.length > 1 ? fold(title + "/" + g[0], g[0], g[1], ch) : ch; });
      return o + "</div>";
    }
    ["metro", "mixed", "regional"].forEach(function (t) {
      var ls = reg.filter(function (r) { return r.type === t; }); if (!ls.length) return;
      var heads = {}, ord = []; ls.forEach(function (r) { var k = r.heading || ""; if (!heads[k]) { heads[k] = []; ord.push(k); } heads[k].push(r); });
      if (t === "regional" && ord.some(function (k) { return k; })) {
        h += '<div class="au-kind"><div class="au-kind-h"><strong>Regional areas (' + ls.length + ")</strong>" + selAll(ls, "regional", "") + "</div>";
        srt(ord).forEach(function (k) { var rs = srt(heads[k], "name"), ch = '<div class="chips">' + rs.map(chip).join("") + "</div>"; h += k ? fold("reg/" + k, k, rs, ch) : ch; });
        h += "</div>";
      } else if (ord.some(function (k) { return k; })) {
        srt(ord).sort(function (a, b) { return heads[b].length - heads[a].length; }).forEach(function (k) { h += section(k || "Other areas", heads[k], t, k); });
      } else h += section(t === "metro" ? "Metro areas" : t === "mixed" ? "Cities & regions" : "Regional areas", ls, t, "");
    });
    return h;
  }
  var TOWN_EG = { "Western Australia": "Caversham, Nedlands, Bunbury", "New South Wales": "Parramatta, Manly, Newcastle", "Victoria": "Richmond, Geelong, Ballarat", "Queensland": "Southport, Indooroopilly, Cairns", "South Australia": "Glenelg, Mawson Lakes, Mount Gambier", "Tasmania": "Sandy Bay, Launceston, Devonport", "Northern Territory": "Palmerston, Darwin, Alice Springs", "Australian Capital Territory": "Belconnen, Tuggeranong, Gungahlin" };
  var TOWN_EG2 = { "Texas": "Plano, Round Rock, Galveston", "California": "Santa Monica, Fresno, Berkeley", "New York": "Brooklyn, Buffalo, Yonkers", "Florida": "Coral Gables, Naples, Tampa", "Arizona": "Scottsdale, Tempe, Flagstaff", "Ontario": "Scarborough, Mississauga, Kingston", "British Columbia": "Burnaby, Kelowna, Victoria", "Alberta": "Airdrie, Red Deer, Banff", "Quebec": "Laval, Gatineau, Sherbrooke", "England": "Camden, Leeds, Brighton", "Scotland": "Leith, Paisley, Inverness", "Wales": "Cardiff Bay, Swansea, Bangor", "Northern Ireland": "Bangor, Lisburn, Derry", "Auckland": "Ponsonby, Takapuna, Manukau", "Canterbury": "Riccarton, Rolleston, Timaru", "Wellington": "Petone, Lower Hutt, Kapiti", "Maharashtra": "Andheri, Kothrud, Nashik", "Karnataka": "Koramangala, Whitefield, Mysuru", "Delhi": "Dwarka, Saket, Rohini", "Tamil Nadu": "T. Nagar, Coimbatore, Madurai", "Gujarat": "Navrangpura, Surat, Vadodara", "West Bengal": "Salt Lake, Howrah, Siliguri" },
    TOWN_EGC = { "Australia": "your suburb, town or postcode", "United States": "your city or town", "Canada": "your city or neighbourhood", "United Kingdom": "your town or borough", "New Zealand": "your suburb, town or postcode", "India": "your locality or city" };
  function townEg(st) { return "e.g. " + (TOWN_EG[st] || TOWN_EG2[st] || TOWN_EGC[AUTH_LOC.country] || "your suburb, town or postcode"); }
  function whereHTML(mode) {
    var L = AUTH_LOC, ctry = mode === "country", allA = mode === "allareas", top = mode !== "areas" && !allA, areas = mode !== "top" && !ctry && !allA, h = top ? selField("Country", "auCountry", srt(COUNTRIES), L.country) : "", list = worldStates(L.country);
    if (ctry) return h;
    if (allA) {
      if (!list) return '<p class="au-hint">Choose your country above to see areas.</p>';
      list.forEach(function (st) {
        var sel = st.regions.filter(function (r) { return L.regions.indexOf(r.id) > -1; }).length, open = AREA_OPEN[st.name] || sel > 0;
        h += '<details class="au-state" data-st="' + esc(st.name) + '"' + (open ? " open" : "") + '><summary><strong>' + esc(st.name) + '</strong>' + (sel ? ' <span class="au-sel">' + sel + " selected</span>" : "") + "</summary>";
        h += areaSections(st, L, true);
        h += "</details>";
      });
      return h;
    }
    if (list) {
      if (top) h += selField(term(L.country, 0), "auState", list.map(function (x) { return x.name; }), L.state);
      var st = curState();
      if (areas && !st) h += '<p class="au-hint">Choose your country and ' + esc((L.country ? term(L.country, 0) : "state").toLowerCase()) + " above to see areas.</p>";
      if (areas && st) {
        if (window.RBLOC && RBLOC.ready()) h += '<div class="field auth-ac"><span>Find your '+(AUTH_LOC.country === "United States" ? "city or town" : AUTH_LOC.country === "India" ? "locality or city" : AUTH_LOC.country === "Canada" ? "city or neighbourhood" : AUTH_LOC.country === "United Kingdom" ? "town or borough" : "suburb, town, area or postcode")+'</span><input type="text" id="auTown" autocomplete="off" placeholder="'+esc(townEg(L.state))+'"><div class="ac" id="auTownList" hidden></div></div>';
        if (signupLimit()) {
          var nSel = L.regions.length, dots = "";
          for (var di = 0; di < SIGNUP_MAX; di++) dots += '<i class="' + (di < nSel ? "on" : "") + '"></i>';
          h += '<div class="pick-banner' + (nSel ? (nSel >= SIGNUP_MAX ? " full" : " some") : "") + '" role="status" aria-live="polite"><span class="pb-ico" aria-hidden="true">' + (nSel ? "\u2713" : "\uD83D\uDC47") + '</span><span class="pb-txt"><b>' + (nSel >= SIGNUP_MAX ? "All set. You picked " + nSel + " of " + SIGNUP_MAX + " areas" : "Choose 1 or " + SIGNUP_MAX + " areas where you work") + '</b><small>' + (nSel >= SIGNUP_MAX ? "Add more areas later in your member area." : nSel ? "You can add " + (SIGNUP_MAX - nSel) + " more, or continue." : "Tap an area below. You can add more later.") + '</small></span><span class="pb-dots" aria-hidden="true">' + dots + '</span></div>';
        }
        h += '<div class="field"><span>' + (signupLimit() ? "Your areas" : "Select at least one " + (UNIT[L.country] || ['area'])[0]) + (L.state ? ' in ' + esc(L.state) : '') + '</span>';
        h += areaSections(st, L, false);
        h += "</div>";
      }
    } else if (L.country.trim() && areas) {
      h += '<label class="field"><span>State, province or region</span><input type="text" id="auRegionText" autocomplete="address-level1" placeholder="e.g. Ontario, Gauteng"></label><label class="field"><span>Areas, cities or suburbs you work in</span><input type="text" id="auAreaText" placeholder="e.g. Toronto, Mississauga"></label><p class="au-hint">Area lists for ' + esc(L.country) + " are coming. For now, type where you work.</p>";
    }
    return h;
  }
  document.addEventListener("toggle", function (e) { var d = e.target; if (d && d.classList && d.classList.contains("au-state")) AREA_OPEN[d.getAttribute("data-st")] = d.open; else if (d && d.classList && d.classList.contains("au-grp")) AREA_OPEN[d.getAttribute("data-gk")] = d.open; }, true);
  function whereRefresh(focusId) { var w = document.getElementById("auWhere"), wa = document.getElementById("auAreas"); if (!w && !wa) return; if (w) w.innerHTML = whereHTML(w.getAttribute("data-mode") || undefined); if (wa) wa.innerHTML = whereHTML(wa.getAttribute("data-mode") || "areas"); if (parse().r === "my-regions") { S.loc = { country: AUTH_LOC.country, state: AUTH_LOC.state, regions: AUTH_LOC.regions.slice() }; if (LIVE() && window.RBL && RBL.saveWhere) RBL.saveWhere(); if (AUTH_LOC.regions.length) S.myRegions = regionNames(); save(); var rn = document.getElementById("regNote"); if (rn) rn.textContent = regNote(AUTH_LOC.regions.length); } var cn = document.getElementById("auCount"); if (cn) { var n = AUTH_LOC.regions.length; cn.textContent = countTxt(n); } if (focusId) { var f = document.getElementById(focusId); if (f) { f.focus(); try { f.setSelectionRange(f.value.length, f.value.length); } catch (e0) {} } } }
  function acItems(id, q) {
    q = (q || "").toLowerCase().trim(); var src = [], out = [];
    if (id === "auCountry") src = COUNTRIES;
    else if (id === "auState") src = (worldStates(AUTH_LOC.country) || []).map(function (x) { return x.name + (x.abbrev ? " (" + x.abbrev + ")" : ""); });
    else if (id === "auArea") { var st = curState(); src = st ? st.regions.map(function (r) { return r.name; }).filter(function (n) { return AUTH_LOC.regions.indexOf(n) < 0; }) : []; }
    var pre = src.filter(function (n) { return n.toLowerCase().indexOf(q) === 0; }), mid = q ? src.filter(function (n) { return n.toLowerCase().indexOf(q) > 0; }) : [];
    return pre.concat(mid).slice(0, id === "auArea" ? 80 : 14);
  }
  function acShow(id) {
    var inp = document.getElementById(id), box = document.getElementById(id + "List"); if (!inp || !box) return;
    var it = acItems(id, inp.value);
    box.innerHTML = it.length ? it.map(function (n) { return '<button type="button" class="ac-item" data-act="au-ac" data-f="' + id + '" data-v="' + esc(n) + '">' + esc(n) + "</button>"; }).join("") : '<div class="ac-empty">No match' + (id === "auCountry" ? ". We cover Australia, New Zealand, Canada, the UK and the US." : ".") + "</div>";
    box.hidden = false;
  }
  function acPick(id, v) {
    var L = AUTH_LOC;
    if (id === "auCountry") { L.country = v; L.state = ""; L.regions = []; whereRefresh(worldStates(v) ? "auState" : null); }
    else if (id === "auState") { L.state = v.replace(/ \([A-Z]{2,3}\)$/, ""); L.regions = []; whereRefresh(L.country === "Australia" ? null : "auArea"); }
    else if (id === "auArea") { if (L.regions.indexOf(v) < 0) L.regions.push(v); whereRefresh("auArea"); }
  }
  function tradeList() { return (window.TC_TRADES && window.TC_TRADES.length) ? window.TC_TRADES : TRADES; }
  function tradeSuggest(q, full) {
    q = (q || "").toLowerCase().trim(); var all = tradeList(), out = [], seen = {}, cap = full ? 1e9 : 8;
    if (full) all = srt(all);
    function add(label, value) { var k = value.toLowerCase(); if (seen[k] || out.length >= cap) return; seen[k] = 1; out.push({ label: label, value: value }); }
    if (full && !q) { all.forEach(function (t) { add(t, t); }); return out; }
    if (!q) { ["Plumber", "Electrician", "Hairdresser", "Barber", "Cafe", "Mechanic", "Cleaner", "Carpenter", "Painter", "Dentist", "Personal Trainer", "Restaurant"].forEach(function (n) { if (all.indexOf(n) > -1) add(n, n); }); return out; }
    all.filter(function (t) { return t.toLowerCase().indexOf(q) === 0; }).forEach(function (t) { add(t, t); });
    all.filter(function (t) { return t.toLowerCase().indexOf(q) > 0; }).forEach(function (t) { add(t, t); });
    var al = window.TC_TRADE_ALIASES || {}; Object.keys(al).forEach(function (a) { if (a.toLowerCase().indexOf(q) > -1) add(a + " → " + al[a], al[a]); });
    return out;
  }
  function tradeListShow() {
    var inp = document.getElementById("auTrade"), box = document.getElementById("auTradeList"); if (!inp || !box) return;
    var sg = tradeSuggest(inp.value, true);
    box.innerHTML = (inp.value.trim() ? "" : '<div class="ac-group">All trades &amp; businesses (A–Z)</div>') + (sg.length ? sg.map(function (x) { return '<button type="button" class="ac-item" data-act="au-trade" data-v="' + esc(x.value) + '">' + esc(x.label) + "</button>"; }).join("") : '<div class="ac-empty">No match. You can still type your own and continue.</div>');
    box.hidden = false;
  }
  var JN = { step: 1, method: "", otpSent: false, email: "", phone: "", first: "", last: "", business: "", trade: "", abn: "", bizPhone: "" };
  function jnReset() { JN = { step: 1, method: "", otpSent: false, email: "", phone: "", first: "", last: "", business: "", trade: "", abn: "", bizPhone: "", suburb: "" }; AUTH_LOC = { country: "", state: "", regions: [] }; }
  function jnSteps(n) { var bits = ""; for (var i = 1; i <= 3; i++) bits += "<span" + (i <= n ? ' class="on"' : "") + "></span>"; return '<div class="au-steps" aria-label="Step ' + n + ' of 3">' + bits + '</div><p class="au-steplab">Step ' + n + " of 3</p>"; }
  var G_SVG = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
  var FB_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>';
  function jnField(label, name, ph, val, extra) { var pw = extra && extra.type === "password"; if (pw) return '<div class="field"><span>' + label + '</span><input type="password" id="' + name + '" aria-label="' + esc(label) + '" placeholder="' + ph + '" value="' + esc(val || "") + '"' + ((extra && extra.attrs) || "") + '><label class="showpw"><input type="checkbox" data-showpw="' + name + '"> Show password</label></div>'; return '<label class="field">' + '<span>' + label + '</span><input type="' + ((extra && extra.type) || "text") + '" id="' + name + '" placeholder="' + ph + '" value="' + esc(val || "") + '"' + ((extra && extra.attrs) || "") + "></label>"; }
  function authShell(title, sub, body, side) {
    return '<div class="auth">' + side + '<div class="auth-card"><div class="auth-hd"><a class="auth-back" href="#home" aria-label="Back">&lsaquo;</a><span>' + (/Welcome/.test(title || "") ? "Sign in" : "Create account") + '</span></div><div class="auth-word"><img src="logo-192.png" alt=""><b>RATE <i>BUDDIES</i></b></div>' + (title ? "<h1>" + title + "</h1>" : "") + (sub ? '<p class="au-sub">' + sub + "</p>" : "") + body + '<p class="auth-note">' + (LIVE() ? "Your details are saved securely in the Rate Buddies member database." : "Test site: nothing you type here is sent anywhere.") + '</p></div></div>';
  }
  function authSide(title) { return '<aside class="auth-side"><img class="auth-art" src="img/graphic-review-swap.svg?v=11" alt="Two Perth tradies swapping five-star Google Reviews"><h2>' + title + '</h2><ul><li>Find local buddies</li><li>Refer business to each other</li><li>Swap Google Reviews</li><li>Boost your reputation</li></ul><p>7 days free · Built for Perth tradies</p></aside>'; }
  function pageSignin(mode) {
    if (S.signedIn) return '<div class="auth"><div class="auth-card"><h1>You’re signed in as ' + esc(ME.first) + '</h1><div class="auth-actions"><a class="btn btn-primary" href="#account">Go to my account</a><button type="button" class="btn btn-ghost" data-act="signout">Sign out</button></div></div></div>';
    if (mode !== "join") {
      return authShell("Welcome back", "Sign in to see members in your areas.",
        '<form id="signinForm" novalidate>' + jnField("Email", "siEmail", "you@example.com", "", { type: "email", attrs: ' autocomplete="username"' }) + jnField("Password", "siPass", "Your password", "", { type: "password", attrs: ' autocomplete="current-password"' }) + '<p class="auth-swap" style="margin:-4px 0 12px;text-align:right"><a href="#forgot">Forgot password?</a></p><button type="submit" class="btn btn-primary auth-submit">Sign in</button></form>' +
        '<p class="au-hint2">' + (LIVE() ? "Sign in with the email and password you joined with. New members can sign in once they are approved." : "Sign in with your Rate Buddies test account. On this test site any email and a password of 8 or more characters opens the demo account.") + '</p><p class="auth-swap">New here? <a href="#join">Create an account</a></p>', authSide("Welcome back"));
    }
    var steps = JN.step === "pending" ? "" : jnSteps(JN.step), body = "", title = "Create account", sub = "";
    if (JN.step !== "pending") {
      var nReg = AUTH_LOC.regions.length;
      var one = '<form id="joinAll" novalidate>' +
        '<p class="au-group">Your login</p>' +
        jnField("Email", "jnEmail", "you@example.com", JN.email, { type: "email", attrs: ' autocomplete="email"' }) +
        jnField("Password", "jnPass", "At least 8 characters", "", { type: "password", attrs: ' autocomplete="new-password"' }) +
        '<p class="au-group">About you</p><div class="au-two">' + jnField("First name", "jnFirst", "First name", JN.first, { attrs: ' autocomplete="given-name"' }) + jnField("Last name", "jnLast", "Last name", JN.last, { attrs: ' autocomplete="family-name"' }) + '</div>' +
        '<p class="au-group">Where you are</p><div id="auWhere" data-mode="top">' + whereHTML("top") + '</div><div id="auAreas" data-mode="areas">' + whereHTML("areas") + '</div>' +
        '<p class="au-group">Your business</p>' +
        jnField("Business name", "jnBiz", "Your business name", JN.business, { attrs: ' autocomplete="organization"' }) +
        acField("Trade or business type", "auTrade", "Start typing, e.g. Plumber", JN.trade) +
        dialField("Business phone", "jnBizPhone", "") +
        '<button type="submit" class="btn btn-primary auth-submit">Send for approval</button></form>' +
        '<p class="au-hint2">New members wait for a Rate Buddies admin to approve their profile before they appear in the circle. You can add a bio, links and more after you are approved.</p>' +
        '<p class="auth-swap">Already have an account? <a href="#signin">Sign in</a></p>';
      return authShell("Sign up Rate Buddies", "Fill in this one form and send it for approval. It takes about two minutes.", one, authSide("Join your local buddies"));
    }
    if (JN.step === 1) {
      if (JN.method === "email") {
        title = "Sign up with email"; sub = "Use your email and choose a password. We’ll use this email to sign you in.";
        body = '<form id="joinEmail" novalidate>' + jnField("Email", "jnEmail", "you@example.com", JN.email, { type: "email", attrs: ' autocomplete="email"' }) + jnField("Password", "jnPass", "At least 8 characters", "", { type: "password", attrs: ' autocomplete="new-password"' }) + '<button type="submit" class="btn btn-primary auth-submit">Continue</button></form><button type="button" class="btn btn-ghost auth-google" data-act="jn-method" data-v="">Back to options</button>';
      } else if (JN.method === "phone") {
        title = "Continue with your phone"; sub = "We will send a one-time code. This is a prototype, no SMS is really sent.";
        body = '<form id="joinPhone" novalidate>' + jnField("Phone number", "jnPhone", "Mobile number", JN.phone, { type: "tel", attrs: ' autocomplete="tel"' }) + (JN.otpSent ? jnField("One-time code", "jnOtp", "6-digit code", "", { attrs: ' inputmode="numeric"' }) + '<p class="au-hint2">Prototype code: 482913. Use this to continue.</p><button type="submit" class="btn btn-primary auth-submit">Verify and continue</button>' : '<button type="button" class="btn btn-primary auth-submit" data-act="jn-sendotp">Send code</button>') + '</form><button type="button" class="btn btn-ghost auth-google" data-act="jn-method" data-v="">Back to options</button>';
      } else {
        title = "Sign up Rate Buddies"; sub = "Start with Facebook, email or your phone number. First and last name come next, then your business and areas.";
        body = '<button type="button" class="btn btn-primary auth-submit" data-act="jn-method" data-v="email">Sign up with email</button>';
      }
      body += '<p class="auth-swap">Already have an account? <a href="#signin">Sign in</a></p>';
    } else if (JN.step === 2) {
      title = "Your details"; sub = (JN.fb ? "We have filled these from Facebook. You can change them." : "Use the name other members should see.") + " Then tell the circle about your business.";
      body = '<form id="joinDetails" novalidate><div class="au-two">' + jnField("First name", "jnFirst", "First name", JN.first, { attrs: ' autocomplete="given-name"' }) + jnField("Last name", "jnLast", "Last name", JN.last, { attrs: ' autocomplete="family-name"' }) + '</div><p class="au-group">Where you are</p><div id="auWhere" data-mode="top">' + whereHTML("top") + '</div>' + jnField("Suburb or town", "jnSuburb", "e.g. Joondalup", JN.suburb, { attrs: ' autocomplete="address-level2"' }) + '<p class="au-group">Business details</p>' +
        jnField("Business name", "jnBiz", "Your business name", JN.business, { attrs: ' autocomplete="organization"' }) +
        acField("Trade or business type", "auTrade", "Start typing, e.g. Plumber", JN.trade) +
        dialField("Business phone", "jnBizPhone", "") +
        '<button type="submit" class="btn btn-primary auth-submit">Continue</button></form><button type="button" class="btn btn-ghost auth-google" data-act="jn-back">Back</button>';
    } else if (JN.step === 3) {
      title = "Choose your regions"; sub = "Pick the areas you really work in, then send your profile for approval.";
      var n = AUTH_LOC.regions.length;
      body = '<div id="auWhere" data-mode="areas">' + whereHTML("areas") + '</div><p class="au-count" id="auCount">' + countTxt(n) + '</p><button type="button" class="btn btn-primary auth-submit" data-act="jn-send">Send for approval</button><p class="au-hint2">New members wait for a super admin to approve their profile before they appear in the circle. You can add a bio, links and more after you are approved.</p><button type="button" class="btn btn-ghost auth-google" data-act="jn-back">Back</button>';
    } else {
      title = "Thanks" + (JN.first ? ", " + esc(JN.first) : "") + ". We are reviewing your profile."; sub = LIVE() ? "Your application has been received. Follow the instructions below to get started." : "Your application has been received in this demo. No email or SMS is sent.";
      body = (LIVE() ? '<p class="au-hint2">' + (JN.needsConfirm ? "Open the confirmation link we emailed to " + esc(JN.email) + " first. " : "") + 'Once a Rate Buddies admin approves your profile, sign in with your email and password.</p><a class="btn btn-primary auth-submit" href="#signin">Go to sign in</a>' : '<button type="button" class="btn btn-primary auth-submit" data-act="jn-approve">Demo: simulate approval</button><p class="au-hint2">In the real app a super admin approves new members from the admin dashboard. This button is only here so you can try the next step.</p>');
    }
    return authShell(title, sub, steps + body, authSide("Join your local buddies"));
  }
  function pageComplete() {
    if (!S.signedIn) return pageSignin("signin");
    var p = S.profile;
    return '<div class="auth"><aside class="auth-side"><a class="brand" href="#home"><img src="logo-192.png" alt=""> Rate Buddies</a><h2>You’re approved</h2><ul><li>Add a short bio</li><li>Link your Google Business Profile</li><li>Add your website</li></ul><p>You can do this later from Edit profile.</p></aside><div class="auth-card"><h1>Complete your profile</h1><p class="au-sub">Optional details help buddies trust you. You can skip all of this.</p>' +
      '<form id="completeForm" novalidate><label class="field"><span>Short bio (optional)</span><textarea id="cpBio" rows="4" placeholder="What do you do, and where?">' + esc(p.bio || "") + '</textarea></label><label class="field"><span>Business phone</span><input id="cpPhone" type="tel" value="' + esc(p.phone || "") + '" placeholder="Mobile number"></label>' +
      profileExtrasForm() + '<button type="submit" class="btn btn-primary auth-submit">Save and continue</button></form><button type="button" class="btn btn-ghost auth-google" data-act="cp-skip">Skip for now</button></div></div>';
  }
  function pageGoogleConnect() {
    if (!S.signedIn) return pageSignin("signin");
    var on = !!S.settings.googleConnected;
    return '<div class="auth auth-narrow"><div class="auth-card"><div class="gc-brand"><span class="gc-g">G</span><div><h1>' + (on ? "Google Business connected" : "Connect Google Business") + '</h1><p class="au-sub" style="margin:0">Rate Buddies is asking for access</p></div></div>' +
      '<ul class="gc-list"><li>See your Google Business Profile name and link</li><li>Show your Google rating on your Rate Buddies profile</li><li>Never post, reply or change anything for you</li></ul><p class="au-hint2">Test site: this is a prototype consent screen. Nothing is sent to Google.</p>' +
      (on ? '<button type="button" class="btn btn-ghost auth-submit" data-act="gc-off">Disconnect</button>' : '<button type="button" class="btn btn-primary auth-submit" data-act="gc-on">Allow</button>') + '<a class="btn btn-ghost auth-google" href="#reviews">' + (on ? "Back to Google Reviews" : "Cancel") + "</a></div></div>";
  }
  var VOICE_A = { "Who left me a Google review?": function () { return S.received.map(function (r) { return byId(r.from).name; }).join(" and ") + " left you a Google review recently."; }, "Any new swap requests?": function () { var n = S.requests.filter(function (r) { return r.status === "open"; }).length; return n + " swap request" + (n === 1 ? " is" : "s are") + " waiting for you."; }, "Read my latest messages": function () { var k = Object.keys(S.threads)[0], t = S.threads[k], l = t[t.length - 1]; return "Latest message: " + (l ? l.t : "none") + "."; }, "Any new members near me?": function () { return "Mei Chen, landscaper, joined in Hills and East two days ago."; }, "Remind me to review Jack tomorrow": function () { return "Okay. I will remind you tomorrow (demo only, no reminder is really set)."; } };
  function pageAIVoice() {
    if (!S.signedIn) return pageSignin("signin");
    return acctShell("ai-assistant", "AI voice command", "A hands-free demo with sample answers. No microphone or AI is connected on this test site.",
      '<div class="card voice"><button type="button" class="voice-mic" data-act="voice-listen" aria-label="Tap to talk"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><p class="voice-state" id="voiceState">Tap the microphone, then pick something to ask</p><div class="chips voice-chips">' + Object.keys(VOICE_A).map(function (q) { return '<button type="button" class="chip" data-act="voice-ask" data-v="' + esc(q) + '">' + esc(q) + "</button>"; }).join("") + '</div><div class="voice-out" id="voiceOut" aria-live="polite"></div></div>');
  }
  var WL = { done: "" };
  var FB_GROUP = "https://www.facebook.com/groups/1759241485177001";
  function pageWaitlist() {
    if (WL.done) return authShell("You’re on the list", WL.done === "dup" ? "That email is already on the waitlist. Nothing more to do." : "Thanks. We will email you the moment Rate Buddies opens.",
      '<p class="au-hint2">Want to hear first? Join our Facebook group and you will be notified there too when we go live.</p><div class="auth-actions"><a class="btn btn-primary" href="' + FB_GROUP + '" target="_blank" rel="noopener noreferrer">Join our Facebook group</a><a class="btn btn-ghost" href="#home">Back to home</a></div>', authSide("You’re on the list"));
    return authShell("Join the waitlist", "Rate Buddies is opening soon. Leave your details and we will email you the day it goes live.",
      '<form id="waitForm" novalidate>' + jnField("First name", "wlFirst", "e.g. Sam", "", { attrs: ' autocomplete="given-name"' }) + jnField("Email", "wlEmail", "you@example.com", "", { type: "email", attrs: ' autocomplete="email"' }) + acField("Trade or business type", "auTrade", "Start typing, e.g. Plumber", "") +
      '<div style="position:absolute;left:-9999px" aria-hidden="true"><input type="text" id="wlHp" tabindex="-1" autocomplete="off"></div><button type="submit" class="btn btn-primary auth-submit">Join the waitlist</button></form>' +
      '<p class="au-hint2">7 days free, then $18/month. No spam: one email when we open.</p><p class="auth-swap"><a href="' + FB_GROUP + '" target="_blank" rel="noopener noreferrer">Or join our Facebook group</a> to be notified there.</p>', authSide("Be first in when we open"));
  }
  function pageForgot() {
    return authShell("Forgot your password?", "Enter your email and we’ll send you a link to choose a new one.",
      '<form id="forgotForm" novalidate>' + jnField("Email", "fgEmail", "you@example.com", "", { type: "email", attrs: ' autocomplete="username"' }) + '<button type="submit" class="btn btn-primary auth-submit">Send reset link</button></form>' +
      '<p class="au-hint2">The link works once and expires after a short time. Check your spam folder if it doesn’t arrive.</p><p class="auth-swap">Remembered it? <a href="#signin">Sign in</a></p>', authSide("Reset your password"));
  }
  function pageReset() {
    return authShell("Choose a new password", "Use at least 8 characters.",
      '<form id="resetForm" novalidate>' + jnField("New password", "rsPass", "At least 8 characters", "", { type: "password", attrs: ' autocomplete="new-password"' }) + jnField("Confirm new password", "rsPass2", "Type it again", "", { type: "password", attrs: ' autocomplete="new-password"' }) + '<button type="submit" class="btn btn-primary auth-submit">Save new password</button></form>' +
      '<p class="auth-swap"><a href="#signin">Back to sign in</a></p>', authSide("Reset your password"));
  }
  function pageChangePassword() {
    if (!S.signedIn) return pageSignin("signin");
    return acctShell("settings", "Change password", "Choose a new password for your account.",
      '<form class="card" id="changePwForm" novalidate style="max-width:520px">' + jnField("New password", "cpPass", "At least 8 characters", "", { type: "password", attrs: ' autocomplete="new-password"' }) + jnField("Confirm new password", "cpPass2", "Type it again", "", { type: "password", attrs: ' autocomplete="new-password"' }) + '<div class="actions"><button type="submit" class="btn btn-primary">Save new password</button><a class="btn btn-ghost" href="#settings">Cancel</a></div></form>');
  }
  function legalShell(title, updated, inner) {
    return '<div class="ph"><div class="wrap"><h1>' + title + '</h1><p>Last updated ' + updated + '</p></div></div><div class="view-wrap"><div class="card legal-doc">' + inner + '<p class="muted" style="margin-top:18px;font-size:13px">This is a plain-English draft for the beta. It will be reviewed by a lawyer before the full launch.</p></div></div>';
  }
  function pagePrivacy() {
    return legalShell("Privacy Policy", "15 December 2026",
      "<h2>What Rate Buddies is</h2><p>Rate Buddies is a members’ circle where local businesses swap genuine Google Reviews and refer work to each other.</p>" +
      "<h2>What we collect</h2><ul><li>Your name, business name, trade, email address and phone number.</li><li>The areas you work in, and an optional bio, website and Google Business Profile link.</li><li>Your messages to other members and to support.</li><li>Review-swap activity (who asked whom, and whether it was done).</li></ul>" +
      "<h2>Who can see it</h2><p>Approved members can see your name, business, trade, areas and bio. Your email address is not shown to other members. Messages are visible only to the people in the conversation and to Rate Buddies admins who look after the service.</p>" +
      "<h2>How we use it</h2><p>To run your account, show you members in your areas, handle review swaps and messages, keep the service safe and contact you about your account. We do not sell your information.</p>" +
      "<h2>Where it is stored</h2><p>Your details are stored with our hosting provider, Supabase, in the Asia-Pacific (Sydney) region. We only keep a sign-in on your device so you stay signed in; we do not use advertising cookies.</p>" +
      "<h2>Your choices</h2><p>You can edit your profile any time. To delete your account and data, use Settings, then Delete my account, or message support and we will remove it.</p>" +
      "<h2>Contact</h2><p>Questions about privacy: use the <a href=\"#support\">Support</a> page.</p>");
  }
  function pageTerms() {
    return legalShell("Terms of Use", "15 December 2026",
      "<h2>Using Rate Buddies</h2><p>Rate Buddies is for real local businesses. New members are approved before they appear to others. You must give true information about yourself and your business.</p>" +
      "<h2>Genuine reviews only</h2><ul><li>Only review a business you have actually dealt with.</li><li>Never write a review you have not earned, and never pay or reward anyone for a review.</li><li>You are never required to leave a review. Say what really happened.</li><li>Follow Google’s review rules. We may remove members who break them.</li></ul>" +
      "<h2>Be respectful</h2><p>No spam, harassment, false claims or misuse of other members’ details. We can suspend or remove accounts that break these terms.</p>" +
      "<h2>The service</h2><p>Rate Buddies is provided as is during the beta. Features may change. Payments are not switched on yet; prices will be shown clearly before you pay.</p>" +
      "<h2>Your content</h2><p>You keep ownership of what you post. You allow us to show it to other members so the service works.</p>" +
      "<h2>Leaving</h2><p>You can delete your account at any time from Settings.</p>" +
      "<h2>Contact</h2><p>Use the <a href=\"#support\">Support</a> page.</p>");
  }
  function pageNotFound() {
    return '<div class="view-wrap"><div class="card prompt-card"><h1 style="margin:0 0 8px;font-size:26px">Page not found</h1><p class="muted" style="margin:0 0 10px">That page doesn’t exist or has moved. Head back home and try again.</p><div class="actions"><a class="btn btn-primary" href="#home">Go home</a></div></div></div>';
  }

  /* ---------- router ---------- */
  function parse() {
    var h = (location.hash || "#home").slice(1);
    var q = {}; var qi = h.indexOf("?");
    if (qi > -1) { h.slice(qi + 1).split("&").forEach(function (kv) { var p = kv.split("="); q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ""); }); h = h.slice(0, qi); }
    var parts = h.split("/");
    return { r: parts[0] || "home", id: parts[1] || "", q: q };
  }
  var ROUTES = {
    home: function () { return S.signedIn ? pageDashboard() : pageHome(); },
    directory: function (p) { return pageDirectory(p.q); },
    members: function (p) { return pageDirectory(p.q); },
    member: function (p) { return pageMember(p.id); },
    reviews: function () { return pageReviews("received"); },
    report: function (p) { return pageReport(p.id); },
    "incoming-swap": function () { return pageReviews("swaps"); },
    pending: function () { return pageReviews("pending"); },
    deliver: function () { return pageReviews("deliver"); },
    recommendations: function () { if (RECF.show === "promo") RECF.show = "open"; return pageRecs(); },
    "promo-queue": function () { return pageRecs("promo"); },
    "rec-compose": function () { return pageRecCompose(); },
    "fb-recommend": function (p) { return pageFbRecommend(p.id); },
    badges: function () { return pageBadges(); },
    messages: function (p) { return pageMessages(p.id); },
    inbox: function () { return pageInbox(); },
    "ai-connect": function () { return pageAiConnect(); },
    "ai-authorize": function (p) { return pageAiAuthorize(p); },
    account: function () { return pageMe(); },
    me: function () { return pageMe(); },
    "edit-profile": function () { return pageEditProfile(); },
    "my-regions": function () { return pageRegions(); },
    notifications: function () { return pageNotifs(); },
    settings: function () { return pageSettings(); },
    subscription: function () { return pagePlan(); },
    "review-ideas": function () { return pageIdeas(); },
    "ai-assistant": function () { return pageAI(); },
    "feature-board": function () { return pageFeatures(); },
    invite: function () { return pageInvite(); },
    "how-it-works": function () { return pageHow(); },
    tutorials: function () { return pageTutorials(); },
    faqs: function () { return pageFaqs(); },
    help: function () { return pageFaqs(); },
    support: function () { return pageSupport(); },
    "complete-profile": function () { return pageComplete(); },
    "google-connect": function () { return pageGoogleConnect(); },
    "ai-voice": function () { return pageAIVoice(); },
    forgot: function () { return pageForgot(); },
    waitlist: function () { return pageWaitlist(); },
    reset: function () { return pageReset(); },
    "change-password": function () { return pageChangePassword(); },
    privacy: function () { return pagePrivacy(); },
    terms: function () { return pageTerms(); },
    signin: function () { return pageSignin("signin"); },
    join: function () { return pageSignin("join"); }
  };
  window.RB_ROUTES = Object.keys(ROUTES);
  var TITLES = { forgot: "Forgot password", reset: "New password", "change-password": "Change password", privacy: "Privacy Policy", terms: "Terms of Use", "complete-profile": "Complete your profile", "google-connect": "Connect Google Business", "ai-voice": "AI voice command", home: "Home", directory: "Find a Buddie", member: "Tradie profile", reviews: "Google Reviews", report: "Report", recommendations: "Recommendations", badges: "Badges", messages: "Messages", account: "My profile", signin: "Sign in", join: "Sign up" };
  /* ---- icons on buttons, cards and tiles (same line style as the sidebar) ---- */
  var BI = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    star: '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.2 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    userplus: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M19 8v6M16 11h6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l5 5L19 7"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    heart: '<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 17v5M8 3h8l-1 7 3 4H6l3-4z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    chat: '<path d="M17 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2v4l4-4h4a2 2 0 0 0 2-2v-2"/><path d="M21 11h-6a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1v3l3-3h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2z"/>'
  };
  function bico(k, cls) { return '<svg class="' + (cls || "btn-ico") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + BI[k] + "</svg>"; }
  function decorate(root) {
    if (!root) return;
    var byText = [[/^review back/i, "star"], [/^find a buddy/i, "search"], [/^open google reviews/i, "star"], [/^open chats/i, "msg"], [/^open$/i, "arrow"], [/^send$/i, "send"], [/^mark all as read/i, "check"], [/^download csv/i, "download"], [/^sign out/i, "logout"], [/^new message/i, "plus"], [/^view profile/i, "user"], [/^pin/i, "pin"], [/^unpin/i, "pin"], [/^ask for|^request/i, "send"], [/^invite/i, "userplus"], [/^save/i, "check"], [/^mark as done/i, "check"], [/^message/i, "msg"]];
    [].forEach.call(root.querySelectorAll("button.btn, a.btn, .dash-cta, .side-out"), function (b) {
      if (b.querySelector(".btn-ico") || b.classList.contains("voice-note") || b.classList.contains("rv-btn")) return;
      var t = (b.textContent || "").trim(), k = null;
      for (var i = 0; i < byText.length; i++) if (byText[i][0].test(t)) { k = byText[i][1]; break; }
      if (k) b.insertAdjacentHTML("afterbegin", bico(k));
    });
    var act = { directory: "search", reviews: "star", "review-ideas": "bulb", "ai-assistant": "sparkle", invite: "userplus" };
    [].forEach.call(root.querySelectorAll("a.dash-action"), function (a) {
      if (a.querySelector("svg")) return; var k = act[(a.getAttribute("href") || "").slice(1)]; if (k) a.insertAdjacentHTML("afterbegin", '<span class="act-ico">' + bico(k, "act-svg") + "</span>");
    });
    var tk = { received: "star", given: "heart", waiting: "clock", unread: "mail", chats: "msg" };
    [].forEach.call(root.querySelectorAll("a.dash-tile.link"), function (a) {
      if (a.querySelector(".tile-ico")) return; var k = tk[(a.getAttribute("href") || "").split("/")[1]]; if (k) a.insertAdjacentHTML("afterbegin", bico(k, "tile-ico"));
    });
    var rk = { received: "star", given: "heart", waiting: "clock", unread: "mail", chats: "msg" };
    [].forEach.call(root.querySelectorAll(".rp-tabs a"), function (a) {
      if (a.querySelector("svg")) return; var k = rk[(a.getAttribute("href") || "").split("/")[1]]; if (k) a.insertAdjacentHTML("afterbegin", bico(k));
    });
    [].forEach.call(root.querySelectorAll(".dash-ico.msg"), function (e) { e.innerHTML = bico("msg", "dash-svg"); });
    [].forEach.call(root.querySelectorAll(".dash-grid .dash-card:first-child .tile-ico"), function (e) { e.innerHTML = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>'; });
    [].forEach.call(root.querySelectorAll(".dash-goal .goal-eyebrow"), function (e) { if (!e.querySelector("svg")) e.insertAdjacentHTML("afterbegin", bico("star", "btn-ico eb-ico")); });
  }
  function render(keepScroll) {
    var p = parse();
    var fn = ROUTES[p.r] || pageNotFound;
    var y = window.scrollY;
    if (!PHASE2 && isPhase2Route(p.r)) fn = pagePhase2Parked;
    document.getElementById("view").innerHTML = fn(p);
    if (LIVE()) liveClean(document.getElementById("view"));
    if (LIVE() && document.getElementById("pushCard")) paintPush();
    renderNav(p.r);
    renderFoot(p.r);
    decorate(document.getElementById("view")); decorate(document.getElementById("nav"));
    if (p.r === "directory" || p.r === "members") fillDirectory();
    noOrphans(document.getElementById("view"));
    var tt = TITLES[p.r] || p.r.replace(/-/g, " "); tt = tt.charAt(0).toUpperCase() + tt.slice(1); document.title = (p.r === "home" ? "Rate Buddies — Swap Google Reviews with local tradies" : tt + " · Rate Buddies");
    var ms = document.getElementById("msgs"); if (ms) ms.scrollTop = ms.scrollHeight;
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", function () { closeModal(); if (parse().r === "join" && JN.step === "pending") jnReset(); render(false); });

  /* ---------- actions ---------- */
  function go(h) { if (location.hash === "#" + h) render(false); else location.hash = h; }
  function paintPush() {
    var box = document.getElementById("pushCard"); if (!box || !RBL.push) return;
    RBL.push.state().then(function (st) {
      var box2 = document.getElementById("pushCard"); if (!box2) return;
      var h = "<h3>Notifications on this device</h3>";
      if (st === "unsupported") h += '<p class="muted">This browser can’t show notifications. On iPhone, tap Share, then Add to Home Screen, and open Rate Buddies from your home screen.</p>';
      else if (st === "denied") h += '<p class="muted">Notifications are blocked for this site. Allow them in your browser’s site settings, then come back here.</p>';
      else if (st === "on") h += '<p class="muted">On. You will get an alert here when something happens in your account.</p><div class="actions"><button type="button" class="btn btn-ghost btn-sm" data-act="push-test">Send a test</button><button type="button" class="btn btn-ghost btn-sm" data-act="push-off">Turn off</button></div>';
      else h += '<p class="muted">Get an alert on this device when a buddy sends you a request or message.</p><div class="actions"><button type="button" class="btn btn-primary btn-sm" data-act="push-on">Turn on notifications</button></div>';
      box2.innerHTML = h;
    });
  }
  function liveClean(root) {
    root.querySelectorAll(".mock").forEach(function (e) { e.remove(); });
    root.querySelectorAll("*").forEach(function (e) { if (!e.children.length && /^\s*fictional data\s*$/i.test(e.textContent)) e.remove(); });
    root.querySelectorAll('[data-act="reset-demo"]').forEach(function (b) { var r = b.closest(".row"); if (r) r.remove(); });
    var subs = [[/Changes are saved in this browser only \(demo\)\./g, "Changes are saved to your account."], [/Saved in this browser only \(demo\)\./g, "Saved on this device."], [/Leave the demo account on this browser\./g, "Sign out of Rate Buddies on this browser."], [/Version [^·]+· test site · fictional demo data/g, "Rate Buddies beta"], [/Votes stay in this browser \(demo\)\./g, "Feature voting is not switched on yet."], [/Payments are not live on this test site\. Nothing is charged\./g, "Payments are not live yet. Nothing is charged."], [/Active \(demo\)/g, "Free beta"], [/Not live — demo only/g, "Not live yet"], [/Messages stay on this test site\./g, ""], [/\(not sent from this test site\)/g, "(not switched on yet)"], [/ \(demo\)/g, ""], [/\s*FICTIONAL DATA\s*/gi, ""]];
    var wk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, nodes = [];
    while ((n = wk.nextNode())) nodes.push(n);
    nodes.forEach(function (t) { var v = t.nodeValue, o = v; subs.forEach(function (x) { v = v.replace(x[0], x[1]); }); if (v !== o) t.nodeValue = v; });
  }
  function rerender() { render(true); }
  window.RBW = { S: S, M: M, ME: ME, save: save, rerender: rerender, go: go, toast: toast, getJN: function () { return JN; }, getLoc: function () { return AUTH_LOC; }, stateAbbrev: function () { var st = curState(); return st ? (st.abbrev || st.name).toLowerCase() : ""; } };
  function newMember() {
    var nm = (JN.first + " " + JN.last).trim() || "New Member", ini = initials(nm);
    var names = regionNames();
    S.me = { name: nm, first: JN.first || nm, trade: JN.trade, biz: JN.business, initials: ini };
    Object.assign(ME, S.me);
    S.profile = { bio: "", phone: JN.bizPhone || "", trade: JN.trade, first: JN.first, last: JN.last, business: JN.business };
    S.myRegions = names.length ? names : [];
    S.loc = { country: AUTH_LOC.country, state: AUTH_LOC.state, regions: AUTH_LOC.regions.slice() };
    S.received = []; S.requests = []; S.pending = []; S.deliv = []; S.vouchesGot = []; S.given = 0; S.friends = {}; S.pins = ["group"]; S.notifs = [];
    S.threads = { group: [{ me: false, who: "Hills tradies", t: "Welcome " + ME.first + "! Say hi and tell us what you do.", w: "Today" }] };
    S.settings = { swapOn: true, newMembers: true, recAlerts: true, available: true, emailDigest: false, bigText: false };
    jnReset();
  }
  function demoSignIn() { S.signedIn = true; save(); toast(S.me ? "Welcome back, " + ME.first + "." : "Signed in to the demo account as Vishal."); var p = parse(); if (p.r === "signin" || p.r === "join") go("home"); else rerender(); }

  document.addEventListener("click", function (e) {
    var sc = e.target.closest && e.target.closest("[data-scroll]");
    if (sc) { e.preventDefault(); var sid = sc.getAttribute("data-scroll"), t = document.getElementById(sid); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); else { location.hash = "#home"; setTimeout(function () { var t2 = document.getElementById(sid); if (t2) t2.scrollIntoView({ behavior: "smooth", block: "start" }); }, 500); } return; }
    var el = e.target.closest("[data-act]"); if (!el) return;
    var a = el.getAttribute("data-act"), v = el.getAttribute("data-v");
    if (a === "modal-bg") { if (e.target === el) closeModal(); return; }
    if (a === "modal") { var cb = modalCb; if (v === "close") { closeModal(); return; } closeModal(); if (cb) cb(v); return; }
    e.preventDefault();
    switch (a) {
      case "au-trade": document.getElementById("auTrade").value = v; document.getElementById("auTradeList").hidden = true; break;
      case "jn-method": if (LIVE() && v && v !== "email") { modal("Email sign-up for now", "<p>Phone codes aren’t switched on yet. Please join with your email address.</p>", [["OK", "primary", "close"]]); break; } JN.method = v || ""; JN.otpSent = false; rerender(); break;
      case "jn-back": JN.step = JN.step === 3 ? 2 : 1; rerender(); break;
      case "jn-google": if (LIVE()) { RBL.google(); break; } modal("Google sign-up isn’t live yet", "<p>This is the demo version, so nothing is sent to Google. Use email to try the demo, or open the live site.</p>", [["OK", "primary", "close"]]); break;
      case "jn-fb": if (LIVE()) { modal("Email sign-up for now", "<p>Facebook sign-in isn’t switched on for this website yet. Please join with your email address.</p>", [["OK", "primary", "close"]]); break; } modal("Facebook sign-in isn’t live yet", "<p>This test site doesn’t connect to Facebook, so nothing is sent to Facebook or the live app. Continue with the fictional demo account instead?</p>", [["Cancel", "ghost", "close"], ["Continue with the demo", "primary", "demo"]], function (x) { if (x === "demo") { JN.fb = true; JN.first = JN.first || "Vishal"; JN.last = JN.last || "Chopra"; JN.step = 2; rerender(); } }); break;
      case "jn-sendotp": var ph = document.getElementById("jnPhone").value.trim(); if (ph.replace(/\D/g, "").length < 8) { toast("Enter a valid phone number."); break; } JN.phone = ph; JN.otpSent = true; rerender(); break;
      case "jn-send": if (COUNTRIES.indexOf(AUTH_LOC.country) < 0) { toast("Choose your country from the list."); break; } if (!curState()) { toast("Choose your " + term(AUTH_LOC.country, 0).toLowerCase() + "."); break; } if (!AUTH_LOC.regions.length) { toast("Pick at least one " + (UNIT[AUTH_LOC.country] || ["area"])[0] + " where you work."); break; } if (LIVE()) { RBL.signup(); break; } JN.step = "pending"; rerender(); window.scrollTo(0, 0); toast("Thanks. Your profile is waiting for approval."); break;
      case "jn-approve": newMember(); S.signedIn = true; save(); toast("Approved. Welcome to the circle."); go("complete-profile"); break;
      case "au-ac": acPick(el.getAttribute("data-f"), v); break;
      case "au-area-del": AUTH_LOC.regions = AUTH_LOC.regions.filter(function (n) { return n !== v; }); whereRefresh(); break;
      case "au-town": if (AUTH_LOC.regions.indexOf(v) < 0) { if (signupLimit() && AUTH_LOC.regions.length >= SIGNUP_MAX) { limitToast(); break; } AUTH_LOC.regions.push(v); } if (document.getElementById("auAreas")) syncStateFromRegions(); whereRefresh(); toast("Added to your areas."); break;
      case "au-region": var ix = AUTH_LOC.regions.indexOf(v); if (ix > -1) AUTH_LOC.regions.splice(ix, 1); else { if (signupLimit() && AUTH_LOC.regions.length >= SIGNUP_MAX) { limitToast(); break; } AUTH_LOC.regions.push(v); } if (document.getElementById("auAreas")) syncStateFromRegions(); whereRefresh(); break;
      case "au-regall": if (signupLimit()) { limitToast(); break; } var stn = el.getAttribute("data-st"), stx = stn ? (worldStates(AUTH_LOC.country) || []).filter(function (x) { return x.name === stn; })[0] : curState(); var hdn = el.getAttribute("data-h") || ""; var ids = stx ? stx.regions.filter(function (r) { return (v === "all" || r.type === v) && (!hdn || r.heading === hdn); }).map(function (r) { return r.id; }) : []; var allOn = ids.length && ids.every(function (id) { return AUTH_LOC.regions.indexOf(id) > -1; }); AUTH_LOC.regions = AUTH_LOC.regions.filter(function (id) { return ids.indexOf(id) < 0; }); if (!allOn) AUTH_LOC.regions = AUTH_LOC.regions.concat(ids); if (document.getElementById("auAreas")) syncStateFromRegions(); whereRefresh(); break;
      case "demo-signin": demoSignIn(); break;
      case "google-signin": modal("Google sign-in isn’t live yet", "<p>This test site doesn’t connect to Google, so nothing is sent anywhere. Continue with the fictional demo account instead?</p>", [["Cancel", "ghost", "close"], ["Continue with the demo", "primary", "demo"]], function (v) { if (v === "demo") demoSignIn(); }); break;
      case "fb-signin": modal("Facebook sign-in isn’t live yet", "<p>This test site doesn’t connect to Facebook, so nothing is sent to Facebook or the live app. Continue with the fictional demo account instead?</p>", [["Cancel", "ghost", "close"], ["Continue with the demo", "primary", "demo"]], function () { demoSignIn(); }); break;
      case "signout": if (LIVE()) RBL.logout(); S.signedIn = false; save(); toast(LIVE() ? "You are signed out." : "Signed out of the demo account."); go("home"); break;
      case "dir-region": var i = DIR.regions.indexOf(v); if (i > -1) DIR.regions.splice(i, 1); else DIR.regions.push(v); el.classList.toggle("on"); el.setAttribute("aria-pressed", String(i === -1)); fillDirectory(); break;
      case "photo-pick": var pi = document.getElementById("ph_" + v); if (pi) pi.click(); break;
      case "photo-remove": if (LIVE()) { RBL.removePhoto(v).then(function (ok) { if (ok) { toast("Picture removed."); rerender(); } }); } else { S.profile[v] = ""; save(); toast("Picture removed."); rerender(); } break;
      case "dir-view": try { localStorage.setItem("rb_dir_view", v); } catch (e) {} rerender(); break;
      case "ai-create": var an = (document.getElementById("aiName") || {}).value || "My assistant", sc = (document.querySelector('input[name="aiScope"]:checked') || {}).value || "read";
        if (LIVE()) { AI.busy = true; RBL.aiCreate(an, sc).then(function (tk) { AI.busy = false; if (tk) { AI.newToken = tk; } rerender(); }); }
        else { AI.newToken = "rb_ai_demo" + Math.random().toString(16).slice(2).padEnd(38, "0").slice(0, 38); AI.tokens.unshift({ id: "demo" + Date.now(), name: an.trim() || "My assistant", scope: sc, created_at: new Date().toISOString(), last_used_at: null }); toast("Connection created (demo token, not real)."); rerender(); }
        break;
      case "ai-copy": var ce = document.getElementById(v); if (ce) { try { ce.select(); navigator.clipboard.writeText(ce.value); toast("Copied."); } catch (er) { toast("Press Ctrl+C to copy."); } } break;
      case "ai-done": AI.newToken = null; rerender(); break;
      case "az-approve": var azq = azParams(parse()), azs = (document.querySelector('input[name="azScope"]:checked') || {}).value || "read";
        if (!LIVE()) { AZ.demoDone = true; try { sessionStorage.removeItem("rb_ai_auth"); } catch (e) {} rerender(); break; }
        AZ.busy = true; AZ.err = ""; rerender();
        RBL.aiOauthApprove(azq.client_id, azq.redirect_uri, azq.code_challenge, azs).then(function (r) { AZ.busy = false; if (r.error) { AZ.err = r.error; rerender(); } else azBack(azq, "code=" + encodeURIComponent(r.code)); }); break;
      case "az-deny": var azd = azParams(parse()); if (azd.redirect_uri && LIVE()) azBack(azd, "error=access_denied"); else { try { sessionStorage.removeItem("rb_ai_auth"); } catch (e) {} go("ai-connect"); } break;
      case "ai-revoke": if (LIVE()) { RBL.aiRevoke(v).then(function () { rerender(); toast("Disconnected."); }); } else { AI.tokens = AI.tokens.filter(function (t) { return t.id !== v; }); toast("Disconnected."); rerender(); } break;
      case "ai-approve": aiDecide(v, true); break;
      case "ai-decline": aiDecide(v, false); break;
      case "ib-tab": IB.tab = v; ibFill(); break;
      case "ib-sel": IB.sel = v; IB.open = true; ibFill(); try { window.scrollTo(0, 0); } catch (er) {} break;
      case "ib-back": IB.open = false; ibFill(); break;
      case "ib-skip": (S.requests || []).forEach(function (q) { if (q.id === v) q.status = "skipped"; }); save(); toast("Request skipped."); rerender(); break;
      case "swipe": swipeAct(v); break;
      case "dir-filters": DIR.fopen = !DIR.fopen; var sd = el.closest("aside.side"); if (sd) { sd.classList.toggle("collapsed", !DIR.fopen); el.setAttribute("aria-expanded", String(!!DIR.fopen)); } break;
      case "dir-reset": DIR = { q: "", trade: "", regions: S.myRegions.slice(), sort: "reviews", need: false }; toast("Filters reset to your regions."); go("directory"); break;
      case "friend":
        S.friends[v] = S.friends[v] === "sent" ? undefined : "sent"; save();
        toast(S.friends[v] === "sent" ? "Friend request noted (demo). On the live site this opens their Facebook profile." : "Friend request undone.");
        rerender(); break;
      case "ask-review": askReview(v); break;
      case "vouch": leaveVouch(v); break;
      case "rev-tab": if (REVTAB === v) { toast("Already showing " + el.textContent.replace(/ \(\d+\)$/, "") + "."); break; } go({ received: "reviews", deliver: "deliver", swaps: "incoming-swap", pending: "pending" }[v]); break;
      case "leave-review": var rq = S.requests.filter(function (r) { return r.id === v; })[0]; if (!rq) { go("review-ideas"); break; } giveReview(rq.from, rq.id); break;
      case "give-review": giveReview(v); break;
      case "dv-accept": dvAccept(v); break;
      case "dv-changes": dvChanges(v); break;
      case "dv-resubmit": dvResubmit(v); break;
      case "dv-rm": DV_PICS.splice(+v, 1); dvDraw(); break;
      case "demo-reply": var dp = S.pending.filter(function (r) { return r.id === v; })[0], dm = byId(dp.to); dp.status = "replied"; dp.when = "Just now"; S.received.unshift({ from: dm.id, stars: 5, text: ME.first + " did a great job and was easy to deal with. Highly recommend.", when: "Just now" }); S.requests.unshift({ id: "rq" + Date.now(), from: dm.id, text: first(dm) + " left you a Google Review and would like one back.", status: "open" }); save(); toast(first(dm) + " left you a Google Review (demo)."); rerender(); break;
      case "report-csv": var rt = document.getElementById("reportTable"); if (!rt) break; var csvRows = [].slice.call(rt.querySelectorAll("tr")).map(function (tr) { return [].slice.call(tr.children).map(function (c) { return '"' + c.textContent.replace(/\s+/g, " ").trim().replace(/"/g, '""') + '"'; }).join(","); }).join("\n"); var ca = document.createElement("a"); ca.href = URL.createObjectURL(new Blob([csvRows], { type: "text/csv" })); ca.download = "rate-buddies-" + (rt.getAttribute("data-name") || "report") + ".csv"; document.body.appendChild(ca); ca.click(); ca.remove(); break;
      case "remind": var pd = S.pending.filter(function (r) { return r.id === v; })[0]; pd.status = "reminded"; pd.when = "Just now"; save(); toast("Reminder noted (demo) — nothing is sent from this test site."); rerender(); break;
      case "rec-show": if (RECF.show === v) { toast("Already showing " + el.textContent + "."); break; } if (v === "promo") { go("promo-queue"); break; } RECF.show = v; if (parse().r !== "recommendations") go("recommendations"); else rerender(); break;
      case "rec-area": if (RECF.area === v) { toast("Already showing " + el.textContent + "."); break; } RECF.area = v; rerender(); break;
      case "rec-close": S.recs = S.recs.filter(function (r) { return r.id !== v; }); save(); toast("Request marked as filled."); rerender(); break;
      case "promo-share": var pr = S.promo.filter(function (p) { return p.id === v; })[0]; copy(pr.text, "Post copied for Facebook"); pr.shared = true; save(); setTimeout(rerender, 50); break;
      case "fbr-copy": copy(document.getElementById("fbrText").value, "Recommendation copied"); break;
      case "fbr-open": modal("Open the Facebook group", "<p>On the live site this opens the original post in the Facebook group, where you paste and post your recommendation yourself. This test site doesn’t open Facebook.</p>", [["OK", "primary", "close"]]); break;
      case "new-chat":
        modal("New message", '<label class="field"><span>To</span><select id="ncWho">' + M.map(function (m) { return '<option value="' + m.id + '">' + esc(m.name) + "</option>"; }).join("") + "</select></label>", [["Cancel", "ghost", "close"], ["Start chat", "primary", "go"]], null);
        modalCb = function () {}; var sel = document.getElementById("ncWho");
        modalCb = (function (s) { return function () { go("messages/" + s.value); }; })(sel);
        break;
      case "react": var rp = v.split("|"), mm = S.threads[THREAD][+rp[0]]; mm.r = mm.r === rp[1] ? "" : rp[1]; save(); rerender(); break;
      case "chat-review": case "chat-profile": case "chat-loc": case "chat-attach": case "chat-emoji": case "emoji-add": case "chat-opts": case "att-pick": case "chat-loc-close": case "chat-profile-close": case "opt-search": case "opt-mute": case "opt-report": chatAction(a, v); break;
      case "pin": var pi = S.pins.indexOf(v); if (pi > -1) S.pins.splice(pi, 1); else S.pins.push(v); save(); rerender(); break;
      case "mention": var ci = document.getElementById("chatIn"); ci.value += (ci.value && !/\s$/.test(ci.value) ? " " : "") + "@" + v + " "; ci.focus(); break;
      case "voice-note": toast("Voice notes record on a phone with the app. This test site can’t use your microphone."); break;
      case "delete-account": modal("Delete your account?", "<p>This sends a request to remove your profile, messages and review history. We will confirm in your Messages. This can’t be undone once done.</p>", [["Cancel", "ghost", "close"], ["Send delete request", "primary", "done"]], function () { RBL.support("Account", "Please delete my account and all my data.").then(function (ok) { if (ok) toast("Delete request sent. We’ll confirm in your Messages."); }); }); break;
      case "cp-skip": go("home"); break;
      case "gc-on": S.settings.googleConnected = true; save(); toast("Google Business connected (demo)."); go("reviews"); break;
      case "gc-off": S.settings.googleConnected = false; save(); toast("Google Business disconnected."); rerender(); break;
      case "voice-listen": document.getElementById("voiceState").textContent = "Listening… (demo) pick a question below"; el.classList.add("on"); setTimeout(function () { el.classList.remove("on"); }, 1800); break;
      case "voice-ask": document.getElementById("voiceState").textContent = "You said: “" + v + "”"; document.getElementById("voiceOut").innerHTML = "<p>" + esc(VOICE_A[v]()) + "</p>"; break;
      case "px-chip": el.classList.toggle("on"); el.setAttribute("aria-pressed", el.classList.contains("on")); break;
      case "dir-trade": DIR.trade = v || ""; fillDirectory(); break;
      case "dir-need": DIR.need = v === "1"; fillDirectory(); break;
      case "dir-scope": DIR.regions = v === "all" ? dirRegionList().slice() : S.myRegions.slice(); go("directory"); rerender(); break;
      case "dir-ac": DIR.trade = v; DIR.q = ""; rerender(); break;
      case "toggle": S.settings[v] = !S.settings[v]; save(); el.classList.toggle("on", S.settings[v]); el.setAttribute("aria-checked", String(S.settings[v])); toast((el.getAttribute("aria-label") || "Setting") + (S.settings[v] ? " on" : " off") + " (saved in this browser)."); break;
      case "region": break;
      case "notif": var n = S.notifs.filter(function (x) { return x.id === v; })[0]; n.read = true; save(); if (LIVE()) RBL.markRead(n.id); go(n.go); break;
      case "rid-pick": { var rp = v.split("|"), rs = ridState().r; if (rp[0] === "tag") { var ti = rs.tags.indexOf(rp[1]); if (ti > -1) rs.tags.splice(ti, 1); else rs.tags.push(rp[1]); } else rs[rp[0]] = rp[1]; rs.seed = 0; save(); rerender(); break; }
      case "rid-more": { var rs2 = ridState().r; rs2.seed = (rs2.seed || 0) + 1; save(); rerender(); break; }
      case "rid-use": { var rs3 = ridState(), id3 = ridIdeas(rs3.m, rs3.r)[+v]; rs3.r.text = id3; save(); rerender(); break; }
      case "rid-copy": { var ta = document.getElementById("ridText"), tx = ta ? ta.value : ""; if (!tx.trim()) { toast("Pick an idea or write your review first."); break; } ridState().r.text = tx; save(); try { navigator.clipboard.writeText(tx); } catch (e) {} toast("Copied. Paste it into Google and change it to your own words."); break; }
      case "ai-pick": S.aiSel = v; save(); rerender(); break;
      case "notif-all": S.notifs.forEach(function (x) { x.read = true; }); save(); if (LIVE()) RBL.markAllRead(); toast("All notifications marked as read."); rerender(); break;
      case "bill-start": if (LIVE()) { el.disabled = true; RBL.checkout().then(function (ok) { if (!ok) el.disabled = false; }); } break;
      case "bill-manage": if (LIVE()) { el.disabled = true; RBL.portal().then(function (ok) { if (!ok) el.disabled = false; }); } break;
      case "push-on": if (LIVE()) { el.disabled = true; RBL.push.enable().then(function (ok) { if (ok) toast("Notifications are on for this device."); paintPush(); }); } break;
      case "push-off": if (LIVE()) { el.disabled = true; RBL.push.disable().then(paintPush); } break;
      case "push-test": if (LIVE()) { el.disabled = true; RBL.push.test().then(function () { el.disabled = false; }); } break;
      case "reset-demo": var si = S.signedIn; S = clone(DEFAULT); S.signedIn = si; save(); DIR.regions = null; toast("Demo data reset."); rerender(); break;
      case "manage-plan": modal("Payments aren’t live", "<p>This test site doesn’t take payments or open Stripe. On the live website you’ll start or manage your $18/month plan (7 days free first) and extra regions here.</p>", [["OK", "primary", "close"]]); break;
      case "idea-copy": copy(S.ideas[+v], "Idea copied"); break;
      case "ai-q": aiAsk(v); break;
      case "vote": var f = S.features.filter(function (x) { return x.id === v; })[0]; f.mine = !f.mine; f.votes += f.mine ? 1 : -1; save(); toast(f.mine ? "Vote added." : "Vote removed."); rerender(); break;
      case "inv-copy": copy(document.getElementById("invLink").value, "Invite link copied"); break;
      case "inv-msg": modal("Invite message", '<label class="field"><span>Message</span><textarea id="invTxt">G’day! I’m using Rate Buddies to swap Google Business Reviews and recommendations with tradies I trust. Join me: https://ratebuddies.com/invite/VC-DEMO</textarea></label>', [["Close", "ghost", "close"], ["Copy message", "primary", "copy"]], function () {}); modalCb = function () { copy("G’day! I’m using Rate Buddies to swap Google Business Reviews and recommendations with tradies I trust. Join me: https://ratebuddies.com/invite/VC-DEMO", "Invite message copied"); }; break;
      case "tut": modal(tuts()[+v][0], "<p>" + tuts()[+v][1] + "</p><p>Tutorial videos play in the app. This test site shows the written steps.</p>", [["Close", "ghost", "close"], ["Next tutorial", "primary", "next"]], function () { var nx = (+v + 1) % TUTS.length; document.querySelector('[data-act="tut"][data-v="' + nx + '"]').click(); }); break;
      case "preview-profile": modal("Your public profile", '<div class="who" style="gap:14px">' + meAv("av av-lg") + '<div><div style="font-size:20px;font-weight:800">' + esc(ME.name) + '</div><div class="muted">' + esc(S.profile.trade) + " · " + S.received.length + " Google Reviews</div></div></div><p style=\"margin-top:12px\">" + esc(S.profile.bio) + "</p>", [["Close", "primary", "close"]]); break;
    }
  });
  document.addEventListener("change", function (e) {
    var pt = e.target; if (pt && (pt.id === "ph_avatar" || pt.id === "ph_cover")) { setPhoto(pt.id.slice(3), pt.files && pt.files[0]); pt.value = ""; return; }
    var t = e.target;
    if (t.id === "dirTrade") { DIR.trade = t.value; fillDirectory(); }
    else if (t.id === "dirSort") { DIR.sort = t.value; fillDirectory(); }
    else if (t.getAttribute("data-act") === "region") {
      var r = t.getAttribute("data-v"), i = S.myRegions.indexOf(r);
      if (t.checked && i === -1) S.myRegions.push(r); else if (!t.checked && i > -1) { if (S.myRegions.length === 1) { t.checked = true; toast("Keep at least one region."); return; } S.myRegions.splice(i, 1); }
      save(); DIR.regions = null; toast("Regions saved: " + S.myRegions.join(", ") + "."); rerender();
    } else if (t.id === "fbrWho") { document.getElementById("fbrText").value = fbText(byId(t.value)); }
  });
  document.addEventListener("input", function (e) { var mx = e.target && e.target.getAttribute && e.target.getAttribute("data-max"); if (mx) { var c = document.querySelector('.px-count[data-for="' + e.target.id + '"]'); if (c) c.textContent = e.target.value.length + " / " + mx; } });
  document.addEventListener("input", function (e) { if (e.target && e.target.id === "thSearch") { var q = e.target.value.toLowerCase(); document.querySelectorAll(".threads .thread").forEach(function (t) { t.style.display = t.textContent.toLowerCase().indexOf(q) > -1 ? "" : "none"; }); } });
  document.addEventListener("input", function (e) { if (e.target.id === "dirQ") { DIR.q = e.target.value; fillDirectory(); var bx = document.getElementById("dirQList"), q = e.target.value.trim(); if (bx) { var sg = q ? tradeSuggest(q).slice(0, 6) : []; bx.innerHTML = sg.map(function (x) { return '<button type="button" class="ac-item" data-act="dir-ac" data-v="' + esc(x.value) + '">' + esc(x.label) + " <small>trade</small></button>"; }).join(""); bx.hidden = !sg.length; } } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.querySelector(".modal")) closeModal(); });
  document.addEventListener("change", function (e) {
    var t = e.target; if (t && t.getAttribute && t.getAttribute("data-showpw")) { var pe = document.getElementById(t.getAttribute("data-showpw")); if (pe) pe.type = t.checked ? "text" : "password"; return; } if (t && (t.id === "qhFrom" || t.id === "qhTo")) { S.settings[t.id] = t.value; save(); toast("Quiet hours saved (demo)."); return; } if (!t || !t.getAttribute || !t.getAttribute("data-ac")) return; var id = t.id, v = t.value.trim();
    if (id === "auCountry") { var m = COUNTRIES.filter(function (c) { return c.toLowerCase() === v.toLowerCase(); })[0]; var nc = m || v; if (nc !== AUTH_LOC.country) { AUTH_LOC.country = nc; AUTH_LOC.state = ""; AUTH_LOC.regions = []; var dl = document.getElementById("jnDial"); if (dl && DIAL_BY[nc]) dl.value = DIAL_BY[nc]; setTimeout(function () { whereRefresh(worldStates(AUTH_LOC.country) ? "auState" : null); }, 250); } }
    else if (id === "auState") { var sl = (worldStates(AUTH_LOC.country) || []).filter(function (x) { return x.name.toLowerCase() === v.toLowerCase() || (x.abbrev && x.abbrev.toLowerCase() === v.toLowerCase()); })[0]; if (sl && sl.name !== AUTH_LOC.state) { AUTH_LOC.state = sl.name; AUTH_LOC.regions = []; setTimeout(whereRefresh, 250); } }
  });
  document.addEventListener("input", function (e) { if (e.target && e.target.id === "auTown") { townShow(e.target); return; } if (e.target && e.target.id === "auTrade") tradeListShow(); else if (e.target && e.target.getAttribute && e.target.getAttribute("data-ac")) acShow(e.target.id); });
  document.addEventListener("focusin", function (e) { if (e.target && e.target.id === "auTown") { townShow(e.target); return; } if (e.target && e.target.id === "auTrade") tradeListShow(); else if (e.target && e.target.getAttribute && e.target.getAttribute("data-ac")) acShow(e.target.id); });
  document.addEventListener("click", function (e) { var b = document.getElementById("auTradeList"); if (b && !b.hidden && !(e.target.closest && e.target.closest(".auth-ac, .auth-trade"))) b.hidden = true; if (!(e.target.closest && e.target.closest(".auth-ac"))) document.querySelectorAll(".auth-ac .ac").forEach(function (x) { x.hidden = true; }); });
  document.addEventListener("submit", function (e) {
    var f = e.target; e.preventDefault();
    if (f.id === "waitForm") {
      if (document.getElementById("wlHp").value) { WL.done = "ok"; rerender(); return; }
      var wf = document.getElementById("wlFirst").value.trim(), we = document.getElementById("wlEmail").value.trim(), wt = document.getElementById("auTrade").value.trim();
      if (!wf) { toast("Enter your first name."); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(we)) { toast("Enter a valid email address."); return; }
      if (!wt) { toast("Pick your trade from the list as you type."); return; }
      var wm = tradeList().filter(function (x) { return x.toLowerCase() === wt.toLowerCase(); })[0];
      if (!wm) { toast("Pick your trade from the list as you type."); return; }
      if (LIVE()) { if (WL.busy) return; WL.busy = true; RBL.waitlist({ first: wf, email: we, trade: wm }).then(function (r) { WL.busy = false; if (r) { WL.done = r; rerender(); } }); } else { WL.done = "ok"; rerender(); }
      return;
    }
    if (f.id === "forgotForm") { var fe = document.getElementById("fgEmail").value.trim(); if (fe.indexOf("@") < 1) { toast("Enter a valid email address."); return; } if (LIVE()) { RBL.forgot(fe); } else { toast("Demo only: no email is sent from the demo version."); } return; }
    if (f.id === "resetForm" || f.id === "changePwForm") { var a1 = document.getElementById(f.id === "resetForm" ? "rsPass" : "cpPass").value, a2 = document.getElementById(f.id === "resetForm" ? "rsPass2" : "cpPass2").value; if (a1.length < 8) { toast("Use a password of 8 characters or more."); return; } if (a1 !== a2) { toast("The two passwords don’t match."); return; } if (LIVE()) { RBL.setPassword(a1, f.id === "resetForm"); } else { toast("Demo only: no password is changed in the demo version."); } return; }
    if (f.id === "signinForm") { var em = document.getElementById("siEmail").value.trim(), pw = document.getElementById("siPass").value; if (em.indexOf("@") < 1) { toast("Enter a valid email address."); return; } if (pw.length < 8) { toast("Use a password of 8 characters or more."); return; } if (LIVE()) { RBL.login(em, pw); return; } demoSignIn(); }
    else if (f.id === "joinAll") {
      var ge = function (i) { return (document.getElementById(i) || {}).value || ""; };
      var ae = ge("jnEmail").trim(), ap = ge("jnPass");
      JN.first = ge("jnFirst").trim(); JN.last = ge("jnLast").trim(); JN.business = ge("jnBiz").trim(); JN.trade = ge("auTrade").trim(); JN.bizPhone = (function () { var d = ge("jnBizPhone").replace(/[^0-9]/g, "").replace(/^0+/, ""); return d ? ge("jnDial") + " " + d : ""; })(); JN.email = ae; JN.password = ap;
      if (!ae || !document.getElementById("jnEmail").validity.valid) { toast("Enter a valid email address."); document.getElementById("jnEmail").focus(); return; }
      if (ap.length < 8) { toast("Use a password of 8 characters or more."); return; }
      if (!JN.first || !JN.last) { toast("Please add your first and last name."); return; }
      if (COUNTRIES.indexOf(AUTH_LOC.country) < 0) { toast("Choose your country."); return; }
      if (worldStates(AUTH_LOC.country)) { if (!curState()) { toast("Choose your " + term(AUTH_LOC.country, 0).toLowerCase() + "."); return; } if (!AUTH_LOC.regions.length) { toast("Pick at least one " + (UNIT[AUTH_LOC.country] || ["area"])[0] + " where you work."); return; } }
      if (!JN.business) { toast("Please add your business name."); return; }
      if (!JN.trade) { toast("Please choose your trade or business type."); return; }
      var tl = tradeList().filter(function (t) { return t.toLowerCase() === JN.trade.toLowerCase(); })[0];
      if (!tl) { toast("Pick your trade from the list as you type."); return; }
      JN.trade = tl;
      if (LIVE()) { if (f.dataset.saving) return; f.dataset.saving = "1"; var sb = f.querySelector('button[type="submit"]'); if (sb) { sb.disabled = true; sb.textContent = "Submitting…"; } RBL.signup().catch(function () { toast("Could not submit your application. Please try again."); }).finally(function () { delete f.dataset.saving; if (sb) { sb.disabled = false; sb.textContent = "Send for approval"; } }); return; }
      JN.step = "pending"; rerender(); window.scrollTo(0, 0); toast("Thanks. Your profile is waiting for approval.");
    }
    else if (f.id === "joinEmail") { var e2 = document.getElementById("jnEmail").value.trim(), p2 = document.getElementById("jnPass").value; if (e2.indexOf("@") < 1) { toast("Enter a valid email address."); return; } if (p2.length < 8) { toast("Use a password of 8 characters or more."); return; } JN.email = e2; JN.password = p2; JN.step = 2; rerender(); window.scrollTo(0, 0); }
    else if (f.id === "completeForm") { if (f.dataset.saving) return; S.profile.bio = document.getElementById("cpBio").value.trim(); S.profile.phone = document.getElementById("cpPhone").value.trim(); var cx = readExtras(); S.profile.web = cx.links.website || ""; S.profile.google = cx.links.google || ""; if (LIVE()) { f.dataset.saving = "1"; var btn = f.querySelector('button[type="submit"]'); if (btn) { btn.disabled = true; btn.textContent = "Saving…"; } RBL.saveProfile({ bio: S.profile.bio, phone: S.profile.phone, google: S.profile.google }).then(function (ok) { if (!ok) return false; return RBL.saveExtras ? RBL.saveExtras(cx) : true; }).then(function (ok) { if (ok) { toast("Profile saved."); go("home"); } }).catch(function () { toast("Could not save your profile. Please try again."); }).finally(function () { delete f.dataset.saving; if (btn) { btn.disabled = false; btn.textContent = "Save and continue"; } }); return; } save(); toast("Profile saved in this browser."); go("home"); }
    else if (f.id === "joinPhone") { if (document.getElementById("jnOtp").value.trim() !== "482913") { toast("That code doesn’t match. Use 482913."); return; } JN.step = 2; rerender(); window.scrollTo(0, 0); }
    else if (f.id === "joinDetails") { JN.first = document.getElementById("jnFirst").value.trim(); JN.last = document.getElementById("jnLast").value.trim(); JN.business = document.getElementById("jnBiz").value.trim(); JN.trade = document.getElementById("auTrade").value.trim(); JN.abn = document.getElementById("jnAbn").value.trim(); JN.bizPhone = document.getElementById("jnBizPhone").value.trim(); JN.suburb = document.getElementById("jnSuburb").value.trim(); if (!JN.first || !JN.last) { toast("Please add your first and last name."); return; } if (COUNTRIES.indexOf(AUTH_LOC.country) < 0) { toast("Choose your country from the list."); return; } if (!curState()) { toast("Choose your " + term(AUTH_LOC.country, 0).toLowerCase() + "."); return; } if (!JN.suburb) { toast("Please add your suburb or town."); return; } if (!JN.business) { toast("Please add your business name."); return; } if (!JN.trade) { toast("Please choose your trade or business type."); return; } JN.step = 3; rerender(); window.scrollTo(0, 0); }
    else if (f.id === "heroSearch") { var tr = document.getElementById("qTrade").value, ar = document.getElementById("qArea").value; DIR.q = ""; go("directory?trade=" + encodeURIComponent(tr) + "&area=" + encodeURIComponent(ar)); }
    else if (f.id === "chatForm") { var inp = document.getElementById("chatIn"); var txt = inp.value.trim(); if (!txt) { toast("Write a message first."); return; } if (LIVE()) { inp.value = ""; S.threads[THREAD].push({ me: true, t: txt, w: "Just now" }); rerender(); RBL.sendChat(THREAD, txt); return; } S.threads[THREAD].push({ me: true, t: txt, w: "Just now" }); save(); var who = THREAD; rerender();
      setTimeout(function () { if (!S.threads[who]) return; S.threads[who].push({ me: false, who: who === "group" ? "Omar" : "", t: "Thanks! (demo reply — messages stay on this test site)", w: "Just now" }); save(); if (parse().r === "messages") rerender(); }, 700); }
    else if (f.id === "recForm") { var t = document.getElementById("rcTrade").value, a = document.getElementById("rcArea").value, d = document.getElementById("rcText").value.trim() || "Looking for a quote."; S.recs.unshift({ id: "m" + Date.now(), kind: "member", title: "You asked for a " + t.toLowerCase() + " · " + a, text: d, meta: "Your request · Just now", region: a, member: "jamie", mine: true }); save(); RECF.show = "mine"; RECF.area = "all"; toast("Request posted to members in " + a + " (demo)."); go("recommendations"); }
    else if (f.id === "profForm") { S.profile.first = document.getElementById("pfFirst").value.trim(); S.profile.last = document.getElementById("pfLast").value.trim(); S.profile.business = document.getElementById("pfBiz").value.trim(); S.profile.trade = document.getElementById("auTrade").value.trim() || S.profile.trade; S.profile.bio = document.getElementById("pfBio").value; S.profile.phone = document.getElementById("pfPhone").value; var ex = readExtras(); if (LIVE()) { RBL.saveProfile({ first: S.profile.first, last: S.profile.last, business: S.profile.business, trade: S.profile.trade, bio: S.profile.bio, phone: S.profile.phone, google: ex.links && ex.links.google ? ex.links.google : null }).then(function (ok) { if (ok) { if (RBL.saveExtras) RBL.saveExtras(ex); toast("Profile saved."); go("account"); } }); return; } save(); toast("Profile saved in this browser."); go("account"); }
    else if (f.id === "ideaForm") { var it = document.getElementById("idTrade").value, sb = document.getElementById("idSub").value || "your suburb"; S.ideas = ["Mention what the " + it.toLowerCase() + " fixed at your place in " + sb + ".", "Say whether they turned up when they said they would.", "Note how they left the site — tidy, clean, careful.", "Would you book them again? Say why in a sentence."]; save(); rerender(); }
    else if (f.id === "aiForm") { var q = document.getElementById("aiIn").value.trim(); if (!q) { toast("Type a question first."); return; } aiAsk(q); }
    else if (f.id === "featForm") { var ft = document.getElementById("ftT").value.trim(); if (!ft) { toast("Add a short title first."); return; } S.features.push({ id: "f" + Date.now(), t: ft, d: document.getElementById("ftD").value.trim() || "New suggestion.", votes: 1, mine: true }); save(); toast("Thanks — suggestion added."); rerender(); }
    else if (f.id === "supForm") { if (!document.getElementById("spMsg").value.trim()) { toast("Write a message first."); return; } if (LIVE()) { if (!S.signedIn) { toast("Please sign in to message support."); go("signin"); return; } RBL.support(document.getElementById("spTopic").value, document.getElementById("spMsg").value.trim()).then(function (ok) { if (ok) { f.reset(); toast("Message sent. We’ll reply in your Messages."); } }); return; } f.reset(); toast("Demo only — not sent. On the live site this goes to Rate Buddies support."); }
  });
  function aiAsk(q) {
    S.ai.push({ me: true, t: q });
    var l = q.toLowerCase(), r;
    if (l.indexOf("review") > -1) r = "Sample: “Hi Amelia, thanks again for the Mundaring job. If you’re happy with my work, would you leave a Google Business Review? I’m happy to do the same for you.”";
    else if (l.indexOf("facebook") > -1 || l.indexOf("recommend") > -1) r = "Sample: “I can recommend Jamie Hale from Hale Pest Control — reliable, on time and tidy. 28 Google Reviews.”";
    else if (l.indexOf("bio") > -1) r = "Sample: “Family-run pest control in the Hills and North. Termites, general pests and pre-purchase inspections. Same-week visits.”";
    else r = "Sample reply: I can help with Google Review requests, Facebook recommendations and your bio. (No AI is connected on this test site.)";
    S.ai.push({ me: false, t: r }); save(); rerender();
  }
  function myBiz() { return ((S.profile && S.profile.business) || (S.me && S.me.biz) || ME.biz || "").trim(); }
  var AR_PIC = "\n\nIt would be great if your review could include a picture of the job. Thanks!";
  document.addEventListener("change", function (e) {
    if (!e.target || e.target.id !== "arPic") return;
    var t = document.getElementById("arTxt"); if (!t) return;
    t.value = t.value.split(AR_PIC).join("").replace(/\s+$/, "") + (e.target.checked ? AR_PIC : "");
  });
  function askMsg(m) { return "Hi " + first(m) + ", it\u2019s " + ME.first + (myBiz() ? " from " + myBiz() : "") + ". Would you like to swap Google Reviews with me?"; }
  function sendMine(txt) {
    if (!txt) return;
    S.threads[THREAD].push({ me: true, t: txt, w: "Just now" });
    if (LIVE()) { rerender(); RBL.sendChat(THREAD, txt); } else { save(); rerender(); }
  }
  function chatAction(a, v) {
    var m = THREAD === "group" ? null : byId(THREAD);
    if (a === "chat-review") { if (m) askReview(m.id); else toast("Open a one-to-one chat to ask for a Google Review."); }
    else if (a === "chat-profile") { sendMine("My profile: " + ME.name + " \u00b7 " + (ME.biz || "") + " \u00b7 " + (S.profile.trade || "")); }
    else if (a === "chat-loc") {
      var fallback = function () { sendMine("Location: " + (S.myRegions && S.myRegions.length ? S.myRegions.join(", ") : "Perth") + ", WA"); };
      if (navigator.geolocation) navigator.geolocation.getCurrentPosition(function (p) { sendMine("Location: https://maps.google.com/?q=" + p.coords.latitude.toFixed(5) + "," + p.coords.longitude.toFixed(5)); }, fallback, { timeout: 6000 }); else fallback();
    }
    else if (a === "chat-emoji") {
      var inp = document.getElementById("chatIn"), bar = document.getElementById("emojiBar");
      if (bar) { bar.remove(); return; }
      bar = document.createElement("div"); bar.id = "emojiBar"; bar.className = "emoji-bar";
      bar.innerHTML = ["\uD83D\uDC4D", "\u2764\uFE0F", "\uD83D\uDE02", "\uD83D\uDE4C", "\uD83C\uDF89", "\uD83D\uDE80", "\uD83D\uDC4F", "\u2705", "\uD83C\uDFE0"].map(function (e) { return '<button type="button" data-act="emoji-add" data-v="' + e + '">' + e + "</button>"; }).join("");
      document.getElementById("chatForm").insertAdjacentElement("beforebegin", bar);
    }
    else if (a === "emoji-add") { var i2 = document.getElementById("chatIn"); i2.value += v; i2.focus(); }
    else if (a === "chat-attach") {
      modal("Attach", '<div class="att-grid"><button type="button" class="btn btn-ghost" data-act="att-pick" data-v="camera">Camera</button><button type="button" class="btn btn-ghost" data-act="att-pick" data-v="photo">Photo</button><button type="button" class="btn btn-ghost" data-act="att-pick" data-v="file">File</button><button type="button" class="btn btn-ghost" data-act="chat-loc-close">Location</button><button type="button" class="btn btn-ghost" data-act="chat-profile-close">Member profile card</button></div><input type="file" id="attFile" hidden>', [["Cancel", "ghost", "close"]], null);
    }
    else if (a === "att-pick") { var f = document.getElementById("attFile"); if (!f) return; f.accept = v === "file" ? "" : "image/*"; if (v === "camera") f.setAttribute("capture", "environment"); else f.removeAttribute("capture"); f.onchange = function () { if (f.files[0]) { var n = f.files[0].name; closeModal(); sendMine((v === "file" ? "File: " : "Photo: ") + n); } }; f.click(); }
    else if (a === "chat-loc-close") { closeModal(); chatAction("chat-loc"); }
    else if (a === "chat-profile-close") { closeModal(); chatAction("chat-profile"); }
    else if (a === "chat-opts") {
      var muted = (S.muted = S.muted || {})[THREAD];
      modal("Chat options", '<div class="att-grid"><button type="button" class="btn btn-ghost" data-act="opt-search">Search in chat</button><button type="button" class="btn btn-ghost" data-act="opt-mute">' + (muted ? "Unmute" : "Mute") + '</button><button type="button" class="btn btn-ghost" data-act="opt-report">Block or report</button></div>', [["Cancel", "ghost", "close"]], null);
    }
    else if (a === "opt-search") { closeModal(); var q = window.prompt("Search in this chat"); if (q) { var n = 0; [].forEach.call(document.querySelectorAll("#msgs .msg"), function (el) { var hit = el.textContent.toLowerCase().indexOf(q.toLowerCase()) > -1; el.style.display = hit ? "" : "none"; if (hit) n++; }); toast(n + " message" + (n === 1 ? "" : "s") + " found. Reload the chat to see all."); } }
    else if (a === "opt-mute") { closeModal(); S.muted[THREAD] = !S.muted[THREAD]; save(); toast(S.muted[THREAD] ? "Chat muted." : "Chat unmuted."); }
    else if (a === "opt-report") { closeModal(); toast("Thanks. In the live site this sends a report to the admins. Nothing is sent from this test site."); }
  }
  function askReview(id) {
    var rm = id ? byId(id) : null, opts = M.map(function (m) { return '<option value="' + m.id + '"' + (m.id === id ? " selected" : "") + ">" + esc(m.name) + "</option>"; }).join("");
    var target = rm
      ? '<input type="hidden" id="arWho" value="' + rm.id + '"><div class="ar-to"><span class="ar-lbl">Asking</span><div class="ar-card">' + av(rm) + '<div><strong>' + esc(rm.name) + '</strong><small>' + esc(rm.trade) + " · " + esc(rm.biz) + "</small></div></div></div>"
      : '<label class="field"><span>Ask</span><select id="arWho">' + opts + "</select></label>";
    modal("Swap request", target + '<label class="field"><span>Message</span><textarea id="arTxt" rows="6">' + esc(askMsg(rm || M[0])) + '</textarea></label><label class="ar-tick"><input type="checkbox" id="arPic"><span class="ar-box" aria-hidden="true"></span><span class="ar-tt"><b>Review with a picture</b><small>Ask them to attach a photo of their work when they send the review.</small></span></label>', [["Cancel", "ghost", "close"], ["Send swap request", "primary", "send"]], null);
    var sel = document.getElementById("arWho"), tx0 = document.getElementById("arTxt");
    if (sel && sel.tagName === "SELECT") sel.addEventListener("change", function () { var mm = byId(sel.value); if (mm) tx0.value = askMsg(mm); });
    var who = document.getElementById("arWho");
    modalCb = function () { var m = byId(who.value); if (LIVE()) { RBL.sendSwap(m.id, tx0.value).then(function (ok) { if (ok) { toast("Request sent to " + first(m) + "."); REVTAB = "pending"; go("pending"); } }); return; } S.pending.unshift({ id: "pd" + Date.now(), to: m.id, text: "Asked " + first(m) + " for a Google Business Review.", status: "waiting", when: "Just now" }); save(); toast("Request saved (demo) — " + first(m) + " would get it in the live app."); if (parse().r === "reviews" || parse().r === "pending" || parse().r === "incoming-swap") { REVTAB = "pending"; rerender(); } };
  }
  function leaveVouch(id) {
    var opts = M.map(function (m) { return '<option value="' + m.id + '"' + (m.id === id ? " selected" : "") + ">" + esc(m.name) + "</option>"; }).join("");
    modal("Leave a vouch", '<label class="field"><span>For</span><select id="vWho">' + opts + '</select></label><label class="field"><span>Why you vouch for them</span><textarea id="vTxt">Reliable and does good work.</textarea></label>', [["Cancel", "ghost", "close"], ["Leave vouch", "primary", "send"]], null);
    var who = document.getElementById("vWho"), tx = document.getElementById("vTxt");
    modalCb = function () { var m = byId(who.value); S.vouchesGave.unshift({ to: m.id, text: tx.value.trim() || "Happy to vouch." }); save(); toast("Vouch left for " + first(m) + " (demo)."); rerender(); };
  }

  renderFoot();
  render(false);
  if (LIVE()) RBL.boot().then(function (ok) { var pend = null; try { pend = sessionStorage.getItem("rb_ai_auth"); } catch (e) {} if (ok && pend && /^#?(join|signin|home)?$/.test(location.hash)) go("ai-authorize"); else if (ok && /^#?(join|signin)?$/.test(location.hash)) go("home"); else rerender(); });
})();
