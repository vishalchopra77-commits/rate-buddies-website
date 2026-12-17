/* Rate Buddies website: live mode (Supabase, same project as the app). Demo mode: add ?demo=1 to the address. */
(function () {
  "use strict";
  var cfg = window.RBConfig;
  var demo = /[?&]demo=1/.test(location.search);
  var RBL = window.RBL = { live: false };
  if (!cfg || !window.supabase || demo) return;
  RBL.live = true;
  (function () { var h = location.hash || "";
    if (/type=recovery/.test(h) && /access_token=/.test(h)) { var p = new URLSearchParams(h.replace(/^#/, "")); RBL.rec = { a: p.get("access_token"), r: p.get("refresh_token") }; history.replaceState(null, "", location.pathname + location.search + "#reset"); }
    else if (/error_code=/.test(h)) { var e = new URLSearchParams(h.replace(/^#/, "")); RBL.recErr = e.get("error_description") || "That link has expired."; history.replaceState(null, "", location.pathname + location.search + "#forgot"); } })();
  var db = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
  if (window.RBLOC) RBLOC.refresh(db); /* newest location list from the database; the built-in copy is used until it arrives */
  RBL.db = db;
  var W = function () { return window.RBW; };
  var me = null;          // my profiles row
  var rows = { reviews: [], swaps: [] };
  var COLS = "id,first_name,last_name,business,trade,state,city,regions,status,bio,created_at,available_for_swap,reviews_received_count,reviews_given_count,google_business_url,google_rating,google_review_count,archived_at";

  function idName() {
    var map = {};
    try { (window.TC_LOCATIONS || []).forEach(function (st) { (st.regions || []).forEach(function (r) { map[r.id] = r.name; }); }); } catch (e) {}
    return function (id) { return (window.RBLOC && RBLOC.label(id)) || map[id] || id; };
  }
  function when(iso) {
    var s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 90) return "Just now"; if (s < 3600) return Math.round(s / 60) + " min ago";
    if (s < 86400) return Math.round(s / 3600) + " hours ago"; var d = Math.round(s / 86400); return d + (d === 1 ? " day ago" : " days ago");
  }
  function err(e, fallback) { var m = (e && e.message) || fallback || "Something went wrong."; W().toast(m); return m; }

  function applyMe() {
    var w = W(), n = ((me.first_name || "") + " " + (me.last_name || "")).trim() || "Member";
    var ini = n.split(" ").map(function (p) { return p[0]; }).join("").slice(0, 2).toUpperCase();
    w.S.me = { id: me.id, name: n, first: me.first_name || n, trade: me.trade, biz: me.business, initials: ini };
    Object.assign(w.ME, w.S.me);
    var pv = w.S.profile || {};
    w.S.profile = { first: me.first_name, last: me.last_name, business: me.business, trade: me.trade, bio: me.bio || "", phone: (me.phone || ""), google: me.google_business_url || "", avatar: pv.avatar || "", cover: pv.cover || "", extras: pv.extras || {} };
    var nm = idName();
    w.S.myRegions = (me.regions || []).map(nm);
    w.S.signedIn = true;
  }

  RBL.boot = async function () {
    var r = await db.auth.getSession();
    if (!r.data.session) return false;
    return await RBL.afterAuth(true);
  };
  RBL.afterAuth = async function (quiet) {
    var w = W(), u = (await db.auth.getUser()).data.user; if (!u) return false;
    var p = await db.from("profiles").select(COLS).eq("id", u.id).maybeSingle();
    if (p.error) p = await db.from("profiles").select(COLS.replace(",google_rating,google_review_count", "")).eq("id", u.id).maybeSingle();
    if (p.error || !p.data) { await db.auth.signOut({ scope: "local" }); return false; }
    me = p.data;
    try { var c = await db.rpc("member_contact", { target: u.id }); if (c.data && c.data[0]) me.phone = c.data[0].phone; } catch (e) {}
    if (me.status !== "approved") {
      var why = ""; if (me.status === "suspended") { try { var sr = await db.from("profiles").select("suspended_reason").eq("id", u.id).maybeSingle(); why = (sr.data && sr.data.suspended_reason) || ""; } catch (e) {} }
      await db.auth.signOut({ scope: "local" }); w.S.signedIn = false; w.save();
      w.toast(me.status === "pending" ? "Your profile is still waiting for approval." : me.status === "suspended" ? "Your account is suspended" + (why ? ": " + why : ".") + " Contact support if you think this is a mistake." : "This account can’t sign in right now.");
      return false;
    }
    applyMe(); w.save();
    await RBL.sync();
    return true;
  };

  RBL.login = async function (email, pw) {
    var w = W();
    var r = await db.auth.signInWithPassword({ email: email, password: pw });
    if (r.error) { w.toast(/confirm/i.test(r.error.message) ? "Please confirm your email first (check your inbox)." : "Email or password is wrong."); return; }
    var ok = await RBL.afterAuth();
    if (ok) { w.toast("Welcome back, " + w.ME.first + "."); w.go("home"); }
  };

  RBL.signup = async function () {
    var w = W(), JN = w.getJN(), L = w.getLoc();
    var r = await db.auth.signUp({ email: JN.email, password: JN.password, options: { data: { first_name: JN.first, last_name: JN.last, business: JN.business, trade: JN.trade, phone: JN.bizPhone || JN.phone || "", country: (w.getLoc && w.getLoc().country) || "", regions: (L && L.regions) || [], state: (w.stateAbbrev && w.stateAbbrev()) || "" } } });
    if (r.error) { w.toast(/registered|already/i.test(r.error.message) ? "That email already has an account. Try signing in." : r.error.message); return; }
    var needsConfirm = !r.data.session;
    if (r.data.session) {
      var upd = await db.from("profiles").update({ first_name: JN.first, last_name: JN.last, business: JN.business, trade: JN.trade, phone: JN.bizPhone || "", regions: L.regions, country: L.country || "", state: w.stateAbbrev(), city: "", suburb: JN.suburb || "" }).eq("id", r.data.session.user.id);
      if (upd.error) { err(upd.error); return; }
      await db.auth.signOut({ scope: "local" });
    }
    JN.step = "pending"; JN.needsConfirm = needsConfirm; JN.password = ""; w.rerender(); window.scrollTo(0, 0);
    w.toast(needsConfirm ? "Check your email to confirm your address." : "Thanks. Your profile is waiting for approval.");
  };

  RBL.checkApproval = async function () {
    var w = W(), JN = w.getJN();
    if (!JN.pw2) { w.toast("Sign in with your email and password to see if you’re approved."); w.go("signin"); return; }
  };

  RBL.google = async function () {
    var w = W();
    try {
      var st = await fetch(cfg.url + "/auth/v1/settings", { headers: { apikey: cfg.anonKey } }).then(function (r) { return r.json(); });
      if (!st.external || !st.external.google) { w.modal ? 0 : 0; w.toast("Google sign-up isn’t switched on yet. Please sign up with email."); return; }
      var r = await db.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } });
      if (r.error) w.toast(r.error.message);
    } catch (e) { w.toast("Could not reach Google sign-up. Please sign up with email."); }
  };
  RBL.forgot = async function (email) {
    var w = W();
    var r = await db.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    if (r.error && /rate limit|seconds/i.test(r.error.message)) { w.toast("Please wait a minute before asking again."); return; }
    w.toast("If that email has an account, a reset link is on its way.");
  };
  RBL.setPassword = async function (pw, fromLink) {
    var w = W();
    if (fromLink) {
      if (!RBL.rec) { w.toast("This reset link has expired. Please ask for a new one."); w.go("forgot"); return; }
      var s = await db.auth.setSession({ access_token: RBL.rec.a, refresh_token: RBL.rec.r });
      if (s.error) { w.toast("This reset link has expired. Please ask for a new one."); w.go("forgot"); return; }
    }
    var r = await db.auth.updateUser({ password: pw });
    if (r.error) { w.toast(r.error.message); return; }
    RBL.rec = null;
    if (fromLink) { await db.auth.signOut({ scope: "local" }); w.S.signedIn = false; w.save(); w.toast("Password changed. Please sign in."); w.go("signin"); }
    else { w.toast("Password changed."); w.go("settings"); }
  };
  RBL.support = async function (topic, body) {
    var map = { "Account and sign-in": "Account", "Google Reviews": "Reviews", "Recommendations": "Facebook", "Billing": "Billing", "Something else": "Report a problem", "Account": "Account" };
    var r = await db.from("support_messages").insert({ member_id: me.id, topic: map[topic] || "Report a problem", body: body });
    if (r.error) { W().toast("Could not send: " + r.error.message); return false; }
    return true;
  };
  RBL.waitlist = async function (d) {
    var r = await db.from("waitlist").insert({ first_name: d.first, email: d.email, trade: d.trade });
    if (r.error) { if (r.error.code === "23505") return "dup"; W().toast("Could not join the waitlist. Please try again."); return false; }
    return "ok";
  };

  /* ---------- browser notifications (web push) and billing ---------- */
  var FN = cfg.url.replace(/\/$/, "") + "/functions/v1/";
  function b64u(str) { var pad = "=".repeat((4 - str.length % 4) % 4), raw = atob((str + pad).replace(/-/g, "+").replace(/_/g, "/")), a = new Uint8Array(raw.length); for (var i = 0; i < raw.length; i++) a[i] = raw.charCodeAt(i); return a; }
  async function callFn(name, body) {
    var s = (await db.auth.getSession()).data.session, out = { status: 0, body: {} };
    try {
      var r = await fetch(FN + name, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + (s ? s.access_token : "") }, body: JSON.stringify(body || {}) });
      out.status = r.status; try { out.body = await r.json(); } catch (e) {}
    } catch (e) { out.body = { error: "No connection. Please try again." }; }
    return out;
  }
  RBL.push = {
    supported: function () { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; },
    state: async function () {
      if (!RBL.push.supported()) return "unsupported";
      if (Notification.permission === "denied") return "denied";
      var reg = await navigator.serviceWorker.getRegistration();
      var sub = reg && await reg.pushManager.getSubscription();
      return sub && Notification.permission === "granted" ? "on" : "off";
    },
    enable: async function () {
      if (!RBL.push.supported() || !me) return false;
      var perm = await Notification.requestPermission();
      if (perm !== "granted") { W().toast("Notifications were not allowed on this device."); return false; }
      try {
        var reg = await navigator.serviceWorker.register("sw.js"); await navigator.serviceWorker.ready;
        var k = await fetch(FN + "push-send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ vapid: true }) }).then(function (r) { return r.json(); });
        if (!k.publicKey) { W().toast("Notifications are not ready yet. Please try again soon."); return false; }
        var old = await reg.pushManager.getSubscription();
        if (old) { await db.from("push_subscriptions").delete().eq("endpoint", old.endpoint); await old.unsubscribe(); }
        var sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(k.publicKey) });
        var j = sub.toJSON();
        var r = await db.from("push_subscriptions").insert({ member_id: me.id, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, user_agent: navigator.userAgent.slice(0, 300) });
        if (r.error) { await sub.unsubscribe(); W().toast("Could not turn on notifications. Please try again."); return false; }
        return true;
      } catch (e) { W().toast("Could not turn on notifications on this device."); return false; }
    },
    disable: async function (quiet) {
      try {
        var reg = await navigator.serviceWorker.getRegistration(), sub = reg && await reg.pushManager.getSubscription();
        if (sub) { await db.from("push_subscriptions").delete().eq("endpoint", sub.endpoint); await sub.unsubscribe(); }
      } catch (e) {}
      if (!quiet) W().toast("Notifications are off on this device.");
    },
    test: async function () {
      var r = await callFn("push-send", { test: true });
      W().toast(r.body && r.body.sent ? "Test sent. It should appear in a moment." : (r.body && r.body.error) || "Could not send a test.");
    }
  };
  var bill = RBL.billing = { row: null, loaded: false };
  RBL.loadBilling = async function () {
    if (!me) return;
    var r = await db.from("subscriptions").select("status,trial_end,current_period_end,cancel_at_period_end").eq("member_id", me.id).maybeSingle();
    bill.row = r.data || null; bill.loaded = true; W().rerender();
  };
  async function goStripe(name) {
    var r = await callFn(name, {});
    if (r.body.url && /^https:\/\//.test(r.body.url)) { location.href = r.body.url; return true; }
    if (r.body.already) { W().toast("You already have a plan. Opening your billing."); await RBL.loadBilling(); return false; }
    W().toast(r.body.code === "not_configured" ? "Billing opens soon. We will let you know when it is ready." : (r.body.error || "Could not open billing. Please try again."));
    return false;
  }
  RBL.checkout = function () { return goStripe("create-checkout"); };
  RBL.portal = function () { return goStripe("billing-portal"); };
  RBL.markRead = async function (id) { if (me) await db.from("notifications").update({ read: true }).eq("id", id).eq("member_id", me.id); };
  RBL.markAllRead = async function () { if (me) await db.from("notifications").update({ read: true }).eq("member_id", me.id).eq("read", false); };
  (function () {
    var q = new URLSearchParams(location.search), c = q.get("checkout"); if (!c) return;
    q.delete("checkout"); history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q.toString() : "") + location.hash);
    RBL.afterCheckout = c;
  })();
  RBL.logout = async function () { try { if (RBL.push && RBL.push.supported()) await RBL.push.disable(true); } catch (e) {} await db.auth.signOut({ scope: "local" }); me = null; bill.row = null; bill.loaded = false; };

  RBL.saveWhere = async function () {
    if (!me) return; var w = W(), L = w.getLoc();
    var r = await db.from("profiles").update({ country: L.country || "", state: w.stateAbbrev(), regions: L.regions }).eq("id", me.id);
    if (r.error) err(r.error, "Could not save your areas.");
  };
  RBL.saveProfile = async function (patch) {
    var w = W(); var dbp = {};
    if (patch.first != null) dbp.first_name = patch.first; if (patch.last != null) dbp.last_name = patch.last;
    if (patch.business != null) dbp.business = patch.business; if (patch.trade != null) dbp.trade = patch.trade;
    if (patch.bio != null) dbp.bio = patch.bio; if (patch.phone != null) dbp.phone = patch.phone;
    if (patch.google != null) dbp.google_business_url = patch.google;
    var r = await db.from("profiles").update(dbp).eq("id", me.id);
    if (r.error) { err(r.error, "Could not save."); return false; }
    Object.assign(me, dbp); applyMe(); w.save();
    if (patch.google) RBL.syncGoogle(true);
    return true;
  };
  /* Real Google rating + review count. Does nothing (and says nothing) until the google-rating function and its key exist. */
  RBL.syncGoogle = async function (relink) {
    var r = await callFn("google-rating", relink ? { relink: true } : {});
    var d = r && r.body; if (r.status !== 200 || !d || !d.ok) return;
    await RBL.sync(); try { W().rerender && W().rerender(); } catch (e) {}
    W().toast("Google rating found: " + (d.rating != null ? Number(d.rating).toFixed(1) + " stars, " : "") + d.count + " reviews" + (d.name ? " (" + d.name + ")" : "") + ".");
  };

  /* Extra profile details (headline, goal, expertise, links...) live in one jsonb column. Errors are ignored so the site keeps working until the column exists. */
  RBL.loadExtras = async function () {
    var w = W(); if (!me) return;
    var r = await db.from("profiles").select("id,profile_extras").eq("status", "approved").is("archived_at", null);
    if (r.error) return;
    (r.data || []).forEach(function (p) {
      if (p.id === me.id) { w.S.profile.extras = p.profile_extras || {}; return; }
      for (var i = 0; i < w.M.length; i++) if (w.M[i].id === p.id) w.M[i].extras = p.profile_extras || null;
    });
  };
  RBL.saveExtras = async function (ex) {
    if (!me) return false;
    var r = await db.from("profiles").update({ profile_extras: ex }).eq("id", me.id);
    if (r.error) { err(r.error, "Saved your main details, but the extra profile details could not be saved yet."); return false; }
    return true;
  };
  RBL.loadPhotos = async function () {
    var w = W(); if (!me) return;
    var r = await db.from("profiles").select("id,avatar_url,cover_url").eq("status", "approved").is("archived_at", null);
    if (r.error) return;
    (r.data || []).forEach(function (p) {
      if (p.id === me.id) { w.S.profile.avatar = p.avatar_url || ""; w.S.profile.cover = p.cover_url || ""; return; }
      for (var i = 0; i < w.M.length; i++) if (w.M[i].id === p.id) { if (p.avatar_url) w.M[i].img = p.avatar_url; w.M[i].cover = p.cover_url || ""; }
    });
  };
  RBL.savePhoto = async function (kind, blob) {
    var col = kind === "avatar" ? "avatar_url" : "cover_url";
    var path = me.id + "/" + kind + "-" + Date.now() + ".jpg";
    var up = await db.storage.from("profile-photos").upload(path, blob, { contentType: "image/jpeg", upsert: true });
    if (up.error) { err(up.error, "Could not upload that picture."); return false; }
    var url = db.storage.from("profile-photos").getPublicUrl(path).data.publicUrl;
    var patch = {}; patch[col] = url;
    var r = await db.from("profiles").update(patch).eq("id", me.id);
    if (r.error) { err(r.error, "Could not save that picture."); return false; }
    W().S.profile[kind] = url; W().save(); return true;
  };
  RBL.removePhoto = async function (kind) {
    var patch = {}; patch[kind === "avatar" ? "avatar_url" : "cover_url"] = null;
    var r = await db.from("profiles").update(patch).eq("id", me.id);
    if (r.error) { err(r.error, "Could not remove that picture."); return false; }
    W().S.profile[kind] = ""; W().save(); return true;
  };

  RBL.sendSwap = async function (toId, text) {
    var w = W();
    var r = await db.from("review_swaps").insert({ requester_id: me.id, recipient_id: toId, mode: "own", review_text: null, note: text || "" });
    if (r.error) { w.toast(r.error.code === "23505" ? "You already have an open swap request with this member." : (r.error.message || "Could not send.")); return false; }
    await RBL.sync(); return true;
  };
  async function dvUpload(blobs) {
    var out = [];
    for (var i = 0; i < (blobs || []).length; i++) {
      var path = me.id + "/" + Date.now() + "-" + i + ".jpg";
      var up = await db.storage.from("review-attachments").upload(path, blobs[i], { contentType: "image/jpeg" });
      if (up.error) throw up.error; out.push(path);
    }
    return out;
  }
  async function dvCall(fn, args, blobs) {
    try {
      if (fn !== "accept_review") args.p_attach = await dvUpload(blobs);
      var r = await db.rpc(fn, args); if (r.error) throw r.error;
      await RBL.sync(); return true;
    } catch (e) { W().toast((e && e.message) || "Something went wrong. Please try again."); return false; }
  }
  RBL.submitReview = function (toId, swapId, url, text, blobs) { return dvCall("submit_review", { p_to: toId, p_swap: swapId || null, p_url: url || null, p_text: text || null }, blobs); };
  RBL.acceptReview = function (id) { return dvCall("accept_review", { p_review: id }, []).then(function (ok) { return ok; }); };
  RBL.requestChanges = function (id, note, blobs) { return dvCall("request_revision", { p_review: id, p_note: note }, blobs); };
  RBL.resubmitReview = function (id, url, text, note, blobs) { return dvCall("resubmit_review", { p_review: id, p_url: url || null, p_text: text || null, p_note: note || null }, blobs); };

  RBL.ensureDm = async function (otherId) {
    var key = [me.id, otherId].sort().join(":");
    var f = await db.from("conversations").select("id").eq("dm_key", key).maybeSingle();
    if (f.data) return f.data.id;
    var ins = await db.from("conversations").insert({ kind: "dm", created_by: me.id, dm_key: key }).select("id").single();
    if (ins.error) throw ins.error;
    var mm = await db.from("conversation_members").insert([{ conversation_id: ins.data.id, member_id: me.id, role: "owner" }, { conversation_id: ins.data.id, member_id: otherId, role: "member" }]);
    if (mm.error) throw mm.error;
    return ins.data.id;
  };
  RBL.sendChat = async function (otherId, text) {
    try { var cid = await RBL.ensureDm(otherId); var r = await db.from("chat_messages").insert({ conversation_id: cid, sender_id: me.id, body: text }); if (r.error) throw r.error; await RBL.sync(); return true; }
    catch (e) { err(e, "Message not sent."); return false; }
  };


  RBL.mcpUrl = cfg.url.replace(/\/$/, "") + "/functions/v1/mcp";
  RBL.aiLoad = async function () {
    if (!me) return; var A = window.RB_AI; if (!A) return;
    try {
      var t = await db.from("ai_tokens").select("id,name,scope,created_at,expires_at,last_used_at,revoked_at").order("created_at", { ascending: false });
      var p = await db.from("ai_pending_actions").select("id,status,summary,payload,created_at").order("created_at", { ascending: false }).limit(30);
      var a = await db.from("ai_audit").select("tool,ok,detail,created_at").order("created_at", { ascending: false }).limit(12);
      if (!t.error) A.tokens = t.data || []; if (!p.error) A.pending = p.data || []; if (!a.error) A.audit = a.data || []; A.loaded = true;
    } catch (e) { /* tables not created yet: the page just shows nothing connected */ }
  };
  RBL.aiCreate = async function (name, scope) {
    var r = await db.rpc("create_ai_token", { p_name: name, p_scope: scope });
    if (r.error) { W().toast(/paid plan/i.test(r.error.message || "") ? "Connecting an AI assistant is part of the paid plan." : (r.error.message || "Could not create the connection.")); return null; }
    await RBL.aiLoad(); return r.data;
  };
  RBL.aiOauthInfo = async function (cid, ru) { var r = await db.rpc("ai_oauth_client_info", { p_client: cid, p_redirect: ru }); return r.error ? null : r.data; };
  RBL.aiOauthApprove = async function (cid, ru, ch, scope) {
    var r = await db.rpc("ai_oauth_approve", { p_client: cid, p_redirect: ru, p_challenge: ch, p_scope: scope });
    if (r.error) return { error: /paid plan/i.test(r.error.message || "") ? "Connecting an AI assistant is part of the paid plan." : (r.error.message || "Could not approve.") };
    return { code: r.data };
  };
  RBL.aiRevoke = async function (id) { await db.rpc("revoke_ai_token", { p_id: id }); await RBL.aiLoad(); };
  RBL.aiDecide = async function (id, ok) {
    var r = await db.rpc("decide_ai_action", { p_id: id, p_approve: ok });
    if (r.error) { W().toast(r.error.message || "Could not do that."); return null; }
    await RBL.sync(); await RBL.aiLoad(); return r.data || "ok";
  };

  RBL.sync = async function () {
    var w = W(), S = w.S, M = w.M; if (!me) return;
    var nm = idName();
    var pr = await db.from("profiles").select(COLS).eq("status", "approved").is("archived_at", null);
    if (pr.error) pr = await db.from("profiles").select(COLS.replace(",google_rating,google_review_count", "")).eq("status", "approved").is("archived_at", null);
    var list = pr.data || [], byId = {};
    M.length = 0;
    list.forEach(function (p) {
      byId[p.id] = p; if (p.id === me.id) { Object.assign(me, p); return; }
      var n = ((p.first_name || "") + " " + (p.last_name || "")).trim() || "Member";
      M.push({ id: p.id, name: n, trade: p.trade || "", biz: p.business || "", rating: Number(p.google_rating) || 0, reviews: (p.google_review_count != null ? p.google_review_count : (p.reviews_received_count || 0)), swaps: p.reviews_received_count || 0, fb: 0, regions: (p.regions || []).map(nm), state: p.state || "", img: "", joined: Math.max(1, Math.round((Date.now() - new Date(p.created_at)) / 6048e5)), bio: p.bio || "" });
    });
    var rv = await db.from("google_reviews").select("id,from_member_id,to_member_id,status,swap_id,done_at,created_at,review_url,review_text,revision_count,submitted_at"); if (rv.error) rv = await db.from("google_reviews").select("id,from_member_id,to_member_id,status,swap_id,done_at,created_at");
    var sw = await db.from("review_swaps").select("id,requester_id,recipient_id,mode,review_text,note,status,created_at").order("created_at", { ascending: false });
    rows.reviews = rv.data || []; rows.swaps = sw.data || [];
    try { var dc = await db.rpc("review_day_counts"); if (!dc.error && dc.data) { var dcm = {}; dc.data.forEach(function (x) { dcm[x.member_id] = x; }); M.forEach(function (m) { var x = dcm[m.id]; if (x) { m.recToday = x.received; m.gaveToday = x.given; } }); var mx = dcm[me.id]; S.todayRec = mx ? mx.received : 0; S.todayGave = mx ? mx.given : 0; } } catch (e) {}
    RBL.aiLoad();
    S.deliv = [];
    try {
      var ev = await db.from("review_events").select("review_id,actor_id,kind,note,review_url,review_text,attachments,created_at").order("created_at");
      var evs = ev.data || [], paths = [];
      evs.forEach(function (e) { (e.attachments || []).forEach(function (p) { paths.push(p); }); });
      var urlMap = {};
      if (paths.length) { var su = await db.storage.from("review-attachments").createSignedUrls(paths, 3600); (su.data || []).forEach(function (x) { if (x.signedUrl) urlMap[x.path] = x.signedUrl; }); }
      var byRev = {}; evs.forEach(function (e) { (byRev[e.review_id] = byRev[e.review_id] || []).push(e); });
      var kinds = { submitted: "submitted", resubmitted: "resubmitted", revision_requested: "changes", accepted: "accepted" };
      rows.reviews.slice().sort(function (a, b) { return String(b.submitted_at || b.created_at).localeCompare(String(a.submitted_at || a.created_at)); }).forEach(function (r) {
        if (["submitted", "revision", "done"].indexOf(r.status) < 0 || !r.submitted_at) return;
        var mine = r.from_member_id === me.id, other = mine ? r.to_member_id : r.from_member_id; if (!byId[other]) return;
        S.deliv.push({ id: r.id, dir: mine ? "out" : "in", who: other, status: r.status, url: r.review_url || "", text: r.review_text || "", rev: r.revision_count || 0,
          thread: (byRev[r.id] || []).map(function (e) { return { by: e.actor_id === me.id ? "me" : "them", kind: kinds[e.kind] || e.kind, note: e.note || "", att: (e.attachments || []).map(function (p) { return urlMap[p]; }).filter(Boolean), w: when(e.created_at) }; }) });
      });
    } catch (e) {}
    var reviewedBack = {}; var given = 0; S.received = []; S.givenList = [];
    rows.reviews.forEach(function (r) {
      if (r.status !== "done") return;
      if (r.from_member_id === me.id) { given++; reviewedBack[r.to_member_id] = true; S.givenList.push({ to: r.to_member_id, when: when(r.done_at || r.created_at) }); }
      if (r.to_member_id === me.id && byId[r.from_member_id]) S.received.push({ from: r.from_member_id, stars: 5, text: "Left you a Google Review.", when: when(r.done_at || r.created_at) });
    });
    S.given = given; S.requests = []; S.pending = [];
    rows.swaps.forEach(function (s) {
      if (s.status === "cancelled") return;
      if (s.recipient_id === me.id && byId[s.requester_id]) {
        S.requests.push({ id: s.id, from: s.requester_id, text: (s.note ? s.note : (((byId[s.requester_id].first_name) || "A buddy") + " asked you for a Google Review.")), status: (reviewedBack[s.requester_id] || ["done", "recipient_done", "completed"].indexOf(s.status) > -1 || s.status === "not_now") ? "done" : "open" });
      }
      if (s.requester_id === me.id && byId[s.recipient_id]) S.pending.push({ id: s.id, to: s.recipient_id, text: "Asked " + (byId[s.recipient_id].first_name || "them") + " for a Google Business Review.", status: s.status === "pending" ? "waiting" : "replied", when: when(s.created_at) });
    });
    // messages (one-to-one chats)
    var cv = await db.from("conversations").select("id,kind,dm_key").is("archived_at", null);
    var ids = (cv.data || []).filter(function (c) { return c.kind === "dm"; });
    S.threads = {};
    if (ids.length) {
      var ms = await db.from("chat_messages").select("conversation_id,sender_id,body,created_at,hidden").in("conversation_id", ids.map(function (c) { return c.id; })).order("created_at", { ascending: true }).limit(1000);
      ids.forEach(function (c) {
        var other = (c.dm_key || "").split(":").filter(function (x) { return x !== me.id; })[0]; if (!other || !byId[other]) return;
        S.threads[other] = (ms.data || []).filter(function (m) { return m.conversation_id === c.id && !m.hidden; }).map(function (m) { return { me: m.sender_id === me.id, t: m.body, w: when(m.created_at) }; });
      });
    }
    var nt = await db.from("notifications").select("id,title,body,read,created_at,payload").eq("member_id", me.id).order("created_at", { ascending: false }).limit(30);
    S.notifs = (nt.data || []).map(function (n) { var rt = n.payload && typeof n.payload.route === "string" && /^[a-z0-9-]+$/i.test(n.payload.route) ? n.payload.route : "notifications"; return { id: n.id, t: n.title, w: (n.body ? n.body + " · " : "") + when(n.created_at), read: !!n.read, go: rt }; });
    await RBL.loadPhotos();
    await RBL.loadExtras();
    w.save(); w.rerender();
    if (!bill.loaded) RBL.loadBilling().then(function () { if (RBL.afterCheckout) { var c = RBL.afterCheckout; RBL.afterCheckout = null; if (c === "success") { w.toast("Thanks! Your free trial is being set up."); var tries = 0, t = setInterval(function () { tries++; var s2 = bill.row && bill.row.status; if (s2 === "trialing" || s2 === "active" || tries > 6) { clearInterval(t); if (s2 === "trialing" || s2 === "active") w.toast("Your 7-day free trial has started."); } else RBL.loadBilling(); }, 3000); } else w.toast("Checkout was cancelled. You were not charged."); } });
  };
  RBL.swapFor = function (reqId) { return rows.swaps.filter(function (s) { return s.id === reqId; })[0]; };

  var st = document.querySelector(".test-strip span"); if (st) st.textContent = "Beta · Real member accounts."; var sl = document.querySelector(".test-strip a"); if (sl) sl.remove();
  if (!localStorage.getItem("rbw_note")) { var nb = document.createElement("div"); nb.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:60;background:#0f1a33;color:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:12px;align-items:center;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.3);max-width:560px;margin:0 auto"; nb.innerHTML = '<span style="flex:1">We only store what is needed to keep you signed in. <a href="#privacy" style="color:#8ab4ff">Privacy Policy</a></span><button type="button" style="border:0;background:#2a5bd7;color:#fff;border-radius:10px;padding:8px 14px;font-weight:800;cursor:pointer">OK</button>'; nb.querySelector("button").onclick = function () { localStorage.setItem("rbw_note", "1"); nb.remove(); }; document.body.appendChild(nb); }
  // live data refreshes every 30 seconds while signed in
  setInterval(function () { if (me && document.visibilityState === "visible") RBL.sync(); }, 30000);
})();
