/* Seba Sites design: SALON (nails, lashes, beauty), "Swatch" (Claude, Dec 23, 2026)
   One ready page for the trade; the engine only fills the site-json.
   The idea: the visitor tries shades like at the salon's swatch wheel.
   - First screen: the hero photo sits in a tall nail-shaped arch with a gloss
     sweep; five polish swatches under the headline re-theme the whole page in
     one tap (the business's own accent is the first swatch).
   - The set: three beats, the arch photo gains a coat of gloss with each.
   - Services: arch cards in a swipe row; prices as a salon menu with leaders.
   - Booking: tap a service and a day, one tap texts the request.
   Visible without scripts, reduced motion respected, its own computer layout.
   Usage: AnimatorDesigns["salon"](fill) -> html */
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
  var SHADES = [["#c2334d", "Cherry", "Cereza"], ["#d9a48f", "Nude", "Nude"], ["#6b2d4f", "Plum", "Ciruela"], ["#9aa3ad", "Chrome", "Cromo"]];

  function render(fill) {
    var F = fill || {}, B = F.business || {}, H = F.hero || {}, S = F.story || {}, L = F.look || {};
    var name = String(B.name || "Your business"), phone = String(B.phone || ""), tel = digits(phone);
    var acc = /^#[0-9a-f]{6}$/i.test(L.accent || "") ? L.accent : "#d9897c";
    var lang = F.lang_default === "es" ? "es" : "en"; LANG = lang;
    var used = {}, uniq = function (ph) { var u = src(ph); if (!u || used[u]) return null; used[u] = 1; return ph; };
    var heroPh = uniq(H.photo) || uniq(S.after), storyPh = uniq(S.after);
    var services = (F.services || []).slice(0, 6); services.forEach(function (s) { s._ph = uniq(s.photo); });
    var gallery = (F.gallery || []).map(uniq).filter(Boolean);
    services.forEach(function (s) { if (!s._ph && gallery.length) s._ph = gallery.pop(); });
    gallery = gallery.slice(0, 6);
    var proc = (F.process || []).slice(0, 3), prices = (F.prices || []).slice(0, 8);
    var shades = [[acc, "House shade", "Tono de la casa"]].concat(SHADES);
    var days = [["Tue", "Mar"], ["Wed", "Mié"], ["Thu", "Jue"], ["Fri", "Vie"], ["Sat", "Sáb"]];
    var o = [];
    o.push('<!DOCTYPE html><html lang="' + lang + '" data-page-lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">');
    o.push('<title data-en="' + esc(name + " · " + pair(H.kicker).en) + '" data-es="' + esc(name + " · " + pair(H.kicker).es) + '">' + esc(name) + "</title>");
    o.push('<meta name="description" content="' + esc(pair(H.sub).en) + '"><meta name="robots" content="noindex">');
    o.push('<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..800&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">');
    o.push("<style>" + css(acc) + "</style></head><body>");
    if (F.sample) o.push('<div class="strip">' + bi({ en: "Sample design by Seba Sites", es: "Diseño de muestra por Seba Sites" }) + "</div>");
    o.push('<header class="hd" id="top"><a class="brand" href="#top">' + esc(name) + '</a>' + (tel ? '<a class="hcall" href="tel:' + tel + '">' + esc(phone) + '</a>' : '') + '<div class="lg" role="group" aria-label="Language"><button data-set-lang="en" aria-pressed="' + (lang === "en") + '">EN</button><button data-set-lang="es" aria-pressed="' + (lang === "es") + '">ES</button></div></header>');
    o.push('<section class="hero"><div class="htx"><p class="kick">' + bi(H.kicker) + '</p><h1>' + bi(H.headline) + '</h1><p class="sub">' + bi(H.sub) + '</p>' +
      '<div class="sw" role="group" aria-label="Try a shade"><span class="swl">' + bi({ en: "Try a shade", es: "Prueba un tono" }) + "</span>" +
      shades.map(function (c, i) { return '<button class="dot" style="--c:' + c[0] + '" data-shade="' + c[0] + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(c[1]) + '" data-en-aria="' + esc(c[1]) + '" data-es-aria="' + esc(c[2]) + '"></button>'; }).join("") + "</div>" +
      '<div class="cta"><a class="btn fill" href="#book">' + bi({ en: "Book your set", es: "Reserva tu set" }) + "</a>" + (tel ? '<a class="btn line" href="tel:' + tel + '">' + esc(phone) + "</a>" : "") + "</div></div>" +
      (heroPh ? '<figure class="arch">' + img(heroPh, "", true) + '<span class="gloss" aria-hidden="true"></span></figure>' : "") + "</section>");
    if (storyPh && (S.beats || []).length) {
      o.push('<section class="coats" id="story"><h2 class="h2">' + bi(S.title || { en: "Your set, step by step.", es: "Tu set, paso a paso." }) + '</h2><div class="cw"><figure class="arch sm" data-coat>' + img(storyPh) + '<span class="c1"></span><span class="c2"></span><span class="c3"></span></figure><ol>');
      (S.beats || []).slice(0, 3).forEach(function (b, i) { o.push('<li class="rv" data-i="' + i + '"><span class="n">' + ["I", "II", "III"][i] + "</span>" + bi(b, "p") + "</li>"); });
      o.push("</ol></div></section>");
    }
    if (services.length) {
      o.push('<section class="sets" id="services"><h2 class="h2">' + bi(F.services_title || { en: "Choose your set.", es: "Escoge tu set." }) + '</h2><div class="row" tabindex="0">');
      services.forEach(function (s) { o.push('<article class="set">' + (s._ph ? '<div class="arch xs">' + img(s._ph) + "</div>" : "") + "<h3>" + bi(s.name) + "</h3>" + bi(s.text, "p") + "</article>"); });
      o.push("</div></section>");
    }
    if (prices.length) {
      o.push('<section class="menu" id="prices"><h2 class="h2">' + bi(F.prices_title || { en: "Menu", es: "Menú" }) + "</h2><ul>");
      prices.forEach(function (p) { var u = pair(p.unit); o.push('<li class="rv"><div class="mn"><h3>' + bi(p.name) + '</h3><i aria-hidden="true"></i><span class="price-line">' + (p.from ? bi({ en: "from", es: "desde" }, "small") + " " : "") + "<b>" + esc(p.price) + "</b>" + (u.en ? " " + bi(u, "small") : "") + "</span></div>" + bi(p.note, "p") + "</li>"); });
      o.push("</ul>" + (F.sample ? '<p class="fine">' + bi({ en: "Example prices for a sample design.", es: "Precios de ejemplo para un diseño de muestra." }) + "</p>" : "") + "</section>");
    }
    if (gallery.length >= 3) {
      o.push('<section class="gal"><h2 class="h2">' + bi({ en: "Fresh sets.", es: "Sets recientes." }) + '</h2><div class="grid" data-n="' + gallery.length + '">');
      var odd = gallery.length % 2 === 1; gallery.forEach(function (g, i) { o.push('<figure class="rv' + (odd && i === 1 ? " tall" : "") + '">' + img(g) + "</figure>"); });
      o.push("</div></section>");
    }
    if (proc.length) {
      o.push('<section class="steps" id="process"><ol>');
      proc.forEach(function (p, i) { o.push('<li class="rv"><span class="n">0' + (i + 1) + "</span><h3>" + bi(p.title) + "</h3>" + bi(p.text, "p") + "</li>"); });
      o.push("</ol></section>");
    }
    var C = F.contact || {};
    o.push('<section class="book" id="contact"><span id="book"></span><h2 class="big">' + bi(C.title || { en: "Book your set.", es: "Reserva tu set." }) + "</h2>");
    if (tel && services.length) {
      o.push('<div class="pick"><p class="pl">' + bi({ en: "Pick your set", es: "Elige tu set" }) + '</p><div class="chips" data-group="svc">' + services.map(function (s, i) { var n = pair(s.name); return '<button type="button" aria-pressed="' + (i === 0) + '" data-en="' + esc(n.en) + '" data-es="' + esc(n.es) + '">' + esc(n[lang]) + "</button>"; }).join("") + "</div>" +
        '<p class="pl">' + bi({ en: "Pick a day", es: "Elige el día" }) + '</p><div class="chips" data-group="day">' + days.map(function (d, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-en="' + d[0] + '" data-es="' + d[1] + '">' + (lang === "es" ? d[1] : d[0]) + "</button>"; }).join("") + "</div>" +
        '<a class="btn fill send" href="sms:' + tel + '">' + bi({ en: "Text my request", es: "Enviar mi solicitud" }) + "</a></div>");
    }
    o.push((tel ? '<a class="phone" href="tel:' + tel + '">' + esc(phone) + "</a>" : "") + "<dl>" + (B.hours ? "<dt>" + bi({ en: "Hours", es: "Horario" }) + "</dt><dd>" + bi(B.hours) + "</dd>" : "") + (B.area ? "<dt>" + bi({ en: "Service area", es: "Zona de servicio" }) + "</dt><dd>" + bi(B.area) + "</dd>" : "") + (B.email ? '<dt>' + bi({ en: "Email", es: "Correo" }) + '</dt><dd><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + "</a></dd>" : "") + "</dl></section>");
    o.push('<footer class="ft"><p class="brand">' + esc(name) + "</p>" + (F.sample ? "<p>" + bi({ en: "Sample design. " + name + " is an example business used to show this design.", es: "Diseño de muestra. " + name + " es un negocio de ejemplo usado para mostrar este diseño." }) + "</p>" : "") +
      '<details id="privacy"><summary>' + bi({ en: "Privacy", es: "Privacidad" }) + "</summary><p>" + bi({ en: "This site has no tracking and sells nothing about you. If you call or text " + name + ", they only receive what you choose to send.", es: "Este sitio no rastrea ni vende nada sobre ti. Si llamas o escribes a " + name + ", solo reciben lo que tú decides enviar." }) + "</p></details>" +
      '<details id="terms"><summary>' + bi({ en: "Terms", es: "Términos" }) + "</summary><p>" + bi({ en: "Prices and times are confirmed by " + name + " when you book. Photos show real work or licensed stock for illustration.", es: "Los precios y horarios los confirma " + name + " al reservar. Las fotos muestran trabajo real o fotos de archivo con licencia como ilustración." }) + "</p></details>" +
      '<p class="by">' + bi({ en: "Website by", es: "Sitio web por" }) + ' <a href="https://sebasites.com">Seba Sites</a></p></footer>');
    if (tel) o.push('<nav class="bar" aria-label="Quick actions"><a href="tel:' + tel + '">' + bi({ en: "Call", es: "Llamar" }) + '</a><a href="#book">' + bi({ en: "Book now", es: "Reservar" }) + "</a></nav>");
    o.push("<script>" + js() + "</" + "script></body></html>");
    return o.join("");
  }

  function css(acc) {
    return [
      ":root{--acc:" + acc + ";--ink:#2a1520;--soft:#6e5560;--blush:#f7ece9;--paper:#fffaf8;--line:rgba(42,21,32,.13);--disp:'Bodoni Moda',Didot,serif;--body:'DM Sans',system-ui,sans-serif}",
      "*{box-sizing:border-box}html{scroll-behavior:smooth;background:var(--paper)}body{margin:0;color:var(--ink);font:16px/1.6 var(--body);padding-bottom:84px;overflow-x:hidden;transition:background-color .6s}",
      /* background detail: a slow pearl shimmer, tinted by the chosen shade */
      "body::before{content:'';position:fixed;inset:-30%;z-index:-1;pointer-events:none;background:conic-gradient(from 0deg at 50% 50%,color-mix(in srgb,var(--acc) 12%,transparent),transparent 25%,color-mix(in srgb,var(--acc) 8%,transparent) 50%,transparent 75%,color-mix(in srgb,var(--acc) 12%,transparent));filter:blur(60px);animation:pearl 30s linear infinite}@keyframes pearl{to{transform:rotate(360deg)}}",
      "img{display:block;width:100%;height:100%;object-fit:cover}a{color:inherit}",
      "html[data-page-lang=en] .es,html:not([data-page-lang=es]) .es{display:none!important}html[data-page-lang=es] .en{display:none!important}",
      ".strip{background:var(--ink);color:var(--paper);text-align:center;font:500 12px/1 var(--body);letter-spacing:.1em;padding:8px}",
      ".hd{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;padding:14px 20px;background:color-mix(in srgb,var(--paper) 88%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}",
      ".brand{font:italic 500 26px/1 var(--disp);text-decoration:none}.hcall{display:none;margin-left:auto;margin-right:28px;font:500 15px/1 var(--body);text-decoration:none;border-bottom:2px solid var(--acc)}.lg{display:flex;gap:12px}.lg button{border:0;background:none;font:500 13px/1 var(--body);letter-spacing:.1em;color:var(--soft);cursor:pointer;padding:6px 0}.lg button[aria-pressed=true]{color:var(--ink);text-decoration:underline;text-decoration-color:var(--acc);text-underline-offset:6px;text-decoration-thickness:2px}",
      ".hero{padding:28px 20px 60px;display:grid;gap:30px}",
      ".kick{font:500 12px/1.3 var(--body);letter-spacing:.2em;text-transform:uppercase;color:var(--soft);margin:0 0 14px}",
      "h1{font:500 clamp(48px,14vw,132px)/.92 var(--disp);letter-spacing:-.02em;margin:0 0 16px;text-wrap:balance}h1 span{background:linear-gradient(100deg,var(--ink) 40%,var(--acc) 50%,var(--ink) 60%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 3.6s ease .6s 1 both}",
      "@keyframes shine{from{background-position:100% 0}to{background-position:0 0}}",
      ".sub{font-size:17px;max-width:36ch;color:var(--soft);margin:0 0 22px}",
      ".sw{display:flex;align-items:center;gap:9px;margin:0 0 24px;flex-wrap:wrap}.swl{font:500 12px/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--soft);margin-right:4px}",
      ".dot{width:34px;height:44px;border:0;border-radius:50% 50% 46% 46%/62% 62% 38% 38%;background:linear-gradient(115deg,rgba(255,255,255,.55),rgba(255,255,255,0) 40%),var(--c);cursor:pointer;box-shadow:0 4px 10px rgba(42,21,32,.18);transition:transform .25s}",
      ".dot[aria-pressed=true]{transform:translateY(-6px) scale(1.06);box-shadow:0 0 0 3px var(--paper),0 0 0 5px var(--c),0 8px 18px rgba(42,21,32,.25)}.dot:focus-visible{outline:2px solid var(--ink);outline-offset:4px}",
      ".cta{display:flex;flex-wrap:wrap;gap:10px}.btn{display:inline-flex;align-items:center;min-height:50px;padding:0 26px;border-radius:99px;font:500 15px/1 var(--body);letter-spacing:.04em;text-decoration:none;transition:background .5s}.btn.fill{background:var(--acc);color:#fff}.btn.line{border:1px solid var(--ink)}",
      ".arch{position:relative;margin:0;aspect-ratio:3/4;border-radius:999px 999px 28px 28px;overflow:hidden;box-shadow:0 30px 60px -30px rgba(42,21,32,.45)}",
      ".arch .gloss{position:absolute;inset:-20%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.55) 48%,transparent 56%);transform:translateX(-80%);animation:sweep 4.5s ease-in-out .8s infinite}@keyframes sweep{0%{transform:translateX(-80%)}45%,100%{transform:translateX(80%)}}",
      ".hero .arch{max-width:440px;width:72%;justify-self:center;order:-1;aspect-ratio:auto;height:34vh;min-height:230px}h1{font-size:clamp(44px,12.5vw,132px)}",
      "section{padding:72px 20px}.h2{font:500 clamp(40px,11vw,88px)/.95 var(--disp);letter-spacing:-.015em;margin:0 0 28px;text-wrap:balance}.n{font:italic 500 22px/1 var(--disp);color:var(--acc)}",
      ".coats{background:var(--blush)}.cw{display:grid;gap:28px}.arch.sm{max-width:300px;width:70%;justify-self:center}",
      ".arch.sm span{position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.35),transparent 45%);opacity:0;transition:opacity .8s}.arch.sm .c2{background:linear-gradient(200deg,rgba(255,255,255,.3),transparent 40%)}.arch.sm .c3{background:radial-gradient(60% 40% at 30% 20%,rgba(255,255,255,.45),transparent 70%)}",
      ".arch.sm[data-k='1'] .c1,.arch.sm[data-k='2'] .c1,.arch.sm[data-k='2'] .c2,.arch.sm[data-k='3'] span{opacity:1}",
      ".coats ol{list-style:none;margin:0;padding:0;display:grid;gap:22px}.coats li{display:grid;grid-template-columns:46px 1fr;align-items:baseline}.coats p{margin:0;font:400 22px/1.3 var(--disp)}",
      ".row{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px 8px;scrollbar-width:none}.set{flex:0 0 66%;scroll-snap-align:start}.arch.xs{aspect-ratio:3/4;margin-bottom:14px}",
      ".set h3{font:500 26px/1.05 var(--disp);margin:0 0 6px}.set p{margin:0;color:var(--soft);font-size:15px}",
      ".menu{background:var(--ink);color:var(--paper)}.menu ul{list-style:none;margin:0;padding:0;max-width:760px}.menu li{padding:16px 0;border-bottom:1px solid rgba(255,250,248,.14)}",
      ".mn{display:flex;align-items:baseline;gap:10px}.mn h3{font:500 24px/1.1 var(--disp);margin:0}.mn i{flex:1;border-bottom:1px dotted rgba(255,250,248,.4);transform:translateY(-5px)}.mn b{font:500 26px/1 var(--disp);color:var(--acc)}.mn small{font-size:12px;opacity:.7}",
      ".menu li>p,.menu li>span>p{margin:4px 0 0;font-size:14px;opacity:.72}.menu .fine{font-size:13px;opacity:.6}",
      ".gal .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.gal figure{margin:0;border-radius:18px;overflow:hidden;aspect-ratio:3/4}.gal .tall{grid-row:span 2;aspect-ratio:auto}",
      ".steps ol{list-style:none;margin:0;padding:0;display:grid;gap:22px}.steps li{border-top:1px solid var(--line);padding-top:16px}.steps h3{font:500 28px/1.05 var(--disp);margin:6px 0}.steps p{margin:0;color:var(--soft)}",
      ".book{background:var(--blush)}.big{font:500 clamp(46px,13vw,120px)/.92 var(--disp);margin:0 0 24px}",
      ".pick{display:grid;gap:10px;margin:0 0 28px;max-width:640px}.pl{margin:6px 0 0;font:500 12px/1 var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--soft)}",
      ".chips{display:flex;flex-wrap:wrap;gap:8px}.chips button{border:1px solid var(--ink);background:none;border-radius:99px;padding:11px 16px;font:500 14px/1 var(--body);color:var(--ink);cursor:pointer}.chips button[aria-pressed=true]{background:var(--ink);color:var(--paper)}.pick .send{justify-self:start;margin-top:8px}",
      ".phone{display:inline-block;font:500 clamp(32px,9vw,54px)/1 var(--disp);text-decoration:none;margin:0 0 18px}dl{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:0}dt{font:500 12px/1.7 var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--soft)}dd{margin:0}",
      ".ft{background:var(--ink);color:rgba(255,250,248,.72);padding:40px 20px 30px;font-size:14px}.ft .brand{color:var(--paper);margin:0 0 10px}details{border-top:1px solid rgba(255,255,255,.12);padding:12px 0}summary{cursor:pointer;color:var(--paper)}",
      ".bar{position:fixed;left:12px;right:12px;bottom:12px;z-index:30;display:grid;grid-template-columns:1fr 1.4fr;gap:6px;padding:6px;border-radius:99px;background:var(--ink);box-shadow:0 10px 30px rgba(0,0,0,.3)}.bar a{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:99px;color:var(--paper);font:500 15px/1 var(--body);text-decoration:none}.bar a:last-child{background:var(--acc);color:#fff;transition:background .5s}",
      ".js .rv{opacity:0;transform:translateY(18px);transition:opacity .7s,transform .7s}.js .rv.on{opacity:1;transform:none}",
      "@media(min-width:900px){body{padding-bottom:0}section{padding:120px 8vw}",
      ".hero .arch{order:0;height:auto;aspect-ratio:3/4}.hero{grid-template-columns:1.1fr .9fr;align-items:center;padding:50px 8vw 90px;min-height:calc(100vh - 60px)}.hero .arch{width:100%;max-width:470px}h1{font-size:clamp(76px,7.6vw,150px)}",
      ".cw{grid-template-columns:.8fr 1.2fr;align-items:center;gap:8vw}.arch.sm{width:100%;max-width:380px}",
      ".row{margin:0;padding:0;overflow:visible;display:grid;grid-template-columns:repeat(4,1fr)}.set:nth-child(even){margin-top:60px}",
      ".gal .grid{grid-template-columns:repeat(3,1fr);grid-auto-rows:300px}.gal .grid[data-n='4']{grid-template-columns:repeat(4,1fr);grid-auto-rows:380px}.gal figure{aspect-ratio:auto}",
      ".steps ol{grid-template-columns:repeat(3,1fr);gap:40px}.gal+.steps{padding-top:0}.book{display:grid;grid-template-columns:1.1fr .9fr;gap:0 6vw;align-items:start}.book .big{grid-column:1/-1}",
      ".bar{display:none}.hcall{display:inline-flex!important}}",
      "@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}h1 span{color:var(--ink);background:none}.js .rv{opacity:1;transform:none}}"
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
        var c = document.querySelectorAll(".chips button[data-en]"); for (var k = 0; k < c.length; k++) c[k].textContent = c[k].getAttribute("data-" + l);
        var ar = document.querySelectorAll("[data-en-aria]"); for (var m = 0; m < ar.length; m++) ar[m].setAttribute("aria-label", ar[m].getAttribute("data-" + l + "-aria"));
        var t = document.querySelector("title[data-en]"); if (t) document.title = t.getAttribute("data-" + l);
        try { localStorage.setItem("site_lang", l); } catch (e) {}
        msg();
      }
      function msg() {
        var send = document.querySelector(".send"); if (!send) return;
        var l = H.getAttribute("data-page-lang") === "es" ? "es" : "en";
        var s = document.querySelector('[data-group=svc] [aria-pressed=true]'), d = document.querySelector('[data-group=day] [aria-pressed=true]');
        var t = l === "es" ? "Hola, quiero reservar " + (s ? s.getAttribute("data-es") : "") + " para el " + (d ? d.getAttribute("data-es") : "") + ". ¿Qué hora tienen?" : "Hi, I'd like to book " + (s ? s.getAttribute("data-en") : "") + " on " + (d ? d.getAttribute("data-en") : "") + ". What times do you have?";
        send.setAttribute("href", send.getAttribute("href").split("?")[0] + "?&body=" + encodeURIComponent(t));
      }
      document.addEventListener("click", function (e) {
        var t = e.target.closest && e.target.closest("[data-set-lang]"); if (t) setLang(t.getAttribute("data-set-lang"));
        var sh = e.target.closest && e.target.closest("[data-shade]");
        if (sh) { H.style.setProperty("--acc", sh.getAttribute("data-shade")); var ds = document.querySelectorAll("[data-shade]"); for (var i = 0; i < ds.length; i++) ds[i].setAttribute("aria-pressed", ds[i] === sh ? "true" : "false");
          var h1 = document.querySelector("h1"); if (h1 && !RM) { var sp = h1.querySelectorAll("span"); for (var j = 0; j < sp.length; j++) { sp[j].style.animation = "none"; void sp[j].offsetWidth; sp[j].style.animation = ""; } } }
        var ch = e.target.closest && e.target.closest(".chips button");
        if (ch) { var g = ch.parentNode.querySelectorAll("button"); for (var k = 0; k < g.length; k++) g[k].setAttribute("aria-pressed", g[k] === ch ? "true" : "false"); msg(); }
      });
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } }); }, { threshold: .15 });
        var r = document.querySelectorAll(".rv"); for (var i = 0; i < r.length; i++) io.observe(r[i]);
      }
      var dots = document.querySelectorAll("[data-shade]"), demo = 0, touched = false;
      function shade(el) { H.style.setProperty("--acc", el.getAttribute("data-shade")); for (var i = 0; i < dots.length; i++) dots[i].setAttribute("aria-pressed", dots[i] === el ? "true" : "false"); }
      document.addEventListener("pointerdown", function () { touched = true; }, { once: true });
      if (!RM && dots.length > 1) { var tm = setInterval(function () { if (touched) { clearInterval(tm); return; } demo++; if (demo >= dots.length) { clearInterval(tm); shade(dots[0]); return; } shade(dots[demo]); }, 900); }
      var coat = document.querySelector("[data-coat]"), beats = document.querySelectorAll(".coats li");
      function onScroll() { if (!coat) return; var k = 0; for (var i = 0; i < beats.length; i++) if (beats[i].getBoundingClientRect().top < innerHeight * .7) k = i + 1; coat.setAttribute("data-k", RM ? 3 : k); }
      addEventListener("scroll", onScroll, { passive: true }); onScroll();
      var s0 = ""; try { s0 = localStorage.getItem("site_lang") || ""; } catch (e) {}
      setLang(s0 === "es" || s0 === "en" ? s0 : (H.getAttribute("data-page-lang") || "en"));
    }.toString() + ")();";
  }

  var api = root.AnimatorDesigns = root.AnimatorDesigns || {};
  api["salon"] = render;
  if (typeof module !== "undefined" && module.exports) module.exports = { render: render };
})(typeof window !== "undefined" ? window : globalThis);
