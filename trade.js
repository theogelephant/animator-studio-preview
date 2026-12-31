/* TRADING TAB (Claude, Dec 23, 2026). Display only: it reads trades from the door and draws them. It never places, changes or stops a trade.
   Data: GET <door>/trades with the access code. Nothing is stored in this public repo and no example numbers live here.
   Shape: { updated, account:{name,balance,floor,goal,start}, lanes:[{id,name,plain,status}], trades:[{id,lane,label,date,side,
   entry_time,entry,stop,target,exit_time,exit,contracts,pnl_net,followed_plan,why,good,mistake,fix,bars:[[minute,open,high,low,close]]}] }
   Optional, from TJR running on his own: bot:{status,last_check,doing,learned}, open_now, today:{pnl_net,trades},
   problems:[{at,what,fix,who,open,count}]. status is "running", "needs_help" or "stopped"; who is "self", "claude" or "seba".
   label is "paper" or "backtest". Seba, Dec 25: this tab is only TJR. His own Apex trades never go here, so any other label is not shown. Any text may be a string or {en,es}. Times are "HH:MM", New York. */
(function () {
  "use strict";
  var d = document, root = d.getElementById("trade-root"), tab = d.querySelector('.lk-nav [data-lk="trade"]');
  if (!root || !tab) return;
  var empty = root.innerHTML, data = null, kind = "", shown = 20, loading = false, lastSig = "";
  var KINDS = {
    paper: ["Paper", "Práctica", "TJR's practice trades. No real money.", "Operaciones de práctica de TJR. Sin dinero real."],
    backtest: ["Past-price test", "Prueba con el pasado", "A replay on old prices. Nobody placed these trades.", "Una repetición con precios viejos. Nadie hizo estas operaciones."]
  };
  var STATUS = { running: ["Running", "Activa"], stopped: ["Stopped", "Detenida"], testing: ["Testing", "En prueba"], rejected: ["Turned down", "Descartada"] };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function L(en, es) { return '<span class="en">' + en + '</span><span class="es">' + es + "</span>"; }
  function T(v) { return v && typeof v === "object" ? L(esc(v.en || v.es), esc(v.es || v.en)) : esc(v); }
  function num(v) { return v === null || v === "" || v === undefined || !isFinite(v) ? null : Number(v); }
  function money(v, sign) { return (v < 0 ? "−" : sign && v > 0 ? "+" : "") + "$" + Math.abs(v).toLocaleString("en-US", { maximumFractionDigits: 0 }); }
  function price(v) { return Number(v).toLocaleString("en-US", { maximumFractionDigits: 2 }); }
  function tone(v) { return v > 0 ? "up" : v < 0 ? "down" : ""; }
  function minute(t) { var m = /^(\d{1,2}):(\d{2})/.exec(t || ""); return m ? m[1] * 60 + +m[2] : null; }
  function clock(t) { var m = typeof t === "number" ? t : minute(t); if (m === null) return ""; var h = Math.floor(m / 60); return (h % 12 || 12) + ":" + ("0" + m % 60).slice(-2) + (h < 12 ? " AM" : " PM"); }
  function day(s, lang) { var p = String(s).split("-"); return new Date(+p[0], p[1] - 1, +p[2]).toLocaleDateString(lang, { weekday: "short", month: "short", day: "numeric", year: "numeric" }); }
  function lane(id) { return (data.lanes || []).filter(function (l) { return String(l.id) === String(id); })[0]; }
  function rows(k) { return data.trades.filter(function (t) { return t.label === k; }); }

  function chart(t) {
    var b = (Array.isArray(t.bars) ? t.bars : []).filter(function (x) { return Array.isArray(x) && x.length > 4 && x.every(function (n) { return num(n) !== null; }); });
    if (b.length < 2) return "";
    var W = 340, H = 210, R = 58, B = 22, lines = [["stop", num(t.stop), "Stop", "Límite"], ["goal", num(t.target), "Goal", "Meta"]].filter(function (l) { return l[1] !== null; });
    var all = lines.map(function (l) { return l[1]; }).concat([num(t.entry), num(t.exit)].filter(function (n) { return n !== null; }));
    b.forEach(function (x) { all.push(+x[2], +x[3]); });
    var hi = Math.max.apply(0, all), lo = Math.min.apply(0, all), pad = (hi - lo || 1) * .06; hi += pad; lo -= pad;
    var step = (W - R) / b.length, y = function (p) { return ((hi - p) / (hi - lo) * (H - B)).toFixed(1); };
    var at = function (m) { var i = 0; b.forEach(function (x, k) { if (x[0] <= m) i = k; }); return (i + .5) * step; };
    var s = "", used = [];
    var tag = function (p, cls, en, sp) { used.push({ v: +y(p) + 4, cls: cls, en: en, sp: sp }); };
    var tags = function () { /* labels at the right edge never sit on each other: push down in order, then back up from the bottom */
      var i, gap = 14, end = H - B - 2;
      used.sort(function (p, q) { return p.v - q.v; });
      for (i = 0; i < used.length; i++) used[i].v = Math.max(used[i].v, i ? used[i - 1].v + gap : 10);
      for (i = used.length - 1; i >= 0; i--) used[i].v = Math.min(used[i].v, i < used.length - 1 ? used[i + 1].v - gap : end);
      return used.map(function (u) { return '<text class="' + u.cls + '" x="' + (W - R + 6) + '" y="' + u.v.toFixed(1) + '"><tspan class="en">' + u.en + '</tspan><tspan class="es">' + u.sp + "</tspan></text>"; }).join("");
    };
    b.forEach(function (x, i) {
      var cx = ((i + .5) * step).toFixed(1), up = x[4] >= x[1], top = +y(Math.max(x[1], x[4])), h = Math.max(1, y(Math.min(x[1], x[4])) - top), w = Math.max(1.4, step - 1.6);
      s += '<g class="' + (up ? "cu" : "cd") + '"><path d="M' + cx + " " + y(x[2]) + "V" + top + "M" + cx + " " + (top + h) + "V" + y(x[3]) + '"/><rect x="' + (cx - w / 2).toFixed(1) + '" y="' + top + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '"/></g>';
    });
    lines.forEach(function (l) { s += '<path class="ln" d="M0 ' + y(l[1]) + "H" + (W - R) + '"/>'; tag(l[1], "", l[2], l[3]); });
    var mi = minute(t.entry_time), mo = minute(t.exit_time);
    if (mi !== null && mo !== null && num(t.entry) !== null && num(t.exit) !== null) {
      var X = [at(mi), at(mo)], Y = [y(t.entry), y(t.exit)];
      s += '<path class="go" d="M' + X[0] + " " + Y[0] + "L" + X[1] + " " + Y[1] + '"/><circle class="in" cx="' + X[0] + '" cy="' + Y[0] + '" r="5"/><circle class="out" cx="' + X[1] + '" cy="' + Y[1] + '" r="5"/>';
      tag(t.entry, "k", "In", "Entrada"); tag(t.exit, "k", "Out", "Salida");
    }
    s += tags() + '<text x="0" y="' + (H - 4) + '">' + clock(b[0][0]) + '</text><text text-anchor="end" x="' + (W - R) + '" y="' + (H - 4) + '">' + clock(b[b.length - 1][0]) + "</text>";
    return '<svg class="tr-chart" viewBox="0 0 ' + W + " " + H + '" data-bars="' + esc(JSON.stringify(b)) + '" role="img" aria-label="' + esc("In " + price(t.entry) + ", out " + price(t.exit)) + '">' + s + '<path class="cross" d=""/></svg><p class="tr-read" aria-live="off">' + L("Touch the chart to read a price.", "Toca la gráfica para ver un precio.") + "</p>";
  }
  function detail(t) {
    var fact = function (en, sp, v) { return v ? "<div><dt>" + L(en, sp) + "</dt><dd>" + v + "</dd></div>" : ""; };
    var c = num(t.contracts), plan = t.followed_plan;
    return chart(t) + '<dl class="tr-facts">' +
      fact("In", "Entrada", num(t.entry) === null ? "" : price(t.entry) + (t.entry_time ? " · " + clock(t.entry_time) : "")) +
      fact("Out", "Salida", num(t.exit) === null ? "" : price(t.exit) + (t.exit_time ? " · " + clock(t.exit_time) : "")) +
      fact("Size", "Tamaño", c === null ? "" : L(c + (c === 1 ? " micro" : " micros"), c + (c === 1 ? " micro" : " micros"))) +
      fact("Followed the plan", "Siguió el plan", plan === true ? L("Yes", "Sí") : plan === false ? L("No", "No") : "") + "</dl>" +
      [["why", "Why", "Por qué"], ["good", "What went well", "Lo que salió bien"], ["mistake", "What went wrong", "Lo que salió mal"], ["fix", "The fix", "El arreglo"]].map(function (n) {
        return t[n[0]] ? '<p class="tr-note"><b>' + L(n[1], n[2]) + "</b>" + T(t[n[0]]) + "</p>" : ""; }).join("");
  }
  function limits(a) { /* the paper account against its loss limit and its goal */
    var bal = num(a && a.balance), fl = num(a && a.floor), goal = num(a && a.goal);
    if (bal === null || fl === null || goal === null || goal <= fl) return "";
    var pct = Math.max(0, Math.min(100, (bal - fl) / (goal - fl) * 100));
    return "<h3>" + (a.name ? T(a.name) : L("TJR's practice account", "Cuenta de práctica de TJR")) + '</h3><p class="tr-bal"><b>' + money(bal) + "</b> " + L("practice money", "dinero de práctica") + '</p><div class="tr-bar"><i style="width:' + pct.toFixed(1) + '%"></i></div><div class="tr-ends"><span>' +
      L("Room before the loss limit", "Margen antes del límite") + "<b>" + money(Math.max(0, bal - fl)) + "</b>" + L("Stops at ", "Para en ") + money(fl) + "</span><span>" + L("Left to the goal", "Falta para la meta") + "<b>" + money(Math.max(0, goal - bal)) + "</b>" + L("Goal: ", "Meta: ") + money(goal) + "</span></div>";
  }
  var BOT = { running: ["Working", "Trabajando", "up"], needs_help: ["Needs help", "Necesita ayuda", "down"], stopped: ["Stopped", "Detenido", "down"] };
  var WHO = { self: ["Fixing it himself", "Lo arregla él"], claude: ["Ask Claude", "Pídele a Claude"], seba: ["You need to do this", "Te toca a ti"] };
  function when(iso) { var f = function (g) { return new Date(iso).toLocaleString(g, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); }; return L(f("en-US"), f("es-US")); }
  function botPanel() { /* how he is doing today, what broke and who fixes it */
    var b = data.bot, st = b && BOT[b.status]; if (!st) return "";
    var pnl = num(data.today && data.today.pnl_net), n = num(data.today && data.today.trades) || 0, now = num(data.open_now);
    var h = '<div class="tr-bot"><p class="tr-state ' + st[2] + '">TJR: ' + L(st[0], st[1]) + "</p>" + (b.doing ? "<p>" + T(b.doing) + "</p>" : "");
    h += '<p class="tr-sub">' + L("Only TJR's practice trades. Your own Apex trades are never here.", "Solo las operaciones de práctica de TJR. Tus operaciones de Apex nunca salen aquí.") + "</p>";
    if (pnl !== null) h += '<div class="lk-row"><span>' + L("Today", "Hoy") + "<small>" + L(n + (n === 1 ? " trade" : " trades"), n + (n === 1 ? " operación" : " operaciones")) + '</small></span><em class="' + (pnl > 0 ? "ok" : pnl < 0 ? "bad" : "") + '">' + money(pnl, true) + "</em></div>";
    if (now !== null) h += '<div class="lk-row"><span>' + L("Open now", "Abierta ahora") + "<small>" + L("Not final yet", "Todavía no es final") + '</small></span><em class="' + (now > 0 ? "ok" : now < 0 ? "bad" : "") + '">' + money(now, true) + "</em></div>";
    if (b.learned) h += '<p class="tr-note"><b>' + L("What he knows so far", "Lo que sabe hasta ahora") + "</b>" + T(b.learned) + "</p>";
    var bad = data.problems.filter(function (p) { return p.open; }), old = data.problems.filter(function (p) { return !p.open; }).slice(0, 10);
    var row = function (p) { var w = WHO[p.who]; return '<div class="tr-prob' + (p.open ? " on" : "") + '"><b>' + T(p.what) + "</b><p>" + T(p.fix) + "</p><small>" + (p.open ? (w ? L(w[0], w[1]) + " · " : "") : L("Fixed", "Arreglado") + " · ") + when(p.at) + "</small></div>"; };
    h += "<h3>" + L("Problems", "Problemas") + "</h3>" + (bad.length ? bad.map(row).join("") : '<p class="tr-sub">' + L("Nothing to fix right now.", "Nada que arreglar ahora.") + "</p>");
    if (old.length) h += '<details class="tr-old"><summary>' + L("Fixed before", "Arreglados antes") + "&nbsp;(" + old.length + ")</summary>" + old.map(row).join("") + "</details>";
    return h + "</div>";
  }
  function draw() {
    /* live refresh must not flicker, close an open trade, or jump the scroll */
    var openIds = [].map.call(root.querySelectorAll("details.tr-one[open]"), function (o) { return o.getAttribute("data-id"); });
    var keepY = window.scrollY || 0;
    var restore = function () {
      openIds.forEach(function (id) { var o = root.querySelector('details.tr-one[data-id="' + id + '"]'); if (o && !o.open) o.open = true; });
      if (keepY && Math.abs((window.scrollY || 0) - keepY) > 2) window.scrollTo(0, keepY);
    };
    var top = botPanel();
    var kinds = ["paper", "backtest"].filter(function (k) { return rows(k).length; });
    if (!kinds.length) { root.innerHTML = top ? top + limits(data.account) + '<p class="tr-sub">' + L("No trades yet.", "Todavía no hay operaciones.") + "</p>" : empty; restore(); return; }
    if (kinds.indexOf(kind) < 0) kind = kinds.indexOf("paper") >= 0 ? "paper" : kinds[0];
    var list = rows(kind).sort(function (a, b) { var x = a.date + (a.entry_time || ""), y = b.date + (b.entry_time || ""); return x < y ? 1 : x > y ? -1 : 0; });
    var sum = list.reduce(function (s, t) { return s + t.pnl_net; }, 0), won = list.filter(function (t) { return t.pnl_net > 0; }).length, K = KINDS[kind];
    var h = kinds.length > 1 ? '<div class="tr-kinds" role="group">' + kinds.map(function (k) { return '<button type="button" data-kind="' + k + '" aria-pressed="' + (k === kind) + '">' + L(KINDS[k][0], KINDS[k][1]) + "</button>"; }).join("") + "</div>" : "";
    h += '<p class="tr-kind"><b>' + L(K[0], K[1]) + "</b> " + L(K[2], K[3]) + '</p><p class="tr-sum ' + tone(sum) + '">' + money(sum, true) + '</p><p class="tr-sub">' +
      L(list.length + (list.length === 1 ? " trade" : " trades") + ", " + won + " won, " + (list.length - won) + " lost", list.length + (list.length === 1 ? " operación" : " operaciones") + ", " + won + " ganadas, " + (list.length - won) + " perdidas") + "</p>";
    if (kind === "paper") h += limits(data.account);
    var used = (data.lanes || []).filter(function (l) { return list.some(function (t) { return String(t.lane) === String(l.id); }); });
    if (used.length) h += "<h3>" + L("Strategies", "Estrategias") + "</h3>" + used.map(function (l) {
      var mine = list.filter(function (t) { return String(t.lane) === String(l.id); }), m = mine.reduce(function (s, t) { return s + t.pnl_net; }, 0), st = STATUS[l.status];
      return '<div class="lk-row"><span>' + T(l.name) + "<small>" + T(l.plain) + '</small></span><em class="' + (m > 0 ? "ok" : m < 0 ? "bad" : "") + '">' + money(m, true) + (st ? "<small>" + L(st[0], st[1]) + "</small>" : "") + "</em></div>";
    }).join("");
    h += "<h3>" + L("Trades", "Operaciones") + "</h3>" + list.slice(0, shown).map(function (t) {
      var l = lane(t.lane), long = t.side === "long";
      return '<details class="tr-one" data-id="' + esc(t.id) + '"><summary class="lk-row"><span>' + L(esc(day(t.date, "en-US")), esc(day(t.date, "es-US"))) + "<small>" + (long ? L("Bet on up", "Apostó a subir") : L("Bet on down", "Apostó a bajar")) +
        (l ? " · " + T(l.name) : "") + '</small></span><em class="' + (t.pnl_net > 0 ? "ok" : t.pnl_net < 0 ? "bad" : "") + '">' + money(t.pnl_net, true) + '</em></summary><div class="tr-body"></div></details>';
    }).join("");
    if (list.length > shown) h += '<button type="button" class="lk-pill tr-more">' + L("Show more", "Ver más") + "</button>";
    if (data.updated && !isNaN(new Date(data.updated))) { var up = function (g) { return new Date(data.updated).toLocaleString(g, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); }; h += '<p class="tr-sub">' + L("Updated " + up("en-US"), "Actualizado " + up("es-US")) + "</p>"; }
    root.innerHTML = top + h;
    restore();
  }
  function set(j) {
    var ok = j && Array.isArray(j.trades) ? j.trades.filter(function (t) { /* an unlabeled or half-written trade is never shown */
      return t && KINDS.hasOwnProperty(t.label) && num(t.pnl_net) !== null && /^\d{4}-\d\d-\d\d$/.test(t.date) && (t.side === "long" || t.side === "short"); }) : [];
    ok.forEach(function (t) { t.pnl_net = Number(t.pnl_net); });
    data = { bot: j && j.bot, today: j && j.today, open_now: j ? j.open_now : null, problems: (j && Array.isArray(j.problems) ? j.problems : []).filter(function (p) { return p && p.what && !isNaN(new Date(p.at)); }), updated: j && j.updated, account: j && j.account, lanes: j && Array.isArray(j.lanes) ? j.lanes : [], trades: ok };
    var sig = JSON.stringify([data.bot, data.today, data.open_now, data.problems, data.account, data.lanes, data.trades]);
    if (sig === lastSig) return; /* nothing changed: leave the page exactly as it is */
    lastSig = sig;
    draw();
  }
  function note(en, sp) { root.innerHTML = '<p class="lk-empty">' + L(en, sp) + "</p>"; }
  function load() {
    var u = localStorage.getItem("animator_gateway_url"), c = localStorage.getItem("animator_gateway_code");
    if (!u || !c || loading) return;
    loading = true;
    fetch(u.replace(/\/+$/, "") + "/trades", { headers: { "X-Access-Code": c }, cache: "no-store" }).then(function (r) {
      if (r.status === 401) { if (!data) note("Your code is not right. Fix it in Connections.", "Tu código no es correcto. Cámbialo en Conexiones."); return; }
      if (r.status === 404 || r.status === 405) return; /* the door has no trades yet: the empty note stays */
      if (!r.ok) throw new Error("trades");
      return r.json().then(set);
    }).catch(function () { if (!data) note("Can't load the trades right now. Open this tab again in a minute.", "No se pueden cargar las operaciones. Abre esta pestaña de nuevo en un minuto."); })
      .then(function () { loading = false; });
  }
  root.addEventListener("click", function (e) {
    var k = e.target.closest("[data-kind]"); if (k) { kind = k.getAttribute("data-kind"); shown = 20; draw(); return; }
    if (e.target.closest(".tr-more")) { shown += 20; draw(); }
  });
  root.addEventListener("toggle", function (e) { /* a chart is drawn when its trade is opened */
    var o = e.target, box = o.querySelector && o.querySelector(".tr-body"); if (!o.open || !box || box.innerHTML) return;
    var t = data.trades.filter(function (x) { return String(x.id) === o.getAttribute("data-id"); })[0]; if (t) box.innerHTML = detail(t);
  }, true);
  function read(e) {
    var s = e.target.closest && e.target.closest(".tr-chart"); if (!s) return;
    var b = JSON.parse(s.getAttribute("data-bars")), r = s.getBoundingClientRect(), step = 282 / b.length, i = Math.max(0, Math.min(b.length - 1, Math.floor((e.clientX - r.left) / r.width * 340 / step)));
    s.querySelector(".cross").setAttribute("d", "M" + (i + .5) * step + " 0V188");
    s.nextElementSibling.textContent = clock(b[i][0]) + " · " + price(b[i][4]);
  }
  root.addEventListener("pointermove", read); root.addEventListener("pointerdown", read);
  tab.addEventListener("click", load);
  /* Seba, Dec 31: TJR's price updates live, no refreshing. While this tab is
     open and the phone screen is on, re-read the door every 5 seconds and
     redraw in place. Hidden screen or another tab: no reads at all. A failed
     read keeps the last numbers on screen (see load's catch). */
  function tradeOpen() { return d.body && d.body.getAttribute("data-lk") === "trade"; }
  setInterval(function () { if (!d.hidden && tradeOpen()) load(); }, 5000);
  d.addEventListener("visibilitychange", function () { if (!d.hidden && tradeOpen()) load(); });
  window.AnimatorTrades = { set: set, load: load };
})();
