/* THE STAGE LOOK (Seba's pick, Dec 23, 2026). Presentation only: it never sends, builds, checks or saves anything.
   The old tab buttons stay in the page (hidden) and every move here clicks them, so go() and its watchers work as before. */
(function () {
  "use strict";
  var d = document, body = d.body, $ = function (i) { return d.getElementById(i); };
  var chat = $("talk-chat"), msgs = $("tc-msgs"), sheet = $("tc-sheet"), typing = $("tc-typing"), form = $("tc-form"), input = $("tc-input");
  if (!chat || !msgs || !form) return;
  var L = function (en, es) { return '<span class="en">' + en + '</span><span class="es">' + es + "</span>"; };
  var es = function () { return d.documentElement.getAttribute("data-lang") === "es"; };
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function old(name) { return d.querySelector('nav.tabs button[data-tab="' + name + '"]'); }

  /* the full-screen preview must sit above the header and tabs */
  body.appendChild($("tc-preview"));

  /* ---------- header and three tabs ---------- */
  var bar = d.querySelector("header.appbar");
  $("brand-home").appendChild(el("span", "lk-logo", "ANIMATOR"));
  $("brand-home").setAttribute("aria-label", "Animator");
  var left = el("button", "lk-side"), right = el("button", "lk-side", L("More", "Más"));
  left.type = right.type = "button"; left.id = "lk-left"; right.id = "lk-right";
  bar.appendChild(left); bar.appendChild(right);
  var nav = el("nav", "lk-nav"); nav.setAttribute("aria-label", "Animator");
  nav.innerHTML = [["web", "Websites", "Sitios", '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9h18"/>'],
    ["trade", "Trading", "Trading", '<path d="M7 4v3M7 14v5M17 5v4M17 16v3"/><rect x="4.8" y="7" width="4.4" height="7" rx="1"/><rect x="14.8" y="9" width="4.4" height="7" rx="1"/>'],
    ["con", "Connections", "Conexiones", '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>']].map(function (t) {
    return '<button type="button" data-lk="' + t[0] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + t[3] + "</svg>" + L(t[1], t[2]) + "</button>"; }).join("");
  body.appendChild(nav);

  /* ---------- where we are ---------- */
  var web = "home", from = "con";
  function show(lk, w) {
    body.setAttribute("data-lk", lk);
    if (w) web = w;
    body.setAttribute("data-web", web);
    body.classList.remove("lk-more");
    [].forEach.call(nav.children, function (b) {
      var on = b.getAttribute("data-lk") === (lk === "sub" ? "con" : lk);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    paint(); window.scrollTo(0, 0);
    if (lk === "web" && web === "home") { loadStage(); lay(x); }
    if (lk === "web" && web === "chat") requestAnimationFrame(function () { fit(); msgs.scrollTop = msgs.scrollHeight; });
    if (lk === "con") status();
  }
  function paint() {
    var lk = body.getAttribute("data-lk"), inChat = lk === "web" && !chat.hidden, busy = typing.classList.contains("on");
    var real = msgs.querySelector(".tmsg.user, .buildcard, .resendbar");
    var t = lk === "sub" || (inChat && web === "settings") ? L("Back", "Atrás") : inChat && web === "chat" ? L("My sites", "Mis sitios")
      : inChat && (real || busy) ? (busy ? L("Building", "Creando") : L("Chat", "Chat")) : "";
    if (left.innerHTML !== t) left.innerHTML = t;
    left.hidden = !t;
    right.hidden = !(inChat && web === "chat");
  }
  function openOld(name) { old(name).click(); }
  [].forEach.call(d.querySelectorAll("nav.tabs button[data-tab]"), function (b) {
    b.addEventListener("click", function () { var n = b.getAttribute("data-tab"); if (n === "talk") show("web"); else show("sub"); });
  });
  nav.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.getAttribute("data-lk");
    if (web === "settings") closeSheet();
    if (k === "web") { var again = body.getAttribute("data-lk") === "web"; if (again) web = "home"; openOld("talk"); } else show(k);
  });
  bar.addEventListener("click", function (e) {
    if (e.target.closest("#brand-home")) { e.preventDefault(); e.stopPropagation(); closeSheet(); web = "home"; openOld("talk"); }
  }, true);
  left.addEventListener("click", function () {
    if (body.getAttribute("data-lk") === "sub") return show("con");
    if (web === "settings") { closeSheet(); return; }
    show("web", web === "chat" ? "home" : "chat");
  });
  right.addEventListener("click", function () { body.classList.toggle("lk-more"); });
  function closeSheet() { if (!sheet.hidden) sheet.hidden = true; }
  $("tc-settings").addEventListener("click", function () { if (!sheet.hidden) { from = body.getAttribute("data-lk") === "web" ? "chat" : "con"; show("web", "settings"); } });
  new MutationObserver(function () {
    if (sheet.hidden && web === "settings") { web = from === "chat" ? "chat" : "home"; show(from === "chat" ? "web" : "con"); }
  }).observe(sheet, { attributes: true, attributeFilter: ["hidden"] });
  /* a sent message always lands in the chat */
  form.addEventListener("submit", function () { if (web === "home") show("web", "chat"); }, true);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && input.value.trim() && web === "home") show("web", "chat"); }, true);
  new MutationObserver(paint).observe(typing, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(paint).observe(chat, { attributes: true, attributeFilter: ["hidden"] });

  /* keyboard: keep the message box above it on iPhone */
  var vv = window.visualViewport;
  if (vv) {
    var full = 0;
    var size = function () {
      if (vv.scale > 1.05) return;
      full = Math.max(full, window.innerHeight);
      var typingNow = d.activeElement === input && full - vv.height > 140;
      body.classList.toggle("lk-kb", typingNow);
      if (typingNow) { d.documentElement.style.setProperty("--lkh", vv.height + "px"); window.scrollTo(0, 0); }
      else d.documentElement.style.removeProperty("--lkh");
      lay(x);
    };
    vv.addEventListener("resize", size); input.addEventListener("blur", function () { setTimeout(size, 60); });
    window.addEventListener("orientationchange", function () { full = 0; });
  }

  /* ---------- the stage: his newest builds, then every site in the Sites list that has a picture ---------- */
  var home = el("div"); home.id = "lk-home";
  home.innerHTML = '<div id="lk-st" tabindex="0" role="group"></div><div class="lk-cap"><h2 id="lk-n" aria-live="polite"></h2><p id="lk-p"></p><a class="lk-pill" id="lk-o" target="_blank" rel="noopener">' + L("Open this site", "Abrir este sitio") + "</a></div>";
  chat.insertBefore(home, chat.firstChild);
  var st = $("lk-st"), S = [], x = 0, goal = 0, raf = 0, cur = -1, mark = "";
  var PICS = "nivel verde-vivo desde-mi-casa ascend-auto-detailing joselyn-cleaning mypawsdesign mallie silvi-salon homenexa brillo-auto-studio la-braza-pizza vega-auto-repair navaja-barber-co dulce-hogar-bakery ola-soda".split(" ");
  var FIRST = ["la-braza-pizza", "ascend-auto-detailing", "dulce-hogar-bakery", "desde-mi-casa"];
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  var listed = [{ name: "Nivel", en: "Demo: remodeling", es: "Demo: remodelación", url: "https://sebasites.com/demos/nivel/", pic: "nivel" }];
  [].forEach.call(d.querySelectorAll('[data-screen="sites"] .sitecard'), function (c) {
    var h = c.querySelector("h3"), a = c.querySelector("a[href]"), k = h && slug(h.textContent), p = c.querySelector("p .en"), q = c.querySelector("p .es");
    if (a && PICS.indexOf(k) > 0) listed.push({ name: h.textContent.trim(), en: p ? p.textContent : "", es: q ? q.textContent : "", url: a.href, pic: k });
  });
  listed.push({ name: "Verde Vivo", en: "Demo: landscaping", es: "Demo: jardinería", url: "https://sebasites.com/demos/verde-vivo/", pic: "verde-vivo" });
  listed.sort(function (a, b) { var r = function (s) { var i = FIRST.indexOf(s.pic); return s.pic === "nivel" ? -1 : i < 0 ? 50 : i; }; return r(a) - r(b); });
  /* Dec 25: the newest sites the Animator built, the ones Seba loves, go first */
  listed = [
    { name: "Three Drop Plumber", en: "Built by the Animator: plumber", es: "Hecho por el Animator: plomero", url: "https://claude.ai/artifact/7JhE73VTkcpjrLYBtcGNzK", pic: "three-drop-plumber" },
    { name: "Midnight Tide", en: "Built by the Animator: boat trips", es: "Hecho por el Animator: paseos en bote", url: "https://claude.ai/artifact/1pyLDNaxj5NS7bnbTMm53f", pic: "midnight-tide" },
    { name: "Bahía Norte", en: "Built by the Animator: landscaping", es: "Hecho por el Animator: jardinería", url: "https://claude.ai/artifact/9t5hWMLogRsmMktoDvtCcM", pic: "bahia-norte" }
  ].concat(listed);
  function titleOf(html) {
    var m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html), t = m && m[1].trim();
    if (!t) { m = /<title[^>]*\bdata-en\s*=\s*"([^"]*)"/i.exec(html); t = m ? m[1] : ""; }
    var n = el("textarea"); n.innerHTML = t; t = n.value.split(/\s[|\u00b7\u2022\u2013\u2014-]\s/)[0].trim();
    return t.length > 34 ? t.slice(0, 33).replace(/\s+\S*$/, "") : t;
  }
  function builds() { /* read only */
    try {
      var all = JSON.parse(localStorage.getItem("animator_site_versions_v1") || "{}");
      return Object.keys(all).map(function (k) { var v = (all[k] && all[k].versions) || []; return v[v.length - 1]; })
        .filter(function (v) { return v && typeof v.html === "string"; }).sort(function (a, b) { return b.ts - a.ts; }).slice(0, 3)
        .map(function (v) { return { name: titleOf(v.html) || (es() ? "Tu sitio nuevo" : "Your new site"), en: "Built here, not published", es: "Hecho aquí, sin publicar", html: v.html, ts: v.ts }; });
    } catch (e) { return []; }
  }
  function loadStage() {
    var mine = builds(), m = mine.map(function (b) { return b.ts; }).join();
    if (S.length && m === mark) return;
    if (S.length) { x = goal = 0; }
    mark = m; S = mine.concat(listed); cur = -1; st.innerHTML = "";
    S.forEach(function (s) { s.el = el("div", "lk-ph"); st.appendChild(s.el); });
  }
  function fill(s, a) {
    if (s.pic) { if (a <= 3 && !s.el.firstChild) { var im = el("img"); im.alt = ""; im.draggable = false; im.src = "look/" + s.pic + ".webp"; s.el.appendChild(im); } return; }
    /* his own builds are live pages: only the one in front runs, the others wait as a plain cover (keeps iPhones smooth) */
    if (!s.el.firstChild) { s.el.classList.add("lk-own"); var c = el("b"); c.textContent = s.name; s.el.appendChild(c); }
    var f = s.el.querySelector("iframe");
    if (a < 0.02 && !f) s.el.appendChild(frame(s.html)); else if (a > 0.6 && f) f.remove();
    scale(s.el);
  }
  function frame(html) { var f = el("iframe"); f.setAttribute("sandbox", "allow-scripts"); f.setAttribute("tabindex", "-1"); f.setAttribute("aria-hidden", "true"); f.srcdoc = html; if (watch) setTimeout(function () { if (f.parentNode) watch.observe(f.parentNode); }, 0); return f; }
  var watch = window.ResizeObserver ? new ResizeObserver(function (l) { l.forEach(function (o) { scale(o.target); }); }) : null;
  function scale(box) { var f = box.querySelector("iframe"); if (f && box.clientWidth) f.style.transform = "scale(" + box.clientWidth / 390 + ")"; }
  function lay(v) {
    var n = S.length; if (!n || body.getAttribute("data-lk") !== "web" || web !== "home" || chat.hidden) return;
    S.forEach(function (s, i) {
      var k = ((i - v) % n + n) % n; if (k > n / 2) k -= n;
      var a = Math.abs(k), c = s.el.style;
      c.display = a > 2.6 ? "none" : "";
      fill(s, a); if (a > 2.6) return;
      c.transform = "translateX(calc(-50% + " + k * 62 + "%)) translateZ(" + -a * 170 + "px) rotateY(" + -k * 34 + "deg)";
      c.zIndex = 20 - Math.round(a * 5); c.opacity = a > 1.7 ? Math.max(0, 1 - (a - 1.7) * 1.4) : 1;
      c.filter = "brightness(" + (1 - Math.min(0.55, a * 0.4)) + ")";
    });
    var now = ((Math.round(v) % n) + n) % n;
    if (now !== cur) { cur = now; cap(); }
  }
  function cap() {
    var s = S[cur]; if (!s) return;
    $("lk-n").textContent = s.name; $("lk-p").innerHTML = ""; var a = el("span", "en"), b = el("span", "es"); a.textContent = s.en; b.textContent = s.es; $("lk-p").appendChild(a); $("lk-p").appendChild(b);
    var o = $("lk-o"); if (s.url) o.href = s.url; else o.href = "#";
  }
  $("lk-o").addEventListener("click", function (e) {
    var s = S[cur]; if (!s || s.url) return; e.preventDefault();
    $("tc-preview-title").textContent = s.name; $("tc-preview-frame").srcdoc = s.html; $("tc-preview").hidden = false;
  });
  function run() { x += (goal - x) * 0.16; if (Math.abs(goal - x) < 0.002) { x = goal; raf = 0; lay(x); return; } lay(x); raf = requestAnimationFrame(run); }
  function to(v) { goal = v; if (window.REDUCED) { x = v; lay(x); return; } if (!raf) raf = requestAnimationFrame(run); }
  var sx = null, x0 = 0;
  st.addEventListener("pointerdown", function (e) { sx = e.clientX; x0 = x; try { st.setPointerCapture(e.pointerId); } catch (z) {} });
  st.addEventListener("pointermove", function (e) { if (sx === null) return; cancelAnimationFrame(raf); raf = 0; x = goal = x0 - (e.clientX - sx) / 170; lay(x); });
  st.addEventListener("pointerup", function (e) {
    if (sx === null) return; var m = e.clientX - sx; sx = null;
    if (Math.abs(m) < 6) { var q = (e.clientX - innerWidth / 2) / (S[cur].el.offsetWidth || 1); if (q > 0.52) to(Math.round(x) + 1); else if (q < -0.52) to(Math.round(x) - 1); else { to(Math.round(x)); $("lk-o").click(); } }
    else to(Math.round(x - Math.sign(m) * Math.min(0.3, Math.abs(m) / 400)));
  });
  st.addEventListener("pointercancel", function () { sx = null; to(Math.round(x)); });
  st.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") to(Math.round(goal) + 1); if (e.key === "ArrowLeft") to(Math.round(goal) - 1); });
  window.addEventListener("resize", function () { lay(x); });

  /* ---------- the chat: a build draws itself, a finished one shows itself ---------- */
  var DRAW = "M8 12h30M70 12h20M8 20h84v52h-84zM8 72l30-26 20 16 14-11 20 18M8 84h60M8 92h42M8 104h80M8 110h74M8 116h50M8 128h38v12h-38zM52 128h38v12h-38zM8 150h84v26h-84z", drawn = 0;
  function dress() {
    [].forEach.call(msgs.querySelectorAll(".stepscard:not(.lk-with)"), function (c) {
      var n = c.querySelectorAll(".strow").length || 1, k = c.querySelectorAll(".st-done").length, stop = c.querySelector(".st-stop"), p = Math.min(1, (k + (k < n ? 0.5 : 0)) / n);
      c.classList.add("lk-with");
      var ph = el("div", "lk-phone", '<svg viewBox="0 0 100 185" aria-hidden="true"><path pathLength="1" d="' + DRAW + '"/></svg>' + (k < n && !stop ? "<i></i>" : ""));
      ph.style.setProperty("--d", k ? Math.min(drawn, p) : 0); c.insertBefore(ph, c.firstChild);
      requestAnimationFrame(function () { requestAnimationFrame(function () { ph.style.setProperty("--d", p); drawn = p; }); });
    });
    var cards = [].slice.call(msgs.querySelectorAll(".buildcard:not(.plancard)")), last = cards[cards.length - 1];
    cards.forEach(function (c) {
      var ph = c.querySelector(".lk-phone");
      if (c !== last) { if (ph) { ph.remove(); c.classList.remove("lk-with"); } return; } /* one live picture at a time keeps the phone fast */
      if (typeof c.lkHtml !== "function") return;
      var h = c.lkHtml();
      if (!ph) { ph = el("div", "lk-phone"); ph.setAttribute("role", "button"); ph.tabIndex = 0; ph.addEventListener("keydown", function (e) { if (e.key === "Enter") ph.click(); }); ph.setAttribute("aria-label", es() ? "Ver el sitio" : "Open the site");
        ph.addEventListener("click", function () { $("tc-preview-title").textContent = titleOf(c.lkHtml()); $("tc-preview-frame").srcdoc = c.lkHtml(); $("tc-preview").hidden = false; });
        c.insertBefore(ph, c.firstChild); c.classList.add("lk-with"); }
      if (ph.lk !== h) { ph.lk = h; ph.innerHTML = ""; ph.appendChild(frame(h)); }
    });
    [].forEach.call(msgs.querySelectorAll(".buildcard"), function (c) {
      if (c.querySelector(".lk-main")) return;
      var rows = c.querySelectorAll(".bc-row"), r = c.classList.contains("plancard") ? rows[0] : (rows[1] || rows[0]), b = r && r.querySelector(".pubbtn"); if (b) b.classList.add("lk-main");
    });
    fit(); paint();
  }
  function fit() { [].forEach.call(msgs.querySelectorAll(".lk-phone"), scale); }
  var wait = 0;
  new MutationObserver(function () { if (!wait) wait = requestAnimationFrame(function () { wait = 0; var low = msgs.scrollHeight - msgs.scrollTop - msgs.clientHeight < 340; dress(); if (low) msgs.scrollTop = msgs.scrollHeight; }); }).observe(msgs, { childList: true, subtree: true });

  /* ---------- connections ---------- */
  var con = el("section", "lk-page"); con.id = "lk-con";
  function row(k, a, b, c, e, val) { return "<" + (k ? 'button type="button" data-go="' + k + '"' : "div") + ' class="lk-row"><span>' + L(a, b) + "<small>" + L(c, e) + "</small></span>" + (val || "") + "</" + (k ? "button" : "div") + ">"; }
  con.innerHTML = '<h2 class="big">' + L("Connections", "Conexiones") + "</h2>" +
    row("", "Main brain", "Cerebro principal", "Thinks and builds", "Piensa y construye", '<em id="lk-s-main"></em>') +
    row("", "Your PC", "Tu computadora", "Backup brain when the main one is busy", "Cerebro de respaldo", '<em id="lk-s-pc"></em>') +
    row("", "Photos", "Fotos", "Finds real pictures for each site", "Busca fotos reales para cada sitio", '<em id="lk-s-ph"></em>') +
    row("settings", "Settings", "Ajustes", "Access code and connection test", "Código de acceso y prueba de conexión") +
    '<div class="lk-row"><span>' + L("Language", "Idioma") + '</span><span id="lk-lang"></span></div>' +
    "<h3>" + L("What he knows", "Lo que sabe") + "</h3>" +
    row("rules", "Your rules", "Tus reglas", "What he must always do", "Lo que siempre debe hacer", "<em>" + d.querySelectorAll('[data-screen="rules"] .rrow').length + "</em>") +
    row("motion", "Animations", "Animaciones", "Every move he knows", "Cada movimiento que conoce", "<em>" + d.querySelectorAll('[data-screen="motion"] .mcard').length + "</em>") +
    row("library", "Library", "Librería", "What is proven, and what you turned down", "Lo probado y lo que rechazaste") +
    "<h3>" + L("Your work", "Tu trabajo") + "</h3>" +
    row("sites", "All sites", "Todos los sitios", "The full list, by name", "La lista completa, por nombre", "<em>" + d.querySelectorAll('[data-screen="sites"] .sitecard').length + "</em>") +
    row("social", "Social clients", "Clientes de redes", "People you post for", "Personas para las que publicas") +
    row("jobs", "Job log", "Registro de trabajos", "What was done, newest first", "Lo que se hizo, lo más nuevo primero") +
    row("studio", "About the Animator", "Sobre el Animator", "What he does and how he works", "Qué hace y cómo trabaja");
  d.querySelector("main").appendChild(con);
  $("lk-lang").appendChild(bar.querySelector(".lang"));
  con.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]"); if (!b) return; var k = b.getAttribute("data-go");
    if (k !== "settings") return openOld(k);
    openOld("talk");
    if (chat.hidden) return; /* no code yet: the code page */
    from = "con"; if (sheet.hidden) $("tc-settings").click(); from = "con";
  });
  function say(id, cls, en, sp) { var e = $(id); e.className = cls; e.innerHTML = L(en, sp); }
  function status() { /* asks the door how it is; never a test call, so it costs nothing */
    var ids = ["lk-s-main", "lk-s-pc", "lk-s-ph"], u = localStorage.getItem("animator_gateway_url"), c = localStorage.getItem("animator_gateway_code");
    if (!u || !c) return ids.forEach(function (i) { say(i, "", "Add your code first", "Pon tu código primero"); });
    ids.forEach(function (i) { if (!$(i).innerHTML) say(i, "", "Checking", "Revisando"); });
    fetch(u.replace(/\/+$/, "") + "/status", { headers: { "X-Access-Code": c } }).then(function (r) {
      if (r.status === 401) { ids.forEach(function (i) { say(i, "bad", "Wrong code", "Código incorrecto"); }); return; }
      if (!r.ok) throw new Error("status");
      return r.json().then(function (s) {
        var rest = s.engines && ["gemini", "openrouter", "groq"].every(function (n) { var g = s.engines[n]; return !g || g.last !== "ok" && g.last !== "none"; });
        if (!(s.working > 0)) say("lk-s-main", "bad", "Not working", "No funciona"); else if (rest) say("lk-s-main", "", "Busy right now", "Ocupado ahora"); else say("lk-s-main", "ok", "Ready", "Listo");
        if (s.local === "on") say("lk-s-pc", "ok", "On", "Encendida"); else say("lk-s-pc", "", "Off", "Apagada");
        var p = s.keys && s.keys.pexels;
        if (p === "ok" || p === "set") say("lk-s-ph", "ok", "Photo search on", "Búsqueda de fotos activa"); else say("lk-s-ph", "", "Saved photos only", "Solo fotos guardadas");
      });
    }).catch(function () { ids.forEach(function (i) { say(i, "bad", "Can't reach him", "Sin conexión"); }); });
  }

  /* ---------- trading: the frame only. The trade display mounts inside #trade-root and replaces the empty note. ---------- */
  var tr = el("section", "lk-page"); tr.id = "lk-trade";
  tr.innerHTML = '<h2 class="big">' + L("Trading", "Trading") + '</h2><div id="trade-root"><svg class="lk-chart" viewBox="0 0 350 130" aria-hidden="true"><path d="M20 96V60M20 52v-10M14 52h12v34h-12zM70 100V40M64 58h12v28h-12zM120 90V34M114 44h12v30h-12zM170 104V56M164 66h12v26h-12zM220 84V30M214 40h12v30h-12zM270 74V20M264 28h12v32h-12zM320 80V36M314 46h12v22h-12z"/></svg><p class="lk-empty">' +
    L("No trades here yet. This tab is only for TJR's practice trades: what each one made or lost, mistakes and why. Your own Apex trades never go here.", "Aún no hay operaciones. Esta pestaña es solo para las operaciones de práctica de TJR: lo que ganó o perdió, los errores y por qué. Tus operaciones de Apex nunca van aquí.") + "</p></div>";
  d.querySelector("main").appendChild(tr);

  show("web", "home"); dress();
  if (msgs.querySelector(".resendbar") || typing.classList.contains("on")) show("web", "chat"); /* unfinished work comes first */
})();
