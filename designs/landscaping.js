/* Seba Sites design: LANDSCAPING, "Fresh Cut" (Claude, Dec 23, 2026)
   One ready page for the trade; the engine only fills the site-json.
   The idea: the page is a yard getting mowed.
   - First screen: big serif headline on deep green; the hero photo is mowed
     into view in alternating stripes, like a lawn with fresh lines.
   - The plan: the story photo starts as a drawn plan (grey, grid lines) and
     fills with color as you scroll, from the plan to the real yard.
   - The route: the three steps sit on a path that draws itself with a small
     mower riding along it as you scroll.
   - Services: striped lawn cards; prices as a clean ledger with a monthly plan
     standing out; work photos in a swipe strip.
   Visible without scripts, reduced motion respected, its own computer layout.
   Usage: AnimatorDesigns["landscaping"](fill) -> html */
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
  var LANG = "en";
  function src(ph) { var u = ph && (ph.url || ""); return /^https:\/\//.test(u) ? u : ""; }
  function alt(ph, lg) { return esc(pair(ph && ph.alt)[lg]); }
  function img(ph, cls, eager) {
    var u = src(ph); if (!u) return "";
    return '<img class="' + (cls || "") + '" src="' + esc(u) + '" alt="' + alt(ph, "en") + '" data-en-alt="' + alt(ph, "en") + '" data-es-alt="' + alt(ph, "es") + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  function digits(p) { return String(p || "").replace(/[^\d+]/g, ""); }

  function render(fill) {
    var F = fill || {}, B = F.business || {}, H = F.hero || {}, S = F.story || {}, L = F.look || {};
    var name = String(B.name || "Your business"), phone = String(B.phone || ""), tel = digits(phone);
    var acc = /^#[0-9a-f]{6}$/i.test(L.accent || "") ? L.accent : "#8fbf5a";
    var lang = F.lang_default === "es" ? "es" : "en"; LANG = lang;
    var used = {}, uniq = function (ph) { var u = src(ph); if (!u || used[u]) return null; used[u] = 1; return ph; };
    var heroPh = uniq(H.photo) || uniq(S.after);
    var storyPh = uniq(S.after) || null;
    var services = (F.services || []).slice(0, 5), prices = (F.prices || []).slice(0, 7), proc = (F.process || []).slice(0, 3);
    services.forEach(function (s) { s._ph = uniq(s.photo); });
    var gallery = (F.gallery || []).map(uniq).filter(Boolean).slice(0, 6);
    var o = [];
    o.push('<!DOCTYPE html><html lang="' + lang + '" data-page-lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">');
    o.push('<title data-en="' + esc(name + " · " + pair(H.kicker).en) + '" data-es="' + esc(name + " · " + pair(H.kicker).es) + '">' + esc(name) + "</title>");
    o.push('<meta name="description" content="' + esc(pair(H.sub).en) + '"><meta name="robots" content="noindex">');
    o.push('<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,500..900,50..100&family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">');
    o.push("<style>" + css(acc) + "</style></head><body>");
    if (F.sample) o.push('<div class="strip">' + bi({ en: "Sample design by Seba Sites", es: "Diseño de muestra por Seba Sites" }) + "</div>");
    o.push('<header class="hd" id="top"><a class="brand" href="#top"><span class="leaf" aria-hidden="true"></span>' + esc(name) + '</a><div class="lg" role="group" aria-label="Language"><button data-set-lang="en" aria-pressed="' + (lang === "en") + '">EN</button><button data-set-lang="es" aria-pressed="' + (lang === "es") + '">ES</button></div></header>');
    /* hero */
    o.push('<section class="hero"><div class="htx"><p class="kick">' + bi(H.kicker) + '</p><h1>' + bi(H.headline) + '</h1><p class="sub">' + bi(H.sub) + '</p><div class="cta">' +
      (tel ? '<a class="btn sun" href="tel:' + tel + '">' + bi({ en: "Call " + phone, es: "Llama al " + phone }) + "</a>" : "") + '<a class="btn line" href="#prices">' + bi({ en: "See prices", es: "Ver precios" }) + "</a></div></div>" +
      (heroPh ? '<figure class="mow" aria-hidden="false">' + img(heroPh, "", true) + '<div class="stripes" aria-hidden="true">' + new Array(9).join("<i></i>") + "</div></figure>" : "") + "</section>");
    /* the plan becomes the yard */
    if (storyPh || (S.beats || []).length) {
      o.push('<section class="plan" id="story"><h2 class="h2">' + bi(S.title || { en: "From the plan to your yard.", es: "Del plano a tu jardín." }) + "</h2>");
      if (storyPh) o.push('<figure class="pf" data-plan><div class="pa">' + img(storyPh) + '</div><div class="pb">' + img(storyPh) + '</div><div class="grid" aria-hidden="true"></div><figcaption><span class="pl">' + bi({ en: "The plan", es: "El plano" }) + '</span><span class="yd">' + bi({ en: "Your yard", es: "Tu jardín" }) + "</span></figcaption></figure>");
      o.push('<ol class="beats">');
      (S.beats || []).slice(0, 3).forEach(function (b) { o.push('<li class="rv">' + bi(b, "p") + "</li>"); });
      o.push("</ol></section>");
    }
    /* services as lawn cards */
    if (services.length) {
      o.push('<section class="svc" id="services"><h2 class="h2">' + bi(F.services_title || { en: "One crew for the whole yard.", es: "Un solo equipo para todo el jardín." }) + '</h2><div class="cards">');
      services.forEach(function (s, i) {
        o.push('<article class="card rv">' + (s._ph ? '<div class="ci">' + img(s._ph) + "</div>" : "") + '<div class="ct"><h3>' + bi(s.name) + "</h3>" + bi(s.text, "p") + "</div></article>");
      });
      o.push("</div></section>");
    }
    /* the route */
    if (proc.length) {
      o.push('<section class="route" id="process"><h2 class="h2">' + bi({ en: "How a visit goes", es: "Cómo es una visita" }) + '</h2><div class="path"><svg class="trail" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0 C 90 50, 10 100, 50 150 S 90 250, 50 300"/></svg><span class="mower" aria-hidden="true"></span><ol>');
      proc.forEach(function (p, i) { o.push('<li class="rv s' + i + '"><span class="st">' + (i + 1) + "</span><div><h3>" + bi(p.title) + "</h3>" + bi(p.text, "p") + "</div></li>"); });
      o.push("</ol></div></section>");
    }
    /* prices */
    if (prices.length) {
      o.push('<section class="prices" id="prices"><h2 class="h2">' + bi(F.prices_title || { en: "Straight numbers.", es: "Números claros." }) + '</h2><ul class="ledger">');
      prices.forEach(function (p, i) {
        var unit = pair(p.unit), monthly = /month|mes/i.test(unit.en + unit.es);
        o.push('<li class="rv' + (monthly ? " plan-row" : "") + '"><div><h3>' + bi(p.name) + "</h3>" + bi(p.note, "p") + '</div><div class="pr"><span class="price-line">' + (p.from !== false && !monthly ? bi({ en: "From", es: "Desde" }, "small") + " " : "") + "<b>" + esc(p.price) + "</b>" + (unit.en ? " " + bi(unit, "small") : "") + "</span></div></li>");
      });
      o.push("</ul>" + (F.sample ? '<p class="fine">' + bi({ en: "Example prices for a sample design.", es: "Precios de ejemplo para un diseño de muestra." }) + "</p>" : "") + "</section>");
    }
    if (gallery.length >= 3) {
      o.push('<section class="work"><h2 class="h2">' + bi({ en: "Yards we keep.", es: "Jardines que cuidamos." }) + '</h2><div class="film" tabindex="0">');
      gallery.forEach(function (g) { o.push("<figure>" + img(g) + "</figure>"); });
      o.push("</div></section>");
    }
    var C = F.contact || {};
    o.push('<section class="contact" id="contact"><h2 class="big">' + bi(C.title || { en: "Get your yard priced.", es: "Cotiza tu jardín." }) + "</h2>" + (tel ? '<a class="phone" href="tel:' + tel + '">' + esc(phone) + "</a>" : "") +
      "<dl>" + (B.hours ? "<dt>" + bi({ en: "Hours", es: "Horario" }) + "</dt><dd>" + bi(B.hours) + "</dd>" : "") + (B.area ? "<dt>" + bi({ en: "Service area", es: "Zona de servicio" }) + "</dt><dd>" + bi(B.area) + "</dd>" : "") + (B.email ? '<dt>' + bi({ en: "Email", es: "Correo" }) + '</dt><dd><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a></dd>" : "") + "</dl>" +
      (tel ? '<div class="cta"><a class="btn sun" href="tel:' + tel + '">' + bi({ en: "Call now", es: "Llamar ahora" }) + '</a><a class="btn line" href="sms:' + tel + '">' + bi({ en: "Text your address", es: "Manda tu dirección" }) + "</a></div>" : "") + "</section>");
    o.push('<footer class="ft"><p class="brand"><span class="leaf" aria-hidden="true"></span>' + esc(name) + "</p>" + (F.sample ? "<p>" + bi({ en: "Sample design. " + name + " is an example business used to show this design.", es: "Diseño de muestra. " + name + " es un negocio de ejemplo usado para mostrar este diseño." }) + "</p>" : "") +
      '<details id="privacy"><summary>' + bi({ en: "Privacy", es: "Privacidad" }) + "</summary><p>" + bi({ en: "This site has no tracking and sells nothing about you. If you call or text " + name + ", they only receive what you choose to send.", es: "Este sitio no rastrea ni vende nada sobre ti. Si llamas o escribes a " + name + ", solo reciben lo que tú decides enviar." }) + "</p></details>" +
      '<details id="terms"><summary>' + bi({ en: "Terms", es: "Términos" }) + "</summary><p>" + bi({ en: "Prices and timing are confirmed by " + name + " before any work starts. Photos show real work or licensed stock for illustration.", es: "Los precios y tiempos los confirma " + name + " antes de empezar cualquier trabajo. Las fotos muestran trabajo real o fotos de archivo con licencia como ilustración." }) + "</p></details>" +
      '<p class="by">' + bi({ en: "Website by", es: "Sitio web por" }) + ' <a href="https://sebasites.com">Seba Sites</a></p></footer>');
    if (tel) o.push('<nav class="bar" aria-label="Quick actions"><a href="tel:' + tel + '">' + bi({ en: "Call now", es: "Llamar ahora" }) + '</a><a href="sms:' + tel + '">' + bi({ en: "Free estimate", es: "Cotización gratis" }) + "</a></nav>");
    o.push("<script>" + js() + "</" + "script></body></html>");
    return o.join("");
  }

  function css(acc) {
    return [
      ":root{--acc:" + acc + ";--forest:#11291c;--moss:#1c4029;--sun:#f1c84b;--paper:#f2f0e6;--ink:#152117;--line:rgba(21,33,23,.14);--disp:'Fraunces',Georgia,serif;--body:'Manrope',system-ui,sans-serif}",
      "*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--paper)}body{margin:0;color:var(--ink);font:16px/1.6 var(--body);padding-bottom:84px;overflow-x:hidden}",
      /* background detail: faint mower stripes across the light sections */
      "body{background:repeating-linear-gradient(90deg,rgba(28,64,41,.035) 0 46px,transparent 46px 92px)}",
      "img{display:block;width:100%;height:100%;object-fit:cover}a{color:inherit}",
      "html[data-page-lang=en] .es,html:not([data-page-lang=es]) .es{display:none!important}html[data-page-lang=es] .en{display:none!important}",
      ".strip{background:var(--sun);color:var(--forest);text-align:center;font:800 12px/1 var(--body);letter-spacing:.06em;padding:8px}",
      ".hd{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;padding:12px 18px;background:var(--forest);color:var(--paper)}",
      ".brand{display:flex;align-items:center;gap:9px;font:800 21px/1 var(--disp);text-decoration:none;font-variation-settings:'SOFT' 100}",
      ".leaf{width:16px;height:16px;background:var(--acc);border-radius:0 100% 0 100%;transform:rotate(-8deg)}",
      ".lg{display:flex;gap:2px;border:1px solid rgba(242,240,230,.3);border-radius:99px;padding:3px}.lg button{border:0;background:none;color:inherit;font:800 12px/1 var(--body);padding:8px 11px;border-radius:99px;cursor:pointer}.lg button[aria-pressed=true]{background:var(--paper);color:var(--forest)}",
      ".hero{background:var(--forest);color:var(--paper);padding:34px 20px 0;display:grid;gap:26px;overflow:hidden}",
      ".kick{font:700 13px/1.3 var(--body);color:var(--acc);margin:0 0 14px}",
      "h1{font:900 clamp(46px,13.5vw,118px)/.9 var(--disp);letter-spacing:-.03em;margin:0 0 16px;font-variation-settings:'SOFT' 60;text-wrap:balance}",
      ".sub{font-size:17px;max-width:36ch;margin:0 0 22px;color:rgba(242,240,230,.86)}",
      ".cta{display:flex;flex-wrap:wrap;gap:10px}.btn{display:inline-flex;align-items:center;min-height:50px;padding:0 22px;border-radius:99px;font:800 15px/1 var(--body);text-decoration:none}",
      ".btn.sun{background:var(--sun);color:var(--forest)}.btn.line{border:1.5px solid currentColor}",
      ".mow{position:relative;margin:0 -20px;aspect-ratio:4/3.4;overflow:hidden}",
      ".stripes{position:absolute;inset:0;display:grid;grid-template-columns:repeat(8,1fr)}.stripes i{background:var(--forest);transform-origin:top}",
      ".js .stripes i{animation:mow 1.1s cubic-bezier(.6,0,.2,1) forwards}.js .stripes i:nth-child(even){transform-origin:bottom}",
      ".stripes i:nth-child(1){animation-delay:.25s}.stripes i:nth-child(2){animation-delay:.37s}.stripes i:nth-child(3){animation-delay:.49s}.stripes i:nth-child(4){animation-delay:.61s}.stripes i:nth-child(5){animation-delay:.73s}.stripes i:nth-child(6){animation-delay:.85s}.stripes i:nth-child(7){animation-delay:.97s}.stripes i:nth-child(8){animation-delay:1.09s}",
      "html:not(.js) .stripes{display:none}@keyframes mow{to{transform:scaleY(0)}}",
      ".mow::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 12.5%,rgba(0,0,0,.05) 12.5% 25%);pointer-events:none}",
      "section{padding:70px 20px}.h2{font:850 clamp(34px,9.5vw,68px)/.98 var(--disp);letter-spacing:-.025em;margin:0 0 26px;font-variation-settings:'SOFT' 80;text-wrap:balance}",
      ".pf{position:relative;margin:0 0 26px;aspect-ratio:4/3;overflow:hidden;border-radius:4px;--p:0}",
      ".pf .pa,.pf .pb{position:absolute;inset:0}.pf .pa img{filter:grayscale(1) contrast(1.6) brightness(1.25)}.pf .pb{clip-path:inset(calc(100% - var(--p) * 100%) 0 0 0)}",
      ".pf .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(17,41,28,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(17,41,28,.22) 1px,transparent 1px);background-size:28px 28px;opacity:calc(1 - var(--p));pointer-events:none}",
      "html:not(.js) .pf{--p:1}.pf figcaption{position:absolute;left:12px;bottom:12px;display:flex;gap:6px}.pf figcaption span{background:var(--paper);font:800 12px/1 var(--body);padding:7px 10px;border-radius:99px}.pf .yd{background:var(--sun)!important}",
      ".beats{list-style:none;padding:0;margin:0;display:grid;gap:16px;counter-reset:b}.beats li{counter-increment:b;display:grid;grid-template-columns:38px 1fr;align-items:baseline}.beats li::before{content:counter(b);font:800 26px/1 var(--disp);color:var(--moss)}.beats p{margin:0;font-size:18px}",
      ".svc{background:var(--moss);color:var(--paper)}.cards{display:grid;gap:14px}",
      ".card{border-radius:4px;overflow:hidden;background:repeating-linear-gradient(90deg,#24502f 0 22px,#2a5a36 22px 44px)}.ci{aspect-ratio:16/10}.ct{padding:18px 18px 22px}.ct h3{font:800 25px/1.08 var(--disp);margin:0 0 6px}.ct p{margin:0;color:rgba(242,240,230,.82)}",
      ".path{position:relative;padding-left:64px}.trail{position:absolute;left:0;top:0;width:56px;height:100%;overflow:visible}.trail path{fill:none;stroke:var(--moss);stroke-width:3;stroke-dasharray:6 7;vector-effect:non-scaling-stroke;opacity:.35}",
      ".mower{position:absolute;left:16px;top:var(--my,0%);width:26px;height:26px;border-radius:7px;background:var(--sun);box-shadow:0 0 0 4px var(--paper),0 6px 14px rgba(0,0,0,.2);transition:top .15s linear}.mower::after{content:'';position:absolute;left:6px;right:6px;bottom:-4px;height:6px;border-radius:3px;background:var(--forest)}",
      ".path ol{list-style:none;margin:0;padding:0;display:grid;gap:34px}.path li{display:grid;grid-template-columns:auto 1fr;gap:14px}.st{font:900 44px/1 var(--disp);color:var(--acc)}.path h3{font:800 23px/1.1 var(--disp);margin:2px 0 6px}.path p{margin:0;color:#3d4a3f}",
      ".prices{background:var(--paper)}.ledger{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}.ledger li{display:grid;grid-template-columns:1fr auto;gap:12px;padding:18px 0;border-bottom:1px solid var(--line);align-items:center}",
      ".ledger h3{font:800 20px/1.15 var(--disp);margin:0 0 4px}.ledger p{margin:0;font-size:14px;color:#56625a}.pr{text-align:right;white-space:nowrap}.pr b{font:900 28px/1 var(--disp);color:var(--moss)}.pr small{font:700 12px var(--body);color:#56625a}",
      ".ledger .plan-row{background:var(--forest);color:var(--paper);margin:0 -20px;padding:22px 20px;border:0}.ledger .plan-row p,.ledger .plan-row small{color:rgba(242,240,230,.75)}.ledger .plan-row b{color:var(--sun)}",
      ".fine{font-size:13px;color:#56625a}",
      ".film{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px 6px;scrollbar-width:none}.film figure{flex:0 0 78%;margin:0;aspect-ratio:3/4;scroll-snap-align:center;border-radius:4px;overflow:hidden}",
      ".contact{background:var(--sun);color:var(--forest)}.big{font:900 clamp(42px,12.5vw,104px)/.92 var(--disp);letter-spacing:-.03em;margin:0 0 16px}.phone{display:inline-block;font:900 clamp(30px,9vw,56px)/1 var(--disp);text-decoration:none;margin-bottom:22px}",
      "dl{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:0 0 24px}dt{font:800 12px/1.7 var(--body);text-transform:uppercase;letter-spacing:.08em}dd{margin:0}.contact .btn.sun{background:var(--forest);color:var(--paper)}",
      ".ft{background:var(--forest);color:rgba(242,240,230,.78);padding:40px 20px 30px;font-size:14px}.ft .brand{color:var(--paper)}details{border-top:1px solid rgba(242,240,230,.15);padding:12px 0}summary{cursor:pointer;font-weight:700;color:var(--paper)}",
      ".bar{position:fixed;left:12px;right:12px;bottom:12px;z-index:30;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px;border-radius:99px;background:var(--forest);box-shadow:0 10px 30px rgba(0,0,0,.3)}.bar a{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:99px;color:var(--paper);font:800 15px/1 var(--body);text-decoration:none}.bar a:first-child{background:var(--sun);color:var(--forest)}",
      ".js .rv{opacity:0;transform:translateY(20px);transition:opacity .7s,transform .7s}.js .rv.on{opacity:1;transform:none}",
      "@media(min-width:900px){body{padding-bottom:0}section{padding:110px 7vw}",
      ".hero{grid-template-columns:1.05fr .95fr;align-items:center;padding:0 0 0 7vw;min-height:calc(100vh - 64px)}.htx{padding:60px 0}h1{font-size:clamp(70px,7.6vw,140px)}.mow{margin:0;height:100%;aspect-ratio:auto}",
      ".plan{display:grid;grid-template-columns:1.2fr .8fr;gap:0 5vw;align-items:center}.plan .h2{grid-column:1/-1}.pf{margin:0}",
      ".cards{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}.card:nth-child(2n){margin-top:40px}",
      "#process{display:grid;grid-template-columns:.8fr 1.2fr;gap:6vw;align-items:start}#process .h2{position:sticky;top:120px}.path{max-width:none}.prices .ledger{max-width:900px}.ledger .plan-row{margin:0;padding:22px 24px}",
      ".film{margin:0;padding:0}.film figure{flex-basis:31%}.contact{display:grid;grid-template-columns:1.2fr .8fr;align-items:end;gap:0 6vw}.contact .big{grid-row:1/4}",
      ".bar{left:auto;width:360px;right:24px}}",
      "@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.stripes{display:none}.pf{--p:1}.js .rv{opacity:1;transform:none}}"
    ].join("");
  }

  function js() {
    return "(" + function () {
      var H = document.documentElement, RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      H.classList.add("js");
      setTimeout(function () { var r = document.querySelectorAll(".rv"); for (var i = 0; i < r.length; i++) r[i].classList.add("on"); }, 3000);
      function setLang(l) {
        H.setAttribute("data-page-lang", l); var bl = document.querySelectorAll("body [data-en][data-es]"); for (var q = 0; q < bl.length; q++) bl[q].textContent = bl[q].getAttribute("data-" + l); H.setAttribute("lang", l);
        var b = document.querySelectorAll("[data-set-lang]"); for (var i = 0; i < b.length; i++) b[i].setAttribute("aria-pressed", b[i].getAttribute("data-set-lang") === l ? "true" : "false");
        var a = document.querySelectorAll("[data-en-alt]"); for (var j = 0; j < a.length; j++) a[j].setAttribute("alt", a[j].getAttribute("data-" + l + "-alt"));
        var t = document.querySelector("title[data-en]"); if (t) document.title = t.getAttribute("data-" + l);
        try { localStorage.setItem("site_lang", l); } catch (e) {}
      }
      document.addEventListener("click", function (e) { var t = e.target.closest && e.target.closest("[data-set-lang]"); if (t) setLang(t.getAttribute("data-set-lang")); });
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } }); }, { threshold: .15 });
        var r = document.querySelectorAll(".rv"); for (var i = 0; i < r.length; i++) io.observe(r[i]);
      }
      var plan = document.querySelector("[data-plan]"), path = document.querySelector(".path"), mower = document.querySelector(".mower");
      function onScroll() {
        var vh = innerHeight;
        if (plan) { var b = plan.getBoundingClientRect(); var p = Math.max(0, Math.min(1, (vh * .85 - b.top) / (b.height + vh * .35))); plan.style.setProperty("--p", RM ? 1 : p.toFixed(3)); }
        if (path && mower) { var c = path.getBoundingClientRect(); var q = Math.max(0, Math.min(1, (vh * .6 - c.top) / c.height)); mower.style.setProperty("--my", "calc(" + (q * 100).toFixed(1) + "% - 13px)"); }
      }
      addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();
      var s0 = ""; try { s0 = localStorage.getItem("site_lang") || ""; } catch (e) {}
      setLang(s0 === "es" || s0 === "en" ? s0 : (H.getAttribute("data-page-lang") || "en"));
    }.toString() + ")();";
  }

  var api = root.AnimatorDesigns = root.AnimatorDesigns || {};
  api["landscaping"] = render;
  if (typeof module !== "undefined" && module.exports) module.exports = { render: render };
})(typeof window !== "undefined" ? window : globalThis);
