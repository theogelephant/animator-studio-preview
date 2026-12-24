/* Seba Sites MOVES KIT (Claude, Dec 23, 2026).
   The 3D and scroll moves from Seba's two example videos, as ready pieces the
   Animator picks, orders and fills. The engine writes words, photos, prices and
   colors in the normal site-json, plus look.moves: a short list of names. The
   list order is the page order. A missing list, a wrong name or a repeated kind
   is repaired here, from the trade and the business name, so no site can break.
   render(fill, opts) -> html. MOVES holds the names with one line each.
   Scenes: scenes/table.js (3D table), scenes/cut/*.webp (real cut-outs). */
(function (root) {
  var SCENE = "https://theogelephant.github.io/animator-studio-preview/staging/scenes/", VER = "2";
  var MOVES = {
    "table":           ["open",  "a 3D table seen from above: one dish or service per scroll, real pieces sliding in, the name falling across it as a shadow"],
    "noon-to-night":   ["light", "table light goes from noon to sunset to candles (dinner places, evening trades)"],
    "morning-to-gold": ["light", "table light goes from morning to golden sun (breakfast, bakeries, outdoor trades)"],
    "daylight":        ["light", "clean bright light all the way (health, cleaning, beauty)"],
    "candlelight":     ["light", "dark from the start, lit by candles (bars, fine dining)"],
    "burn":            ["story", "full screen photos that burn into the next one over glowing coals (fire, grill, welding)"],
    "wash":            ["story", "full screen photos that a wave of water uncovers (water, cleaning, pools, cars)"],
    "brush":           ["story", "full screen photos that a wide brush of the site color paints over (painters, beauty, everything else)"],
    "one-light":       ["story", "a dark wall and one hanging bulb: it swings from photo to photo and lights each one as the camera follows (electricians, remodeling, bars, night work)"],
    "fly-through":     ["story", "the camera flies between the photos hanging in a hall and into the last one (landscaping, roofing, tile, fitness, anything with several good photos)"],
    "unveil":          ["story", "a loose real cloth hangs over each photo and is pulled off it (painters, remodeling, car detailing, furniture, salons)"],
    "sparks":          ["menu",  "price list where a line of sparks runs under the row you touch and a tap adds it to the request"],
    "tilt-cards":      ["menu",  "price cards that lean in 3D as they pass, a tap adds them"],
    "notes":           ["steps", "the steps as paper notes hanging on a rail that swing when you scroll"],
    "stack":           ["steps", "the steps as sheets that slide onto a pile"],
    "clock":           ["ask",   "a clock you turn to pick a time; it writes the text message for the customer"],
    "glow-name":       ["end",   "the business name glowing at the bottom, lit by the finger or mouse"]
  };
  /* what each trade gets when the engine does not choose. Two options where it matters; the name decides. */
  var FIT = {
    restaurant: { light: ["noon-to-night", "candlelight", "noon-to-night"], story: ["burn", "one-light", "burn"], menu: ["sparks", "sparks", "tilt-cards"] },
    bakery: { light: ["morning-to-gold"], story: ["brush", "unveil"], menu: ["tilt-cards", "sparks"] },
    water: { light: ["daylight", "morning-to-gold"], story: ["wash", "wash", "unveil"], menu: ["tilt-cards", "sparks"] },
    other: { light: ["morning-to-gold", "daylight", "noon-to-night"], story: ["unveil", "fly-through", "brush", "one-light"], menu: ["tilt-cards", "sparks"] }
  };
  /* these three run in real space (scenes/table.js, story) and can take a fourth photo */
  var SPACE = { "one-light": 4, "fly-through": 4, "unveil": 3 };
  var WATER = /wash|clean|pool|detail|plumb|presi|limpi/;
  /* real cut-outs and the words that call them, English and Spanish */
  var CUTS = [
    ["slate", /rib ?eye|tomahawk|t-?bone|porterhouse|new york|ny strip|strip steak|parrillada|picanha|punta|prime|costill/],
    ["steak", /steak|sirloin|filet|mignon|tenderloin|skirt|churrasco|bistec|bife|lomo|solomillo|arrachera|entra[nñ]a|carne asada|beef|res\b|vaca frita/],
    ["burger", /burger|hamburg|sandwich|s[aá]ndwich|melt|panini|cubano/], ["tacos", /taco|burrito|al pastor|birria|quesadilla|fajita/],
    ["pizza", /pizza|margherita|margarita|focaccia|calzone/], ["penne", /pasta|penne|spaghetti|rigatoni|alfredo|lasag|noodle|fideo|ziti|linguin|mac and/],
    ["salmon", /salmon|salm[oó]n|tuna|at[uú]n|trout|trucha/], ["fishveg", /fish|pescado|snapper|pargo|mahi|dorado|grouper|mero|seafood|marisco|catch|branzino/],
    ["chicken", /chicken|pollo|rice|arroz|biryani|family|familiar/], ["salad", /salad|ensalada|avocado|aguacate|guacamole|poke|caesar|c[eé]sar|bowl|greens/],
    ["cake", /cheesecake|cake|tart|pie\b|dessert|postre|torta de|flan|quesillo|brownie|chocolate/], ["cakes", /cake|tres leches|dessert|postre|torta de|slice|pastel|bizcocho/],
    ["board", /brunch|board|tabla|vegetable|vegetal|mushroom|champi|platter|side|combo/]
  ];
  var WITH = { steak: ["rosemary2", "garlic", "salsa"], slate: ["fork", "pepper", "rosemary"], burger: ["tomato", "sauce", "parsley"], tacos: ["lime2", "chili", "salsa"], pizza: ["parsley", "tomato", "garlic"], penne: ["parsley", "garlic", "tomato"], salmon: ["lime", "sauce", "rosemary"], fishveg: ["lime2", "fork", "parsley"], chicken: ["chili", "lime", "pepper"], salad: ["tomato", "lime2", "fork"], cake: ["fork"], cakes: ["knife"], board: ["knife", "tomato", "rosemary"] };
  var FONTS = [
    { d: "Bricolage Grotesque", dw: "600;700;800", b: "Instrument Sans", bw: "400;600", w: 700, ls: "-.035em", big: 800 },
    { d: "Young Serif", dw: "400", b: "Hanken Grotesk", bw: "400;600;700", w: 400, ls: "-.02em", big: 400 },
    { d: "Familjen Grotesk", dw: "500;600;700", b: "Familjen Grotesk", bw: "400;500;700", w: 600, ls: "-.04em", big: 700 },
    { d: "Bitter", dw: "600;700;800", b: "Karla", bw: "400;600;700", w: 700, ls: "-.03em", big: 800 }
  ];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pair(p) { if (typeof p === "string") p = { en: p, es: p }; p = p || {}; return { en: String(p.en || p.es || ""), es: String(p.es || p.en || "") }; }
  var LANG = "en";
  function bi(p, tag, cls) { p = pair(p); tag = tag || "span"; var c = cls ? ' class="' + cls + '"' : ""; if (p.en === p.es) return "<" + tag + c + ">" + esc(p.en) + "</" + tag + ">"; return "<" + tag + c + ' data-en="' + esc(p.en) + '" data-es="' + esc(p.es) + '">' + esc(p[LANG]) + "</" + tag + ">"; }
  function t(en, es) { return { en: en, es: es }; }
  function src(ph) { var u = ph && (ph.url || ""); return /^(https:|data:image)/.test(u) ? u : ""; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 13; return h >>> 0; }
  function hx(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function mixc(a, b, k) { a = hx(a); b = hx(b); return "#" + a.map(function (v, i) { return ("0" + Math.round(v + (b[i] - v) * k).toString(16)).slice(-2); }).join(""); }
  function lum(h) { var f = function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }, c = hx(h); return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); }
  function con(a, b) { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  function toward(c, bg, to, min) { for (var i = 0; i < 20 && con(c, bg) < min; i++) c = mixc(c, to, .12); return c; }

  function plan(fill) {
    var L = fill.look || {}, B = fill.business || {}, tr = String(B.trade || "").toLowerCase(), h = hash(String(B.name || "") + "|" + tr);
    var fit = FIT[tr] || (/food|taco|pizza|steak|grill|cafe|bar\b|restaur/.test(tr) ? FIT.restaurant : /baker|cake|panad/.test(tr) ? FIT.bakery : WATER.test(tr) ? FIT.water : FIT.other);
    var got = {}, order = [];
    var alias = { "noon to night": "noon-to-night", "night": "candlelight", "candles": "candlelight", "water": "wash", "paint": "brush", "ember": "burn", "embers": "burn", "fire": "burn", "spark-menu": "sparks", "cards": "tilt-cards", "clock-booking": "clock", "hanging-notes": "notes", "light": "one-light", "bulb": "one-light", "onelight": "one-light", "fly": "fly-through", "flythrough": "fly-through", "cloth": "unveil", "drop-cloth": "unveil" };
    (Array.isArray(L.moves) ? L.moves : String(L.moves || "").split(/[,;]+/)).forEach(function (m) { m = String(m || "").toLowerCase().trim().replace(/_/g, "-"); m = alias[m] || m.replace(/\s+/g, "-"); var k = MOVES[m] && MOVES[m][0]; if (!k || got[k]) return; got[k] = m; if (k !== "light" && k !== "open" && k !== "end") order.push(k); });
    var pick = function (a, s) { return a[(h >>> s) % a.length]; };
    if (!got.light) got.light = pick(fit.light, 3); if (!got.story) got.story = pick(fit.story, 5); if (!got.menu) got.menu = pick(fit.menu, 7); if (!got.steps) got.steps = pick(["notes", "stack"], 9);
    got.open = "table"; got.ask = "clock"; got.end = "glow-name";
    [["story", "menu", "steps", "ask"], ["menu", "story", "steps", "ask"], ["story", "steps", "menu", "ask"]][(h >>> 11) % 3].forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    order = order.filter(function (k) { return k !== "ask"; }).concat("ask");
    return { got: got, order: order, h: h, flip: !!(h >>> 13 & 1), names: ["table", got.light].concat(order.map(function (k) { return got[k]; }), "glow-name") };
  }
  CUTS.forEach(function (c) { c[1] = new RegExp("(^|[^a-z\\u00e0-\\u00ff])(?:" + c[1].source + ")"); }); /* whole words: "tres leches" is not "res" */
  var SWEET = [["cakes", /tres leches|pound cake|bizcocho|budin|bud[ií]n/], ["cake", /cheesecake|spice|especias|slice|porci[oó]n|tart\b/]];
  function matchCuts(services, food, names) {
    var CU = food === "bakery" ? SWEET : CUTS;
    var used = {}; return services.map(function (s) {
      if (!food) return ""; var a = pair(s.name), n = (a.en + " " + a.es).toLowerCase(), x = pair(s.text), full = n + " " + (x.en + " " + x.es).toLowerCase(), hit = "";
      (names || food === "bakery" ? [n] : [n, full]).forEach(function (q) { if (hit) return; for (var i = 0; i < CU.length; i++) if (!used[CU[i][0]] && CU[i][1].test(q)) { hit = CU[i][0]; break; } }); if (hit) used[hit] = 1; return hit;
    });
  }

  function render(fill, opts) {
    opts = opts || {}; var F = fill || {}, B = F.business || {}, H = F.hero || {}, L = F.look || {}, C = F.contact || {}, X = plan(F), G = X.got, h = X.h;
    var name = String(B.name || "Your business"), phone = String(B.phone || ""), tel = phone.replace(/[^\d+]/g, ""), lang = LANG = F.lang_default === "es" ? "es" : "en", tr = String(B.trade || "").toLowerCase();
    var food = /baker|panad|cake|pastel/.test(tr) ? "bakery" : /restaurant|food|taco|pizza|steak|grill|cafe|bar\b/.test(tr) ? "table" : "", tab = food === "table", base = opts.sceneBase || SCENE;
    var acc = /^#[0-9a-f]{6}$/i.test(L.accent || "") ? L.accent.toLowerCase() : food ? "#e0752f" : "#d9785b";
    var dark = L.theme === "charcoal" || G.light === "candlelight", night = G.light === "noon-to-night" || G.light === "candlelight";
    var tint = dark ? mixc(["#6b6058", "#5c6063", "#6a5a50"][h % 3], acc, .06) : mixc(["#ece5d9", "#e8e6df", "#efe3d6", "#e4e5e0"][h % 4], acc, .07);
    var ink = mixc("#1a1513", acc, .06), paper = mixc("#f6f1e8", acc, .05), deep = mixc("#130f0e", acc, .07);
    var pal = { acc: acc, on: con(acc, "#ffffff") >= 4.5 ? "#ffffff" : con(acc, ink) >= 4.5 ? ink : (lum(acc) > .3 ? "#000000" : "#ffffff"), ink: ink, paper: paper, deep: deep, lit: toward(acc, deep, "#ffffff", 5.2), dim: toward(acc, paper, "#000000", 4.8) };
    var K = FONTS[({ editorial: 1, classic: 3, warm: 1, modern: 0 })[L.fonts] !== undefined ? ({ editorial: 1, classic: 3, warm: 1, modern: 0 })[L.fonts] + ((h >>> 17) % 2 && L.fonts === "modern" ? 2 : 0) : (h >>> 15) % 4];
    var used = {}, uniq = function (ph) { var u = src(ph); if (!u || used[u]) return null; used[u] = 1; return ph; };
    var sv = (F.services || []).slice(0, 5), cuts = matchCuts(sv, food);
    /* dishes with a real cut-out lie on the table; the rest lie there as a printed photo */
    var items = sv.map(function (s, i) { return cuts[i] ? { cut: cuts[i], props: WITH[cuts[i]] } : { ph: uniq(s.photo) }; });
    var keep = sv.map(function (s, i) { return { s: s, it: items[i] }; }).filter(function (x) { return x.it.cut || x.it.ph; });
    var hero0 = null; if (!keep.length) { hero0 = uniq(H.photo); if (hero0) keep = [{ s: null, it: { ph: hero0 } }]; }
    /* the first screen opens on a real cut-out when there is one */
    var ci = keep.findIndex(function (x) { return x.it.cut; }); if (ci > 0) keep.unshift(keep.splice(ci, 1)[0]);
    var stops = []; keep.forEach(function (x, i) { var o = x.it.cut ? { cut: x.it.cut, props: x.it.props } : { photo: src(x.it.ph), props: tab ? ["fork", "parsley"].slice(0, 1 + i % 2) : [] }; stops.push(o); if (!i && x.s) stops.push({ same: 1 }); });
    var st = F.story || {}, pool = [st.after, st.photo, H.photo].concat(F.gallery || [], sv.map(function (s) { return s.photo; })).map(uniq).filter(Boolean).slice(0, SPACE[G.story] || 3);
    var beats = (st.beats || []).map(function (b) { return b && (b.title || b.text) ? b.title || b.text : b; }).filter(function (b) { return pair(b).en; });
    var prices = (F.prices || []).slice(0, 8), proc = (F.process || []).slice(0, 4), book = tab ? t("Book a table", "Reservar mesa") : food ? t("Order", "Encargar") : t("Get a price", "Pedir precio");
    var words = [], o = [];
    o.push('<!DOCTYPE html><html lang="' + lang + '" data-page-lang="' + lang + '" data-moves="' + X.names.join(" ") + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">');
    o.push('<title data-en="' + esc(name + " · " + pair(H.kicker).en) + '" data-es="' + esc(name + " · " + pair(H.kicker).es) + '">' + esc(name + " · " + pair(H.kicker)[lang]) + '</title><meta name="description" content="' + esc(pair(H.sub)[lang]) + '"><meta name="robots" content="noindex"><meta name="theme-color" content="' + tint + '">');
    o.push(opts.fontCss ? "<style>" + opts.fontCss + "</style>" : '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=' + K.d.replace(/ /g, "+") + ":wght@" + K.dw + (K.b !== K.d ? "&family=" + K.b.replace(/ /g, "+") + ":wght@" + K.bw : "") + '&display=swap" rel="stylesheet">');
    o.push("<style>" + css(pal, K, tint, dark, X) + "</style></head><body>");
    if (F.sample) o.push('<div class="strip">' + bi(t("Sample design by Seba Sites", "Diseño de muestra por Seba Sites")) + "</div>");
    o.push('<header class="hd" id="top"><a class="brand' + (name.length > 14 ? " long" : "") + '" href="#top" translate="no">' + esc(name) + '</a><div class="hr"><div class="lg" role="group" aria-label="Language"><button data-set-lang="en" aria-pressed="' + (lang === "en") + '">EN</button><button data-set-lang="es" aria-pressed="' + (lang === "es") + '">ES</button></div><a class="bk" href="#contact">' + bi(book) + '<b data-count hidden>0</b></a></div></header>');
    /* 1. the table */
    var still = keep[0] && (keep[0].it.cut ? base + "cut/" + keep[0].it.cut + ".webp?v=" + VER : src(keep[0].it.ph)), a0 = keep[0] && keep[0].s ? pair(keep[0].s.name) : pair(H.photo && H.photo.alt);
    var add = function (nm, pr) { nm = pair(nm); return '<button class="add" type="button" data-add data-n-en="' + esc(nm.en) + '" data-n-es="' + esc(nm.es) + '" aria-pressed="false"><span class="a">' + bi(tab ? t("Add to my table", "Agregar a mi mesa") : food ? t("Add to my order", "Agregar a mi pedido") : t("Add to my request", "Agregar a mi pedido")) + '</span><span class="b">' + bi(t("Added", "Agregado")) + "</span></button>"; };
    o.push('<section class="tb' + (X.flip ? " flip" : "") + '" id="services" style="--n:' + Math.max(1, stops.length) + '"><div class="stage"><div class="gl" data-table>' + (still ? '<img class="still" src="' + esc(still) + '" alt="' + esc(a0[lang]) + '" data-en-alt="' + esc(a0.en) + '" data-es-alt="' + esc(a0.es) + '" fetchpriority="high">' : "") + '</div><p class="ghost" aria-hidden="true" translate="no">' + esc(name) + "</p>");
    o.push('<div class="tx on"><p class="kick">' + bi(H.kicker) + "</p><h1>" + bi(H.headline) + '</h1><p class="sub">' + bi(H.sub) + '</p>' + (tel ? '<a class="btn" href="tel:' + tel + '">' + bi(t("Call " + phone, "Llama al " + phone)) + "</a>" : "") + "</div>");
    keep.forEach(function (x) { if (!x.s) return; o.push('<div class="tx dish"><h2>' + bi(x.s.name) + "</h2>" + bi(x.s.text, "p", "sub") + '<div class="row">' + (x.s.price ? '<b class="p">' + esc(x.s.price) + "</b>" : "") + add(x.s.name) + "</div></div>"); });
    o.push('<div class="dots" aria-hidden="true">' + stops.map(function () { return "<i></i>"; }).join("") + "</div></div></section>");
    /* 2. the rest, in the order the Animator chose */
    var part = {
      story: function () {
        if (!pool.length) return; var tt = [st.title || H.headline].concat(beats).slice(0, Math.max(pool.length + 0, 2)); while (tt.length > 4) tt.pop();
        o.push('<section class="rv ' + G.story + '" id="story" style="--n:' + (SPACE[G.story] ? Math.max(tt.length, pool.length) + .5 : tt.length) + '"><div class="stage">' + (SPACE[G.story] ? '<div class="sp" data-space aria-hidden="true"></div>' : '<canvas data-rv aria-hidden="true"></canvas>') + '<div class="pf">' + pool.map(function (p) { var a = pair(p.alt); return '<img src="' + esc(src(p)) + '" alt="' + esc(a[lang]) + '" data-en-alt="' + esc(a.en) + '" data-es-alt="' + esc(a.es) + '" crossorigin="anonymous" decoding="async">'; }).join("") + "</div>");
        tt.forEach(function (b, i) { o.push('<div class="tx' + (i ? "" : " on") + '">' + bi(b, i ? "p" : "h2", "big") + "</div>"); }); o.push("</div></section>");
      },
      menu: function () {
        if (!prices.length) return; var ex = F.sample ? '<p class="fine">' + bi(t("Example prices for a sample design.", "Precios de ejemplo para un diseño de muestra.")) + "</p>" : "";
        var pc = matchCuts(prices, food, 1), list = prices.map(function (p, i) { var u = pair(p.unit), nm = pair(p.name); return '<li><button type="button" data-add data-n-en="' + esc(nm.en) + '" data-n-es="' + esc(nm.es) + '" aria-pressed="false"' + (pc[i] ? ' data-cut="' + pc[i] + '"' : "") + "><span><strong>" + bi(p.name) + "</strong>" + (pair(p.note).en ? bi(p.note, "small") : "") + '</span><span class="pr">' + (p.from !== false && !food ? bi(t("From", "Desde"), "small") + " " : "") + "<b>" + esc(p.price) + "</b>" + (u.en ? " " + bi(u, "small") : "") + '</span><i class="pl" aria-hidden="true"></i></button></li>'; }).join("");
        o.push('<section class="mn ' + G.menu + '" id="prices"><div class="glow" aria-hidden="true"></div><div class="mh"><h2>' + bi(food ? t("The menu", "El menú") : t("Prices", "Precios")) + "</h2><p>" + bi(tab ? t("Tap a dish to add it to your table.", "Toca un plato para agregarlo a tu mesa.") : food ? t("Tap one to add it to your order.", "Toca uno para agregarlo a tu pedido.") : t("Tap one to add it to your request.", "Toca uno para agregarlo a tu pedido.")) + "</p>" + ex + "</div><ul>" + list + "</ul>" + (G.menu === "sparks" && food ? '<div class="plate" aria-hidden="true"></div>' : "") + (G.menu === "sparks" ? '<canvas data-sparks aria-hidden="true"></canvas>' : "") + "</section>");
      },
      steps: function () {
        if (!proc.length) return; var hr = G.steps === "notes" && B.hours ? '<li class="hrs"><h3>' + bi(t("Hours", "Horario")) + "</h3>" + bi(B.hours, "p") + "</li>" : "";
        o.push('<section class="st ' + G.steps + '" id="process"><h2>' + bi(tab ? t("How your visit goes", "Cómo es tu visita") : t("How it works", "Cómo funciona")) + '</h2><div class="rail"><ol>' + proc.map(function (p) { return "<li><h3>" + bi(p.title) + "</h3>" + bi(p.text, "p") + "</li>"; }).join("") + hr + "</ol></div></section>");
      },
      ask: function () {
        o.push('<section class="ask" id="contact"><div class="dc"><h2>' + bi(C.title || t("Pick a time", "Escoge una hora")) + '</h2><div class="dial" data-dial role="slider" tabindex="0" aria-label="' + (lang === "es" ? "Hora" : "Time") + '" aria-valuemin="0" aria-valuemax="24" aria-valuenow="0"><svg viewBox="0 0 320 320" aria-hidden="true"><g class="tk"></g><g class="hand"><line x1="160" y1="160" x2="160" y2="46"/><circle cx="160" cy="46" r="15"/></g></svg><output data-time></output></div></div>');
        o.push('<div class="form"><div class="chips" data-days role="group" aria-label="' + (lang === "es" ? "Día" : "Day") + '"></div>' + (tab ? '<div class="chips" data-ppl role="group" aria-label="' + (lang === "es" ? "Personas" : "Guests") + '"></div>' : "") + '<p class="msg" data-msg aria-live="polite"></p><div class="two">' + (tel ? '<a class="btn" data-sms href="sms:' + tel + '">' + bi(t("Send as a text", "Mandar por texto")) + '</a><a class="btn ln" href="tel:' + tel + '">' + bi(t("Call " + phone, "Llama al " + phone)) + "</a>" : "") + "</div><dl>" + (B.hours ? "<div><dt>" + bi(t("Hours", "Horario")) + "</dt><dd>" + bi(B.hours) + "</dd></div>" : "") + (B.area ? "<div><dt>" + bi(food ? t("Address and area", "Dirección y zona") : t("Service area", "Zona de servicio")) + "</dt><dd>" + bi(B.area) + "</dd></div>" : B.city ? "<div><dt>" + bi(food ? t("Address and area", "Dirección y zona") : t("Service area", "Zona de servicio")) + "</dt><dd>" + esc(B.city) + "</dd></div>" : "") + (B.email ? '<div><dt>' + bi({ en: "Email", es: "Correo" }) + '</dt><dd><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a></dd></div>" : "") + "</dl></div></section>");
      }
    };
    X.order.forEach(function (k) { part[k](); });
    var big = name.toUpperCase(), wl = Math.max.apply(null, big.split(/\s+/).map(function (w) { return w.length; }));
    o.push('<footer class="ft"><p class="gn" style="--l:' + Math.max(4, wl) + '" translate="no">' + big.split(/\s+/).map(esc).join("<br>") + "</p>" + (F.sample ? "<p>" + bi(t("Sample design. " + name + " is an example business used to show this design.", "Diseño de muestra. " + name + " es un negocio de ejemplo usado para mostrar este diseño.")) + "</p>" : "") +
      '<details id="privacy"><summary>' + bi(t("Privacy", "Privacidad")) + "</summary><p>" + bi(t("This site has no tracking and sells nothing about you. If you call or text " + name + ", they only receive what you choose to send.", "Este sitio no rastrea ni vende nada sobre ti. Si llamas o escribes a " + name + ", solo reciben lo que tú decides enviar.")) + "</p></details>" +
      '<details id="terms"><summary>' + bi(t("Terms", "Términos")) + "</summary><p>" + bi(t("Prices, times and availability are confirmed by " + name + ". Sending a text is a request, not a confirmed booking. Photos show real work or licensed stock.", "Los precios, horarios y la disponibilidad los confirma " + name + ". Mandar un texto es una solicitud, no una reserva confirmada. Las fotos muestran trabajo real o fotos de archivo con licencia.")) + "</p></details>" +
      '<p class="by"><a href="#privacy">' + bi(t("Privacy", "Privacidad")) + '</a> <a href="#terms">' + bi(t("Terms", "Términos")) + "</a></p><p>" + bi(t("Website by", "Sitio web por")) + ' <a href="https://sebasites.com">Seba Sites</a></p></footer>');
    if (tel) o.push('<nav class="bar" aria-label="' + (lang === "es" ? "Contacto" : "Contact") + '"><a href="tel:' + tel + '">' + bi(t("Call now", "Llamar ahora")) + '</a><a href="#contact">' + bi(book) + "</a></nav>");
    var cfg = { base: base, v: VER, items: stops, word: name, wordFont: K.big + " {s}px '" + K.d + "', sans-serif", surface: dark || h % 5 === 0 ? "stone" : "plaster", tint: tint, arc: G.light === "candlelight" ? "night" : G.light, flip: X.flip, seed: name, food: tab, shop: food === "bakery", tel: tel, style: G.story, acc: pal.lit, raw: acc, deep: deep, dark: dark };
    o.push("<script>(" + run.toString() + ")(" + JSON.stringify(cfg).replace(/</g, "\\u003c") + ");</" + "script>" + (opts.sceneInline ? "<script>" + opts.sceneInline + "</" + "script><script>KitTable()</" + "script>" : '<script src="' + esc(base + "table.js?v=" + VER) + '" async onload="KitTable()"></' + "script>") + "</body></html>");
    return o.join("");
  }

  function css(p, K, tint, dark, X) {
    return ":root{--acc:" + p.acc + ";--on:" + p.on + ";--ink:" + p.ink + ";--paper:" + p.paper + ";--deep:" + p.deep + ";--lit:" + p.lit + ";--dim:" + p.dim + ";--tint:" + tint + ";--disp:'" + K.d + "',system-ui,sans-serif;--body:'" + K.b + "',system-ui,sans-serif}" + [
      "*{box-sizing:border-box}html{background:var(--deep);-webkit-text-size-adjust:100%;scroll-behavior:smooth}body{margin:0;color:var(--ink);font:17px/1.5 var(--body);overflow-x:clip}h1,h2,h3,p,ul,ol,dl,dd{margin:0;padding:0}ul,ol{list-style:none}a{color:inherit}button{font:inherit;color:inherit}",
      "h1,h2,.big,.gn,.brand{font-family:var(--disp);font-weight:" + K.w + ";letter-spacing:" + K.ls + ";line-height:1.02;text-wrap:balance}h3{font:600 20px/1.2 var(--body)}h2{font-size:clamp(38px,6vw,76px)}",
      "a:focus-visible,button:focus-visible,summary:focus-visible,.dial:focus-visible{outline:3px solid var(--acc);outline-offset:3px}",
      ".strip{background:var(--deep);color:var(--paper);text-align:center;font:600 13px/1 var(--body);padding:calc(9px + env(safe-area-inset-top)) 16px 9px}",
      ".hd{position:sticky;top:0;z-index:30;height:60px;margin-bottom:-60px;padding:0 14px 0 18px;display:flex;align-items:center;justify-content:space-between;color:var(--ink);transition:color .5s}.lt .hd{color:var(--paper)}.brand{font-size:23px;text-decoration:none}.hd:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(var(--tint) 30%,transparent);opacity:.94;pointer-events:none;transition:opacity .4s}.lt .hd:before{background:linear-gradient(var(--deep) 30%,transparent)}.im .hd:before{opacity:0}.hd .brand{transition:opacity .4s}.s3.at0 .hd .brand{opacity:0}.hd .long{font-size:17px;max-width:44vw}.hr{display:flex;gap:8px;align-items:center}",
      ".lg{display:flex}.lg button{border:0;background:none;min-width:38px;height:44px;font-weight:600;font-size:14px;opacity:.72;cursor:pointer}.lg button[aria-pressed=true]{opacity:1;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}",
      ".bk{display:none;background:var(--acc);color:var(--on);text-decoration:none;font-weight:600;font-size:15px;border-radius:99px;padding:11px 18px}.bk b,.bar b{margin-left:8px;background:var(--on);color:var(--acc);border-radius:99px;padding:1px 8px}",
      ".btn,.add{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:99px;border:0;background:var(--acc);color:var(--on);font-weight:600;font-size:17px;text-decoration:none;cursor:pointer;transition:transform .2s}.btn:active,.add:active{transform:scale(.96)}.ln{background:none;box-shadow:inset 0 0 0 1.5px currentColor;color:inherit}",
      ".add .b{display:none}[data-add][aria-pressed=true] .a{display:none}[data-add][aria-pressed=true] .b{display:inline}.add[aria-pressed=true]{background:var(--ink);color:var(--paper)}.lt .add[aria-pressed=true]{background:var(--paper);color:var(--ink)}",
      /* table */
      ".tb{position:relative;background:var(--tint)}.tb .stage{overflow:hidden;position:relative;min-height:100svh}.s3 .tb{height:calc(var(--n)*64svh + 60svh)}.s3 .tb .stage{position:sticky;top:0;height:100svh}.gl{position:absolute;inset:0}.gl canvas{position:absolute;inset:0;width:100%!important;height:100%!important;opacity:0;transition:opacity .5s}.gl.go canvas{opacity:1}.still{position:absolute;left:50%;top:12svh;width:min(86vw,46svh);transform:translateX(-50%);filter:drop-shadow(0 18px 22px rgba(30,15,5,.4))}",
      ".ghost{display:none}.tb .tx{color:var(--ink);transition:opacity .35s,transform .6s cubic-bezier(.2,.8,.2,1),color .5s,visibility 0s .4s}.lt .tb .tx{color:#fff8ef}.tx.on{transition-delay:.12s,.12s,0s,0s}",
      ".s3 .tb .tx,.rv .tx{position:absolute;left:20px;right:20px;bottom:calc(96px + env(safe-area-inset-bottom));opacity:0;visibility:hidden;transform:translateY(26px)}.s3 .tb .tx.on,.rv .tx.on{opacity:1;visibility:visible;transform:none}.s3 .tb .up,.rv .up{transform:translateY(-26px)}html:not(.s3) .tb .tx{position:relative;padding:58svh 20px 24px}html:not(.s3) .tb .dish{padding:20px}",
      ".tb h1{font-size:clamp(38px,11vw,48px)}.dish h2{font-size:clamp(36px,10vw,46px)}.kick{font-weight:600;font-size:16px;margin-bottom:8px}.sub{font-size:18px;margin-top:10px;max-width:34ch;text-wrap:pretty}.tx .btn,.row{margin-top:16px}.row{display:flex;align-items:center;gap:18px}.p{font:600 30px/1 var(--disp)}",
      ".dots{position:absolute;right:12px;top:50%;display:grid;gap:8px;transform:translateY(-50%)}.dots i{width:6px;height:6px;border-radius:9px;background:var(--ink);opacity:.35;transition:.4s}.lt .dots i{background:#fff}.dots i.on{height:20px;opacity:1}html:not(.s3) .dots{display:none}",
      /* photos that burn, wash or brush into each other */
      ".rv{position:relative;background:var(--deep);color:#fff8ef;height:calc(var(--n)*58svh + 60svh)}.rv .stage{position:sticky;top:0;height:100svh;overflow:hidden}.rv canvas{position:absolute;inset:0;width:100%;height:100%}.rv .big{font-size:clamp(34px,9.4vw,46px);text-shadow:0 2px 24px rgba(0,0,0,.55)}.rv .tx{transition:opacity .35s,transform .6s cubic-bezier(.2,.8,.2,1),visibility 0s .4s}",
      ".pf{position:absolute;inset:76px 20px 34svh}.pf img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.rv canvas{z-index:1}.rv .tx{z-index:2}.nogl canvas{display:none}.sp{position:absolute;inset:0;z-index:1;opacity:0;transition:opacity .6s}.sp.go{opacity:1}.sp canvas{width:100%!important;height:100%!important}.sp:after{content:'';z-index:2;position:absolute;inset:auto 0 0;height:46svh;opacity:var(--sc,1);background:linear-gradient(transparent,color-mix(in srgb,var(--deep) 82%,transparent) 62%);pointer-events:none}.sp:before{content:'';z-index:2;position:absolute;inset:0 0 auto;height:130px;background:linear-gradient(color-mix(in srgb,var(--deep) 72%,transparent),transparent);pointer-events:none}.pf{z-index:0}.sl .pf img.on{z-index:1;animation:pfin .5s both}@keyframes pfin{from{opacity:0}}",
      /* menu */
      ".mn{position:relative;background:var(--deep);color:#f8efe4;padding:92px 20px 80px;overflow:clip}.mh p{margin-top:10px;font-size:17px}.fine{opacity:.75}.mn ul{margin-top:26px;position:relative}.mn button{width:100%;min-height:68px;display:flex;align-items:center;justify-content:space-between;gap:14px;text-align:left;background:none;border:0;cursor:pointer;position:relative}.mn strong{font-weight:600;font-size:20px;display:block;line-height:1.2}.mn small{font-size:15px;opacity:.78}.pr{margin-left:auto;text-align:right;white-space:nowrap}.pr b{font-weight:600;font-size:20px;font-variant-numeric:tabular-nums}",
      ".pl{flex:none;width:28px;height:28px;border-radius:99px;box-shadow:inset 0 0 0 1.5px currentColor;position:relative;transition:.3s}.pl:before,.pl:after{content:'';position:absolute;left:8px;right:8px;top:13px;height:2px;background:currentColor;transition:.3s}.pl:after{transform:rotate(90deg)}[aria-pressed=true] .pl{background:var(--acc);box-shadow:none;color:var(--on)}[aria-pressed=true] .pl:before{transform:translate(-3px,1px) rotate(45deg) scaleX(.6)}[aria-pressed=true] .pl:after{transform:translate(2px,0) rotate(-52deg)}",
      ".glow{position:absolute;inset:0;opacity:.9;background:radial-gradient(circle 300px at var(--mx,70%) var(--my,240px),color-mix(in srgb,var(--acc) 46%,transparent),transparent)}.sparks li button{padding:8px 0}.sparks li:not(:last-child) button:after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;opacity:.16}.mn>canvas{position:absolute;inset:0;pointer-events:none}.sparks strong{transition:transform .35s}.sparks .hot strong{transform:translateX(8px)}.sparks .hot{color:#fff}",
      ".plate{position:absolute;top:150px;right:0;z-index:2;pointer-events:none}.plate img{position:absolute;right:-46px;top:-84px;width:200px;filter:drop-shadow(0 16px 18px rgba(0,0,0,.6));opacity:0;transform:rotate(-70deg) scale(.7);transition:opacity .35s,transform .8s cubic-bezier(.2,.9,.2,1)}.plate img.on{opacity:1;transform:none}.sparks .mh{max-width:62%}",
      ".tilt-cards{background:var(--tint);color:var(--ink)}" + (dark ? ".tilt-cards{background:var(--deep);color:#f8efe4}" : "") + ".tilt-cards .glow{display:none}.tilt-cards ul{display:grid;gap:16px;perspective:900px}.tilt-cards button{padding:22px;border-radius:16px;background:var(--paper);color:var(--ink);min-height:112px;transform:rotateX(calc(var(--r,0)*34deg)) translateZ(calc(var(--r,0)*var(--r,0)*-90px));transform-origin:50% 50%;box-shadow:0 calc(14px + var(--r,0)*16px) 34px -12px rgba(30,16,8,.45);overflow:hidden}.tilt-cards button:before{content:'';position:absolute;inset:-60% -20%;background:linear-gradient(100deg,transparent 42%,rgba(255,255,255,.85) 50%,transparent 58%);transform:translateY(calc(var(--r,0)*90%));pointer-events:none}.tilt-cards button>*{position:relative}",
      /* steps */
      ".st{background:var(--tint);color:var(--ink);padding:88px 0 90px;position:relative;overflow:clip}.st>h2{padding:0 20px}" + (dark ? ".st{background:var(--deep);color:#f8efe4}" : ""),
      ".notes .rail{margin-top:34px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;scrollbar-width:none;padding:0 20px 46px}.notes .rail::-webkit-scrollbar{display:none}.notes ol{display:flex;gap:22px;width:max-content;position:relative;padding-top:16px}.notes ol:before{content:'';position:absolute;top:8px;left:-200px;right:-200px;height:7px;border-radius:9px;background:linear-gradient(#f3e6cf,#a98a5e 45%,#5f4827);box-shadow:0 9px 9px -3px rgba(30,16,8,.35)}.notes li{scroll-snap-align:center;position:relative;width:min(70vw,290px);min-height:196px;padding:44px 24px 28px;background:linear-gradient(180deg,#fffdf7,#f1e8d8);color:#231a15;transform-origin:50% -8px;transform:rotate(var(--a,0deg));box-shadow:0 22px 26px -14px rgba(30,16,8,.5);clip-path:none;border-radius:2px}.notes li:before{content:'';position:absolute;left:50%;top:-16px;width:20px;height:38px;margin-left:-10px;border-radius:5px;background:linear-gradient(90deg,#c79a5c,#f0cd95 45%,#9b7038);box-shadow:0 3px 5px rgba(30,16,8,.4)}.notes li:nth-child(even){margin-top:14px}.notes h3{font:" + K.w + " 27px/1.1 var(--disp);margin-bottom:10px}",
      ".stack ol{padding:34px 20px 0;display:grid;gap:26px}.stack li{position:sticky;top:calc(84px + var(--i)*16px);background:var(--paper);color:var(--ink);border-radius:18px;padding:30px 26px 40px;min-height:240px;box-shadow:0 -10px 34px -12px rgba(30,16,8,.45);transform:rotate(calc(var(--i)*1.1deg - 1.4deg))}.stack h3{font:" + K.w + " clamp(30px,8vw,46px)/1.05 var(--disp);margin-bottom:12px}.stack li p{max-width:40ch;font-size:19px}",
      /* clock */
      ".ask{--h:0;background:var(--deep);color:#fbf3e8;padding:90px 20px 60px;position:relative;isolation:isolate;overflow:hidden}.ask:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--acc) calc(70% - var(--h)*52%),transparent),transparent 62%)}.dial{position:relative;width:min(84vw,360px);margin:26px auto 22px;touch-action:none;cursor:grab;border-radius:50%;user-select:none}.dial:active{cursor:grabbing}.dial svg{display:block;width:100%}.tk line{stroke:currentColor;stroke-width:2;opacity:.45;stroke-linecap:round}.tk text{fill:currentColor;font:600 15px var(--body);text-anchor:middle;dominant-baseline:central}.hand line{stroke:var(--lit);stroke-width:3}.hand circle{fill:var(--lit);filter:drop-shadow(0 0 12px var(--acc))}.dial output{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:var(--deep);border-radius:99px;padding:12px 18px;font:" + K.w + " 34px/1 var(--disp);white-space:nowrap;pointer-events:none}",
      ".chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.chips button{min-height:46px;min-width:46px;padding:0 16px;border-radius:99px;border:0;background:rgba(255,245,230,.12);cursor:pointer;font-weight:600}.chips button[aria-pressed=true]{background:var(--acc);color:var(--on)}.msg{font-size:19px;margin:18px 0;padding-left:16px;box-shadow:inset 3px 0 var(--lit)}.two{display:grid;gap:10px}.ask dl{margin-top:30px;display:grid;gap:14px}.ask dt{font-size:15px;opacity:.75}",
      ".ft{background:var(--deep);color:#f8efe4;padding:30px 20px calc(110px + env(safe-area-inset-bottom));font-size:15px;overflow:hidden}.gn{font-size:calc((100vw - 40px)/(var(--l)*.66));font-weight:" + K.big + ";line-height:.88;margin-bottom:26px!important;color:color-mix(in srgb,var(--acc) 26%,var(--deep));background:radial-gradient(circle 46vw at var(--gx,50%) var(--gy,50%),#fff2d8,var(--acc) 38%,color-mix(in srgb,var(--acc) 26%,var(--deep)) 78%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;padding-bottom:.06em}.ft p{margin-top:8px}.ft summary{cursor:pointer;padding:12px 0;font-weight:600}.by a{display:inline-block;padding:8px 14px 8px 0}",
      ".bar{position:fixed;z-index:40;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr;gap:8px}.bar a{min-height:54px;display:flex;align-items:center;justify-content:center;border-radius:99px;text-decoration:none;font-weight:600;font-size:17px;background:var(--acc);color:var(--on);box-shadow:0 8px 22px -8px rgba(0,0,0,.5)}.bar a+a{background:var(--paper);color:var(--ink)}",
      ".s3.at0 .tb .tx{bottom:calc(130px + env(safe-area-inset-bottom))}@media(min-width:860px){.s3.at0 .tb .tx{bottom:auto}.hd{height:76px;margin-bottom:-76px;padding:0 40px}.brand{font-size:28px}.hd .long{font-size:22px}.bk{display:inline-flex}.bar{display:none}.s3 .tb .tx,.rv .tx{left:6vw;right:auto;width:min(39vw,560px);bottom:auto;top:50%;transform:translateY(calc(-50% + 30px))}.s3 .tb .tx.on,.rv .tx.on{transform:translateY(-50%)}.s3 .tb .up,.rv .up{transform:translateY(calc(-50% - 30px))}.s3 .flip .tx{left:auto;right:6vw}.tb h1{font-size:clamp(52px,5.4vw,84px)}.dish h2{font-size:clamp(50px,5vw,78px)}.sub{font-size:21px}.s3 .tb .stage .tx:nth-of-type(1){top:58%}.dots{right:22px}.flip .dots{right:auto;left:22px}.still{left:70%;width:34vw;top:20svh}.pf{inset:14vh 5vw 14vh 47vw}.sp:after{inset:0 auto 0 0;width:62vw;height:auto;background:linear-gradient(90deg,color-mix(in srgb,var(--deep) 92%,transparent) 36%,color-mix(in srgb,var(--deep) 50%,transparent) 66%,transparent)}.rv .big{font-size:clamp(46px,4.8vw,76px)}",
      ".mn{padding:130px 6vw 130px}.mn.sparks{display:grid;grid-template-columns:minmax(260px,1fr) 1.55fr;gap:0 6vw;align-items:start}.sparks .mh{max-width:none;grid-column:1;grid-row:1}.sparks ul{margin:0;grid-column:2;grid-row:1}.plate{position:relative;grid-column:1;grid-row:1;top:auto;right:auto;align-self:end;height:21vw;width:21vw}.plate img{width:100%;right:auto;left:-2vw;top:0}.mn strong,.pr b{font-size:23px}.tilt-cards ul{grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px;margin-top:44px}.tilt-cards button{min-height:190px;flex-wrap:wrap;align-content:space-between;padding:28px}.tilt-cards button>span:first-child{flex:1 0 100%}.tilt-cards .pr{margin:0;text-align:left}",
      ".st{padding:130px 0}.st>h2{padding:0 6vw}.notes .rail{padding:0 6vw 60px}.notes ol{gap:34px;width:auto}.notes li:nth-child(even){margin-top:5px}.notes li{flex:1;min-height:236px;padding:54px 30px 34px}.stack ol{padding:50px 6vw 0;width:100%}.stack li{min-height:300px;padding:46px;display:grid;grid-template-columns:1fr 1fr;gap:5vw;align-items:start}.stack h3{margin:0}.ask{display:grid;grid-template-columns:1fr 1fr;gap:20px 5vw;padding:130px 6vw;align-items:start}.dial{width:min(36vw,440px);margin:34px 0 0}.form{padding-top:8px}.two{grid-template-columns:auto auto;justify-content:start}.ft{padding:40px 6vw 60px}.gn{font-size:min(calc(86vw/(var(--l)*.66)),24vw)}}",
      "@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important}html{scroll-behavior:auto}}"
    ].join("");
  }

  /* everything below runs on the page */
  function run(cfg) {
    var H = document.documentElement, W = window, q = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); }, one = function (s) { return document.querySelector(s); };
    var calm = W.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches, clamp = function (x) { return Math.max(0, Math.min(1, x)); }, L = function () { return H.getAttribute("data-page-lang") === "es" ? "es" : "en"; }, onLang = [];
    function setLang(l, keep) {
      H.setAttribute("data-page-lang", l); H.setAttribute("lang", l); q("body [data-en][data-es]").forEach(function (e) { e.textContent = e.getAttribute("data-" + l); });
      q("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === l ? "true" : "false"); }); q("[data-en-alt]").forEach(function (a) { a.setAttribute("alt", a.getAttribute("data-" + l + "-alt")); });
      var tt = one("title[data-en]"); if (tt) document.title = tt.getAttribute("data-" + l); onLang.forEach(function (f) { f(); }); if (keep) try { localStorage.setItem("site_lang", l); } catch (e) {}
    }
    /* only animate what is on screen */
    var ticks = [], running = 0; function tick(el, f) { var o = { el: el, f: f, on: false }; ticks.push(o); if ("IntersectionObserver" in W) new IntersectionObserver(function (e) { o.on = e[e.length - 1].isIntersecting; if (o.on && !running) { running = 1; requestAnimationFrame(loop); } }, { rootMargin: "80px" }).observe(el); else { o.on = true; } }
    var last = 0; function loop(ms) { var dt = Math.min(.05, (ms - last) / 1000 || .016), any = 0; last = ms; ticks.forEach(function (o) { if (o.on) { any = 1; o.f(dt, ms / 1000); } }); if (any) requestAnimationFrame(loop); else running = 0; }
    function prog(el) { var r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); }
    function show(list, c) { list.forEach(function (x, i) { x.classList.toggle("on", i === c); x.classList.toggle("up", i < c); }); }

    /* the request: what was tapped, the day, the hour */
    var bag = [], day = 1, ppl = 2, hour = 19;
    function sync() {
      q("[data-add]").forEach(function (b) { b.setAttribute("aria-pressed", bag.some(function (x) { return x.en === b.getAttribute("data-n-en"); }) ? "true" : "false"); });
      q("[data-count]").forEach(function (c) { c.textContent = bag.length; c.hidden = !bag.length; }); msg();
    }
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-set-lang],[data-add]") : null; if (!t) return; if (t.hasAttribute("data-set-lang")) return setLang(t.getAttribute("data-set-lang"), 1);
      var en = t.getAttribute("data-n-en"), i = bag.findIndex(function (x) { return x.en === en; }); if (i >= 0) bag.splice(i, 1); else bag.push({ en: en, es: t.getAttribute("data-n-es") }); sync(); if (i < 0 && W.__burst) W.__burst(t);
    });
    var LO = cfg.food ? 11 : 7; hour = cfg.food ? 19 : 9;
    function clock(h) { var m = Math.round((h % 1) * 60), x = Math.floor(h) % 24; return ((x + 11) % 12 + 1) + ":" + (m < 10 ? "0" : "") + m + (x < 12 ? " AM" : " PM"); }
    function dname(i) { if (!i) return { en: "today", es: "hoy" }; if (i === 1) return { en: "tomorrow", es: "mañana" }; var d = new Date(); d.setDate(d.getDate() + i); return { en: d.toLocaleDateString("en-US", { weekday: "long" }), es: d.toLocaleDateString("es-US", { weekday: "long" }) }; }
    function msg() {
      var m = one("[data-msg]"); if (!m) return; var l = L(), d = dname(day), its = bag.map(function (x) { return x[l]; }), s;
      if (cfg.food) s = l === "es" ? "Hola, quiero una mesa para " + ppl + (day > 1 ? " el " : " ") + d.es + " a las " + clock(hour) + "." + (its.length ? " Nos interesa: " + its.join(", ") + "." : "") : "Hi, I'd like a table for " + ppl + (day > 1 ? " on " : " ") + d.en + " at " + clock(hour) + "." + (its.length ? " We're thinking: " + its.join(", ") + "." : "");
      else if (cfg.shop) s = l === "es" ? "Hola, quiero encargar" + (its.length ? ": " + its.join(", ") : "") + ". Lo recojo" + (day > 1 ? " el " : " ") + d.es + " a las " + clock(hour) + "." : "Hi, I'd like to order" + (its.length ? ": " + its.join(", ") : "") + ". Pickup " + (day > 1 ? "on " : "") + d.en + " at " + clock(hour) + ".";
      else s = l === "es" ? "Hola, quiero un precio" + (its.length ? " para: " + its.join(", ") : "") + ". Me queda bien" + (day > 1 ? " el " : " ") + d.es + " a las " + clock(hour) + "." : "Hi, I'd like a price" + (its.length ? " for: " + its.join(", ") : "") + ". " + (day > 1 ? "On " + d.en : d.en.charAt(0).toUpperCase() + d.en.slice(1)) + " at " + clock(hour) + " works for me.";
      m.textContent = s; var a = one("[data-sms]"); if (a) a.href = "sms:" + cfg.tel + "?&body=" + encodeURIComponent(s);
    }
    function chips() {
      var D = one("[data-days]"), P = one("[data-ppl]"), l = L(), mk = function (host, n, label, cur, set) { if (!host) return; host.textContent = ""; for (var i = 0; i < n.length; i++) (function (v) { var b = document.createElement("button"); b.type = "button"; b.textContent = label(v); b.setAttribute("aria-pressed", v === cur() ? "true" : "false"); b.onclick = function () { set(v); chips(); msg(); }; host.appendChild(b); })(n[i]); };
      mk(D, [0, 1, 2, 3], function (v) { var s = dname(v)[l]; return s.charAt(0).toUpperCase() + s.slice(1); }, function () { return day; }, function (v) { day = v; }); mk(P, [2, 3, 4, 6, 8], function (v) { return v === 8 ? "8+" : "" + v; }, function () { return ppl; }, function (v) { ppl = v; });
    }
    var dial = one("[data-dial]"); if (dial) {
      var tk = dial.querySelector(".tk"), s = ""; for (var i = 0; i < 48; i++) { var a = i / 48 * 6.2832, r0 = i % 4 ? 138 : 130; s += '<line x1="' + (160 + Math.sin(a) * r0) + '" y1="' + (160 - Math.cos(a) * r0) + '" x2="' + (160 + Math.sin(a) * 146) + '" y2="' + (160 - Math.cos(a) * 146) + '"/>'; if (i % 8 === 0) s += '<text x="' + (160 + Math.sin(a) * 112) + '" y="' + (160 - Math.cos(a) * 112) + '">' + ((LO + i / 4 + 11) % 12 + 1) + "</text>"; } tk.innerHTML = s;
      var hand = dial.querySelector(".hand"), out = dial.querySelector("output"), ang = (hour - LO) / 12, vis = ang - .3, put = function () { hour = LO + Math.round(ang * 24) / 2; out.textContent = clock(hour); dial.setAttribute("aria-valuenow", Math.round(ang * 24)); dial.setAttribute("aria-valuetext", clock(hour)); msg(); };
      var from = function (e) { var r = dial.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, n = (Math.atan2(x, -y) / 6.2832 + 1) % 1; if (Math.abs(n - ang) > .6) n = n > .5 ? 0 : .9583; ang = Math.min(.9583, n); put(); }, down = 0;
      dial.addEventListener("pointerdown", function (e) { down = 1; dial.setPointerCapture(e.pointerId); from(e); }); dial.addEventListener("pointermove", function (e) { if (down) from(e); }); ["pointerup", "pointercancel"].forEach(function (n) { dial.addEventListener(n, function () { down = 0; }); });
      dial.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); ang = Math.max(0, Math.min(.9583, ang + d / 24)); put(); });
      var vv = 0, ask = one(".ask"); tick(dial, function (dt) { vv += ((ang - vis) * 130 - vv * 14) * dt; vis += vv * dt; if (calm) vis = ang; hand.setAttribute("transform", "rotate(" + (vis * 360).toFixed(2) + " 160 160)"); ask.style.setProperty("--h", (cfg.food ? clamp(vis * 1.1) : clamp(vis)).toFixed(3)); }); hand.setAttribute("transform", "rotate(" + ang * 360 + " 160 160)"); put(); chips(); onLang.push(chips, msg);
    }
    /* header reads light or dark from what is under it */
    var over = q(".rv,.mn.sparks,.ask,.ft" + (cfg.dark ? ",.mn,.st" : "")), tb = one(".tb"), tdark = cfg.dark; function head() { var d = tdark && tb.getBoundingClientRect().bottom > 40; over.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < 34 && r.bottom > 34) d = true; }); H.classList.toggle("lt", d); H.classList.toggle("im", q(".tb,.rv").some(function (s) { var r = s.getBoundingClientRect(); return r.top < 60 && r.bottom > innerHeight * .9; })); H.classList.toggle("at0", tb.getBoundingClientRect().top > -innerHeight * .35); } addEventListener("scroll", head, { passive: true }); head();

    /* photo stories in real space. Until they are ready, or when 3D is missing, the photos change in place. */
    var rv = one(".rv"), sp = one("[data-space]"); if (sp) (function () {
      var imgs = q(".pf img", rv), tx = q(".tx", rv), cur = -1, api = 0, busy = 0; rv.classList.add("sl");
      var words = function (P) { var c = Math.min(tx.length - 1, Math.floor(P * tx.length)); if (c !== cur) { cur = c; show(tx, c); } }, near = function () { return clamp(1 - rv.getBoundingClientRect().top / innerHeight); };
      W.KitStory = function () {
        if (api || busy || !W.SebaTable || !W.SebaTable.story) return; busy = 1;
        W.SebaTable.story(sp, { style: cfg.style, track: rv, pf: one(".pf"), imgs: imgs, base: cfg.base, v: cfg.v, acc: cfg.raw, deep: cfg.deep, seed: cfg.seed, reduced: calm, near: near, onP: words, onLost: function () { api = 0; sp.classList.remove("go"); } }).then(function (a) { api = W.__story = a; sp.classList.add("go"); }).catch(function (e) { console.warn("story: " + e.message); });
      };
      if ("IntersectionObserver" in W) new IntersectionObserver(function (e, o) { if (e[e.length - 1].isIntersecting) { rv.__near = 1; W.KitStory(); if (busy) o.disconnect(); } }, { rootMargin: "120% 0px" }).observe(rv);
      tick(rv, function (dt) { if (api) return api.frame(dt); var P = prog(rv), i = Math.min(imgs.length - 1, Math.floor(P * imgs.length)); words(P); imgs.forEach(function (m, j) { m.classList.toggle("on", j === i); }); });
    })();

    /* the 3D table */
    W.KitTable = function () {
      if (rv && rv.__near && W.KitStory) W.KitStory();
      if (W.__kt || !W.SebaTable || !cfg.items.length) return; W.__kt = 1; try { if (!document.createElement("canvas").getContext("webgl2")) return; } catch (e) { return; }
      var host = one("[data-table]"), tx = q(".tb .tx"), dots = q(".dots i"), cur = -1; H.classList.add("s3");
      cfg.track = tb; cfg.reduced = calm; cfg.onLost = function () { H.classList.remove("s3"); host.classList.remove("go"); q(".tb .tx").forEach(function (x) { x.classList.add("on"); }); }; cfg.onU = function (x, D) { var c = Math.min(tx.length - 1, Math.round(x)); if (c !== cur) { cur = c; show(tx, c); dots.forEach(function (d, i) { d.classList.toggle("on", i === c); }); } var n = cfg.dark || (D.sun[0] + D.sun[1]) / 2 + D.amb[1] < .62; if (n !== tdark) { tdark = n; head(); } };
      W.SebaTable.mount(host, cfg).then(function (a) { W.__scene = a; host.classList.add("go"); }).catch(function (e) { H.classList.remove("s3"); });
    };

    /* photos that burn, wash or brush into the next */
    if (rv && !sp) (function () {
      var cv = rv.querySelector("canvas"), imgs = q(".pf img", rv), tx = q(".tx", rv), gl = cv.getContext("webgl", { alpha: false, antialias: false }), n = imgs.length, T = [], cur = 0, RQ = 1, slow = 0, P = 0, mx = .5, my = .4, st = { burn: 0, wash: 1, brush: 2 }[cfg.style]; if (!gl) { rv.classList.add("nogl"); return; }
      var hexv = function (h) { var v = parseInt(h.slice(1), 16); return [(v >> 16) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
      var FS = "precision highp float;uniform vec2 R;uniform vec4 B;uniform float t,p,k,st;uniform vec2 M;uniform vec3 A,D;uniform sampler2D a,b;uniform vec2 sa,sb;" +
        "float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}vec2 h2(vec2 q){return vec2(h(q),h(q+19.7));}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 q){float s=0.,w=.5;for(int i=0;i<5;i++){s+=w*n(q);q=q*2.03+7.1;w*=.5;}return s;}" +
        "vec3 vor(vec2 q){vec2 g=floor(q),f=fract(q);float a1=9.,a2=9.,id=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j)),r=o+h2(g+o)*.9-f;float d=dot(r,r);if(d<a1){a2=a1;a1=d;id=h(g+o+3.);}else if(d<a2)a2=d;}return vec3(sqrt(a2)-sqrt(a1),sqrt(a1),id);}" +
        "vec3 coal(vec2 u,float heat){vec2 w=u+vec2(fb(u*1.7),fb(u*1.7+9.))*.5;vec3 v=vor(w*3.2),v2=vor(w*8.+3.);float br=.7+.3*sin(t*1.7+v.z*30.)*sin(t*.9+u.x*3.),g=(1.-smoothstep(0.,.17,v.x))*.95+(1.-smoothstep(0.,.13,v2.x))*.45;float H2=heat*br*(.55+.8*fb(u*2.3+vec2(0.,-t*.12)));vec3 rock=vec3(.13,.115,.12)*(.35+.9*fb(u*13.))*(1.05-v.y*.75);vec3 f=mix(vec3(.55,.06,.01),vec3(1.,.42,.08),clamp(g*H2*1.3,0.,1.));f=mix(f,vec3(1.,.86,.5),clamp(g*H2*1.9-1.,0.,1.));return rock*(.5+heat)+f*g*H2*1.6+vec3(.5,.11,.02)*H2*H2*.22;}" +
        "vec3 sea(vec2 u){vec2 q=u*2.4;float c=0.;for(int i=0;i<4;i++){float f=float(i);q+=vec2(sin(q.y*1.3+t*.6+f),cos(q.x*1.2-t*.5+f))*.55;c+=1./(1.+22.*abs(sin(q.x+q.y*.6)));}return mix(D*1.5+A*.10,mix(A,vec3(1.),.62),pow(c*.42,2.2)*.62)+A*.06;}" +
        "vec3 wall(vec2 u){float s=fb(vec2(u.x*1.2+fb(u*2.)*.6,u.y*9.));float l=smoothstep(.0,.5,.5-abs(fract(u.x*.55-u.y*.35+t*.012)-.5));return D*1.25+A*(.10+.16*s)*(0.6+l*1.1);}" +
        "vec2 cov(vec2 u,vec2 s,float z){float r=(s.x/s.y)/(B.z/B.w);vec2 k2=r>1.?vec2(1./r,1.):vec2(1.,r);return (u-.5)*k2*z+.5;}" +
        "void main(){vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),u=px/R.y,uv=(px-B.xy)/B.zw;vec2 m=(px-M)/R.y;float e=n(px*.055)*.5+n(px*.16)*.35+n(px*.5)*.15;vec2 dd=min(px-B.xy,B.xy+B.zw-px);float d=min(dd.x,dd.y);" +
        "float near=exp(-dot(m,m)*7.)*1.15+exp(-max(0.,-d)*.018)*.55*(.4+k);vec3 c=st<.5?coal(u*2.7,.16+near):st<1.5?sea(u):wall(u*1.6);" +
        "float sh=smoothstep(-46.,6.,d-14.);c*=1.-sh*.55;float pap=d+(e-.5)*13.;" +
        "if(pap>0.){vec2 z=uv;float f=st<.5?fb(uv*vec2(3.,3.*B.w/B.z))*.75+length(uv-vec2(.62,.45))*.42:st<1.5?uv.x*.72+(sin(uv.y*7.+t*1.3)*.05+fb(uv*vec2(2.,5.)+t*.05)*.28):uv.y*.0+uv.x*.62+floor(uv.y*5.+n(vec2(uv.x*6.,1.))*.5)*.055+n(vec2(uv.x*3.,uv.y*70.))*.10+fb(uv*8.)*.06;" +
        "float g=k*1.28-.14,w=g-f;vec2 of=st>.5&&st<1.5?vec2(sin(uv.y*24.+t*3.),cos(uv.x*20.+t*2.))*.012*exp(-abs(w)*26.):vec2(0.);vec3 ca=texture2D(a,cov(z+of,sa,.94-.05*k)).rgb,cb=texture2D(b,cov(z+of,sb,1.-.05*k)).rgb;vec3 im;" +
        "if(st<.5){float ch=smoothstep(-.10,0.,w);im=mix(ca,ca*vec3(.32,.2,.13),ch*step(w,0.));float ed=exp(-abs(w)*46.)*step(-.03,w)*step(w,.09)*step(.001,k)*step(k,.999);im=mix(im,cb,smoothstep(.0,.012,w));im+=vec3(1.,.42,.08)*ed*1.5+vec3(1.,.8,.4)*exp(-abs(w)*150.)*step(.001,k)*step(k,.999);}" +
        "else if(st<1.5){im=mix(ca,cb,smoothstep(-.01,.01,w));float fo=exp(-abs(w)*18.)*(.55+.6*fb(uv*vec2(26.,26.*B.w/B.z)+t*.4))*step(.001,k)*step(k,.999);im=mix(im,vec3(.96,.99,1.),clamp(fo*1.25,0.,1.));}" +
        "else{float bd=smoothstep(0.,.006,w)*(1.-smoothstep(.20,.24,w+n(vec2(uv.x*3.,uv.y*90.))*.07));vec3 pt=A*(.86+.26*n(vec2(uv.x*5.,uv.y*110.)));im=mix(ca,cb,smoothstep(.2,.24,w+n(vec2(uv.x*3.,uv.y*90.))*.07));im=mix(im,pt,bd*step(.001,k)*step(k,.999));}" +
        "vec3 P2=vec3(.97,.945,.90)*(.94+.08*e);float rim=smoothstep(7.,8.5,d+(e-.5)*6.);c=mix(st<.5?mix(vec3(.12,.06,.03),P2,smoothstep(0.,3.5,pap)):P2,im,rim);}gl_FragColor=vec4(c,1.);}";
      var mk = function (ty, s) { var o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram(); try { gl.attachShader(pr, mk(gl.VERTEX_SHADER, "attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}")); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); } catch (e) { console.warn(e.message); rv.classList.add("nogl"); return; } gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "v"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "v"), 2, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(gl.getAttribLocation(pr, "v"));
      var U = function (x) { return gl.getUniformLocation(pr, x); }, u = {}; "R B t p k st M A D a b sa sb".split(" ").forEach(function (x) { u[x] = U(x); });
      imgs.forEach(function (im, i) { var x = { s: [4, 3], tex: gl.createTexture() }; T[i] = x; gl.bindTexture(gl.TEXTURE_2D, x.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([40, 30, 26])); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(function (z) { gl.texParameteri(gl.TEXTURE_2D, z[0], z[1]); }); var up = function () { try { gl.bindTexture(gl.TEXTURE_2D, x.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); x.s = [im.naturalWidth, im.naturalHeight]; } catch (e) { rv.classList.add("nogl"); } }; if (im.complete && im.naturalWidth) up(); else im.addEventListener("load", up); });
      rv.addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true }); mx = innerWidth * .6; my = innerHeight * .4;
      var pf = rv.querySelector(".pf"), A = hexv(cfg.raw), D = hexv(cfg.deep), m0 = [mx, my];
      W.__rv = function (P, t) {
        var S = RQ * Math.min(devicePixelRatio || 1, 1.5) * (innerWidth > 1000 ? .8 : .9), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * S)) { cv.width = Math.round(w * S); cv.height = Math.round(h * S); } if (Math.abs(cv.height - h * S) > 90 * S) cv.height = Math.round(h * S); gl.viewport(0, 0, cv.width, cv.height); var sy = cv.height / h;
        var x = P * tx.length, c = Math.min(tx.length - 1, Math.floor(x)); if (c !== cur) { cur = c; show(tx, c); }
        var y = n > 1 ? clamp((P - .04) / .9) * (n - 1) : 0, i = Math.min(Math.max(0, n - 2), Math.floor(y)), k = n > 1 ? clamp(((y - i) - .3) / .5) : 0; m0[0] += (mx - m0[0]) * .08; m0[1] += (my - m0[1]) * .08;
        gl.uniform2f(u.R, cv.width, cv.height); gl.uniform4f(u.B, pf.offsetLeft * S, pf.offsetTop * sy, pf.offsetWidth * S, pf.offsetHeight * sy); gl.uniform1f(u.t, t % 600); gl.uniform1f(u.k, k); gl.uniform1f(u.st, st); gl.uniform2f(u.M, m0[0] * S, m0[1] * sy); gl.uniform3fv(u.A, A); gl.uniform3fv(u.D, D);
        [[0, "a", i], [1, "b", Math.min(n - 1, i + 1)]].forEach(function (z) { gl.activeTexture(gl.TEXTURE0 + z[0]); gl.bindTexture(gl.TEXTURE_2D, T[z[2]].tex); gl.uniform1i(u[z[1]], z[0]); gl.uniform2fv(u["s" + z[1]], T[z[2]].s); }); gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      tick(rv, function (dt, t) { if (dt > .032) slow++; else slow = Math.max(0, slow - .5); if (slow > 14 && RQ > .35) { RQ *= .72; slow = 0; } var g = prog(rv), k = g + "|" + mx + "|" + my + "|" + innerWidth; still = k === was ? still + dt : 0; was = k; if (still > 7) return; P += (g - P) * (1 - Math.exp(-dt * 9)); W.__rv(P, t); }); var still = 0, was = "";
    })();

    /* the sparks menu */
    var mn = one(".mn.sparks"); if (mn) (function () {
      var cv = mn.querySelector("canvas"), g = cv.getContext("2d"), rows = q("li button", mn), plate = mn.querySelector(".plate"), hot = -1, pts = [], line = 0, imgs = {}, gx = 0, gy = 200, tx = 0, ty = 200, mouse = 0;
      if (plate) rows.forEach(function (b) { var c = b.getAttribute("data-cut"); if (c && !imgs[c]) { var i = new Image(); i.alt = ""; i.decoding = "async"; i.src = cfg.base + "cut/" + c + ".webp?v=" + cfg.v; plate.appendChild(i); imgs[c] = i; } });
      function pick(i) { if (i === hot) return; hot = i; line = 0; rows.forEach(function (b, j) { b.classList.toggle("hot", j === i); }); var c = rows[i] && rows[i].getAttribute("data-cut"); if (c) Object.keys(imgs).forEach(function (k) { imgs[k].classList.toggle("on", k === c); }); }
      rows.forEach(function (b, i) { b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { mouse = 1; pick(i); } }); b.addEventListener("focus", function () { pick(i); }); });
      mn.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var r = mn.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; }, { passive: true });
      function spark(x, y, n, up) { for (var i = 0; i < n && pts.length < 260; i++) pts.push({ x: x, y: y, vx: (Math.random() - .5) * (up ? 260 : 120), vy: -Math.random() * (up ? 330 : 120) - 20, l: 1, s: .8 + Math.random() * 1.7 }); }
      W.__burst = function (t) { var r = t.getBoundingClientRect(), m = mn.getBoundingClientRect(); if (mn.contains(t)) spark(r.right - m.left - 14, r.top - m.top + r.height / 2, calm ? 0 : 60, 1); };
      pick(0); tick(mn, function (dt) {
        var S = Math.min(devicePixelRatio || 1, 2), w = mn.clientWidth, h = mn.clientHeight, vis = mn.getBoundingClientRect(), y0 = Math.max(0, -vis.top), ch = innerHeight; if (cv.width !== Math.round(w * S) || cv.height !== Math.round(ch * S)) { cv.width = Math.round(w * S); cv.height = Math.round(ch * S); } cv.style.cssText = "left:0;width:" + w + "px;height:" + ch + "px;transform:translateY(" + y0 + "px)"; g.setTransform(S, 0, 0, S, 0, -y0 * S); g.clearRect(0, y0, w, ch);
        if (!mouse) { var best = 0, bd = 1e9; rows.forEach(function (b, i) { var r = b.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight * .52); if (d < bd) { bd = d; best = i; } }); pick(best); }
        var b = rows[hot], r = b.getBoundingClientRect(), x0 = r.left - vis.left, x1 = r.right - vis.left, y = r.bottom - vis.top; line = Math.min(1, line + dt * 2.6); var xe = x0 + (x1 - x0) * (1 - Math.pow(1 - line, 3)); if (!mouse) { tx = xe * .7; ty = y; } gx += (tx - gx) * Math.min(1, dt * 7); gy += (ty - gy) * Math.min(1, dt * 7); mn.style.setProperty("--mx", gx.toFixed(0) + "px"); mn.style.setProperty("--my", gy.toFixed(0) + "px");
        g.globalCompositeOperation = "lighter"; var G = g.createLinearGradient(x0, 0, xe, 0); G.addColorStop(0, "rgba(255,150,60,.15)"); G.addColorStop(.8, cfg.acc); G.addColorStop(1, "#fff3d6"); g.strokeStyle = G; g.lineWidth = 2; g.shadowColor = cfg.acc; g.shadowBlur = 10; g.beginPath(); g.moveTo(x0, y); for (var x = x0; x <= xe; x += 9) g.lineTo(x, y + (Math.random() - .5) * (line < 1 ? 2.4 : 1)); g.stroke(); g.shadowBlur = 0; if (!calm) { if (line < 1) spark(xe, y, 5); else if (Math.random() < .25) spark(x0 + Math.random() * (x1 - x0), y, 1); }
        pts = pts.filter(function (p) { p.l -= dt * 1.5; if (p.l <= 0) return false; p.vy += 420 * dt; var ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; g.strokeStyle = "rgba(255," + (150 + p.l * 100 | 0) + "," + (60 + p.l * 120 | 0) + "," + p.l + ")"; g.lineWidth = p.s; g.beginPath(); g.moveTo(ox, oy); g.lineTo(p.x + p.vx * .012, p.y + p.vy * .012); g.stroke(); return true; }); g.globalCompositeOperation = "source-over";
      });
    })();
    var tc = one(".tilt-cards"); if (tc && !calm) { var cs = q("button", tc); tick(tc, function () { cs.forEach(function (b) { var r = b.parentNode.getBoundingClientRect(), v = (r.top + r.height / 2 - innerHeight * .5) / (innerHeight * .5); v = Math.abs(v) < .3 ? 0 : (v - (v > 0 ? .3 : -.3)) / .7; b.style.setProperty("--r", Math.max(-1, Math.min(1, v)).toFixed(3)); }); }); }
    /* notes on the rail: each one is a small pendulum pushed by the scroll */
    var nt = one(".st.notes"); if (nt) { var ns = q("li", nt).map(function (e, i) { return { e: e, a: 0, v: 0, k: 26 + i * 5, r: (i % 2 ? 1 : -1) * 1.1 }; }), rail = nt.querySelector(".rail"), py = scrollY, px = 0; ns.forEach(function (o) { o.e.addEventListener("pointerenter", function () { o.v += 46; }); }); if (!calm) tick(nt, function (dt, t) { var dy = scrollY - py, dx = rail.scrollLeft - px; py = scrollY; px = rail.scrollLeft; if (Math.abs(dy) > 400) dy = 0; ns.forEach(function (o, i) { o.v += (-(o.a - o.r) * o.k - o.v * 1.7) * dt + dy * (i % 2 ? .55 : .42) - dx * .7 + Math.sin(t * 1.1 + i) * dt * 5; o.v = Math.max(-90, Math.min(90, o.v)); o.a += o.v * dt; o.e.style.setProperty("--a", Math.max(-16, Math.min(16, o.a)).toFixed(2) + "deg"); }); }); }
    q(".stack li").forEach(function (l, i) { l.style.setProperty("--i", i); });
    /* the glowing name */
    var gn = one(".gn"); if (gn) { var fx = .3, fy = .5, hx2 = 0; gn.addEventListener("pointermove", function (e) { var r = gn.getBoundingClientRect(); fx = (e.clientX - r.left) / r.width; fy = (e.clientY - r.top) / r.height; hx2 = 1; }, { passive: true }); var ax = .1, ay = .5; tick(gn, function (dt, t) { if (!hx2) fx = .5 + Math.sin(t * .7) * .42; ax += (fx - ax) * Math.min(1, dt * 6); ay += (fy - ay) * Math.min(1, dt * 6); gn.style.setProperty("--gx", (ax * 100 + (calm ? 0 : Math.sin(t * 13) * .5)).toFixed(1) + "%"); gn.style.setProperty("--gy", (ay * 100).toFixed(1) + "%"); }); }
    var s0 = ""; try { s0 = localStorage.getItem("site_lang") || ""; } catch (e) {} if (s0 === "es" || s0 === "en") setLang(s0); sync();
  }

  var api = root.AnimatorDesigns = root.AnimatorDesigns || {};
  api["restaurant"] = render; api["kit"] = render;
  root.AnimatorMoves = { MOVES: MOVES, plan: plan, render: render };
  if (typeof module !== "undefined" && module.exports) module.exports = { render: render, MOVES: MOVES, plan: plan };
})(typeof window !== "undefined" ? window : globalThis);
