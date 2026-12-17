/* Rate Buddies location engine.
   Country > State/Province/Region > Metro or regional heading > Community area.
   Data comes from the database (loc_* tables) and falls back to loc-data.js (offline copy of the master sheet).
   Nothing here is country-specific: a new country is just new rows. */
(function () {
  var STATE = { c: [], s: [], a: [], byId: {}, stId: {}, cByName: {}, legacy: {}, labels: {} };
  var hooks = [];

  var ABBR = { mt: "mount", mtn: "mountain", pt: "point", nth: "north", sth: "south", ft: "fort", st: "saint" };
  function norm(s) {
    var t = String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
    return t.split(" ").map(function (w) { return ABBR[w] || w; }).join(" ");
  }
  function srt(a, k) { return a.slice().sort(function (x, y) { return String(k ? x[k] : x).localeCompare(String(k ? y[k] : y)); }); }
  function lev1(a, b) { /* true when the strings differ by at most one edit */
    if (a === b) return true; var la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, e = 0; while (i < la && j < lb) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (la === lb) { if (a[i + 1] === b[j] && a[i] === b[j + 1]) { i += 2; j += 2; } else { i++; j++; } } else if (la > lb) i++; else j++; }
    return e + (la - i) + (lb - j) <= 1;
  }

  function build(c, s, a, legacy, keepRetired) {
    var prev = keepRetired ? STATE.byId : {}, ids = {}, nA = [], i;
    var st = { c: c, s: s, a: nA, byId: {}, stId: {}, cByName: {}, legacy: legacy || STATE.legacy, labels: {} };
    c.forEach(function (x) { st.cByName[x.name] = x; });
    s.forEach(function (x) { st.stId[x.id] = x; });
    a.forEach(function (x) { ids[x.id] = 1; nA.push(x); st.byId[x.id] = x; });
    if (keepRetired) Object.keys(prev).forEach(function (id) { if (!ids[id]) { var r = prev[id]; r.retired = true; st.byId[id] = r; if (!st.stId[r.stateId] && STATE.stId[r.stateId]) st.stId[r.stateId] = STATE.stId[r.stateId]; } });
    /* sheets without a heading column: name the city on each metro group (display only, nothing is written to the database).
       Areas that start with the same city name (London North, London South...) share one heading, e.g. "London Metro". */
    (function () {
      var GEN = { greater: 1, north: 1, south: 1, east: 1, west: 1, central: 1, new: 1, upper: 1, lower: 1, inner: 1, outer: 1, mid: 1, the: 1 }, cand = [], first = {};
      nA.forEach(function (x) {
        if (x.heading || x.type !== "metro") return;
        var w = x.name.split(/[\s-]+/)[0], k = x.stateId + "|" + w.toLowerCase();
        x._w = w; cand.push(x); if (w.length > 2 && !GEN[w.toLowerCase()]) first[k] = (first[k] || 0) + 1;
      });
      cand.forEach(function (x) { var k = x.stateId + "|" + x._w.toLowerCase(); x.heading = (first[k] > 1 ? x._w : x.name) + " Metro"; delete x._w; });
    })();
    /* a name used in more than one place gets its state added so nobody mixes them up */
    var cnt = {}; Object.keys(st.byId).forEach(function (id) { var n = st.byId[id].nn; cnt[n] = (cnt[n] || 0) + 1; });
    Object.keys(st.byId).forEach(function (id) { var x = st.byId[id], sx = st.stId[x.stateId]; st.labels[id] = cnt[x.nn] > 1 && sx ? x.name + " (" + (sx.abbrev || sx.name) + ")" : x.name; });
    STATE = st;
  }
  function mkArea(id, stateId, type, heading, group, name, aliases, sort) {
    var al = aliases || [];
    return { id: id, stateId: stateId, cc: stateId.split(":")[0], type: type, heading: heading || "", group: group || "", name: name, aliases: al, nn: norm(name), na: al.map(norm), sort: sort || 0 };
  }

  /* ---- load the offline copy ---- */
  var D = window.RB_LOCDATA;
  if (D) {
    var T = { m: "metro", r: "regional", x: "mixed" };
    build(D.c.map(function (x) { return { code: x[0], name: x[1], stateLabel: x[2], areaLabel: x[3], active: true }; }),
      D.s.map(function (x, i) { return { id: x[0], cc: x[1], name: x[2], abbrev: x[3] || "", active: true, sort: i }; }),
      D.a.map(function (x, i) { return mkArea(x[0], x[1], T[x[2]], x[3], x[4], x[5], x[6] ? x[6].split("|") : [], i); }), D.l || {}, false);
  }

  var API = {
    ready: function () { return STATE.a.length > 0; },
    onChange: function (fn) { hooks.push(fn); },
    countries: function () { return srt(STATE.c.filter(function (x) { return x.active !== false; }), "name"); },
    country: function (name) { return STATE.cByName[name] || null; },
    /* states / provinces / regions of a country, each with its areas */
    states: function (cname) {
      var c = STATE.cByName[cname]; if (!c) return null;
      var out = STATE.s.filter(function (x) { return x.cc === c.code && x.active !== false; }).map(function (x) {
        var rs = STATE.a.filter(function (a) { return a.stateId === x.id; });
        return { id: x.id, name: x.name, abbrev: x.abbrev, regions: rs };
      });
      return srt(out, "name");
    },
    get: function (id) { return STATE.byId[id] || null; },
    stateOf: function (id) { var a = STATE.byId[id]; return a ? STATE.stId[a.stateId] || null : null; },
    /* the name a customer sees for a saved area id (also understands older saved values) */
    label: function (id) {
      if (STATE.labels[id]) return STATE.labels[id];
      var m = STATE.legacy[id]; if (m && STATE.labels[m]) return STATE.labels[m];
      return "";
    },
    resolve: function (id) { return STATE.byId[id] ? id : (STATE.legacy[id] && STATE.byId[STATE.legacy[id]] ? STATE.legacy[id] : ""); },
    /* areas that share a heading (for example everything in Perth Metro) */
    siblings: function (id) { var a = STATE.byId[id]; if (!a) return []; return STATE.a.filter(function (x) { return x.stateId === a.stateId && x.heading && x.heading === a.heading; }); },
    /* the unit words used in the form for each country */
    stateTerm: function (cname) { var c = STATE.cByName[cname]; return c ? c.stateLabel : "State / region"; },
    /* suburb / town search over area names and aliases. Empty text returns the full A-Z list. */
    search: function (cname, stateName, q, limit) {
      var c = STATE.cByName[cname]; if (!c) return [];
      var st = STATE.s.filter(function (x) { return x.cc === c.code && x.name.toLowerCase() === String(stateName || "").toLowerCase(); })[0]; if (!st) return [];
      var nq = norm(q), out = [], seen = {}, per = {};
      STATE.a.forEach(function (a) {
        if (a.stateId !== st.id) return;
        [a.name].concat(a.aliases).forEach(function (txt, k) {
          var n = k === 0 ? a.nn : a.na[k - 1], rank = 9;
          if (!nq) rank = 5;
          else if (n === nq) rank = 0;
          else if (n.indexOf(nq) === 0) rank = 1;
          else if (n.split(" ").some(function (w) { return w.indexOf(nq) === 0; })) rank = 2;
          else if (n.indexOf(nq) > -1) rank = 3;
          else if (nq.length >= 4 && n.split(" ").some(function (w) { return w.length >= 4 && lev1(w, nq); })) rank = 4;
          else if (nq.length >= 5 && lev1(n, nq)) rank = 4;
          if (rank === 9) return;
          var key = norm(txt) + "|" + a.id; if (seen[key]) return; seen[key] = 1;
          out.push({ text: txt, area: a, rank: rank, alias: k > 0 });
          per[norm(txt)] = (per[norm(txt)] || 0) + 1;
        });
      });
      if (nq) { var best = {}; out.forEach(function (x) { var b = best[x.area.id]; if (!b || x.rank < b.rank || (x.rank === b.rank && x.alias && !b.alias)) best[x.area.id] = x; }); out = out.filter(function (x) { return best[x.area.id] === x; }); }
      out.forEach(function (x) { x.ambiguous = per[norm(x.text)] > 1; });
      out.sort(function (x, y) { return x.rank - y.rank || x.text.localeCompare(y.text); });
      return out.slice(0, limit || (nq ? 60 : 3000));
    },
    /* data refresh from the database; returns true when the live data replaced the offline copy */
    /* suburbs and postcodes (loc_places) from the database: by postcode or suburb name; resolves to [{text, postcode, area}] */
    places: async function (stateName, q) {
      var db = window.RBLOC_DB; q = String(q || "").trim();
      if (!db || q.length < 2 || !stateName) return [];
      var st = null, sl = String(stateName).toLowerCase();
      Object.keys(STATE.stId).forEach(function (k) { if (STATE.stId[k].name.toLowerCase() === sl) st = k; });
      if (!st) return [];
      var clean = q.replace(/[%,()*\\]/g, " ").trim(), r;
      try {
        if (/^\d{3,4}$/.test(clean)) r = await db.from("loc_places").select("suburb,postcode,area_id").eq("state_id", st).like("postcode", clean + "%").not("area_id", "is", null).order("postcode").order("suburb").limit(40);
        else r = await db.from("loc_places").select("suburb,postcode,area_id").eq("state_id", st).ilike("suburb", clean + "%").not("area_id", "is", null).order("suburb").limit(40);
      } catch (e) { return []; }
      if (!r || r.error) return [];
      var out = [];
      (r.data || []).forEach(function (p) { var a = STATE.byId[p.area_id]; if (a) out.push({ text: p.suburb, postcode: p.postcode, area: a }); });
      return out;
    },
    refresh: async function (db) {
      window.RBLOC_DB = db;
      try {
        var page = async function (tbl, cols, filter) {
          var all = [], from = 0, step = 1000;
          for (;;) { var q = db.from(tbl).select(cols).range(from, from + step - 1); if (filter) q = filter(q); var r = await q; if (r.error) throw r.error; all = all.concat(r.data || []); if (!r.data || r.data.length < step) break; from += step; }
          return all;
        };
        var cs = await page("loc_countries", "code,name,state_label,area_label,active,sort", function (q) { return q.order("sort"); });
        var ss = await page("loc_states", "id,country_code,name,abbrev,active,sort", function (q) { return q.order("sort"); });
        var as = await page("loc_areas", "id,state_id,loc_type,heading,display_group,name,aliases,sort", function (q) { return q.eq("category", "community_area").eq("active", true).order("sort").order("id"); });
        var lm = await page("loc_legacy_map", "old_id,area_id");
        if (!cs.length || !as.length) return false;
        var T = { metro: "metro", regional: "regional", mixed: "mixed" }, leg = {}; lm.forEach(function (x) { leg[x.old_id] = x.area_id; });
        build(cs.map(function (x) { return { code: x.code, name: x.name, stateLabel: x.state_label, areaLabel: x.area_label, active: x.active }; }),
          ss.map(function (x, i) { return { id: x.id, cc: x.country_code, name: x.name, abbrev: x.abbrev || "", active: x.active, sort: i }; }),
          as.map(function (x, i) { return mkArea(x.id, x.state_id, T[x.loc_type] || "regional", x.heading, x.display_group, x.name, x.aliases || [], i); }), leg, true);
        hooks.forEach(function (f) { try { f(); } catch (e) {} });
        return true;
      } catch (e) { return false; }
    },
    norm: norm
  };
  window.RBLOC = API;
})();
