/* scenes/climb.js: the page climbs a real tree. SebaClimb.create(box, {base}) -> {start(), draw(p, m, time), size()}
   p 0..1 = from the garden up to the climber, m 0..1 = he cuts, the log falls, its rings fill the screen. World unit: 1/1700 of the screen height. */
(function (W) {
  "use strict";
  var c1 = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, sm = function (x) { x = c1(x); return x * x * (3 - 2 * x); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var BOT = 7160, TOPY = 760, LX = 604, LY = 618, LW = 806 / 2, LH = 252 / 2; /* camera centre at the ground and at the climber; the log as photographed */
  function create(box, o) {
    var k = 1, w = 0, h = 0, el = {}, B = o.base, ready = false, api, cv, g, chips = [], lastT = 0, leaves = [];
    function img(n, src, ww, hh, z) { var i = new Image(); i.alt = ""; i.decoding = "async"; i.src = B + src; i.style.cssText = "position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;will-change:transform;z-index:" + z; i.width = ww; i.height = hh; box.appendChild(i); el[n] = i; return i; }
    function put(n, x, y, s, r, sx) { el[n].style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0)" + (r ? " rotate(" + r.toFixed(4) + "rad)" : "") + " scale(" + (sx == null ? s : sx).toFixed(5) + "," + s.toFixed(5) + ")"; }
    img("trees", "trees.webp", 2600, 823, 1); img("garden", "garden.webp", 2600, 1700, 2);
    for (var i = 0; i < 4; i++) img("s" + i, "s" + i + ".webp", 760, i < 3 ? 1702 : 1700, 3);
    img("fast", "fast.webp", 760, 6800, 4); img("man", "man.webp", o.man[0], o.man[1], 5); img("log", "log.webp", o.log[0], o.log[1], 6); el.log.style.transformOrigin = "50% 50%"; img("rope", "rope.webp", 1000, 646, 5);
    cv = document.createElement("canvas"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:7"; box.appendChild(cv); g = cv.getContext("2d");
    [[.16, 0, 1.25], [.3, 1, 1.5], [.47, 0, 1.7], [.6, 1, 1.2], [.78, 1, 1.6]].forEach(function (l, i) { img("l" + i, "leaf" + l[1] + ".webp", 680, 680, 8); leaves.push({ n: "l" + i, at: l[0], side: l[1], s: l[2] }); });
    img("disc", "disc.webp", 1500, 1500, 9); el.disc.style.transformOrigin = "50% 50%"; el.disc.style.visibility = "hidden";
    function size() { w = box.clientWidth; h = box.clientHeight; k = h / 1700 * (w > h ? 1.28 : 1); var d = Math.min(2, W.devicePixelRatio || 1); cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); }
    function chip(t, n) { while (n--) chips.push({ x: LX - 50, y: LY + 40, vx: 90 + Math.random() * 520, vy: -260 + Math.random() * 480, t: t, s: 1.5 + Math.random() * 4.5, l: .6 + Math.random() * .9, r: Math.random() * 6 }); }
    function draw(p, m, t) {
      var fall = c1((m - .2) / .55), f2 = fall * fall * (1.25 - .25 * fall), e = mix(p * p * (3 - 2 * p), p, .55), y = mix(BOT, TOPY, e), vx = w / 2, vy = h / 2;
      y = mix(y, 6500, sm(f2 * .5) * 0 + f2); var a = BOT - y, up = c1((a - 4600) / 1800), z = k * mix(mix(1.06, 1, sm(p * 1.6)), 1.06, sm((m - 0) / .2) * (1 - fall)), cx = mix(66, w / k < 1100 ? 392 : 470, sm(up)), sh = m > .02 && m < .24 ? 1 : 0, jx = sh * Math.sin(t * 91) * 1.6, jy = sh * Math.cos(t * 113) * 1.3;
      var X = function (x) { return vx + (x - cx) * z; }, Y = function (v) { return vy + (v - y) * z; };
      put("trees", vx - 1300 * 1.25 * k, h * (w > h ? .42 : .5) + a * .2 * k, 1.25 * k); put("garden", vx - 1290 * 1.16 * k, h - 1700 * 1.16 * k + (w > h ? 420 : 60) * k + a * .62 * k, 1.16 * k);
      for (var i = 0; i < 4; i++) { var sy = Y(1249 + i * 1700), on = sy < h && sy + 1702 * z > 0; el["s" + i].style.visibility = on ? "visible" : "hidden"; if (on) put("s" + i, X(-300), sy, z); }
      var bl = sm((fall - .34) / .14) * (1 - sm((m - .74) / .06)); el.fast.style.opacity = bl; el.fast.style.visibility = bl > .01 ? "visible" : "hidden"; put("fast", X(-300), Y(1249), z);
      var my = Y(0); el.man.style.visibility = my < h && my + o.man[1] * z > 0 ? "visible" : "hidden"; put("man", X(jx), Y(jy), z); el.rope.style.visibility = w > 700 ? el.man.style.visibility : "hidden"; put("rope", X(-1000 + jx), Y(578 + jy), z);
      /* the log: on the tree, tips over, then the camera keeps it in the middle while everything rushes up */
      var tip = c1((m - .16) / .12), free = c1((m - .2) / .55), lx = mix(LX - 46, LX + 30, tip * tip), ly = LY - 34 + 46 * tip * tip, px = X(lx + LW / 2), py = Y(ly + LH / 2), rot = .02 + tip * tip * .55 + free * free * 7.4, follow = sm((m - .22) / .16);
      px = mix(px, w * .5 + Math.sin(free * 5) * w * .07, follow); py = mix(m > .2 ? vy + (LY - TOPY + 40) * z + free * 90 * z : py, h * .47, follow); var face = sm((m - .7) / .1), ls = z * mix(1, 1.5, follow) * .5;
      el.log.style.visibility = m >= 1 || face >= 1 ? "hidden" : "visible"; put("log", px - o.log[0] / 2, py - o.log[1] / 2, ls, rot, ls * mix(1, .25, face)); el.log.style.opacity = 1 - sm((m - .77) / .03);
      var ds = sm((m - .7) / .06), big = c1((m - .75) / .25), cover = Math.hypot(w, h) / 1290, d0 = ls * 1.0 * 252 / 1444, dz = mix(d0, cover * 1.02, Math.pow(big, 2.4)); el.disc.style.visibility = ds > 0 ? "visible" : "hidden"; el.disc.style.opacity = ds; if (ds > 0) put("disc", mix(px, w / 2, big) - 750, mix(py, h / 2, big) - 750, dz, rot * .3 * (1 - big), dz * mix(.3, 1, sm((m - .7) / .1)));
      leaves.forEach(function (l) { var s = l.s * k * 1.15, ly2 = h * .5 + (a - l.at * 6400) * 1.7 * k - 340 * s, vis = ly2 < h && ly2 + 680 * s > 0 && ds < 1; el[l.n].style.visibility = vis ? "visible" : "hidden"; if (vis) put(l.n, (l.side ? w - 470 * s + Math.max(0, w - 1100) * -.0 : -210 * s) + Math.sin(t * .7 + l.at * 9) * 5 * k, ly2, s); });
      var dt = Math.min(.05, Math.max(0, t - lastT)); lastT = t; if (sh && dt > 0) chip(t, 7); if (chips.length || g.dirty) { g.clearRect(0, 0, w, h); g.dirty = chips.length > 0; chips = chips.filter(function (c) { return t - c.t < c.l && t >= c.t; }); chips.forEach(function (c) { var q = t - c.t, x = X(c.x + c.vx * q), v = Y(c.y + c.vy * q + 620 * q * q); g.save(); g.translate(x, v); g.rotate(c.r + q * 9); g.globalAlpha = 1 - q / c.l; g.fillStyle = c.r > 3 ? "#f3dfb8" : "#d9b67c"; g.fillRect(-c.s * z, -c.s * z * .3, c.s * 2 * z, c.s * .7 * z); g.restore(); }); }
    }
    api = { ready: false, size: size, draw: draw, start: function () { size(); var first = ["garden", "trees", "s3", "l0"], rest = Object.keys(el).filter(function (n) { return first.indexOf(n) < 0; }), dec = function (n) { var i = el[n]; return (i.decode ? i.decode() : Promise.resolve()).catch(function () { if (!i.complete || !i.naturalWidth) throw Error(n + " missing"); }); }; return Promise.all(first.map(dec)).then(function () { Promise.all(rest.map(dec)).then(function () { api.ready = true; }).catch(function (e) { console.warn("climb: " + e.message); api.ready = true; }); }); } };
    return api;
  }
  W.SebaClimb = { create: create };
})(window);
