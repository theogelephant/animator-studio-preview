/* Seba Sites design: HOUSE CLEANING, "Back in Place" (Claude, Dec 23, 2026)
   Seba: "perfect i love it but with realistic pictures". One real room, from
   real photos, cut into pieces that move in 3D.
   - First screen: a real living room, messy. The clothes drop in on load.
   - Scroll: the clothes fly off the floor, a soap wave crosses the wood and
     leaves it shining, the cushions hop back on the sofa, the sun comes in.
   - Then real photos, prices, and the ask. No people in the room.
   Sofa and cushion colors change per client, so two sites do not match.
   The 3D lives in one ready file (scenes/photo-room.js, source in
   animator/scenes/photo-room/). If it cannot load, the page shows a still of
   the clean room and every word stays readable.
   Usage: AnimatorDesigns["cleaning"](fill) -> html */
(function (root) {
  var SCENE = "https://theogelephant.github.io/animator-studio-preview/staging/scenes/";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pair(p) { p = p || {}; return { en: String(p.en || p.es || ""), es: String(p.es || p.en || "") }; }
  function bi(p, tag, cls) {
    p = pair(p); tag = tag || "span";
    if (p.en === p.es) return "<" + tag + (cls ? ' class="' + cls + '"' : "") + ">" + esc(p.en) + "</" + tag + ">";
    /* one element, both languages: the Animator's own switch pattern */
    return "<" + tag + (cls ? ' class="' + cls + '"' : "") + ' data-en="' + esc(p.en) + '" data-es="' + esc(p.es) + '">' + esc(p[LANG]) + "</" + tag + ">";
  }
  var LANG = "en";
  function src(ph) { var u = ph && (ph.url || ""); return /^(https:|data:image)/.test(u) ? u : ""; }
  function img(ph) {
    var u = src(ph), a = pair(ph && ph.alt); if (!u) return "";
    return '<img src="' + esc(u) + '" alt="' + esc(a.en) + '" data-en-alt="' + esc(a.en) + '" data-es-alt="' + esc(a.es) + '" loading="lazy" decoding="async">';
  }
  function digits(p) { return String(p || "").replace(/[^\d+]/g, ""); }
  function lum(h) { var n = parseInt(h.slice(1), 16), f = function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); }

  /* sofa and cushion hue (radians), page and ink colors */
  var PAINTS = [
    { sofa: 0, cushion: 0, page: "#f4f0e8", ink: "#1f2b26", deep: "#25443a" },
    { sofa: -.38, sat: [.72, .92], cushion: .9, page: "#f5eee9", ink: "#2b2230", deep: "#33415f" },
    { sofa: 1.45, sat: [.34, .82], cushion: -1.9, page: "#eff2ec", ink: "#1f2a22", deep: "#2c4a3c" },
    { sofa: 2.95, sat: [.5, .86], cushion: -1.6, page: "#eef1f5", ink: "#1b2536", deep: "#24375a" }
  ];
  /* the three beats: plain cleaning tasks, no promises */
  var BEATS = [
    [{ en: "Everything off the floor.", es: "Todo fuera del piso." }, { en: "Clothes folded, things back where they go.", es: "Ropa doblada, cada cosa en su lugar." }],
    [{ en: "Floors until they shine.", es: "Pisos hasta que brillen." }, { en: "Swept, mopped and dry.", es: "Barridos, trapeados y secos." }],
    [{ en: "Then the finishing touches.", es: "Y los últimos detalles." }, { en: "Cushions, shelves, windows.", es: "Cojines, repisas, ventanas." }]
  ];

  function render(fill, opts) {
    opts = opts || {};
    var F = fill || {}, B = F.business || {}, H = F.hero || {}, L = F.look || {};
    var name = String(B.name || "Your business"), phone = String(B.phone || ""), tel = digits(phone);
    var h = 0; for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    var P = PAINTS[(typeof L.paint === "number" ? L.paint : h) % PAINTS.length];
    var acc = /^#[0-9a-f]{6}$/i.test(L.accent || "") ? L.accent : "#e8694a", onAcc = lum(acc) > .3 ? P.ink : "#ffffff";
    var lang = LANG = F.lang_default === "es" ? "es" : "en";
    var used = {}, uniq = function (ph) { var u = src(ph); if (!u || used[u]) return null; used[u] = 1; return ph; };
    var services = (F.services || []).slice(0, 4).map(function (s) { return { s: s, ph: uniq(s.photo) }; });
    var extra = [H.photo].concat(F.gallery || []).map(uniq).filter(Boolean);
    services.forEach(function (x) { if (!x.ph && extra.length) x.ph = extra.shift(); });
    var prices = (F.prices || []).slice(0, 6), base = opts.sceneBase || SCENE;
    var call = tel ? function (cls, p) { return '<a class="btn ' + cls + '" href="tel:' + tel + '">' + bi(p) + "</a>"; } : function () { return ""; };
    var o = [];
    o.push('<!DOCTYPE html><html lang="' + lang + '" data-page-lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">');
    o.push('<title data-en="' + esc(name + " · " + pair(H.kicker).en) + '" data-es="' + esc(name + " · " + pair(H.kicker).es) + '">' + esc(name) + "</title>");
    o.push('<meta name="description" content="' + esc(pair(H.sub).en) + '"><meta name="robots" content="noindex">');
    o.push(opts.fontCss ? "<style>" + opts.fontCss + "</style>" : '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Gabarito:wght@500;700;900&family=Figtree:wght@400;600;800&display=swap" rel="stylesheet">');
    o.push("<style>" + css(acc, onAcc, P) + "</style></head><body>");
    if (F.sample) o.push('<div class="strip">' + bi({ en: "Sample design by Seba Sites", es: "Diseño de muestra por Seba Sites" }) + "</div>");
    o.push('<header class="hd" id="top"><a class="brand' + (name.length > 15 ? " long" : "") + '" href="#top" translate="no">' + esc(name) + '</a><div class="lg" role="group" aria-label="Language"><button data-set-lang="en" aria-pressed="' + (lang === "en") + '">EN</button><button data-set-lang="es" aria-pressed="' + (lang === "es") + '">ES</button></div></header>');

    /* the room */
    var alt = { en: "Bright living room with a clean wood floor and a velvet sofa", es: "Sala luminosa con piso de madera limpio y un sofá de terciopelo" };
    o.push('<section class="room" id="story"><div class="stage"><figure class="gl" data-gl><img class="still" src="' + esc(opts.still || base + "photo-room.webp") + '" alt="' + alt[lang] + '" data-en-alt="' + alt.en + '" data-es-alt="' + alt.es + '"></figure>');
    o.push('<div class="tx t0 on"><p class="kick">' + bi(H.kicker) + "</p><h1>" + bi(H.headline) + '</h1><p class="sub">' + bi(H.sub) + '</p><div class="cta">' + call("pri", { en: "Call " + phone, es: "Llama al " + phone }) + "</div></div>");
    BEATS.forEach(function (b) { o.push('<div class="tx beat"><h2>' + bi(b[0]) + "</h2>" + bi(b[1], "p", "sub") + "</div>"); });
    o.push('<div class="tx t4"><h2>' + bi((F.story && F.story.title) || { en: "Home, the way you like it.", es: "Tu casa, como te gusta." }) + '</h2><div class="cta">' + call("pri", { en: "Get my price", es: "Quiero mi precio" }) + '<button class="btn sec" type="button" data-before aria-pressed="false"><span class="a">' + bi({ en: "See it before", es: "Ver cómo estaba" }) + '</span><span class="b">' + bi({ en: "Clean it again", es: "Limpiar otra vez" }) + "</span></button></div></div>");
    o.push('<div class="cue" aria-hidden="true"><i></i></div></div></section>');

    /* services, real photos */
    if (services.length) {
      o.push('<section class="svc" id="services"><h2 class="h2">' + bi(F.services_title || { en: "Pick the clean you need.", es: "Elige la limpieza que necesitas." }) + '</h2><div class="cards">');
      services.forEach(function (x) { o.push('<article class="card">' + (x.ph ? '<div class="ci" data-suds><span class="dust" aria-hidden="true"></span>' + img(x.ph) + "</div>" : "") + "<h3>" + bi(x.s.name) + "</h3>" + bi(x.s.text, "p") + "</article>"); });
      o.push("</div></section>");
    }
    if (prices.length) {
      o.push('<section class="prices" id="prices"><div><h2 class="h2">' + bi(F.prices_title || { en: "What it costs.", es: "Cuánto cuesta." }) + "</h2>" + (F.sample ? '<p class="fine">' + bi({ en: "Example prices for a sample design.", es: "Precios de ejemplo para un diseño de muestra." }) + "</p>" : "") + '</div><ul class="plist">');
      prices.forEach(function (p) { var u = pair(p.unit); o.push("<li><div><h3>" + bi(p.name) + "</h3>" + (pair(p.note).en ? bi(p.note, "p") : "") + '</div><p class="pr">' + (p.from !== false ? bi({ en: "From", es: "Desde" }, "small") + " " : "") + "<b>" + esc(p.price) + "</b>" + (u.en ? " " + bi(u, "small") : "") + "</p></li>"); });
      o.push("</ul></section>");
    }
    var proc = (F.process || []).slice(0, 3);
    if (proc.length) {
      o.push('<section class="proc" id="process"><h2 class="h2">' + bi({ en: "How it goes.", es: "Cómo es." }) + "</h2><ol>");
      proc.forEach(function (p, i) { o.push('<li><i aria-hidden="true">' + (i + 1) + "</i><div><h3>" + bi(p.title) + "</h3>" + bi(p.text, "p") + "</div></li>"); });
      o.push("</ol></section>");
    }
    var C = F.contact || {};
    o.push('<section class="contact" id="contact"><h2 class="big">' + bi(C.title || { en: "Come home to clean.", es: "Llega a una casa limpia." }) + "</h2>" + (tel ? '<a class="phone" href="tel:' + tel + '">' + esc(phone) + "</a>" : "") + "<dl>" + (B.hours ? "<div><dt>" + bi({ en: "Hours", es: "Horario" }) + "</dt><dd>" + bi(B.hours) + "</dd></div>" : "") + (B.area ? "<div><dt>" + bi({ en: "Service area", es: "Zona de servicio" }) + "</dt><dd>" + bi(B.area) + "</dd></div>" : "") + (B.email ? '<div><dt>' + bi({ en: "Email", es: "Correo" }) + '</dt><dd><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a></dd></div>" : "") + "</dl></section>");
    o.push('<footer class="ft"><p class="brand" translate="no">' + esc(name) + "</p>" + (F.sample ? "<p>" + bi({ en: "Sample design. " + name + " is an example business used to show this design.", es: "Diseño de muestra. " + name + " es un negocio de ejemplo usado para mostrar este diseño." }) + "</p>" : "") +
      '<details id="privacy"><summary>' + bi({ en: "Privacy", es: "Privacidad" }) + "</summary><p>" + bi({ en: "This site has no tracking and sells nothing about you. If you call or text " + name + ", they only receive what you choose to send.", es: "Este sitio no rastrea ni vende nada sobre ti. Si llamas o escribes a " + name + ", solo reciben lo que tú decides enviar." }) + "</p></details>" +
      '<details id="terms"><summary>' + bi({ en: "Terms", es: "Términos" }) + "</summary><p>" + bi({ en: "Prices and timing are confirmed by " + name + " before any work starts. The room at the top is an example made from licensed photos. Other photos show real work or licensed stock.", es: "Los precios y tiempos los confirma " + name + " antes de empezar cualquier trabajo. El cuarto de arriba es un ejemplo hecho con fotos con licencia. Las demás fotos muestran trabajo real o fotos de archivo con licencia." }) + "</p></details>" +
      '<p class="by"><a href="#privacy">' + bi({ en: "Privacy", es: "Privacidad" }) + '</a> <a href="#terms">' + bi({ en: "Terms", es: "Términos" }) + '</a></p><p class="by">' + bi({ en: "Website by", es: "Sitio web por" }) + ' <a href="https://sebasites.com">Seba Sites</a></p></footer>');
    if (tel) o.push('<nav class="bar" aria-label="' + (lang === "es" ? "Contacto" : "Contact") + '"><a href="tel:' + tel + '">' + bi({ en: "Call now", es: "Llamar ahora" }) + '</a><a href="sms:' + tel + '">' + bi({ en: "Text us", es: "Mandar texto" }) + "</a></nav>");
    var cfg = { look: { sofa: P.sofa, sat: P.sat, cushion: P.cushion } };
    o.push("<script>" + js(cfg) + "</" + "script>" + (opts.sceneInline ? "<script>" + opts.sceneInline + "</" + "script><script>SebaRoom()</" + "script>" : '<script src="' + esc(base + "photo-room.js") + '" async onload="SebaRoom()"></' + "script>") + "</body></html>");
    return o.join("");
  }

  function css(acc, onAcc, P) {
    return [
      ":root{--acc:" + acc + ";--on:" + onAcc + ";--ink:" + P.ink + ";--page:" + P.page + ";--deep:" + P.deep + ";--k:0;--disp:Gabarito,'Trebuchet MS',sans-serif;--body:Figtree,system-ui,sans-serif}",
      "*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--page);-webkit-text-size-adjust:100%}body{margin:0;color:var(--ink);font:17px/1.55 var(--body);padding-bottom:calc(84px + env(safe-area-inset-bottom))}",
      "img{display:block;width:100%;height:100%;object-fit:cover}a{color:inherit}h1,h2,h3,p,ul{margin:0}h1,h2,h3{font-family:var(--disp);text-wrap:balance}",
      ".strip{background:var(--ink);color:var(--page);text-align:center;font:600 13px/1 var(--body);padding:calc(9px + env(safe-area-inset-top)) 16px 9px}",
      ".hd{position:sticky;top:env(safe-area-inset-top);z-index:20;height:58px;margin-bottom:-58px;display:flex;justify-content:space-between;align-items:center;padding:0 20px;pointer-events:none}.hd>*{pointer-events:auto}",
      ".brand{font:900 23px/1 var(--disp);letter-spacing:-.02em;text-decoration:none}.hd .brand.long{font-size:17px;max-width:calc(100vw - 150px)}.hd .brand{background:rgba(255,255,255,.72);padding:10px 14px 11px;border-radius:12px;margin-left:-6px}",
      ".lg{display:flex;background:rgba(255,255,255,.72);border-radius:12px;padding:3px}.lg button{border:0;background:none;color:var(--ink);font:800 13px/1 var(--body);min-width:40px;height:36px;border-radius:9px;cursor:pointer}.lg button[aria-pressed=true]{background:var(--ink);color:#fff}",
      "a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid var(--acc);outline-offset:3px}",
      ".room{position:relative}.s3 .room{height:470vh;height:470svh}",
      ".stage{overflow:hidden;position:relative;background:#c9c8c1}",
      ".s3 .stage{position:sticky;top:0;height:100vh;height:100svh}",
      ".gl{position:relative;margin:0}.s3 .gl{position:absolute;inset:0}.gl canvas{position:absolute;inset:0;width:100%!important;height:100%!important;touch-action:pan-y}.s3 .still{visibility:hidden}.still{height:auto}",
      ".tx{padding:18px 20px;position:relative}.s3 .tx{z-index:2;position:absolute;left:0;right:0;top:76px;opacity:0;visibility:hidden;transform:translateY(26px);transition:opacity .3s,transform .45s,visibility 0s .35s;pointer-events:none}.s3 .tx.up{transform:translateY(-26px)}.s3 .tx.on{opacity:1;visibility:visible;transform:none;transition:opacity .45s .12s,transform .7s .12s cubic-bezier(.2,.8,.2,1),visibility 0s}.tx a,.tx button{pointer-events:auto}",
      ".kick{font:800 15px/1.3 var(--body);margin-bottom:10px}h1{font-weight:900;font-size:clamp(44px,13vw,64px);line-height:.92;letter-spacing:-.035em}.sub{margin-top:12px;max-width:34ch;font-weight:600}.cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}",
      ".s3 .t0 .cta{display:none}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 22px;border-radius:14px;border:0;font:800 17px/1 var(--body);text-decoration:none;cursor:pointer}.pri{background:var(--acc);color:var(--on)}.sec{background:#fff;color:var(--ink)}",
      ".tx h2{font-size:clamp(42px,12.4vw,60px);font-weight:900;letter-spacing:-.035em;line-height:.92;max-width:10ch}.t4 h2{max-width:12ch}[data-before] .b,[data-before][aria-pressed=true] .a{display:none}[data-before][aria-pressed=true] .b{display:inline}",
      "",
      "",
      "",
      "",
      "",
      ".cue{display:none}@media(min-width:900px){.s3 .cue{position:absolute;left:50%;bottom:calc(92px + env(safe-area-inset-bottom));display:block;width:26px;height:42px;margin-left:-13px;border:2.5px solid var(--ink);border-radius:14px;transition:opacity .3s}}.cue i{position:absolute;left:50%;top:7px;width:4px;height:9px;margin-left:-2px;border-radius:2px;background:var(--ink);animation:cue 1.6s infinite}.moved .cue{opacity:0}@keyframes cue{0%{transform:none;opacity:1}80%,100%{transform:translateY(14px);opacity:0}}",
      /* below the house */
      ".svc,.prices,.contact{padding:76px 20px}.svc{overflow:hidden;overflow:clip}",
      ".h2{font-size:clamp(40px,11.5vw,76px);font-weight:900;letter-spacing:-.035em;line-height:.94;margin-bottom:28px;max-width:12ch}.cards{display:grid;gap:36px}.card{perspective:1100px}.ci{position:relative;aspect-ratio:4/3;border-radius:14px;overflow:hidden;margin-bottom:18px;box-shadow:0 26px 50px -22px rgba(30,30,20,.5);transform:rotateX(calc(var(--t,0)*16deg)) rotateY(calc(var(--t,0)*var(--d,-14deg))) translateZ(calc(var(--t,0)*-60px));will-change:transform}.card:nth-child(even) .ci{--d:14deg}.card h3{font-size:27px;font-weight:700;line-height:1.05;letter-spacing:-.02em;margin-bottom:6px}.card p{max-width:40ch}",
      ".dust{display:none}.suds .dust{display:block;position:absolute;inset:0;z-index:1;background:repeating-radial-gradient(circle at 20% 130%,rgba(120,108,88,.16) 0 7px,rgba(150,138,116,.1) 8px 15px),rgba(150,139,118,.62);backdrop-filter:saturate(.35) brightness(.82);-webkit-backdrop-filter:saturate(.35) brightness(.82);clip-path:polygon(0 0,150% 0,120% 100%,0 100%);transition:clip-path 1.5s cubic-bezier(.5,.05,.2,1)}.suds .on .dust{clip-path:polygon(0 0,0 0,-30% 100%,0 100%)}.suds .ci::after{content:'';position:absolute;inset:-10% auto -10% 100%;width:26%;z-index:2;transform:skewX(-14deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.95) 40%,rgba(255,255,255,.55) 70%,transparent);transition:left 1.5s cubic-bezier(.5,.05,.2,1)}.suds .ci.on::after{left:-40%}",
      ".prices{background:var(--deep);color:#fff}.fine{font-size:15px;opacity:.8;margin:-12px 0 20px}.plist{list-style:none;padding:0}.plist li{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;border-top:1px solid rgba(255,255,255,.22)}.plist h3{font-size:21px;font-weight:700;line-height:1.15}.plist li div p{font-size:15px;opacity:.82;margin-top:3px}.pr{text-align:right;white-space:nowrap}.pr b{font:900 32px/1 var(--disp);letter-spacing:-.02em}.pr small{font-size:14px;opacity:.85}",
      ".proc{padding:76px 20px}.proc ol{list-style:none;margin:0;padding:0;display:grid;gap:26px}.proc li{display:grid;grid-template-columns:52px 1fr;gap:16px}.proc i{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--deep);color:#fff;font:900 24px/1 var(--disp)}.proc h3{font-size:25px;font-weight:700;line-height:1.1;margin:3px 0 5px}.proc p{max-width:40ch}",
      ".contact{background:var(--acc);color:var(--on)}.big{font-size:clamp(50px,15vw,132px);font-weight:900;letter-spacing:-.04em;line-height:.88;max-width:9ch}.phone{display:inline-block;margin:24px 0;font:900 clamp(32px,9.6vw,64px)/1 var(--disp);letter-spacing:-.02em;text-decoration-thickness:3px;text-underline-offset:.14em}dl{margin:0;display:grid;gap:14px}dt{font-weight:800}dd{margin:0;max-width:40ch}",
      ".ft{padding:44px 20px 30px;font-size:15px}.ft p{max-width:62ch}.ft .brand{margin-bottom:10px}details{padding:12px 0}summary{cursor:pointer;font-weight:800;min-height:28px}.by{margin-top:14px}.by a{display:inline-block;padding:6px 14px 6px 0}",
      ".bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:30;display:grid;grid-template-columns:1.25fr 1fr;gap:8px}.bar a{display:flex;align-items:center;justify-content:center;height:56px;border-radius:16px;background:#fff;color:var(--ink);font:800 17px/1 var(--body);text-decoration:none;box-shadow:0 6px 20px rgba(20,40,40,.18)}.bar a:first-child{background:var(--acc);color:var(--on)}",
      "@media(max-height:700px) and (max-width:899px){h1{font-size:40px}.s3 .t0 .sub{font-size:15px}.tx h2{font-size:38px}}",
      "@media(min-width:900px){body{padding-bottom:0}.hd{height:84px;margin-bottom:-84px;padding:0 4vw}.brand,.hd .brand.long{font-size:30px;max-width:none}.still{height:92vh}",
      ".s3 .tx{left:4vw;right:auto;width:31vw;padding:0;top:42%;transform:translateY(calc(-50% + 34px))}.s3 .tx.up{transform:translateY(calc(-50% - 34px))}.s3 .tx.on{transform:translateY(-50%)}h1{font-size:clamp(56px,5.7vw,112px)}.kick{font-size:18px}.sub{font-size:20px;margin-top:20px}.cta{margin-top:26px}.tx h2{font-size:clamp(52px,5.4vw,104px)}",
      ".s3 .cue{bottom:28px}.svc,.prices,.contact{padding:120px 4vw}.cards{grid-template-columns:repeat(12,1fr);gap:56px 28px}.card:nth-child(4n+1){grid-column:1/8}.card:nth-child(4n+2){grid-column:8/13;margin-top:110px}.card:nth-child(4n+3){grid-column:1/6}.card:nth-child(4n){grid-column:6/13}.card:nth-child(3):last-child{grid-column:1/13}.card:nth-child(3):last-child .ci{height:36vw}.ci{aspect-ratio:auto;height:26vw}",
      ".proc{padding:120px 4vw}.proc ol{grid-template-columns:repeat(3,1fr);gap:40px}.proc li{grid-template-columns:1fr}.prices{display:grid;grid-template-columns:1fr 1.3fr;gap:6vw}.contact{display:grid;grid-template-columns:1.4fr 1fr;column-gap:5vw;align-items:end}.contact .big{grid-row:1/3}.contact .phone{align-self:end;margin:0 0 20px}.ft{padding:50px 4vw}.bar{display:none}}",
      "@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}.suds .dust,.suds .ci::after{display:none}.ci{transform:none}}"
    ].join("");
  }

  function js(cfg) {
    return "(" + function (cfg) {
      var H = document.documentElement, q = function (s) { return [].slice.call(document.querySelectorAll(s)); };
      function setLang(l, keep) {
        H.setAttribute("data-page-lang", l);
        q("body [data-en][data-es]").forEach(function (e) { e.textContent = e.getAttribute("data-" + l); }); H.setAttribute("lang", l);
        q("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === l ? "true" : "false"); });
        q("[data-en-alt]").forEach(function (a) { a.setAttribute("alt", a.getAttribute("data-" + l + "-alt")); });
        var t = document.querySelector("title[data-en]"); if (t) document.title = t.getAttribute("data-" + l);
        if (keep) try { localStorage.setItem("site_lang", l); } catch (e) {}
      }
      document.addEventListener("click", function (e) { var t = e.target.closest && e.target.closest("[data-set-lang]"); if (t) setLang(t.getAttribute("data-set-lang"), 1); });
      var s0 = ""; try { s0 = localStorage.getItem("site_lang") || ""; } catch (e) {} if (s0 === "es" || s0 === "en") setLang(s0);
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } }); }, { threshold: .2 });
        q("[data-suds]").forEach(function (c) { if (c.getBoundingClientRect().top > innerHeight) io.observe(c); else c.classList.add("on"); }); H.classList.add("suds");
      }
      addEventListener("load", function () { setTimeout(function () { q("img[loading=lazy]").forEach(function (i) { i.loading = "eager"; }); }, 400); });
      /* service photos lean back in 3D and settle flat as they come up */
      var cards = q(".ci"), still = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
      function lean() { cards.forEach(function (c) { var b = c.parentNode.getBoundingClientRect(), v = (b.top - innerHeight * .28) / (innerHeight * .72); c.style.setProperty("--t", Math.max(0, Math.min(1, v)).toFixed(3)); }); }
      if (!still && cards.length) { addEventListener("scroll", lean, { passive: true }); addEventListener("resize", lean); lean(); }
      window.SebaRoom = function () {
        if (!window.SebaScene || window.__room) return; window.__room = 1;
        var host = document.querySelector("[data-gl]"), tx = q(".tx"), cur = 0, off = function () { H.classList.remove("s3"); tx.forEach(function (t) { t.classList.remove("up"); }); };
        try { if (!document.createElement("canvas").getContext("webgl2")) return; } catch (e) { return; }
        cfg.track = document.querySelector(".room"); cfg.reduced = still; cfg.onFail = off;
        cfg.onP = function (p) {
          var c = p < .06 ? 0 : p < .39 ? 1 : p < .665 ? 2 : p < .88 ? 3 : 4; if (window.__scene && window.__scene.isBefore()) c = 4; H.classList.toggle("moved", p > .01);
          if (c !== cur) { cur = c; tx.forEach(function (t, j) { t.classList.toggle("on", j === c); t.classList.toggle("up", j < c); }); }
        };
        H.classList.add("s3");
        window.SebaScene.photoRoom(host, cfg).then(function (a) {
          window.__scene = a; var b = document.querySelector("[data-before]"), set = function (on) { a.before(on); b.setAttribute("aria-pressed", on ? "true" : "false"); };
          b.addEventListener("click", function () { set(!a.isBefore()); });
          var y = 0; addEventListener("scroll", function () { if (a.isBefore() && Math.abs(scrollY - y) > 140) set(false); if (!a.isBefore()) y = scrollY; }, { passive: true });
        }).catch(off);
      };
    }.toString() + ")(" + JSON.stringify(cfg).replace(/</g, "\\u003c") + ");";
  }

  var api = root.AnimatorDesigns = root.AnimatorDesigns || {};
  api["cleaning"] = render;
  if (typeof module !== "undefined" && module.exports) module.exports = { render: render };
})(typeof window !== "undefined" ? window : globalThis);
