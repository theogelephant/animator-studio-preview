/* Seba Sites design: REMODELING, "Drawn, Then Built" (Claude, Dec 23, 2026)
   One ready page for the trade; the engine only fills the site-json.
   The idea: every room starts as a drawing on the table and becomes the room.
   - First screen: a calm white page, a large serif line, and the hero room
     drawn as a blueprint (white lines on blue); a measuring line runs across
     and the finished room is laid in behind it.
   - The build, pinned: one room on screen while you scroll three beats; it
     goes from drawing, to framed in grey, to finished in full color.
   - Rooms: tap Kitchens, Bathrooms or Cabinets and the big photo changes
     with its own line of text (a room picker, not a list).
   - The steps sit on a dimension line, like a drawing's measurements.
   Visible without scripts, reduced motion respected, its own computer layout.
   Usage: AnimatorDesigns["remodeling"](fill) -> html */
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
    var acc = /^#[0-9a-f]{6}$/i.test(L.accent || "") ? L.accent : "#c9a46a";
    var lang = F.lang_default === "es" ? "es" : "en"; LANG = lang;
    var used = {}, uniq = function (ph) { var u = src(ph); if (!u || used[u]) return null; used[u] = 1; return ph; };
    var heroPh = uniq(H.photo) || uniq(S.after), storyPh = uniq(S.after);
    var services = (F.services || []).slice(0, 5); services.forEach(function (s) { s._ph = uniq(s.photo); });
    var proc = (F.process || []).slice(0, 3), prices = (F.prices || []).slice(0, 6);
    var gallery = (F.gallery || []).map(uniq).filter(Boolean);
    /* a room tab with no photo of its own borrows an unused work photo, so no pane is empty */
    services.forEach(function (s) { if (!s._ph && gallery.length) s._ph = gallery.pop(); });
    gallery = gallery.slice(0, 6);
    var o = [];
    o.push('<!DOCTYPE html><html lang="' + lang + '" data-page-lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">');
    o.push('<title data-en="' + esc(name + " · " + pair(H.kicker).en) + '" data-es="' + esc(name + " · " + pair(H.kicker).es) + '">' + esc(name) + "</title>");
    o.push('<meta name="description" content="' + esc(pair(H.sub).en) + '"><meta name="robots" content="noindex">');
    o.push('<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&display=swap" rel="stylesheet">');
    o.push("<style>" + css(acc) + "</style></head><body>");
    if (F.sample) o.push('<div class="strip">' + bi({ en: "Sample design by Seba Sites", es: "Diseño de muestra por Seba Sites" }) + "</div>");
    o.push('<header class="hd" id="top"><a class="brand" href="#top">' + esc(name) + '</a><div class="lg" role="group" aria-label="Language"><button data-set-lang="en" aria-pressed="' + (lang === "en") + '">EN</button><button data-set-lang="es" aria-pressed="' + (lang === "es") + '">ES</button></div></header>');
    o.push('<section class="hero"><div class="htx"><p class="kick">' + bi(H.kicker) + '</p><h1>' + bi(H.headline) + '</h1><p class="sub">' + bi(H.sub) + '</p><div class="cta">' +
      (tel ? '<a class="btn dark" href="tel:' + tel + '">' + bi({ en: "Call " + phone, es: "Llama al " + phone }) + "</a>" : "") + '<a class="btn line" href="#contact">' + bi({ en: "Free estimate", es: "Cotización gratis" }) + "</a></div></div>" +
      (heroPh ? '<figure class="bp" data-bp><div class="draw">' + img(heroPh, "", true) + '</div><div class="real">' + img(heroPh, "", true) + '</div><div class="tape" aria-hidden="true"><span></span></div><figcaption aria-hidden="true"><span class="d1">' + bi({ en: "Drawn", es: "Dibujado" }) + '</span><span class="d2">' + bi({ en: "Built", es: "Construido" }) + "</span></figcaption></figure>" : "") + "</section>");
    if (storyPh && (S.beats || []).length) {
      o.push('<section class="build" id="story" data-build><h2 class="h2 bt">' + bi(S.title || { en: "From the drawing to your room.", es: "Del dibujo a tu espacio." }) + '</h2><div class="stage"><figure class="room">' + img(storyPh) + '<div class="lines" aria-hidden="true"></div></figure><div class="phase" aria-hidden="true"><span class="on">01</span><span>02</span><span>03</span></div></div><div class="beats">');
      (S.beats || []).slice(0, 3).forEach(function (b, i) { o.push('<div class="beat" data-i="' + i + '"><span class="n">0' + (i + 1) + "</span>" + bi(b, "p") + "</div>"); });
      o.push("</div></section>");
    }
    if (services.length) {
      o.push('<section class="rooms" id="services"><h2 class="h2">' + bi(F.services_title || { en: "Pick a room.", es: "Elige un espacio." }) + '</h2><div class="tabs" role="tablist">');
      services.forEach(function (s, i) { o.push('<button role="tab" aria-selected="' + (i === 0) + '" data-t="' + i + '">' + bi(s.name) + "</button>"); });
      o.push('</div><div class="panes">');
      services.forEach(function (s, i) { o.push('<article class="pane' + (i === 0 ? " on" : "") + '" data-p="' + i + '">' + (s._ph ? '<div class="pi">' + img(s._ph) + "</div>" : "") + '<div class="pt"><h3>' + bi(s.name) + "</h3>" + bi(s.text, "p") + (s.price ? '<p class="price-line"><b>' + esc(s.price) + "</b></p>" : "") + "</div></article>"); });
      o.push("</div></section>");
    }
    if (proc.length) {
      o.push('<section class="dim" id="process"><h2 class="h2">' + bi({ en: "How we work", es: "Cómo trabajamos" }) + '</h2><ol>');
      proc.forEach(function (p, i) { o.push('<li class="rv"><span class="tick" aria-hidden="true"></span><span class="n">0' + (i + 1) + "</span><h3>" + bi(p.title) + "</h3>" + bi(p.text, "p") + "</li>"); });
      o.push("</ol></section>");
    }
    if (prices.length) {
      o.push('<section class="prices" id="prices"><h2 class="h2">' + bi(F.prices_title || { en: "Starting points.", es: "Puntos de partida." }) + '</h2><ul>');
      prices.forEach(function (p) { var u = pair(p.unit); o.push('<li class="rv"><div><h3>' + bi(p.name) + "</h3>" + bi(p.note, "p") + '</div><span class="price-line">' + (p.from !== false ? bi({ en: "From", es: "Desde" }, "small") + " " : "") + "<b>" + esc(p.price) + "</b>" + (u.en ? " " + bi(u, "small") : "") + "</span></li>"); });
      o.push("</ul>" + (F.sample ? '<p class="fine">' + bi({ en: "Example prices for a sample design.", es: "Precios de ejemplo para un diseño de muestra." }) + "</p>" : "") + "</section>");
    }
    if (gallery.length >= 3) {
      o.push('<section class="gal"><h2 class="h2">' + bi({ en: "Finished rooms.", es: "Espacios terminados." }) + '</h2><div class="film" tabindex="0">');
      gallery.forEach(function (g) { o.push("<figure>" + img(g) + "</figure>"); });
      o.push("</div></section>");
    }
    var C = F.contact || {};
    o.push('<section class="contact" id="contact"><h2 class="big">' + bi(C.title || { en: "Tell us about your room.", es: "Cuéntanos de tu espacio." }) + "</h2>" + (tel ? '<a class="phone" href="tel:' + tel + '">' + esc(phone) + "</a>" : "") +
      "<dl>" + (B.hours ? "<dt>" + bi({ en: "Hours", es: "Horario" }) + "</dt><dd>" + bi(B.hours) + "</dd>" : "") + (B.area ? "<dt>" + bi({ en: "Service area", es: "Zona de servicio" }) + "</dt><dd>" + bi(B.area) + "</dd>" : "") + (B.email ? '<dt>' + bi({ en: "Email", es: "Correo" }) + '</dt><dd><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a></dd>" : "") + "</dl>" +
      (tel ? '<div class="cta"><a class="btn dark" href="tel:' + tel + '">' + bi({ en: "Call now", es: "Llamar ahora" }) + '</a><a class="btn line" href="sms:' + tel + '">' + bi({ en: "Send photos of the room", es: "Manda fotos del espacio" }) + "</a></div>" : "") + "</section>");
    o.push('<footer class="ft"><p class="brand">' + esc(name) + "</p>" + (F.sample ? "<p>" + bi({ en: "Sample design. " + name + " is an example business used to show this design.", es: "Diseño de muestra. " + name + " es un negocio de ejemplo usado para mostrar este diseño." }) + "</p>" : "") +
      '<details id="privacy"><summary>' + bi({ en: "Privacy", es: "Privacidad" }) + "</summary><p>" + bi({ en: "This site has no tracking and sells nothing about you. If you call or text " + name + ", they only receive what you choose to send.", es: "Este sitio no rastrea ni vende nada sobre ti. Si llamas o escribes a " + name + ", solo reciben lo que tú decides enviar." }) + "</p></details>" +
      '<details id="terms"><summary>' + bi({ en: "Terms", es: "Términos" }) + "</summary><p>" + bi({ en: "Prices and timing are confirmed by " + name + " before any work starts. Photos show real work or licensed stock for illustration.", es: "Los precios y tiempos los confirma " + name + " antes de empezar cualquier trabajo. Las fotos muestran trabajo real o fotos de archivo con licencia como ilustración." }) + "</p></details>" +
      '<p class="by">' + bi({ en: "Website by", es: "Sitio web por" }) + ' <a href="https://sebasites.com">Seba Sites</a></p></footer>');
    if (tel) o.push('<nav class="bar" aria-label="Quick actions"><a href="tel:' + tel + '">' + bi({ en: "Call now", es: "Llamar ahora" }) + '</a><a href="#contact">' + bi({ en: "Free estimate", es: "Cotización gratis" }) + "</a></nav>");
    o.push("<script>" + js() + "</" + "script></body></html>");
    return o.join("");
  }

  function css(acc) {
    return [
      ":root{--acc:" + acc + ";--ink:#1b1c1e;--graph:#4a4c50;--paper:#fbfaf7;--stone:#efece6;--blue:#1f3b5c;--line:rgba(27,28,30,.13);--disp:'Instrument Serif',Georgia,serif;--body:'Inter Tight',system-ui,sans-serif}",
      "*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--paper)}body{margin:0;color:var(--ink);font:16px/1.6 var(--body);padding-bottom:84px;overflow-x:hidden}",
      /* background detail: a faint drafting grid, never a plain white page */
      "body{background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:120px 120px;background-position:-1px -1px}",
      "img{display:block;width:100%;height:100%;object-fit:cover}a{color:inherit}",
      "html[data-page-lang=en] .es,html:not([data-page-lang=es]) .es{display:none!important}html[data-page-lang=es] .en{display:none!important}",
      ".strip{background:var(--ink);color:var(--paper);text-align:center;font:600 12px/1 var(--body);letter-spacing:.08em;padding:8px}",
      ".hd{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;padding:14px 20px;background:rgba(251,250,247,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}",
      ".brand{font:400 28px/1 var(--disp);text-decoration:none;letter-spacing:-.01em}",
      ".lg{display:flex;gap:14px}.lg button{border:0;background:none;padding:6px 0;font:600 13px/1 var(--body);color:var(--graph);cursor:pointer;border-bottom:1.5px solid transparent}.lg button[aria-pressed=true]{color:var(--ink);border-color:var(--acc)}",
      ".hero{padding:36px 20px 50px;display:grid;gap:28px}",
      ".kick{font:600 12px/1.3 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--graph);margin:0 0 14px}",
      "h1{font:400 clamp(52px,15vw,150px)/.9 var(--disp);letter-spacing:-.02em;margin:0 0 18px;text-wrap:balance}h1 .en,h1 .es{font-style:normal}",
      ".sub{font-size:17px;max-width:36ch;color:var(--graph);margin:0 0 24px}",
      ".cta{display:flex;flex-wrap:wrap;gap:10px}.btn{display:inline-flex;align-items:center;min-height:50px;padding:0 24px;font:600 15px/1 var(--body);text-decoration:none;border-radius:2px}.btn.dark{background:var(--ink);color:var(--paper)}.btn.line{border:1px solid var(--ink)}",
      ".bp{position:relative;margin:0;aspect-ratio:4/3.2;overflow:hidden;background:var(--blue);--x:100%}",
      ".bp .draw,.bp .real{position:absolute;inset:0}.bp .draw img{filter:grayscale(1) contrast(2.2) brightness(1.4) invert(1);mix-blend-mode:screen;opacity:.85}",
      ".bp .draw::after{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.14) 1px,transparent 1px);background-size:24px 24px}",
      ".bp .real{clip-path:inset(0 calc(100% - var(--x)) 0 0)}.tape{position:absolute;top:0;bottom:0;left:var(--x);width:0}.tape span{position:absolute;top:0;bottom:0;left:-1px;width:2px;background:var(--acc)}",
      ".tape span::before{content:'';position:absolute;top:14px;left:-7px;width:16px;height:16px;border:2px solid var(--acc);background:var(--paper);transform:rotate(45deg)}",
      ".bp figcaption{position:absolute;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between}.bp figcaption span{font:600 11px/1 var(--body);letter-spacing:.14em;text-transform:uppercase;background:rgba(251,250,247,.92);padding:7px 9px}",
      "section{padding:72px 20px}.h2{font:400 clamp(40px,11vw,84px)/.95 var(--disp);letter-spacing:-.015em;margin:0 0 28px;text-wrap:balance}.n{font:600 12px/1 var(--body);letter-spacing:.12em;color:var(--acc)}",
      ".build{background:var(--stone);position:relative}.stage{position:sticky;top:64px;z-index:1}.room{margin:0;aspect-ratio:4/3;overflow:hidden;position:relative;--g:1;--c:0}",
      ".room img{filter:grayscale(var(--g)) contrast(calc(1 + var(--g) * .9)) brightness(calc(1 + var(--g) * .25)) saturate(calc(.4 + var(--c) * .8));transition:filter .6s}",
      ".room .lines{position:absolute;inset:0;background-image:linear-gradient(rgba(31,59,92,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(31,59,92,.35) 1px,transparent 1px);background-size:30px 30px;opacity:var(--g);transition:opacity .6s}",
      ".phase{display:flex;gap:8px;margin-top:10px}.phase span{font:600 12px/1 var(--body);letter-spacing:.1em;color:var(--graph);padding:6px 10px;border:1px solid var(--line)}.phase .on{background:var(--ink);color:var(--paper);border-color:var(--ink)}",
      ".beats{position:relative;z-index:2}.beat{min-height:62vh;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding-bottom:4vh}.beat .n{align-self:flex-start;background:var(--stone);padding:6px 8px 0}.beat p{margin:0;font:400 clamp(26px,7vw,40px)/1.15 var(--disp);background:var(--stone);padding:10px 8px 14px;box-shadow:0 -10px 30px rgba(0,0,0,.06)}",
      "html:not(.js) .room{--g:0;--c:1}",
      ".tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -20px 18px;padding:0 20px}.tabs button{flex:none;border:1px solid var(--ink);background:none;padding:12px 16px;font:600 14px/1 var(--body);border-radius:99px;cursor:pointer;color:var(--ink)}.tabs button[aria-selected=true]{background:var(--ink);color:var(--paper)}",
      ".panes{position:relative}.pane{display:none}.pane.on{display:grid;gap:16px;animation:pin .5s ease}html:not(.js) .pane{display:grid;gap:16px;margin-bottom:30px}@keyframes pin{from{opacity:0;transform:translateY(10px)}}",
      ".pi{aspect-ratio:4/3;overflow:hidden}.pt h3{font:400 34px/1 var(--disp);margin:0 0 8px}.pt p{margin:0;color:var(--graph);max-width:44ch}",
      ".dim ol{list-style:none;margin:0;padding:0;display:grid;gap:0;border-left:1px solid var(--ink);margin-left:6px}.dim li{position:relative;padding:0 0 34px 26px}.dim .tick{position:absolute;left:-7px;top:2px;width:13px;height:1px;background:var(--ink)}",
      ".dim h3{font:400 30px/1.05 var(--disp);margin:6px 0}.dim p{margin:0;color:var(--graph)}",
      ".prices ul{list-style:none;margin:0;padding:0}.prices li{display:flex;justify-content:space-between;gap:12px;padding:18px 0;border-bottom:1px solid var(--line)}.prices h3{font:400 26px/1.1 var(--disp);margin:0}.prices p{margin:4px 0 0;color:var(--graph);font-size:14px}.prices b{font:400 32px/1 var(--disp)}.fine{font-size:13px;color:var(--graph)}",
      ".film{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px;scrollbar-width:none}.film figure{flex:0 0 82%;margin:0;aspect-ratio:4/5;scroll-snap-align:center;overflow:hidden}",
      ".contact{background:var(--ink);color:var(--paper)}.big{font:400 clamp(46px,13vw,120px)/.92 var(--disp);margin:0 0 18px}.phone{display:inline-block;font:400 clamp(36px,10vw,64px)/1 var(--disp);text-decoration:none;margin-bottom:22px;color:var(--acc)}",
      "dl{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:0 0 26px}dt{font:600 12px/1.7 var(--body);letter-spacing:.12em;text-transform:uppercase;opacity:.6}dd{margin:0}.contact .btn.dark{background:var(--acc);color:var(--ink)}.contact .btn.line{border-color:var(--paper)}",
      ".ft{background:#111214;color:rgba(251,250,247,.72);padding:40px 20px 30px;font-size:14px}.ft .brand{color:var(--paper);margin:0 0 10px}details{border-top:1px solid rgba(255,255,255,.12);padding:12px 0}summary{cursor:pointer;font-weight:600;color:var(--paper)}",
      ".bar{position:fixed;left:12px;right:12px;bottom:12px;z-index:30;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px;background:var(--ink);box-shadow:0 10px 30px rgba(0,0,0,.3)}.bar a{display:flex;align-items:center;justify-content:center;min-height:48px;color:var(--paper);font:600 15px/1 var(--body);text-decoration:none}.bar a:first-child{background:var(--acc);color:var(--ink)}",
      ".js .rv{opacity:0;transform:translateY(20px);transition:opacity .7s,transform .7s}.js .rv.on{opacity:1;transform:none}",
      "@media(min-width:900px){body{padding-bottom:0}section{padding:120px 7vw}",
      ".hero{grid-template-columns:.9fr 1.1fr;align-items:center;gap:5vw;padding:70px 7vw 90px;min-height:calc(100vh - 64px)}h1{font-size:clamp(80px,8.4vw,160px)}.bp{aspect-ratio:5/4}",
      ".build{display:grid;grid-template-columns:1.15fr .85fr;gap:0 6vw}.build .bt{grid-column:1/-1}.stage{top:90px;align-self:start}.beat{min-height:70vh;justify-content:center}.beat p,.beat .n{box-shadow:none}",
      ".rooms .panes .pane.on{grid-template-columns:1.3fr .7fr;align-items:end;gap:40px}.pi{aspect-ratio:16/10}",
      ".dim ol{display:grid;grid-template-columns:repeat(3,1fr);border-left:0;border-top:1px solid var(--ink);margin:0}.dim li{padding:26px 30px 0 0}.dim .tick{left:0;top:-7px;width:1px;height:13px}",
      ".film{margin:0;padding:0}.film figure{flex-basis:32%}.contact{display:grid;grid-template-columns:1.2fr .8fr;gap:0 6vw;align-items:end}.contact .big{grid-row:1/4}",
      ".bar{left:auto;width:360px;right:24px}}",
      "@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.room{--g:0!important;--c:1!important}.bp{--x:100%!important}.js .rv{opacity:1;transform:none}}"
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
      document.addEventListener("click", function (e) {
        var t = e.target.closest && e.target.closest("[data-set-lang]"); if (t) setLang(t.getAttribute("data-set-lang"));
        var tb = e.target.closest && e.target.closest("[data-t]");
        if (tb) { var k = tb.getAttribute("data-t"); var bs = document.querySelectorAll("[data-t]"), ps = document.querySelectorAll("[data-p]");
          for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-selected", bs[i] === tb ? "true" : "false");
          for (var j = 0; j < ps.length; j++) ps[j].classList.toggle("on", ps[j].getAttribute("data-p") === k); }
      });
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } }); }, { threshold: .15 });
        var r = document.querySelectorAll(".rv"); for (var i = 0; i < r.length; i++) io.observe(r[i]);
      }
      /* hero: the measuring line lays the finished room over the drawing, then rests at two thirds and follows the pointer */
      var bp = document.querySelector("[data-bp]");
      if (bp && !RM) {
        bp.style.setProperty("--x", "0%"); var t0 = null;
        var go = function (t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 2200), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; bp.style.setProperty("--x", (e * 64).toFixed(1) + "%"); if (p < 1) requestAnimationFrame(go); };
        setTimeout(function () { requestAnimationFrame(go); }, 450);
        var mv = function (ev) { var b = bp.getBoundingClientRect(), x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - b.left; bp.style.setProperty("--x", Math.max(0, Math.min(100, x / b.width * 100)).toFixed(1) + "%"); };
        bp.addEventListener("pointermove", mv); bp.addEventListener("touchmove", mv, { passive: true });
      }
      /* the pinned build: drawing -> framed -> finished as the beats pass */
      var room = document.querySelector(".room"), beats = document.querySelectorAll(".beat"), ph = document.querySelectorAll(".phase span");
      function onScroll() {
        if (!room || RM) return; var vh = innerHeight, cur = 0;
        for (var i = 0; i < beats.length; i++) if (beats[i].getBoundingClientRect().top < vh * .62) cur = i;
        var g = cur === 0 ? 1 : cur === 1 ? .55 : 0, c = cur === 2 ? 1 : cur === 1 ? .2 : 0;
        room.style.setProperty("--g", g); room.style.setProperty("--c", c);
        for (var k = 0; k < ph.length; k++) ph[k].classList.toggle("on", k === cur);
      }
      addEventListener("scroll", onScroll, { passive: true }); onScroll();
      var s0 = ""; try { s0 = localStorage.getItem("site_lang") || ""; } catch (e) {}
      setLang(s0 === "es" || s0 === "en" ? s0 : (H.getAttribute("data-page-lang") || "en"));
    }.toString() + ")();";
  }

  var api = root.AnimatorDesigns = root.AnimatorDesigns || {};
  api["remodeling"] = render;
  if (typeof module !== "undefined" && module.exports) module.exports = { render: render };
})(typeof window !== "undefined" ? window : globalThis);
