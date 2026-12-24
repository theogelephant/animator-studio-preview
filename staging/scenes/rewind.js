/* scenes/rewind.js: a real living room the morning after a party, and time running backwards. The room is one untouched photo; the mess (cups, balloons, confetti, popcorn and their shadows on that floor) was rendered in advance with its own transparency, so the name can stand on the wall behind it.
   scenes/rewind/{p,w}/room.webp + r0..rN.js (ten pictures each). Made by Seba-brain animator/scenes/rewind/party.py */
(function (W) {
  "use strict";
  function create(o) {
    var T = o.times, NF = T.length, base = o.base, cv = o.canvas, box = o.box, room = o.room, g = cv.getContext("2d"), raw = {}, fr = {}, asked = {}, got = 0, ph = true, at = -1, now = 0, S = { p: [720, 1286], w: [1360, 836] };
    W.__rw = function (d) { for (var k in d) if (!raw[k]) { raw[k] = d[k]; got++; } };
    function blob(s) { var b = atob(s), n = b.length, a = new Uint8Array(n); while (n--) a[n] = b.charCodeAt(n); return new Blob([a], { type: "image/webp" }); }
    function dec(i) { if (fr[i] || asked[i] || !raw[i]) return; asked[i] = 1; createImageBitmap(blob(raw[i])).then(function (b) { fr[i] = b; delete asked[i]; if (i === want) show(i); }, function () { delete asked[i]; }); }
    var want = 0;
    function show(i) { if (!fr[i] || at === i) return; at = i; g.clearRect(0, 0, cv.width, cv.height); g.drawImage(fr[i], 0, 0, cv.width, cv.height); }
    function idx(t) { var a = 0, b = NF - 1; while (b - a > 1) { var m = (a + b) >> 1; if (T[m] <= t) a = m; else b = m; } return T[b] - t < t - T[a] ? b : a; }
    function draw(t) {
      if (t >= o.end) { if (at !== -2) { at = -2; want = -2; g.clearRect(0, 0, cv.width, cv.height); } return; }
      var i = want = idx(t), k, d; for (d = -1; d < 7; d++) if (i + d >= 0 && i + d < NF) dec(i + d); for (k in fr) if (k < i - 3 || k > i + 9) { if (fr[k].close) fr[k].close(); delete fr[k]; }
      if (fr[i]) show(i); else for (d = 1; d < 6; d++) if (fr[i - d]) { show(i - d); break; }
    }
    /* the picture always covers the screen and keeps its floor */
    function size() { var s = S[ph ? "p" : "w"], w = innerWidth, h = box.clientHeight, k = Math.max(w / s[0], h / s[1]); room.style.width = s[0] * k + "px"; room.style.height = s[1] * k + "px"; room.style.left = (w - s[0] * k) / 2 + "px"; room.style.top = (h - s[1] * k) * (ph ? .5 : .62) + "px"; }
    function js(n) { return new Promise(function (ok) { var s = document.createElement("script"); s.src = base + n; s.onload = s.onerror = ok; document.head.appendChild(s); }); }
    function start() { ph = innerWidth / innerHeight < .9; return open().catch(function (e) { if (ph) throw e; ph = true; return open(); }); } /* no wide set: the tall one is cropped */
    function open() {
       var d = ph ? "p/" : "w/", s = S[ph ? "p" : "w"]; cv.width = s[0]; cv.height = s[1]; size();
      var im = o.img, ready = new Promise(function (ok, no) { im.onload = ok; im.onerror = no; im.src = base + d + "room.webp"; });
      return ready.then(function () { return js(d + "r0.js"); }).then(function () {
        if (!raw[0]) throw Error("no pictures"); dec(0); (async function () { var N = Math.ceil(NF / 10); for (var j = 1; j < N; j += 2) await Promise.all([js(d + "r" + j + ".js"), j + 1 < N ? js(d + "r" + (j + 1) + ".js") : 0]); api.ready = true; })();
        return new Promise(function (ok) { (function w() { if (fr[0]) { show(0); ok(); } else setTimeout(w, 30); })(); });
      });
    }
    var api = { start: start, draw: draw, size: size, ready: false, room: function () { return got >= NF ? 99 : T[Math.max(0, Math.min(NF - 1, got - 14))]; } }; return api;
  }
  W.SebaRewind = { create: create };
})(window);
