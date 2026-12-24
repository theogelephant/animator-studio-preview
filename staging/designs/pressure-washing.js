/* Seba Sites design: PRESSURE WASHING, "Clean Line" (Claude, Dec 23, 2026)
   One ready page for the trade. The engine only fills the same site-json the
   templates take; this file turns it into the finished page. No libraries.
   The idea: the whole site is the moment a surface gets clean.
   - First screen: the hero photo starts grimy, a water line sweeps across and
     leaves it clean; then the line is a slider the visitor drags.
   - Surfaces: every service photo is dull until it scrolls in, then rinses clean.
   - Price builder: tap the surfaces you need, the starting total adds up, one
     tap texts the list to the business.
   - Process: a water line fills as you scroll the three steps.
   Content is visible without scripts; motion is added on top and stops under
   reduced motion. Usage: AnimatorDesigns["pressure washing"](fill) -> html */
(function (root) {
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pair(p) { p = p || {}; return { en: String(p.en || p.es || ""), es: String(p.es || p.en || "") }; }
  function bi(p, tag, cls) {
    p = pair(p); tag = tag || "span";
    if (p.en === p.es) return "<" + tag + (cls ? ' class="' + cls + '"' : "") + ">" + esc(p.en) + "</" + tag + ">";
    /* one element holding both languages (data-en / data-es, the Animator's
       own switch pattern): the page's default language is printed, the
       switch swaps the text. Checkers and the door read the same pattern. */
    return "<" + tag + (cls ? ' class="' + cls + '"' : "") + ' data-en="' + esc(p.en) + '" data-es="' + esc(p.es) + '">' + esc(p[LANG]) + "</" + tag + ">";
  }
  /* Claude, Dec 24, 2026: a long word ("Professional") in this wide, heavy headline pushed the phone page sideways; size the headline to its longest word */
  function longFit(h) { var w = 0; [h && h.en, h && h.es].forEach(function (t) { String(t || "").split(/\s+/).forEach(function (x) { if (x.length > w) w = x.length; }); }); return w > 8 ? ' style="font-size:clamp(30px,' + Math.min(13, Math.floor(100 / w * 10) / 10) + 'vw,104px)"' : ""; }
  var LANG = "en";
  function src(ph) { var u = ph && (ph.url || ""); return /^https:\/\//.test(u) ? u : ""; }
  function alt(ph, lg) { var a = pair(ph && ph.alt); return esc(a[lg]); }
  function img(ph, cls, eager) {
    var u = src(ph); if (!u) return "";
    return '<img class="' + (cls || "") + '" src="' + esc(u) + '" alt="' + alt(ph, "en") + '" data-en-alt="' + alt(ph, "en") + '" data-es-alt="' + alt(ph, "es") + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  function digits(p) { return String(p || "").replace(/[^\d+]/g, ""); }
  function money(s) { var m = /\$?\s*([\d,]+(?:\.\d+)?)/.exec(String(s || "")); return m ? parseFloat(m[1].replace(/,/g, "")) : NaN; }

  function render(fill) {
    var F = fill || {}, B = F.business || {}, H = F.hero || {}, S = F.story || {}, L = F.look || {};
    var name = String(B.name || "Your business"), phone = String(B.phone || ""), tel = digits(phone);
    var acc = /^#[0-9a-f]{6}$/i.test(L.accent || "") ? L.accent : "#3fb3d3";
    var lang = F.lang_default === "es" ? "es" : "en"; LANG = lang;
    var heroPh = src(H.photo) ? H.photo : (S.after || {});
    var services = (F.services || []).slice(0, 5), prices = (F.prices || []).slice(0, 8), proc = (F.process || []).slice(0, 3);
    var gallery = (F.gallery || []).filter(function (g, i, a) { return src(g) && a.findIndex(function (x) { return src(x) === src(g); }) === i; }).slice(0, 6);
    var o = [];
    o.push('<!DOCTYPE html><html lang="' + lang + '" data-page-lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">');
    o.push('<title data-en="' + esc(name + " · " + pair(H.kicker).en) + '" data-es="' + esc(name + " · " + pair(H.kicker).es) + '">' + esc(name) + "</title>");
    o.push('<meta name="description" content="' + esc(pair(H.sub).en) + '"><meta name="robots" content="noindex">');
    o.push('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">');
    o.push("<style>" + css(acc) + "</style></head><body>");
    if (F.sample) o.push('<div class="strip">' + bi({ en: "Sample design by Seba Sites", es: "Diseño de muestra por Seba Sites" }) + "</div>");
    /* header */
    o.push('<header class="hd" id="top"><a class="brand" href="#top"><span class="drop" aria-hidden="true"></span>' + esc(name) + '</a><div class="lg" role="group" aria-label="Language"><button data-set-lang="en" aria-pressed="' + (lang === "en") + '">EN</button><button data-set-lang="es" aria-pressed="' + (lang === "es") + '">ES</button></div></header>');
    /* hero: grimy photo, the clean line sweeps, then drags */
    o.push('<section class="hero" aria-label="' + esc(name) + '"><div class="wipe" data-wipe><div class="ph dirty">' + img(heroPh, "", true) + '</div><div class="ph clean">' + img(heroPh, "", true) + '</div><div class="jet" aria-hidden="true"><span></span></div>' +
      '<input class="drag" type="range" min="0" max="100" value="100" aria-label="Before and after" data-en-aria="Before and after" data-es-aria="Antes y después"></div>' +
      '<div class="hero-tx"><p class="kick">' + bi(H.kicker) + '</p><h1' + longFit(H.headline) + '>' + bi(H.headline) + '</h1><p class="sub">' + bi(H.sub) + '</p>' +
      '<div class="cta">' + (tel ? '<a class="btn solid" href="tel:' + tel + '">' + bi({ en: "Call " + phone, es: "Llama al " + phone }) + "</a>" : "") + '<a class="btn ghost" href="#prices">' + bi({ en: "Build your price", es: "Arma tu precio" }) + "</a></div>" +
      '<p class="hint" aria-hidden="true">' + bi({ en: "Drag the line", es: "Arrastra la línea" }) + "</p></div></section>");
    /* the story beats as a rinse ticker */
    if ((S.beats || []).length) {
      o.push('<section class="beats" id="story"><h2 class="h2">' + bi(S.title) + '</h2><ol>');
      (S.beats || []).slice(0, 3).forEach(function (b, i) { o.push('<li class="rv"><span class="n">0' + (i + 1) + "</span>" + bi(b, "p") + "</li>"); });
      o.push("</ol>" + (src(S.after) ? '<figure class="after rv rinse">' + img(S.after) + "</figure>" : "") + "</section>");
    }
    /* surfaces */
    if (services.length) {
      o.push('<section class="surf" id="services"><h2 class="h2">' + bi(F.services_title || { en: "Every surface outside your door.", es: "Cada superficie fuera de tu puerta." }) + '</h2><div class="rail">');
      services.forEach(function (s, i) {
        o.push('<article class="card rv rinse">' + (src(s.photo) ? '<div class="cimg">' + img(s.photo) + "</div>" : "") + '<div class="ctx"><span class="n">0' + (i + 1) + "</span><h3>" + bi(s.name) + "</h3>" + bi(s.text, "p") + "</div></article>");
      });
      o.push("</div></section>");
    }
    /* price builder */
    if (prices.length) {
      o.push('<section class="prices" id="prices"><h2 class="h2">' + bi(F.prices_title || { en: "Build your price.", es: "Arma tu precio." }) + '</h2><p class="lead">' + bi({ en: "Tap what you need. Starting prices add up below; the final price is confirmed with a photo or a visit.", es: "Toca lo que necesitas. Los precios de inicio se suman abajo; el precio final se confirma con una foto o una visita." }) + '</p><div class="chips">');
      prices.forEach(function (p, i) {
        var v = money(p.price), unit = pair(p.unit), per = !!(unit.en || unit.es);
        o.push('<button class="chip rv" type="button" aria-pressed="false" data-i="' + i + '" data-v="' + (per || isNaN(v) ? "" : v) + '" data-n-en="' + esc(pair(p.name).en) + '" data-n-es="' + esc(pair(p.name).es) + '"><span class="cn">' + bi(p.name) + '</span><span class="cp"><span class="price-line">' + (p.from ? bi({ en: "From", es: "Desde" }, "small") + " " : "") + '<b>' + esc(p.price) + "</b>" + (per ? " " + bi(unit, "small") : "") + '</span></span><span class="cnote">' + bi(p.note) + "</span></button>");
      });
      o.push('</div><div class="total" aria-live="polite"><div><span class="tl">' + bi({ en: "Starting total", es: "Total desde" }) + '</span><b class="tv">' + bi({ en: "Tap a surface", es: "Toca una superficie" }) + '</b><span class="tx">' + bi({ en: "+ items priced per foot are quoted", es: "+ lo que va por pie se cotiza" }) + '</span></div>' + (tel ? '<a class="btn solid send" href="sms:' + tel + '">' + bi({ en: "Text me this list", es: "Envíame esta lista" }) + "</a>" : "") + "</div>");
      if (F.sample) o.push('<p class="fine">' + bi({ en: "Example prices for a sample design.", es: "Precios de ejemplo para un diseño de muestra." }) + "</p>");
      o.push("</section>");
    }
    /* process with a filling water line */
    if (proc.length) {
      o.push('<section class="proc" id="process"><h2 class="h2">' + bi({ en: "How it works", es: "Cómo funciona" }) + '</h2><div class="line" aria-hidden="true"><span></span></div><ol>');
      proc.forEach(function (p, i) { o.push('<li class="rv"><span class="dot">' + (i + 1) + "</span><h3>" + bi(p.title) + "</h3>" + bi(p.text, "p") + "</li>"); });
      o.push("</ol></section>");
    }
    if (gallery.length >= 3) {
      o.push('<section class="gal"><h2 class="h2">' + bi({ en: "Clean, close up.", es: "Limpio, de cerca." }) + '</h2><div class="grid">');
      gallery.forEach(function (g, i) { o.push('<figure class="rv rinse g' + (i % 3) + '">' + img(g) + "</figure>"); });
      o.push("</div></section>");
    }
    /* contact */
    var C = F.contact || {};
    o.push('<section class="contact" id="contact"><h2 class="big">' + bi(C.title || { en: "Get your price today.", es: "Recibe tu precio hoy." }) + "</h2>" + (tel ? '<a class="phone" href="tel:' + tel + '">' + esc(phone) + "</a>" : "") +
      '<dl>' + (B.hours ? "<dt>" + bi({ en: "Hours", es: "Horario" }) + "</dt><dd>" + bi(B.hours) + "</dd>" : "") + (B.area ? "<dt>" + bi({ en: "Service area", es: "Zona de servicio" }) + "</dt><dd>" + bi(B.area) + "</dd>" : "") + (B.email ? "<dt>" + bi({ en: "Email", es: "Correo" }) + "</dt><dd><a href=\"mailto:" + esc(B.email) + "\">" + esc(B.email) + "</a></dd>" : "") + "</dl>" +
      (tel ? '<div class="cta"><a class="btn solid" href="tel:' + tel + '">' + bi({ en: "Call now", es: "Llamar ahora" }) + '</a><a class="btn ghost dark" href="sms:' + tel + '">' + bi({ en: "Text a photo", es: "Manda una foto" }) + "</a></div>" : "") + "</section>");
    o.push('<footer class="ft"><p class="brand"><span class="drop" aria-hidden="true"></span>' + esc(name) + "</p>" + (F.sample ? "<p>" + bi({ en: "Sample design. " + name + " is an example business used to show this design.", es: "Diseño de muestra. " + name + " es un negocio de ejemplo usado para mostrar este diseño." }) + "</p>" : "") +
      '<details id="privacy"><summary>' + bi({ en: "Privacy", es: "Privacidad" }) + "</summary><p>" + bi({ en: "This site has no tracking and sells nothing about you. If you call or text " + name + ", they only receive what you choose to send.", es: "Este sitio no rastrea ni vende nada sobre ti. Si llamas o escribes a " + name + ", solo reciben lo que tú decides enviar." }) + "</p></details>" +
      '<details id="terms"><summary>' + bi({ en: "Terms", es: "Términos" }) + "</summary><p>" + bi({ en: "Prices and timing are confirmed by " + name + " before any work starts. Photos show real work or licensed stock for illustration.", es: "Los precios y tiempos los confirma " + name + " antes de empezar cualquier trabajo. Las fotos muestran trabajo real o fotos de archivo con licencia como ilustración." }) + "</p></details>" +
      '<p class="by">' + bi({ en: "Website by", es: "Sitio web por" }) + ' <a href="https://sebasites.com">Seba Sites</a></p></footer>');
    if (tel) o.push('<nav class="bar" aria-label="Quick actions"><a href="tel:' + tel + '">' + bi({ en: "Call now", es: "Llamar ahora" }) + '</a><a href="sms:' + tel + '">' + bi({ en: "Text a photo", es: "Manda una foto" }) + "</a></nav>");
    o.push("<script>" + js() + "</" + "script></body></html>");
    return o.join("");
  }

  function css(acc) {
    return [
      ":root{--acc:" + acc + ";--ink:#0c1a21;--deep:#0a3442;--paper:#f6f9fa;--mist:#e6eff2;--line:rgba(12,26,33,.12);--disp:'Archivo',system-ui,sans-serif;--body:'Inter',system-ui,sans-serif}",
      "*{box-sizing:border-box}html{scroll-behavior:smooth;-webkit-text-size-adjust:100%;background:var(--paper)}body{margin:0;background:transparent;position:relative;color:var(--ink);font:16px/1.55 var(--body);padding-bottom:84px;overflow-x:hidden}",
      "img{display:block;width:100%;height:100%;object-fit:cover}a{color:inherit}",
      /* never a plain empty background: slow water caustics behind the light sections */
      "body::before{content:'';position:fixed;inset:-20%;z-index:-2;pointer-events:none;background:radial-gradient(28% 22% at 20% 30%,color-mix(in srgb,var(--acc) 16%,transparent),transparent 70%),radial-gradient(24% 20% at 80% 60%,color-mix(in srgb,var(--acc) 12%,transparent),transparent 70%),radial-gradient(30% 26% at 50% 90%,rgba(10,52,66,.07),transparent 70%);animation:caus 18s ease-in-out infinite alternate}",
      "@keyframes caus{to{transform:translate(4%,-3%) rotate(6deg) scale(1.08)}}",
      "body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.5;background-image:radial-gradient(rgba(12,26,33,.09) 1px,transparent 1.4px);background-size:22px 22px}",
      "html[data-page-lang=en] .es,html:not([data-page-lang=es]) .es{display:none!important}html[data-page-lang=es] .en{display:none!important}",
      ".strip{background:var(--ink);color:#fff;text-align:center;font:600 12px/1 var(--body);letter-spacing:.08em;padding:8px}",
      ".hd{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;padding:12px 18px;background:rgba(246,249,250,.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}",
      ".brand{display:flex;align-items:center;gap:8px;font:800 20px/1 var(--disp);font-stretch:118%;text-decoration:none;letter-spacing:-.01em}",
      ".drop{width:12px;height:16px;background:var(--acc);border-radius:50% 50% 50% 50%/60% 60% 40% 40%;transform:rotate(180deg);clip-path:polygon(50% 0,100% 62%,92% 85%,70% 100%,30% 100%,8% 85%,0 62%)}",
      ".lg{display:flex;border:1px solid var(--line);border-radius:99px;padding:3px;background:#fff}.lg button{border:0;background:none;font:700 12px/1 var(--body);padding:8px 11px;border-radius:99px;color:var(--ink);cursor:pointer}.lg button[aria-pressed=true]{background:var(--ink);color:#fff}",
      ".hero{position:relative;min-height:calc(100svh - 60px);display:grid;align-items:end;color:#fff;isolation:isolate}",
      ".wipe{position:absolute;inset:0;overflow:hidden;z-index:-1;--x:100%}.wipe .ph{position:absolute;inset:0}",
      ".wipe .dirty img{filter:sepia(.55) saturate(.45) brightness(.62) contrast(1.08) hue-rotate(-12deg)}",
      ".wipe .dirty::after{content:'';position:absolute;inset:0;background:radial-gradient(60% 40% at 30% 70%,rgba(60,70,30,.45),transparent 70%),radial-gradient(50% 35% at 75% 40%,rgba(40,50,20,.35),transparent 70%)}",
      ".wipe .clean{clip-path:inset(0 calc(100% - var(--x)) 0 0)}",
      ".jet{position:absolute;top:0;bottom:0;left:var(--x);width:0;pointer-events:none}.jet span{position:absolute;top:0;bottom:0;left:-2px;width:4px;background:linear-gradient(#fff,var(--acc),#fff);box-shadow:0 0 22px 6px rgba(255,255,255,.55)}",
      ".jet span::after{content:'';position:absolute;top:50%;left:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 6px 20px rgba(0,0,0,.25)}",
      ".jet span::before{content:'\\2194';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1;color:var(--ink);font:700 20px/1 var(--body)}",
      ".drag{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:ew-resize;touch-action:pan-y;z-index:2}",
      ".hero::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(10,52,66,.0) 30%,rgba(8,30,38,.88) 100%)}",
      ".hero-tx{position:relative;z-index:3;padding:28px 20px 34px;max-width:760px;pointer-events:none}.hero-tx a,.hero-tx .btn{pointer-events:auto}",
      ".kick{font:700 12px/1.2 var(--body);letter-spacing:.18em;text-transform:uppercase;color:var(--acc);margin:0 0 12px;text-shadow:0 1px 8px rgba(0,0,0,.4)}",
      "h1{font:900 clamp(44px,13vw,104px)/.92 var(--disp);font-stretch:125%;letter-spacing:-.035em;margin:0 0 14px;text-wrap:balance}",
      ".sub{font-size:17px;max-width:34ch;margin:0 0 22px;color:rgba(255,255,255,.9)}",
      ".cta{display:flex;flex-wrap:wrap;gap:10px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 22px;border-radius:99px;font:700 15px/1 var(--body);text-decoration:none;border:0;cursor:pointer}",
      ".btn.solid{background:var(--acc);color:var(--ink)}.btn.ghost{border:1.5px solid rgba(255,255,255,.75);color:#fff}.btn.ghost.dark{border-color:var(--ink);color:var(--ink)}",
      ".hint{margin:18px 0 0;font:600 12px/1 var(--body);letter-spacing:.14em;text-transform:uppercase;opacity:.75}",
      ".h2{font:850 clamp(32px,9vw,64px)/.98 var(--disp);font-stretch:115%;letter-spacing:-.03em;margin:0 0 26px;text-wrap:balance}",
      "section{padding:72px 20px}.n{font:800 13px/1 var(--disp);color:var(--acc);letter-spacing:.06em}",
      ".beats ol{list-style:none;margin:0;padding:0;display:grid;gap:22px}.beats li{display:grid;grid-template-columns:42px 1fr;gap:8px;align-items:baseline;border-top:1px solid var(--line);padding-top:18px}.beats li p{margin:0;font-size:19px;line-height:1.4}",
      ".after{margin:30px 0 0;aspect-ratio:4/3;border-radius:6px;overflow:hidden}",
      ".surf{background:var(--deep);color:#fff}.rail{display:grid;gap:18px}",
      ".card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);overflow:hidden;border-radius:6px}.cimg{aspect-ratio:16/10;overflow:hidden}",
      ".ctx{padding:18px 18px 22px}.ctx h3{font:800 24px/1.05 var(--disp);font-stretch:112%;margin:8px 0}.ctx p{margin:0;color:rgba(255,255,255,.78)}",
      ".rinse img{transition:filter 1.4s ease .15s,transform 1.4s ease .15s}.js .rinse:not(.on) img{filter:sepia(.5) saturate(.4) brightness(.7);transform:scale(1.04)}",
      ".prices .lead{max-width:46ch;margin:-10px 0 24px;color:#3c4d55}.chips{display:grid;gap:10px}",
      ".chip{all:unset;box-sizing:border-box;display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:16px 18px;border:1.5px solid var(--line);border-radius:10px;background:#fff;cursor:pointer;transition:border-color .2s,background .2s,transform .2s}",
      ".chip:focus-visible{outline:3px solid var(--acc);outline-offset:2px}.chip[aria-pressed=true]{border-color:var(--acc);background:color-mix(in srgb,var(--acc) 10%,#fff)}",
      ".cn{font:800 18px/1.15 var(--disp);font-stretch:110%}.cp{text-align:right;white-space:nowrap}.cp b{font:850 22px/1 var(--disp);color:var(--deep)}.cp small{font:600 12px var(--body);color:#5b6b72}.cnote{grid-column:1/-1;color:#5b6b72;font-size:14px}",
      ".chip[aria-pressed=true] .cn::before{content:'\\2713  ';color:var(--acc)}",
      ".total{position:sticky;bottom:92px;margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 14px 14px 20px;border-radius:14px;background:var(--ink);color:#fff;box-shadow:0 14px 40px rgba(12,26,33,.25)}",
      ".total .tl{display:block;font:600 12px/1 var(--body);letter-spacing:.12em;text-transform:uppercase;opacity:.7}.total .tv{font:900 30px/1.1 var(--disp);font-stretch:120%}.total .tx{display:block;font-size:12px;opacity:.65}",
      ".fine{font-size:13px;color:#5b6b72;margin:14px 0 0}",
      ".proc{position:relative}.proc ol{list-style:none;margin:0;padding:0 0 0 44px;display:grid;gap:30px;position:relative}",
      ".proc .line{position:absolute;left:39px;top:170px;bottom:80px;width:3px;background:var(--mist);border-radius:3px}.proc .line span{display:block;width:100%;height:var(--fill,100%);background:var(--acc);border-radius:3px}",
      ".proc li{position:relative}.proc .dot{position:absolute;left:-44px;top:0;width:32px;height:32px;border-radius:50%;background:var(--paper);border:3px solid var(--acc);display:grid;place-items:center;font:800 13px/1 var(--disp)}",
      ".proc h3{font:800 22px/1.1 var(--disp);font-stretch:112%;margin:2px 0 6px}.proc p{margin:0;color:#3c4d55}",
      ".gal .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.gal figure{margin:0;overflow:hidden;border-radius:6px;aspect-ratio:3/4}.gal .g0{grid-column:1/-1;aspect-ratio:16/10}",
      ".contact{background:var(--mist)}.big{font:900 clamp(40px,12vw,96px)/.92 var(--disp);font-stretch:125%;letter-spacing:-.035em;margin:0 0 18px}",
      ".phone{display:inline-block;font:850 clamp(30px,9vw,54px)/1 var(--disp);color:var(--deep);text-decoration:none;margin:0 0 22px}",
      "dl{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:0 0 24px}dt{font:700 12px/1.6 var(--body);letter-spacing:.12em;text-transform:uppercase;color:#5b6b72}dd{margin:0}",
      ".ft{padding:40px 20px 30px;background:var(--ink);color:rgba(255,255,255,.8);font-size:14px}.ft .brand{color:#fff;margin:0 0 10px}",
      "details{border-top:1px solid rgba(255,255,255,.14);padding:12px 0}summary{cursor:pointer;font-weight:600;color:#fff}.by{margin-top:18px}",
      ".bar{position:fixed;left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:30;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px;border-radius:99px;background:var(--ink);box-shadow:0 10px 30px rgba(0,0,0,.3)}",
      ".bar a{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:99px;font:700 15px/1 var(--body);text-decoration:none;color:#fff}.bar a:first-child{background:var(--acc);color:var(--ink)}",
      ".js .rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}.js .rv.on{opacity:1;transform:none}",
      /* computer: its own layout, not the phone stretched */
      "@media(min-width:900px){body{padding-bottom:0}section{padding:110px 7vw}",
      ".hero{min-height:calc(100vh - 62px)}.hero-tx{padding:0 7vw 9vh;max-width:none;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);column-gap:5vw;align-items:end}",
      ".hero-tx .kick{grid-column:1;grid-row:1}.hero-tx h1{grid-column:1;grid-row:2/5;font-size:clamp(64px,7.4vw,132px);margin:0}.hero-tx .sub{grid-column:2;grid-row:2;align-self:end}.hero-tx .cta{grid-column:2;grid-row:3}.hero-tx .hint{grid-column:2;grid-row:4}",
      ".hero::after{background:linear-gradient(180deg,rgba(8,30,38,0) 25%,rgba(8,30,38,.9) 100%),linear-gradient(90deg,rgba(8,30,38,.35),rgba(8,30,38,0) 40%,rgba(8,30,38,.35))}",
      ".beats{display:grid;grid-template-columns:1fr 1fr;gap:0 6vw;align-items:start}.beats .h2{grid-column:1/-1}.beats ol{grid-column:1}.beats .after{grid-column:2;grid-row:2;margin:0;position:sticky;top:90px}",
      ".rail{grid-template-columns:repeat(4,1fr);gap:14px}.rail .card:nth-child(odd){transform:translateY(28px)}.js .rail .card.rv.on:nth-child(odd){transform:translateY(28px)}",
      ".prices{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:0 40px;align-items:start}.prices .h2,.prices .lead{grid-column:1/-1}.chips{grid-template-columns:repeat(2,1fr);grid-column:1}.total{grid-column:2;grid-row:3;position:sticky;top:100px;bottom:auto;margin:0;flex-direction:column;align-items:flex-start;padding:26px}.total .send{width:100%}.fine{grid-column:1}",
      ".proc ol{grid-template-columns:repeat(3,1fr);padding:56px 0 0;gap:40px}.proc .line{left:7vw;right:7vw;top:auto;bottom:auto;margin-top:15px;width:auto;height:3px}.proc .line span{height:100%!important;width:var(--fillw,100%)}.proc .dot{left:0;top:-56px}",
      ".gal .grid{grid-template-columns:repeat(3,1fr);grid-auto-rows:240px}.gal figure{aspect-ratio:auto}.gal .g0{grid-column:span 2;grid-row:span 2;aspect-ratio:auto}",
      ".contact{display:grid;grid-template-columns:1.2fr .8fr;gap:0 6vw;align-items:end}.contact .big{grid-column:1;grid-row:1/4}.contact .phone,.contact dl,.contact .cta{grid-column:2}",
      ".bar{left:auto;width:360px;right:24px}}",
      "@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.js .rv{opacity:1;transform:none}.js .rinse:not(.on) img{filter:none;transform:none}}"
    ].join("");
  }

  function js() {
    return "(" + function () {
      var H = document.documentElement, RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      H.classList.add("js");
      /* safety: everything shows within 3s whatever happens */
      setTimeout(function () { var r = document.querySelectorAll(".rv,.rinse"); for (var i = 0; i < r.length; i++) r[i].classList.add("on"); }, 3000);
      /* language */
      function setLang(l) {
        H.setAttribute("data-page-lang", l); var bl = document.querySelectorAll("body [data-en][data-es]"); for (var q = 0; q < bl.length; q++) bl[q].textContent = bl[q].getAttribute("data-" + l); H.setAttribute("lang", l);
        var b = document.querySelectorAll("[data-set-lang]"); for (var i = 0; i < b.length; i++) b[i].setAttribute("aria-pressed", b[i].getAttribute("data-set-lang") === l ? "true" : "false");
        var a = document.querySelectorAll("[data-en-alt]"); for (var j = 0; j < a.length; j++) a[j].setAttribute("alt", a[j].getAttribute("data-" + l + "-alt"));
        var t = document.querySelector("title[data-en]"); if (t) document.title = t.getAttribute("data-" + l);
        try { localStorage.setItem("site_lang", l); } catch (e) {}
        total();
      }
      document.addEventListener("click", function (e) { var t = e.target.closest && e.target.closest("[data-set-lang]"); if (t) setLang(t.getAttribute("data-set-lang")); });
      /* reveal + rinse on scroll */
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } }); }, { threshold: .18 });
        var r = document.querySelectorAll(".rv,.rinse"); for (var i = 0; i < r.length; i++) io.observe(r[i]);
      } else { var r2 = document.querySelectorAll(".rv,.rinse"); for (var k = 0; k < r2.length; k++) r2[k].classList.add("on"); }
      /* hero: the clean line sweeps once, then the visitor drags it */
      var w = document.querySelector("[data-wipe]");
      if (w) {
        var d = w.querySelector(".drag"), set = function (v) { w.style.setProperty("--x", v + "%"); };
        var touched = false;
        d.addEventListener("input", function () { touched = true; set(d.value); });
        if (!RM) {
          set(0); var t0 = null, dur = 2400;
          var step = function (t) { if (touched) return; if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); var v = Math.round(e * 100); set(v); d.value = v; if (p < 1) requestAnimationFrame(step); else { setTimeout(function () { if (!touched) { var b = 0, s2 = function (tt) { if (touched) return; if (!b) b = tt; var q = Math.min(1, (tt - b) / 900), v2 = 100 - Math.round(Math.sin(q * Math.PI) * 38); set(v2); d.value = v2; if (q < 1) requestAnimationFrame(s2); }; requestAnimationFrame(s2); } }, 700); } };
          setTimeout(function () { requestAnimationFrame(step); }, 500);
        } else set(100);
      }
      /* price builder */
      var chips = document.querySelectorAll(".chip"), tv = document.querySelector(".tv"), send = document.querySelector(".send"), shown = 0;
      function total() {
        if (!tv) return;
        var sum = 0, names = [], l = H.getAttribute("data-page-lang") === "es" ? "es" : "en";
        for (var i = 0; i < chips.length; i++) if (chips[i].getAttribute("aria-pressed") === "true") { var v = parseFloat(chips[i].getAttribute("data-v")); if (!isNaN(v)) sum += v; names.push(chips[i].getAttribute("data-n-" + l)); }
        if (!names.length && !shown) { tv.textContent = l === "es" ? "Toca una superficie" : "Tap a surface"; }
        var from = shown, t0 = null;
        var tick = function (t) { if (!t0) t0 = t; var p = RM ? 1 : Math.min(1, (t - t0) / 450); shown = Math.round(from + (sum - from) * p); tv.textContent = !sum && !names.length ? (l === "es" ? "Toca una superficie" : "Tap a surface") : (l === "es" ? "Desde " : "From ") + "$" + shown.toLocaleString("en-US"); if (p < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        if (send) { var base = send.getAttribute("href").split("?")[0]; var msg = names.length ? (l === "es" ? "Hola, quiero precio para: " : "Hi, I'd like a price for: ") + names.join(", ") : (l === "es" ? "Hola, quiero un precio." : "Hi, I'd like a price."); send.setAttribute("href", base + "?&body=" + encodeURIComponent(msg)); }
      }
      for (var c = 0; c < chips.length; c++) chips[c].addEventListener("click", function () { this.setAttribute("aria-pressed", this.getAttribute("aria-pressed") === "true" ? "false" : "true"); total(); });
      /* process water line fills with scroll */
      var pr = document.querySelector(".proc"), ln = pr && pr.querySelector(".line span");
      if (ln && !RM) { ln.parentNode.style.setProperty("--fill", "0%"); var onS = function () { var b = pr.getBoundingClientRect(), vh = innerHeight; var p = Math.max(0, Math.min(1, (vh * .75 - b.top) / (b.height * .8))); if (innerWidth >= 900) { ln.style.height = ""; ln.style.width = Math.round(p * 100) + "%"; } else { ln.style.width = ""; ln.style.height = Math.round(p * 100) + "%"; } }; addEventListener("scroll", onS, { passive: true }); onS(); }
      var s0 = ""; try { s0 = localStorage.getItem("site_lang") || ""; } catch (e) {}
      setLang(s0 === "es" || s0 === "en" ? s0 : (H.getAttribute("data-page-lang") || "en"));
    }.toString() + ")();";
  }

  var api = root.AnimatorDesigns = root.AnimatorDesigns || {};
  api["pressure washing"] = render;
  if (typeof module !== "undefined" && module.exports) module.exports = { render: render };
})(typeof window !== "undefined" ? window : globalThis);
