/* Engine for the story "bag-turn" (from the Casa Nerea store, Dec 24, 2026). One canvas, no libraries. It plays by itself, like a film:
   the bag turns once, the leather goes through its colors, the camera moves in on the stitching, then shows the inside, and dives into the leather
   until it fills the screen. The next bag's leather crosses it and the camera pulls back out in the next room. A sideways swipe or an arrow does the
   same dive by hand; a tap on the picture pauses. Nothing ever falls in front of the bag.
   Every bag is real pictures (Blender, one light for all): 48 turns in strips of three (r = whole steps, h = the ones between), a light sheet of 24 (l),
   a large still (q), a sharp piece of its leather (x), one close-up (d) and the open bag (i). All see-through, so the room shows behind.
   PLACE says where the shop's own name is stamped on the leather in each turn; INSIDE the same for the open bag. */
(function (root) {
  const PLACE = /*PLACE*/{"alba":{"w":9.5,"at":[[0.5,0.7731,0.5245,0.7731,0.5,0.7485,0.992],[0.5382,0.7721,0.562,0.771,0.5378,0.7476,0.962],[0.5736,0.7693,0.5948,0.7671,0.5728,0.7449,0.864],[0.6035,0.765,0.6206,0.7618,0.6024,0.7407,0.704],[0.6258,0.7593,0.6377,0.7555,0.6245,0.7353,0.497],[0.6391,0.7529,0.6451,0.7487,0.6377,0.7292,0.256],[0.6427,0.7461,0.6425,0.7418,0.6413,0.7227,0.001],[0.6366,0.7394,0.6304,0.7353,0.6353,0.7163,-0.251],[0.6215,0.7333,0.6098,0.7297,0.6203,0.7104,-0.484],[0.5985,0.7282,0.5822,0.7252,0.5975,0.7054,-0.683],[0.5693,0.7242,0.5495,0.7221,0.5686,0.7017,-0.836],[0.5357,0.7218,0.5137,0.7206,0.5354,0.6993,-0.934],[0.5,0.721,0.4771,0.7208,0.5,0.6985,-0.971],[0.4643,0.7218,0.4419,0.7227,0.4646,0.6993,-0.946],[0.4308,0.7242,0.4103,0.7262,0.4314,0.7017,-0.86],[0.4015,0.7282,0.3843,0.731,0.4025,0.7054,-0.717],[0.3785,0.7333,0.3658,0.7369,0.3797,0.7104,-0.526],[0.3634,0.7394,0.356,0.7435,0.3647,0.7163,-0.299],[0.3573,0.7461,0.3559,0.7504,0.3587,0.7227,-0.048],[0.3609,0.7529,0.3657,0.7572,0.3623,0.7292,0.208],[0.3742,0.7593,0.3851,0.7633,0.3755,0.7353,0.453],[0.3965,0.765,0.4129,0.7682,0.3976,0.7407,0.669],[0.4264,0.7693,0.4471,0.7717,0.4271,0.7449,0.838],[0.4618,0.7721,0.4853,0.7734,0.4622,0.7476,0.949]]},"lune":{"w":8,"at":[[0.5,0.7614,0.5212,0.7614,0.5,0.7401,0.998],[0.5247,0.7608,0.545,0.7598,0.5239,0.7395,0.962],[0.5475,0.759,0.5656,0.7569,0.5461,0.7377,0.859],[0.5669,0.756,0.5814,0.7532,0.5649,0.735,0.697],[0.5815,0.7523,0.5914,0.7488,0.579,0.7314,0.488],[0.5903,0.7479,0.5951,0.7441,0.5876,0.7274,0.249],[0.5929,0.7433,0.5922,0.7394,0.5901,0.723,-0.005],[0.5891,0.7388,0.5832,0.7351,0.5865,0.7188,-0.254],[0.5794,0.7346,0.5688,0.7313,0.577,0.7148,-0.484],[0.5645,0.7311,0.5499,0.7284,0.5626,0.7115,-0.679],[0.5454,0.7284,0.5278,0.7265,0.5441,0.7089,-0.826],[0.5234,0.7267,0.504,0.7258,0.5228,0.7074,-0.918],[0.5,0.7261,0.4799,0.7262,0.5,0.7068,-0.948],[0.4765,0.7267,0.4571,0.7277,0.4772,0.7074,-0.915],[0.4546,0.7284,0.437,0.7303,0.4559,0.7089,-0.822],[0.4355,0.7311,0.4209,0.7338,0.4374,0.7115,-0.672],[0.4206,0.7346,0.41,0.738,0.423,0.7148,-0.476],[0.4109,0.7388,0.4052,0.7426,0.4135,0.7188,-0.245],[0.4071,0.7433,0.4067,0.7473,0.4099,0.723,0.005],[0.4097,0.7479,0.4147,0.7518,0.4124,0.7274,0.258],[0.4185,0.7523,0.4287,0.7558,0.421,0.7314,0.497],[0.4331,0.756,0.4478,0.7589,0.4351,0.735,0.704],[0.4525,0.759,0.4708,0.761,0.454,0.7377,0.864],[0.4753,0.7608,0.4958,0.7619,0.4761,0.7395,0.965]]},"bruna":{"w":8,"at":[[0.5001,0.8769,0.523,0.8765,0.5001,0.8571,0.957],[0.5444,0.8755,0.5659,0.8738,0.5447,0.8557,0.904],[0.5852,0.8715,0.6038,0.8686,0.5859,0.8518,0.783],[0.6195,0.8653,0.6338,0.8613,0.6204,0.8457,0.605],[0.6448,0.8573,0.6539,0.8527,0.6459,0.8378,0.383],[0.6596,0.8482,0.663,0.8433,0.6608,0.8289,0.135],[0.6631,0.8387,0.6607,0.8338,0.6643,0.8196,-0.12],[0.6556,0.8294,0.6479,0.8249,0.6567,0.8105,-0.364],[0.6379,0.8209,0.6255,0.8171,0.6388,0.8022,-0.583],[0.6115,0.8138,0.5953,0.8108,0.6122,0.7952,-0.764],[0.5782,0.8085,0.5593,0.8065,0.5787,0.79,-0.895],[0.5402,0.8052,0.5198,0.8042,0.5405,0.7867,-0.97],[0.4999,0.804,0.4792,0.8043,0.4999,0.7856,-0.986],[0.4596,0.8052,0.4397,0.8065,0.4593,0.7867,-0.941],[0.4217,0.8085,0.4039,0.8109,0.4211,0.79,-0.838],[0.3884,0.8139,0.3739,0.8172,0.3876,0.7952,-0.683],[0.362,0.821,0.3517,0.8251,0.361,0.8022,-0.483],[0.3444,0.8294,0.3391,0.834,0.3432,0.8105,-0.252],[0.3369,0.8387,0.3371,0.8435,0.3357,0.8196,-0.001],[0.3404,0.8482,0.3465,0.8529,0.3393,0.829,0.251],[0.3553,0.8573,0.3668,0.8616,0.3542,0.8379,0.488],[0.3806,0.8653,0.3971,0.8687,0.3797,0.8457,0.691],[0.4149,0.8715,0.4351,0.8739,0.4143,0.8519,0.845],[0.4558,0.8755,0.4782,0.8765,0.4555,0.8558,0.936]]}}/*END*/, INSIDE = /*INSIDE*/{"alba":[[[0.5454,0.82075,0.5662,0.815,0.54512,0.80681,0.92],9.5]],"lune":[[[0.54207,0.72161,0.56414,0.7157,0.54337,0.70938,0.92],8]],"bruna":[[[0.55619,0.87675,0.58169,0.86927,0.55683,0.86379,0.92],8]]}/*END*/, GOLD = "#d9c08a";
  const mod = (a, n) => ((a % n) + n) % n, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = t => t * t * (3 - 2 * t), ease = t => 1 - (1 - t) ** 3;
  const lum = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) / 255; };
  /* the film of one bag: seconds per shot, and how far the camera moves in or out as one shot becomes the next */
  const SHOTS = { q: { last: 6.9, from: .8, to: 1.5 }, d: { last: 2.8, from: 2.7, to: 1.34 }, i: { last: 3.3, from: .78, to: 1.7 } }, ORDER = ["q", "d", "i"], TURN = [.25, 2.95], TINT = 3.45, EACH = .74;
  /* AT: the plain leather the camera flies to (middle, half size). F: how much of the picture the sharp piece covers. LOOK: where the camera aims in a close-up. */
  const AT = { alba: [.555, .49, .2, .082], lune: [.455, .685, .15, .062], serra: [.46, .76, .17, .1], bruna: [.415, .69, .11, .1], onda: [.5, .68, .22, .13] }, F = .3;
  const LOOK = { d: { alba: [.5, .5], lune: [.5, .48], serra: [.5, .32], bruna: [.5, .4], onda: [.5, .5] }, i: { alba: [.44, .53], lune: [.5, .62], serra: [.5, .5], bruna: [.5, .42], onda: [.5, .58] } };

  function mount(cv, cfg) {
    const g = cv.getContext("2d"), bags = cfg.bags, N = bags.length, calm = !!cfg.reduced, two = () => { const c = document.createElement("canvas"); return [c, c.getContext("2d")]; }, [A, a2] = two(), [B, b2] = two(), [C, c2] = two();
    let W = 0, H = 0, D = 1, S = 0, X = 0, Y = 0, L = {}, raf = 0, last = 0, tick = 0, dead = false, quick = false, yaw0 = 0;
    const st = { pos: 0, vel: 0, target: 0, yaw: calm ? 30 : -140, yawTo: 30, yv: 0, held: false, zoom: 1, hero: 0 }, col = bags.map(() => ({ c: 0, was: 0, w: 1, next: 0 })), pics = {};
    const fl = { shot: "q", s: 0, was: null, ws: 0, w: 1, tint: 0, turning: false, at: 0, paused: false, stay: -1, away: false };
    const M = i => bags[i].m, cur = () => mod(Math.round(st.pos), N), url = (i, k, s) => `${cfg.base}bag/${M(i)}-${bags[i].colors[k].ci}-${s}.webp?v=${cfg.v}`, got = (i, k, s) => { const p = pics[url(i, k, s)]; return p && p.ok ? p.im : null; };
    function pic(u) { let p = pics[u]; if (p) return p; const im = new Image(); p = pics[u] = { im, ok: false }; im.decoding = "async"; im.crossOrigin = "anonymous"; p.done = new Promise(r => { const f = () => { p.ok = im.naturalWidth > 0; r(p); wake(); }; im.onload = () => im.decode ? im.decode().then(f, f) : f(); im.onerror = f; }); im.src = u; return p; }
    /* what to load, most needed first: this bag at rest and its light turns, the same for its neighbors, its other colors, then the sharp turns */
    function want() {
      const i = mod(Math.round(st.target), N), c = col[i].next, first = [], later = [], sides = [...new Set([mod(i + 1, N), mod(i - 1, N)])].filter(j => j !== i);
      first.push([i, c, "l"], [i, c, "q"], [i, c, "x"]); for (const j of sides) for (const s of ["q", "l", "x"]) first.push([j, col[j].c, s]); for (let k = 0; k < 4; k++) if (k !== c) first.push([i, k, "q"]);
      for (const v of ["r", "h"]) { for (let k = 0; k < 8; k++) later.push([i, c, v + k]); if (v === "r") later.push([i, c, "d"], [i, c, "i"]); }
      const keep = {}; for (const x of first.concat(later)) keep[url(...x)] = 1; if (col[i].w < 1 || col[i].next !== col[i].c) for (const u in pics) if (u.includes(`bag/${M(i)}-`)) keep[u] = 1;
      if (fl.shot !== "q") keep[url(fl.at, col[fl.at].c, fl.shot)] = 1; // still on screen while we leave it
      for (const u in pics) if (!keep[u]) { pics[u].im.onload = pics[u].im.onerror = null; delete pics[u]; }
      const turn = ++want.n; Promise.all(first.map(x => pic(url(...x)).done)).then(() => { if (turn === want.n && !dead) for (const x of later) pic(url(...x)); });
    } want.n = 0;

    /* the shop's name, pressed into the leather and following it as it turns. m: middle, one cm to the right, one cm up, how much it faces us */
    function stamp(x, i, k, m, wide, X, Y, S) {
      const f = clamp((m[6] - .3) / .25, 0, 1); if (f <= 0 || !cfg.name) return; x.save(); x.globalAlpha *= f; x.transform((m[2] - m[0]) * S, (m[3] - m[1]) * S, -(m[4] - m[0]) * S, -(m[5] - m[1]) * S, X + m[0] * S, Y + m[1] * S); /* one unit = one centimeter on the bag */
      x.scale(.02, .02); x.font = "400 50px '" + cfg.font + "',Didot,serif"; try { x.letterSpacing = "9px"; } catch (e) {} x.textAlign = "center"; x.textBaseline = "middle"; const w = x.measureText(cfg.name).width, s = Math.min(1.15, wide * 50 / w); x.scale(s, s); const light = lum(bags[i].colors[k].shirt) > .6;
      x.fillStyle = light ? "rgba(255,255,255,.55)" : "rgba(0,0,0,.45)"; x.fillText(cfg.name, 4.5, 2.5); x.fillStyle = light ? "rgba(120,92,48,.82)" : GOLD; x.fillText(cfg.name, 4.5, 0); x.restore();
    }
    function name(x, i, k, y, X, Y, S) { const P = PLACE[M(i)]; if (!P) return; const q = mod(y, 360) / 15, a = Math.floor(q), t = q - a, u = P.at[a % 24], v = P.at[(a + 1) % 24]; stamp(x, i, k, u.map((z, j) => z + (v[j] - z) * t), P.w, X, Y, S); }
    function frame(x, i, k, n, X, Y, S, a) {
      const m = mod(n, 48), e = m >> 1; let p = m & 1 ? got(i, k, "h" + (e / 3 | 0)) : null; if (!p) { p = got(i, k, "r" + (e / 3 | 0)); n = e * 2; } x.globalAlpha = a;
      if (p) { const h = p.naturalHeight; x.drawImage(p, e % 3 * h, 0, h, h, X, Y, S, S); } else { p = got(i, k, "l"); if (!p) return false; const h = p.naturalHeight / 4; x.drawImage(p, e % 6 * h, (e / 6 | 0) * h, h, h, X, Y, S, S); }
      name(x, i, k, n * 7.5, X, Y, S); return true;
    }
    /* which of the 48 pictures shows: the nearest one. At speed one clean picture after another, like film; when the turn is slow they melt over */
    const seen = bags.map(() => ({ n: null, p: 0, w: 1 }));
    function pose(i, y) { const o = seen[i], n = Math.round(y / 7.5); if (o.n === null || Math.abs(n - o.n) > 12) { o.n = o.p = n; o.w = 1; } else if (n !== o.n) { o.p = o.n; o.n = n; o.w = 0; } o.w = quick ? 1 : Math.min(1, o.w + tick / .05); }
    function face(x, i, k, X, Y, S, hero) {
      const o = seen[i], q = got(i, k, "q"); let ok = false; if (!(hero >= 1 && q)) { if (o.w < 1) ok = frame(x, i, k, o.p, X, Y, S, 1); ok = frame(x, i, k, o.n, X, Y, S, ok ? smooth(o.w) : 1) || ok; }
      if (q && (hero > 0 || !ok)) { x.globalAlpha = ok ? smooth(clamp(hero, 0, 1)) : 1; x.drawImage(q, X, Y, S, S); name(x, i, k, 30, X, Y, S); ok = true; } x.globalAlpha = 1; return ok;
    }
    /* one room: color, a soft pool of light, the giant word. say: how much of the word shows */
    function room(x, i, say) {
      const b = bags[i], c = col[i], o = b.colors[c.was], n = b.colors[c.c]; x.fillStyle = o.bg; x.fillRect(0, 0, W, H); if (c.w > 0) { x.globalAlpha = smooth(c.w); x.fillStyle = n.bg; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
      if (n.bg !== "#ffffff") { const R = Math.max(W, H) * .7, G = x.createRadialGradient(X, Y + S * .55, 0, X, Y + S * .55, R); G.addColorStop(0, "rgba(255,255,255,.42)"); G.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = G; x.fillRect(0, 0, W, H); }
      if (say <= 0) return; const w = b.word || ""; x.globalAlpha = say; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.font = "400 100px '" + cfg.font + "',Didot,serif"; const fs = Math.min(L.ww / Math.max(1, x.measureText(w).width) * 100, S * .62); x.font = "400 " + fs + "px '" + cfg.font + "',Didot,serif"; x.fillStyle = c.w < .5 ? o.type : n.type; x.fillText(w, L.wx, Y + S * L.wy + fs * .35); x.globalAlpha = 1;
    }
    function bagAt(x, i, z, alpha) {
      const c = col[i], [ax, ay] = AT[M(i)], s = S * z * st.zoom, x0 = X + (ax - .5) * S - ax * s, y0 = Y + ay * S - ay * s; pose(i, st.yaw); if (c.w >= 1 && alpha >= 1) return face(x, i, c.c, x0, y0, s, st.hero);
      /* two colors share every edge, so only the leather changes: each one gets its half of a soft slanted wipe, then they are added */
      const px = Math.max(1, Math.min(Math.ceil(s * D), 2200)), k = px / s, m = -.35 + clamp(c.w, 0, 1) * 1.7;
      for (const [v, y, kk, from] of c.w >= 1 ? [[A, a2, c.c, 2]] : [[A, a2, c.was, 1], [B, b2, c.c, 0]]) { v.width = v.height = px; y.setTransform(k, 0, 0, k, 0, 0); y.imageSmoothingQuality = "high"; face(y, i, kk, 0, 0, s, st.hero); if (from === 2) continue; const G = y.createLinearGradient(0, s * .1, s * .9, s * .45); for (let j = 0; j <= 8; j++) { const a = clamp((m - j / 8) / .35, 0, 1); G.addColorStop(j / 8, `rgba(0,0,0,${from ? 1 - a : a})`); } y.globalCompositeOperation = "destination-in"; y.fillStyle = G; y.fillRect(0, 0, s, s); y.globalCompositeOperation = "source-over"; }
      if (c.w < 1) { a2.setTransform(1, 0, 0, 1, 0, 0); a2.globalCompositeOperation = "lighter"; a2.drawImage(B, 0, 0); a2.globalCompositeOperation = "source-over"; } x.globalAlpha = alpha; x.drawImage(A, x0, y0, s, s); x.globalAlpha = 1;
    }
    /* a shot that is one picture: the stitching up close, or the open bag. z is the camera, 1 = just covering its part of the screen */
    function plate(x, i, k, s, zoom, alpha) {
      const p = got(i, col[i].c, k); if (!p || alpha <= 0) return; const { px, py, pw: w, ph: h } = L, n = p.naturalWidth, [fx, fy] = LOOK[k][M(i)], u = clamp(s / (SHOTS[k].last + .9), 0, 1), cover = Math.max(w, h), fit = Math.min(w, h), z = (k === "i" ? Math.min(cover, fit * (w > h * 1.3 ? 1.06 : 1.16)) : cover) * zoom * (1.02 + .1 * u), a = clamp((zoom - 1) / 1.5, 0, 1), dr = k === "i" ? .03 * (.5 - u) : .05 * (u - .5);
      let l = w / 2 - fx * z, t = h / 2 - (fy + dr) * z; if (k === "d") { l = clamp(l, w - z, 0); t = clamp(t, h - z, 0); if (z < w) l = (w - z) / 2; } else if (a < 1) { const l0 = (w - z) / 2, t0 = (h - z) / 2 + dr * z; l = l0 + (l - l0) * a; t = t0 + (t - t0) * a; }
      x.save(); x.globalAlpha = alpha;
      if (k === "d") { // the close-up fills its part of the screen and melts into the room where it does not end at the screen's own edge
        const Q = Math.min(D, 2), v = Math.round(w * Q), n = Math.round(h * Q), y = a2; if (A.width !== v || A.height !== n) { A.width = v; A.height = n; } y.setTransform(Q, 0, 0, Q, 0, 0); y.clearRect(0, 0, w, h); y.imageSmoothingQuality = "high"; y.drawImage(p, l, t, z, z); y.globalCompositeOperation = "destination-out";
        for (const [x0, y0, x1, y1, on] of [[0, 0, 0, h * .11, 1], [0, h, 0, h * .89, py + h < H - 2], [0, 0, w * .07, 0, px > 2]]) { if (!on) continue; const G = y.createLinearGradient(x0, y0, x1, y1); for (let j = 0; j <= 5; j++) G.addColorStop(j / 5, `rgba(0,0,0,${1 - smooth(j / 5)})`); y.fillStyle = G; y.fillRect(0, 0, w, h); } y.globalCompositeOperation = "source-over"; x.drawImage(A, px, py, w, h);
      } else x.drawImage(p, px + l, py + t, z, z); if (k === "i") for (const [m, wide] of INSIDE[M(i)] || []) stamp(x, i, col[i].c, m, wide, px + l, py + t, z); x.restore();
    }
    const saying = k => k === "d" ? 0 : k === "i" ? .0 : 1;
    /* one shot becomes the next: the camera keeps moving, into the old picture and out of the new one */
    function cut(i) {
      const a = fl.was, b = fl.shot, e = smooth(fl.w), za = Math.exp(Math.log(SHOTS[b].from) * e), zb = Math.exp(Math.log(SHOTS[b].to) * (1 - ease(fl.w))), f = smooth(clamp((fl.w - .3) / .42, 0, 1)); room(g, i, saying(a) * (1 - f) + saying(b) * f);
      const one = (k, s, z, v) => { if (v <= 0) return; k === "q" ? bagAt(g, i, z, v) : plate(g, i, k, s, z, v); }; one(a, fl.ws, za, 1 - (b === "i" || b === "q" ? f : smooth(clamp((fl.w - .5) / .3, 0, 1)))); one(b, fl.s, zb, f);
    }
    /* The dive. u: 0 the bag as it stands, 1 nothing but leather. Every picture was taken from the same spot, so they lie exactly on each other at any size. */
    function dive(x, i, u, spin, vis) {
      const c = col[i].c, [ax, ay, rx, ry] = AT[M(i)], zm = Math.max(W / 2 / (rx * S), H / 2 / (ry * S)) * 1.12, e = smooth(u), z = Math.exp(Math.log(zm) * e) * (1 + (st.zoom - 1) * (1 - e)), m = smooth(clamp(u * 1.25, 0, 1)), x0 = X + (ax - .5) * S, y0 = Y + ay * S, q = got(i, c, "q"), p = got(i, c, "x"), near = Math.abs(mod(st.yaw - 30 + 180, 360) - 180) < 4;
      x.save(); x.translate(x0 + (W / 2 - x0) * m, y0 + (H / 2 - y0) * m); x.rotate(spin * e); x.scale(z, z); x.translate(-ax * S, -ay * S); x.globalAlpha = vis;
      const a = clamp((z - 1.5) / 1.2, 0, 1), still = q && (near || z > 2); if (still) x.drawImage(q, 0, 0, S, S); else { pose(i, st.yaw); if (vis > .5) face(x, i, c, 0, 0, S, 0); } if (p && a > 0) { x.globalAlpha = a * vis; x.drawImage(p, (ax - F / 2) * S, (ay - F / 3) * S, F * S, F * S * 2 / 3); } if (still) { x.globalAlpha = vis; name(x, i, c, 30, 0, 0, S); } x.restore(); x.globalAlpha = 1;
    }
    function half(x, i, u, spin) { const k = fl.shot !== "q" && i === fl.at ? 1 - smooth(clamp((u - .3) / .36, 0, 1)) : 0; room(x, i, saying(k > 0 ? fl.shot : "q") * (1 - clamp(u * 3, 0, 1))); if (k < 1) dive(x, i, u, spin, 1 - k); if (k > 0) plate(x, i, fl.shot, fl.s, Math.exp(1.5 * smooth(u)), k); }
    function voyage() { // the second bag's leather is uncovered from right to left by a slanted, soft edge while the first one fills the screen
      const n = Math.floor(st.pos), f = st.pos - n, a = mod(n, N), b = mod(n + 1, N), c = clamp((f - .36) / .28, 0, 1), u = clamp(f / .5, 0, 1), v = clamp((1 - f) / .5, 0, 1); if (c >= 1) return half(g, b, v, -.16); if (c <= 0) return half(g, a, u, .16);
      half(g, b, v, -.16); const Q = Math.min(D, 1.5), w0 = Math.round(W * Q), h0 = Math.round(H * Q), l = W + H * .5, w = l * .42, p = l + w * .5 - (l + w) * smooth(c); if (C.width !== w0 || C.height !== h0) { C.width = w0; C.height = h0; } c2.setTransform(Q, 0, 0, Q, 0, 0); c2.globalCompositeOperation = "source-over"; c2.imageSmoothingQuality = "high"; half(c2, a, u, .16);
      const G = c2.createLinearGradient(p - w / 2, 0, p + w / 2, w * .42); G.addColorStop(0, "#000"); G.addColorStop(.35, "rgba(0,0,0,.8)"); G.addColorStop(.65, "rgba(0,0,0,.2)"); G.addColorStop(1, "rgba(0,0,0,0)"); c2.globalCompositeOperation = "destination-in"; c2.fillStyle = G; c2.fillRect(0, 0, W, H); c2.globalCompositeOperation = "source-over"; g.drawImage(C, 0, 0, W, H);
      const E = g.createLinearGradient(p - w * .5, 0, p + w * .5, w * .42); E.addColorStop(0, "rgba(255,250,240,0)"); E.addColorStop(.5, `rgba(255,250,240,${Math.sin(c * Math.PI) * .34})`); E.addColorStop(1, "rgba(255,250,240,0)"); g.globalCompositeOperation = "soft-light"; g.fillStyle = E; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over";
    }
    function draw() { g.setTransform(D, 0, 0, D, 0, 0); g.imageSmoothingQuality = "high"; if (Math.abs(st.pos - Math.round(st.pos)) > .0006) return voyage(); const i = cur(); if (fl.w < 1 && fl.was) return cut(i); room(g, i, saying(fl.shot)); if (fl.shot === "q") bagAt(g, i, 1, 1); else plate(g, i, fl.shot, fl.s, 1, 1); }

    /* the film's clock: it runs only while a bag stands still, and never leaves a shot before the next picture is here */
    const round30 = () => 30 + 360 * Math.round((st.yaw - 30) / 360), playing = () => !calm && !fl.paused && !fl.away && !st.held;
    function restart(late) { fl.shot = "q"; fl.was = null; fl.w = 1; fl.s = late || 0; fl.tint = 0; fl.turning = false; fl.at = mod(Math.round(st.target), N); if (fl.at !== fl.stay) fl.stay = -1; }
    function shot(k) { fl.was = fl.shot; fl.ws = fl.s; fl.shot = k; fl.s = 0; fl.w = 0; fl.turning = false; st.yawTo = round30(); if (k === "q") { fl.s = -.6; fl.tint = 0; } wake(); }
    function tint(i, k) { const c = col[i]; if (c.c === k || !got(i, k, "q")) return; c.was = c.c; c.c = k; c.w = 0; cfg.onColor(i, k); }
    function roll(dt) {
      if (st.held || st.pos !== st.target) return; const i = cur(); if (fl.at !== i) { restart(); want(); }
      if (fl.w < 1) { st.zoom += (1 - st.zoom) * (1 - Math.exp(-dt * 5)); fl.w = Math.min(1, fl.w + dt / 1.05); fl.s += dt; fl.ws += dt * .4; if (fl.w >= 1) fl.was = null; return; }
      if (!playing()) { if (fl.turning) { fl.turning = false; st.yawTo = round30(); } return; }
      if (col[i].w < 1 && fl.shot !== "q") return; fl.s += dt; const mine = fl.stay === i;
      if (fl.shot === "q") {
        const u = (fl.s - TURN[0]) / (TURN[1] - TURN[0]), e = 1 - Math.abs(2 * clamp(fl.s / SHOTS.q.last, 0, 1) - 1); st.zoom = 1 + .07 * smooth(e);
        if (u > 0 && u < 1) { if (!fl.turning) { fl.turning = true; fl.y0 = st.yaw; } st.yaw = st.yawTo = fl.y0 + (390 - fl.y0) * smooth(u); } else if (fl.turning) { fl.turning = false; st.yaw = st.yawTo = 30; st.yv = 0; }
        if (!mine && fl.tint < 4 && fl.s > TINT + fl.tint * EACH && col[i].w >= 1) { const k = (col[i].next + fl.tint + 1) % 4; if (got(i, k, "q")) { fl.tint++; tint(i, k); } }
      }
      if (fl.s > (fl.shot === "q" && mine ? 4 : SHOTS[fl.shot].last)) {
        if (col[i].c !== col[i].next) { if (col[i].w >= 1) tint(i, col[i].next); return; } // the show ends on the color it began with
        const rest = ORDER.slice(ORDER.indexOf(fl.shot) + 1), n = rest.find(k => got(i, col[i].c, k)); if (n && (n === rest[0] || fl.s > SHOTS[fl.shot].last + 3)) shot(n); else if (!rest.length || fl.s > SHOTS[fl.shot].last + 6) { if (mine || N < 2) fl.shot === "q" ? restart() : shot("q"); else go(1); }
      }
    }
    function step(dt) {
      tick = dt; if (!st.held) { if (calm) { st.pos = st.target; st.vel = 0; } else if (st.pos !== st.target) { // a camera move: it gathers speed, crosses the leather evenly and lands softly
        const d = st.target - st.pos, s = Math.sign(d), left = Math.abs(d); let v = st.vel * s; v = Math.min(v + 7 * dt, 1.25 + Math.max(0, left - 1) * 2.4, Math.sqrt(6.8 * left) + .05); st.vel = Math.max(v, -2) * s; const move = st.vel * dt; if (Math.abs(move) >= left && v > 0) { st.pos = st.target; st.vel = 0; if (got(cur(), col[cur()].c, "q")) st.hero = 1; } else st.pos += move; } }
      roll(dt); if (!fl.turning) { if (calm) st.yaw = st.yawTo; else { const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; for (let j = 0; j < n; j++) { st.yv += (-(st.yaw - st.yawTo) * 60 - st.yv * 14.5) * h; st.yaw += st.yv * h; } } if (Math.abs(st.yaw - st.yawTo) < .05 && Math.abs(st.yv) < .4) { st.yaw = st.yawTo; st.yv = 0; } }
      let busy = false; for (const c of col) if (c.w < 1) { c.w = Math.min(1, c.w + dt / (calm ? .01 : .6)); busy = true; if (c.w >= 1) { c.was = c.c; if (c.c === c.next) want(); } }
      const rest = !st.held && !fl.turning && st.pos === st.target && Math.abs(mod(st.yaw - 30 + 180, 360) - 180) < .06, ok = got(cur(), col[cur()].c, "q"); st.hero = rest && ok ? Math.min(1, st.hero + dt / .22) : rest ? 0 : Math.max(0, st.hero - dt / .09); quick = Math.abs(st.yaw - yaw0) / Math.max(dt, .001) > 55; yaw0 = st.yaw;
      const near = Math.abs(st.pos - Math.round(st.pos)), all = SHOTS.q.last + SHOTS.d.last + SHOTS.i.last + 2.1; cfg.onSlide(near > .16 ? -1 : cur()); cfg.onTime(cur(), clamp((ORDER.slice(0, ORDER.indexOf(fl.shot)).reduce((a, k) => a + SHOTS[k].last + 1.05, 0) + Math.max(0, fl.s)) / all, 0, 1));
      return playing() || fl.w < 1 || seen[cur()].w < 1 || st.held || busy || st.pos !== st.target || st.yaw !== st.yawTo || (rest && ok && st.hero < 1);
    }
    function loop(t) { raf = -1; /* a wake during the step must not start a second loop */ const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (dead) return; const more = step(dt); draw(); api.frames++; raf = more ? requestAnimationFrame(loop) : 0; }
    function wake() { if (!raf && !dead && !cfg.film) { last = performance.now(); raf = requestAnimationFrame(loop); } }
    function go(d) { st.target = Math.round(st.target) + d; if (Math.abs(st.target - st.pos) > 1.6) st.pos = st.target - Math.sign(d) * 1.2; want(); wake(); }
    function size() { W = cv.clientWidth; H = cv.clientHeight; D = Math.min(root.devicePixelRatio || 1, 2.5); cv.width = Math.round(W * D); cv.height = Math.round(H * D); const o = cfg.layout(), ih = root.innerHeight, x0 = o.left * W, w = W - x0, top = o.top * ih, bot = ih * (1 - o.bot); S = Math.min((bot - top) * 1.16, w * 1.12); X = x0 + w / 2; Y = Math.max(top - S * .06, (top + bot) / 2 - S * .52); L = { wx: W >= 820 ? X : W / 2, ww: W >= 820 ? w * .96 : W * .94, wy: .4, px: x0, py: top, pw: w, ph: (W >= 820 ? ih : bot) - top }; draw(); wake(); }

    /* a sideways swipe is the same dive, held by the finger; a tap pauses and plays */
    const el = cfg.touch; let id = null, x0 = 0, y0 = 0, t0 = 0, moved = 0, lx = 0, lt = 0, v = 0;
    el.addEventListener("pointerdown", e => { if (e.button || e.target.closest("a,button")) return; id = e.pointerId; x0 = lx = e.clientX; y0 = e.clientY; t0 = lt = performance.now(); moved = 0; v = 0; });
    document.addEventListener("pointermove", e => { if (e.pointerId !== id) return; const d = e.clientX - x0; if (!moved) { if (Math.hypot(d, e.clientY - y0) < 9) return; if (Math.abs(e.clientY - y0) > Math.abs(d)) { id = null; return; } moved = 1; x0 = e.clientX; try { el.setPointerCapture(id); } catch (x) {} return; } const n = performance.now(); v = v * .6 + (e.clientX - lx) / Math.max(1, n - lt) * 400; lx = e.clientX; lt = n; if (calm) return; st.held = true; st.pos = st.target - clamp((e.clientX - x0) / Math.max(W * .82, 260), -.98, .98); wake(); });
    const up = e => { if (e.pointerId !== id) return; id = null; if (!moved) { if (e.type === "pointerup" && performance.now() - t0 < 400) { fl.paused = !fl.paused; cfg.onPause(fl.paused); wake(); } return; } const d = e.clientX - x0; if (calm) { if (Math.abs(d) > 40) go(d < 0 ? 1 : -1); return; } st.held = false; const f = st.target - st.pos, dir = Math.abs(v) > 260 ? -Math.sign(v) : Math.abs(f) > .24 ? -Math.sign(f) : 0; st.vel = clamp(-v / Math.max(W * .82, 260), -5, 5); st.target += dir; want(); wake(); };
    document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up); root.addEventListener("resize", size); root.addEventListener("scroll", () => { const a = cfg.away(); if (a !== fl.away) { fl.away = a; wake(); } }, { passive: true });
    const api = { frames: 0, st, fl, step, draw, go, film() { cfg.film = true; }, busy: () => st.pos !== st.target || st.yaw !== st.yawTo, setWord(i, w) { bags[i].word = w; wake(); }, shot, get index() { return cur(); }, wants: want,
      /* a color picked by hand: the film stays with this bag, in this color, until the next swipe */
      setColor(i, k) { const c = col[i]; fl.stay = i; c.next = k; fl.paused = false; if (c.c === k) return; Promise.race([pic(url(i, k, "q")).done, new Promise(r => setTimeout(r, 2500))]).then(() => { if (c.next !== k) return; c.was = c.c; c.c = k; c.w = 0; if (fl.shot !== "q" && !got(i, k, fl.shot)) { c.w = 1; restart(TURN[1]); } want(); wake(); }); },
      stay(i) { fl.stay = i; } };
    if (cfg.film) api.film(); want(); restart(TURN[1] - .9); size(); const first = Promise.race([Promise.all([pic(url(0, 0, "l")).done, document.fonts ? document.fonts.load("400 60px '" + cfg.font + "'") : 0]), new Promise(r => setTimeout(r, 6000))]);
    return first.then(() => { size(); return api; });
  }
  root.SebaBag = { mount };
})(window);
