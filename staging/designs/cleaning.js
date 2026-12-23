/* Seba Sites design: HOUSE CLEANING, "Open House" (Claude, Dec 23, 2026)
   Seba's cleaning house idea in real 3D. The engine only fills the site-json.
   - First screen: the company van pulls up to a Miami house, with the client's
     own name and phone painted on it.
   - Scroll: the front opens like a dollhouse. Living room, kitchen, bathroom,
     bedroom: a wave of soap crosses each messy room, things fly back to where
     they belong. Tap a room (or the button) for before / after.
   - Finale: the camera pulls back to the whole clean house. No people in it.
   - Then real photos, prices, and the ask. The page itself starts dusty and
     gets cleaner with the house.
   The house paint changes per client, so two cleaning sites do not match.
   The 3D lives in one ready file (scenes/clean-house.js, source in
   animator/scenes/clean-house/). If it cannot load, the page shows a still of
   the house and every word stays readable.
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

  /* house paints: wall, shutters and sofa, bedspread, clean sky top / bottom, tint for the page */
  var PAINTS = [
    { wall: "#f2a184", accent: "#2f8f8a", bed: "#e9836a", sky: ["#8fd3e8", "#e9f7f4"], page: "#e9f7f4", ink: "#0f3d3c" },
    { wall: "#f3cf7a", accent: "#2d6fa3", bed: "#4d8fc0", sky: ["#86c5f0", "#e8f3fb"], page: "#e8f3fb", ink: "#12304d" },
    { wall: "#a9cdb4", accent: "#b9553c", bed: "#d9775c", sky: ["#a5dcd8", "#eff8ee"], page: "#eef7ec", ink: "#1d3b30" },
    { wall: "#a7c6df", accent: "#8a3f5c", bed: "#c46b86", sky: ["#f5c9b8", "#fdf0ea"], page: "#fbeee9", ink: "#3a2036" }
  ];
  /* what gets done in each room: plain cleaning tasks, no promises */
  var ROOMS = [
    { n: { en: "Living room", es: "La sala" }, t: [{ en: "Everything back in its place", es: "Todo de vuelta en su lugar" }, { en: "Floors vacuumed and mopped", es: "Pisos aspirados y trapeados" }, { en: "Shelves and tables dusted", es: "Repisas y mesas sin polvo" }] },
    { n: { en: "Kitchen", es: "La cocina" }, t: [{ en: "Dishes done, counters wiped", es: "Platos lavados, encimeras limpias" }, { en: "Stove and sink scrubbed", es: "Estufa y fregadero restregados" }, { en: "Trash taken out", es: "La basura, afuera" }] },
    { n: { en: "Bathroom", es: "El baño" }, t: [{ en: "Tub, toilet and tile scrubbed", es: "Tina, inodoro y azulejos restregados" }, { en: "Mirror and faucets shined", es: "Espejo y llaves brillantes" }, { en: "Fresh towels hung", es: "Toallas limpias colgadas" }] },
    { n: { en: "Bedroom", es: "El cuarto" }, t: [{ en: "Bed made", es: "Cama tendida" }, { en: "Clothes off the floor", es: "Ropa recogida del piso" }, { en: "Nightstands and windows wiped", es: "Mesitas y ventanas limpias" }] }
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
    o.push('<header class="hd" id="top"><a class="brand" href="#top" translate="no">' + esc(name) + '</a><div class="lg" role="group" aria-label="Language"><button data-set-lang="en" aria-pressed="' + (lang === "en") + '">EN</button><button data-set-lang="es" aria-pressed="' + (lang === "es") + '">ES</button></div></header>');

    /* the house */
    o.push('<section class="house" id="story"><div class="stage"><figure class="gl" data-gl><img class="still" src="' + esc(opts.still || base + "clean-house.webp") + '" alt="' + (lang === "es" ? "Casa de dos pisos abierta como casa de muñecas, con los cuartos limpios" : "Two-story house opened like a dollhouse, every room clean") + '" data-en-alt="Two-story house opened like a dollhouse, every room clean" data-es-alt="Casa de dos pisos abierta como casa de muñecas, con los cuartos limpios"></figure>');
    o.push('<div class="tx t0 on"><p class="kick">' + bi(H.kicker) + "</p><h1>" + bi(H.headline) + '</h1><p class="sub">' + bi(H.sub) + '</p><div class="cta">' + call("pri", { en: "Call " + phone, es: "Llama al " + phone }) + '</div></div>');
    o.push('<div class="tx t1"><h2 class="mid">' + bi({ en: "Let’s look inside.", es: "Vamos a ver adentro." }) + "</h2></div>");
    ROOMS.forEach(function (r, i) {
      o.push('<div class="tx room" data-room="' + i + '"><h2>' + bi(r.n) + "</h2><ul>" + r.t.map(function (t) { return "<li>" + bi(t) + "</li>"; }).join("") + '</ul><button class="btn wipe" type="button" data-toggle="' + i + '"><span class="a">' + bi({ en: "Tap to clean", es: "Toca para limpiar" }) + '</span><span class="b">' + bi({ en: "See it before", es: "Ver cómo estaba" }) + "</span></button></div>");
    });
    o.push('<div class="tx t6"><h2>' + bi((F.story && F.story.title) || { en: "The whole house, clean.", es: "Toda la casa, limpia." }) + '</h2><div class="cta">' + call("pri", { en: "Get my price", es: "Quiero mi precio" }) + (prices.length ? '<a class="btn sec" href="#prices">' + bi({ en: "See prices", es: "Ver precios" }) + "</a>" : "") + "</div></div>");
    o.push('<div class="cue" aria-hidden="true"><i></i></div></div><div class="track" aria-hidden="true">' + ["s0", "s1", "sr", "sr", "sr", "sr", "s6"].map(function (c) { return '<div class="' + c + '" data-step></div>'; }).join("") + "</div></section>");

    /* services, real photos */
    if (services.length) {
      o.push('<section class="svc" id="services"><h2 class="h2">' + bi(F.services_title || { en: "Pick the clean you need.", es: "Elige la limpieza que necesitas." }) + '</h2><div class="cards">');
      services.forEach(function (x) { o.push('<article class="card">' + (x.ph ? '<div class="ci" data-suds>' + img(x.ph) + "</div>" : "") + "<h3>" + bi(x.s.name) + "</h3>" + bi(x.s.text, "p") + "</article>"); });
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
    o.push('<section class="contact" id="contact"><h2 class="big">' + bi(C.title || { en: "Come home to clean.", es: "Llega a una casa limpia." }) + "</h2>" + (tel ? '<a class="phone" href="tel:' + tel + '">' + esc(phone) + "</a>" : "") + "<dl>" + (B.hours ? "<div><dt>" + bi({ en: "Hours", es: "Horario" }) + "</dt><dd>" + bi(B.hours) + "</dd></div>" : "") + (B.area ? "<div><dt>" + bi({ en: "Service area", es: "Zona de servicio" }) + "</dt><dd>" + bi(B.area) + "</dd></div>" : "") + (B.email ? '<div><dt>Email</dt><dd><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a></dd></div>" : "") + "</dl></section>");
    o.push('<footer class="ft"><p class="brand" translate="no">' + esc(name) + "</p>" + (F.sample ? "<p>" + bi({ en: "Sample design. " + name + " is an example business used to show this design.", es: "Diseño de muestra. " + name + " es un negocio de ejemplo usado para mostrar este diseño." }) + "</p>" : "") +
      '<details id="privacy"><summary>' + bi({ en: "Privacy", es: "Privacidad" }) + "</summary><p>" + bi({ en: "This site has no tracking and sells nothing about you. If you call or text " + name + ", they only receive what you choose to send.", es: "Este sitio no rastrea ni vende nada sobre ti. Si llamas o escribes a " + name + ", solo reciben lo que tú decides enviar." }) + "</p></details>" +
      '<details id="terms"><summary>' + bi({ en: "Terms", es: "Términos" }) + "</summary><p>" + bi({ en: "Prices and timing are confirmed by " + name + " before any work starts. The house is an illustration. Photos show real work or licensed stock.", es: "Los precios y tiempos los confirma " + name + " antes de empezar cualquier trabajo. La casa es una ilustración. Las fotos muestran trabajo real o fotos de archivo con licencia." }) + "</p></details>" +
      '<p class="by"><a href="#privacy">' + bi({ en: "Privacy", es: "Privacidad" }) + '</a> <a href="#terms">' + bi({ en: "Terms", es: "Términos" }) + '</a></p><p class="by">' + bi({ en: "Website by", es: "Sitio web por" }) + ' <a href="https://sebasites.com">Seba Sites</a></p></footer>');
    if (tel) o.push('<nav class="bar" aria-label="' + (lang === "es" ? "Contacto" : "Contact") + '"><a href="tel:' + tel + '">' + bi({ en: "Call now", es: "Llamar ahora" }) + '</a><a href="sms:' + tel + '">' + bi({ en: "Text us", es: "Mandar texto" }) + "</a></nav>");
    var cfg = { name: name, phone: phone, ink: P.ink, font: "Gabarito, sans-serif", colors: { wall: P.wall, accent: P.accent, bed: P.bed, van: acc } };
    o.push("<script>" + js(cfg) + "</" + "script>" + (opts.sceneInline ? "<script>" + opts.sceneInline + "</" + "script><script>SebaHouse()</" + "script>" : '<script src="' + esc(base + "clean-house.js") + '" async onload="SebaHouse()"></' + "script>") + "</body></html>");
    return o.join("");
  }

  function css(acc, onAcc, P) {
    return [
      ":root{--acc:" + acc + ";--on:" + onAcc + ";--ink:" + P.ink + ";--page:" + P.page + ";--sky1:" + P.sky[0] + ";--sky2:" + P.sky[1] + ";--trim:" + P.accent + ";--k:0;--disp:Gabarito,'Trebuchet MS',sans-serif;--body:Figtree,system-ui,sans-serif}",
      "*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--page);-webkit-text-size-adjust:100%}body{margin:0;color:var(--ink);font:17px/1.55 var(--body);padding-bottom:calc(84px + env(safe-area-inset-bottom))}",
      "img{display:block;width:100%;height:100%;object-fit:cover}a{color:inherit}h1,h2,h3,p,ul{margin:0}h1,h2,h3{font-family:var(--disp);text-wrap:balance}",
      ".strip{background:var(--ink);color:var(--page);text-align:center;font:600 13px/1 var(--body);padding:calc(9px + env(safe-area-inset-top)) 16px 9px}",
      ".hd{position:sticky;top:env(safe-area-inset-top);z-index:20;height:58px;margin-bottom:-58px;display:flex;justify-content:space-between;align-items:center;padding:0 20px;pointer-events:none}.hd>*{pointer-events:auto}",
      ".brand{font:900 23px/1 var(--disp);letter-spacing:-.02em;text-decoration:none}.hd .brand{background:rgba(255,255,255,.72);padding:10px 14px 11px;border-radius:12px;margin-left:-6px}",
      ".lg{display:flex;background:rgba(255,255,255,.72);border-radius:12px;padding:3px}.lg button{border:0;background:none;color:var(--ink);font:800 13px/1 var(--body);min-width:40px;height:36px;border-radius:9px;cursor:pointer}.lg button[aria-pressed=true]{background:var(--ink);color:#fff}",
      "a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid var(--acc);outline-offset:3px}",
      ".house{position:relative}",
      ".stage{overflow:hidden;background:linear-gradient(var(--sky1),var(--sky2) 72%)}",
      ".s3 .stage{position:sticky;top:0;height:100vh;height:100svh}.stage::before{content:'';position:absolute;inset:0;background:linear-gradient(#b3a78f,#dcd2bd 72%);opacity:0}.s3 .stage::before{opacity:calc(1 - var(--k))}",
      ".stage::after{content:'';position:absolute;inset:50% 0 0;background:linear-gradient(transparent,var(--sky2) 22%);opacity:0;transition:opacity .5s;pointer-events:none}.s3 .stage.rm::after{opacity:1}.gl{position:relative;margin:0}.s3 .gl{position:absolute;inset:0}.gl canvas{position:absolute;inset:0;width:100%!important;height:100%!important;touch-action:pan-y}.s3 .still{display:none}.still{height:auto;padding-top:58px}",
      ".tx{padding:18px 20px;position:relative}.s3 .tx{z-index:2;position:absolute;left:0;right:0;bottom:calc(84px + env(safe-area-inset-bottom));opacity:0;visibility:hidden;transform:translateY(16px);transition:opacity .35s,transform .45s,visibility 0s .35s;pointer-events:none}.s3 .tx.on{opacity:1;visibility:visible;transform:none;transition:opacity .45s .1s,transform .55s .1s,visibility 0s}.tx a,.tx button{pointer-events:auto}",
      ".s3 .t0{bottom:auto;top:74px}.kick{font:800 15px/1.3 var(--body);margin-bottom:10px}h1{font-weight:900;font-size:clamp(44px,13vw,64px);line-height:.92;letter-spacing:-.035em}.sub{margin-top:12px;max-width:34ch;font-weight:600}.cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}",
      ".s3 .t0 .cta{display:none}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 22px;border-radius:14px;border:0;font:800 17px/1 var(--body);text-decoration:none;cursor:pointer}.pri{background:var(--acc);color:var(--on)}.sec{background:#fff;color:var(--ink)}",
      ".mid{font-size:clamp(38px,11vw,60px);font-weight:900;letter-spacing:-.03em;line-height:.95;text-align:center}",
      ".room h2,.t6 h2{font-size:clamp(42px,12.5vw,60px);font-weight:900;letter-spacing:-.035em;line-height:.92}.room ul{list-style:none;padding:0;margin:12px 0 16px}.room li{position:relative;padding:3px 0 3px 32px;font-weight:600}",
      ".room li::before{content:'';position:absolute;left:0;top:6px;width:20px;height:20px;border-radius:6px;border:2.5px solid var(--ink);transition:background .25s,border-color .25s}.room li::after{content:'';position:absolute;left:7px;top:9px;width:6px;height:11px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(42deg) scale(0);transition:transform .3s cubic-bezier(.3,1.8,.5,1)}",
      ".room.clean li::before,html:not(.s3) .room li::before{background:var(--trim);border-color:var(--trim)}.room.clean li::after,html:not(.s3) .room li::after{transform:rotate(42deg) scale(1)}.room li:nth-child(2)::before,.room li:nth-child(2)::after{transition-delay:.6s}.room li:nth-child(3)::before,.room li:nth-child(3)::after{transition-delay:1.2s}",
      ".wipe{background:var(--ink);color:#fff;display:none}.s3 .wipe{display:inline-flex}.wipe .b,.clean .wipe .a{display:none}.clean .wipe .b{display:inline}.clean .wipe{background:#fff;color:var(--ink)}",
      ".track{display:none}.s3 .track{display:block;margin-top:-100vh;margin-top:-100svh;pointer-events:none}.s0{height:100vh;height:100svh}.s1{height:75vh}.sr{height:115vh}.s6{height:135vh}",
      ".cue{display:none}@media(min-width:900px){.s3 .cue{position:absolute;left:50%;bottom:calc(92px + env(safe-area-inset-bottom));display:block;width:26px;height:42px;margin-left:-13px;border:2.5px solid var(--ink);border-radius:14px;transition:opacity .3s}}.cue i{position:absolute;left:50%;top:7px;width:4px;height:9px;margin-left:-2px;border-radius:2px;background:var(--ink);animation:cue 1.6s infinite}.moved .cue{opacity:0}@keyframes cue{0%{transform:none;opacity:1}80%,100%{transform:translateY(14px);opacity:0}}",
      /* below the house */
      ".svc,.prices,.contact{padding:76px 20px}.svc{background:radial-gradient(circle at 88% 6%,#fff 0 70px,transparent 71px),radial-gradient(circle at 74% 11%,rgba(255,255,255,.7) 0 26px,transparent 27px),radial-gradient(circle at 4% 62%,rgba(255,255,255,.75) 0 96px,transparent 97px),var(--sky2)}",
      ".h2{font-size:clamp(40px,11.5vw,76px);font-weight:900;letter-spacing:-.035em;line-height:.94;margin-bottom:28px;max-width:12ch}.cards{display:grid;gap:36px}.ci{position:relative;aspect-ratio:4/3;border-radius:22px;overflow:hidden;margin-bottom:14px}.card h3{font-size:27px;font-weight:700;line-height:1.05;letter-spacing:-.02em;margin-bottom:6px}.card p{max-width:40ch}",
      ".suds .ci img{clip-path:circle(var(--r,0%) at 18% 88%);transition:clip-path 1.3s cubic-bezier(.3,.7,.2,1)}.suds .ci{background:#fff}.suds .ci.on{--r:140%}",
      ".prices{background:var(--ink);color:#fff}.fine{font-size:15px;opacity:.8;margin:-12px 0 20px}.plist{list-style:none;padding:0}.plist li{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;border-top:1px solid rgba(255,255,255,.22)}.plist h3{font-size:21px;font-weight:700;line-height:1.15}.plist li div p{font-size:15px;opacity:.82;margin-top:3px}.pr{text-align:right;white-space:nowrap}.pr b{font:900 32px/1 var(--disp);letter-spacing:-.02em}.pr small{font-size:14px;opacity:.85}",
      ".proc{padding:76px 20px;background:radial-gradient(circle at 92% 88%,#fff 0 84px,transparent 85px),radial-gradient(circle at 76% 97%,rgba(255,255,255,.7) 0 30px,transparent 31px),var(--sky2)}.proc ol{list-style:none;margin:0;padding:0;display:grid;gap:26px}.proc li{display:grid;grid-template-columns:52px 1fr;gap:16px}.proc i{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#fff;box-shadow:inset -5px -6px 0 var(--sky1);font:900 24px/1 var(--disp)}.proc h3{font-size:25px;font-weight:700;line-height:1.1;margin:3px 0 5px}.proc p{max-width:40ch}",
      ".contact{background:var(--acc);color:var(--on)}.big{font-size:clamp(50px,15vw,132px);font-weight:900;letter-spacing:-.04em;line-height:.88;max-width:9ch}.phone{display:inline-block;margin:24px 0;font:900 clamp(32px,9.6vw,64px)/1 var(--disp);letter-spacing:-.02em;text-decoration-thickness:3px;text-underline-offset:.14em}dl{margin:0;display:grid;gap:14px}dt{font-weight:800}dd{margin:0;max-width:40ch}",
      ".ft{padding:44px 20px 30px;font-size:15px}.ft p{max-width:62ch}.ft .brand{margin-bottom:10px}details{padding:12px 0}summary{cursor:pointer;font-weight:800;min-height:28px}.by{margin-top:14px}.by a{display:inline-block;padding:6px 14px 6px 0}",
      ".bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:30;display:grid;grid-template-columns:1.25fr 1fr;gap:8px}.bar a{display:flex;align-items:center;justify-content:center;height:56px;border-radius:16px;background:#fff;color:var(--ink);font:800 17px/1 var(--body);text-decoration:none;box-shadow:0 6px 20px rgba(20,40,40,.18)}.bar a:first-child{background:var(--acc);color:var(--on)}",
      "@media(max-height:700px) and (max-width:899px){h1{font-size:40px}.s3 .t0 .sub{font-size:15px}.room h2,.t6 h2{font-size:38px}.room ul{margin:8px 0 10px}}",
      "@media(min-width:900px){body{padding-bottom:0}.hd{height:84px;margin-bottom:-84px;padding:0 4vw}.brand{font-size:30px}.still{height:92vh;object-fit:contain}",
      ".s3 .tx{left:4vw;right:auto;width:34vw;padding:0;bottom:auto;top:50%;transform:translateY(calc(-50% + 20px))}.s3 .tx.on{transform:translateY(-50%)}.s3 .t0{top:50%}.s3 .t0 .cta{display:flex}h1{font-size:clamp(60px,6.6vw,124px)}.kick{font-size:18px}.sub{font-size:20px;margin-top:20px}.cta{margin-top:26px}.mid{text-align:left;font-size:clamp(56px,6vw,110px)}.room h2,.t6 h2{font-size:clamp(60px,6.4vw,118px)}.room ul{margin:22px 0 26px}.room li{font-size:20px;padding:5px 0 5px 36px}.room li::before{top:10px}.room li::after{top:13px}",
      ".s3 .cue{bottom:28px}.stage::after{inset:0 50% 0 0;background:linear-gradient(90deg,var(--sky2) 62%,transparent)}.svc,.prices,.contact{padding:120px 4vw}.cards{grid-template-columns:repeat(12,1fr);gap:56px 28px}.card:nth-child(4n+1){grid-column:1/8}.card:nth-child(4n+2){grid-column:8/13;margin-top:110px}.card:nth-child(4n+3){grid-column:1/6}.card:nth-child(4n){grid-column:6/13}.ci{aspect-ratio:auto;height:26vw}",
      ".proc{padding:120px 4vw}.proc ol{grid-template-columns:repeat(3,1fr);gap:40px}.proc li{grid-template-columns:1fr}.prices{display:grid;grid-template-columns:1fr 1.3fr;gap:6vw}.contact{display:grid;grid-template-columns:1.4fr 1fr;column-gap:5vw;align-items:end}.contact .big{grid-row:1/3}.contact .phone{align-self:end;margin:0 0 20px}.ft{padding:50px 4vw}.bar{display:none}}",
      "@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}.suds .ci{--r:140%}}"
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
      window.SebaHouse = function () {
        if (!window.SebaScene || window.__house) return; window.__house = 1;
        var host = document.querySelector("[data-gl]"), steps = q("[data-step]"), tx = q(".tx"), api, cur = -1;
        function off() { H.classList.remove("s3"); }
        var fonts = document.fonts && document.fonts.load ? Promise.race([document.fonts.load("800 60px Gabarito"), new Promise(function (r) { setTimeout(r, 1500); })]) : Promise.resolve();
        try { var t = document.createElement("canvas"); if (!t.getContext("webgl2")) return; } catch (e) { return; }
        fonts.catch(function () {}).then(function () {
          H.classList.add("s3"); cur = -2; onScroll(); cfg.steps = steps; cfg.onFail = off;
          cfg.onClean = function (k) { H.style.setProperty("--k", k.toFixed(3)); };
          cfg.onRoom = function (i, c) { var r = document.querySelector('[data-room="' + i + '"]'); if (r) r.classList.toggle("clean", c); };
          return window.SebaScene.cleanHouse(host, cfg);
        }).then(function (a) {
          api = window.__scene = a; onScroll();
          q("[data-toggle]").forEach(function (b) { b.addEventListener("click", function () { a.toggle(+b.getAttribute("data-toggle")); }); });
          a.canvas.addEventListener("click", function (e) { var i = a.pick(e.clientX, e.clientY); if (i >= 0) a.toggle(i); });
        }).catch(off);
        function onScroll() {
          var mid = innerHeight * .5, c = 0; steps.forEach(function (s, j) { var b = s.getBoundingClientRect(); if (b.top <= mid && (b.top + b.height * .0) <= mid) c = j; });
          var b = steps[c].getBoundingClientRect(), f = (mid - b.top) / b.height; H.classList.toggle("moved", scrollY > 60);
          document.querySelector(".stage").classList.toggle("rm", c > 1 || (c === 1 && innerWidth >= 900)); var show = f > .86 && c < 6 ? -1 : c; if (show !== cur) { cur = show; tx.forEach(function (t, j) { t.classList.toggle("on", j === show); }); }
        }
        addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); setTimeout(onScroll, 0);
      };
    }.toString() + ")(" + JSON.stringify(cfg).replace(/</g, "\\u003c") + ");";
  }

  var api = root.AnimatorDesigns = root.AnimatorDesigns || {};
  api["cleaning"] = render;
  if (typeof module !== "undefined" && module.exports) module.exports = { render: render };
})(typeof window !== "undefined" ? window : globalThis);
