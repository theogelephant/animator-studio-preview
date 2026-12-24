/* yard.js: one fall from the sky to an overgrown yard, and a rider who mows it in four passes. WebGL, everything filmed or rendered in advance.
   SebaYard.create(canvas, {base, name, font}) -> {start(), draw(p, mow, time), size(), miss()} ; p 0..1 = the fall, mow 0..1 = the four passes */
(function (root) {
  "use strict";
  var V = "attribute vec2 q;uniform vec4 R;uniform vec4 U;varying vec2 v,s;void main(){v=U.xy+q*U.zw;s=q;vec2 p=R.xy+q*R.zw;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}";
  var G = "vec3 gr(vec3 c,float n){float l=dot(c,vec3(.3,.59,.11));vec3 d=mix(vec3(l),c,.62)*vec3(.74,.8,.86);d=pow(d,vec3(1.06));vec3 k=c*vec3(1.05,1.02,.97);k=mix(k,k*k*(3.-2.*k),.28);return mix(k,d,n);}";
  var F1 = "precision mediump float;varying vec2 v,s;uniform sampler2D t,t2;uniform float a,mx,n,w;uniform vec4 g;" + G + "void main(){vec4 c=mix(texture2D(t,v),texture2D(t2,v),mx);if(g.w>0.){vec3 x=c.rgb;float l=dot(x,vec3(.3,.59,.11));x=mix(vec3(l),x,g.x);x=(x-.5)*g.y+.5+g.z;c.rgb=clamp(x,0.,1.)*c.a;}c.rgb=gr(c.rgb,n);c.rgb=mix(c.rgb,vec3(c.a),w);gl_FragColor=c*a;}";
  var F2 = "precision highp float;varying vec2 v,s;uniform sampler2D A,B,M,Q;uniform float f,d,bl,n,T,on,ar,la;uniform vec4 S;" + G +
    "float h(float x){return fract(sin(x*127.1)*43758.5453);}float ns(float x){float i=floor(x);x=fract(x);x=x*x*(3.-2.*x);return mix(h(i),h(i+1.),x);}" +
    "vec4 rd(vec2 u){vec2 q=(u-S.xy)/S.zw;if(d<0.)q.x=1.-q.x;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec4(0.);return texture2D(Q,q);}" +
    "void main(){float low=smoothstep(.52,.95,v.y);vec2 u=v;u.x+=(sin(T*1.7+v.x*9.+v.y*6.)+.5*sin(T*2.9+v.x*21.))*.0016*low;" +
    "vec4 A1=texture2D(A,u),B1=texture2D(B,v);float r=1.;if(on>0.)r=smoothstep(-.012,.012,(f-v.x)*d+(ns(v.y*260.)-.5)*.03+(ns(v.y*60.)-.5)*.02);" +
    "vec4 c=mix(A1,B1,r);if(on<0.)c=A1;" +
    "if(on>0.){vec2 e=vec2((v.x-(S.x+S.z*(.5+.06)))/(S.z*.62),(v.y-(S.y+S.w*.985))/(S.w*.13));float sh=.62*exp(-dot(e,e)*1.6);float o=texture2D(M,v).a;c.rgb*=1.-sh*(1.-o*.85);" +
    "vec4 m=vec4(0.);for(int i=0;i<13;i++){m+=rd(v-vec2((float(i)/12.-.5+(h(v.y*911.+v.x*377.)-.5)*.08)*bl,0.));}m/=13.;m.rgb*=vec3(1.04,1.,.93);float cv=o*smoothstep(S.y+S.w*.45,S.y+S.w*.8,v.y);m*=1.-cv;c=c*(1.-m.a)+m;}" +
    "c.rgb=gr(c.rgb,n);gl_FragColor=c*la;}";
  var VP = "attribute vec4 q;uniform vec2 z;varying float k;void main(){gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);gl_PointSize=q.z*z.x;k=q.w;}", FP = "precision mediump float;varying float k;void main(){vec2 p=gl_PointCoord-.5;float a=k*6.28;p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;float e=smoothstep(.5,.3,length(p*vec2(1.,3.6)));vec3 c=mix(vec3(.16,.3,.05),vec3(.5,.62,.18),fract(k*7.3));gl_FragColor=vec4(c*e,e)*.92;}";
  var c1 = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, st = function (x) { return sm((x - .28) / .44); }, sm = function (x) { x = c1(x); return x * x * (3 - 2 * x); }, mix = function (a, b, t) { return a + (b - a) * t; };
  function create(cv, o) {
    var gl = cv.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: true }); if (!gl) throw Error("no webgl");
    var W, H, ph, dpr, base = o.base, tx = {}, NF = 60, NL = 40;
    function prog(v, f) { var p = gl.createProgram(); [[v, 35633], [f, 35632]].forEach(function (x) { var s = gl.createShader(x[1]); gl.shaderSource(s, x[0]); gl.compileShader(s); if (!gl.getShaderParameter(s, 35713)) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }); gl.bindAttribLocation(p, 0, "q"); gl.linkProgram(p); var u = {}, n = gl.getProgramParameter(p, 35718); while (n--) { var a = gl.getActiveUniform(p, n).name; u[a] = gl.getUniformLocation(p, a); } p.u = u; return p; }
    var P1 = prog(V, F1), P2 = prog(V, F2), P3 = prog(VP, FP), qb = gl.createBuffer(), pb = gl.createBuffer(); gl.bindBuffer(34962, qb); gl.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); gl.enableVertexAttribArray(0); gl.enable(3042); gl.blendFunc(1, 771); gl.pixelStorei(37441, 1);
    function tex(src) { var t = gl.createTexture(); put(t, src); t.w = src.width; t.h = src.height; return t; }
    function put(t, src) { gl.bindTexture(3553, t); gl.texImage2D(3553, 0, 6408, 6408, 5121, src); gl.texParameteri(3553, 10241, 9729); gl.texParameteri(3553, 10240, 9729); gl.texParameteri(3553, 10242, 33071); gl.texParameteri(3553, 10243, 33071); }
    function bmp(b) { return createImageBitmap(b, { premultiplyAlpha: "premultiply" }).catch(function () { return createImageBitmap(b); }); }
    function img(n) { return fetch(base + n).then(function (r) { if (!r.ok) throw Error(n); return r.blob(); }).then(bmp).catch(function () { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { bmp(i).then(ok, no); }; i.onerror = no; i.src = base + n; }); }).then(function (b) { tx[n.replace(/\.webp$/, "").replace(/^[pw]\//, "")] = tex(b); }); }
    /* pictures of the fall: kept packed, only the ones around the current moment are open */
    var fr = {}, open = {}, busy = 0;
    function bundle(set, k) { return new Promise(function (ok) { var s = document.createElement("script"); s.src = base + (ph ? "p/" : "w/") + set + k + ".js"; s.onload = ok; s.onerror = ok; document.head.appendChild(s); }); }
    root.__yd = function (set, m) { for (var k in m) { var b = atob(m[k]), n = b.length, a = new Uint8Array(n); while (n--) a[n] = b.charCodeAt(n); fr[set + k] = new Blob([a], { type: "image/webp" }); } };
    function near(set, i, n) { for (var d = 0; d < n; d++) { if (open[set + (i - d)] && open[set + (i - d)].ok) return open[set + (i - d)]; if (open[set + (i + d)] && open[set + (i + d)].ok) return open[set + (i + d)]; } return null; }
    var want = "f", wi = 0;
    function ask() { var L = [], q = [0, 1, 2, -1, 3, 4, 5, -2]; q.forEach(function (d) { var i = wi + d, s = want; if (s === "f" && i >= NF) { s = "l"; i -= NF; } else if (s === "l" && i < 0) { s = "f"; i += NF; } if (i >= 0) L.push(s + i); });
      Object.keys(open).forEach(function (k) { if (L.indexOf(k) < 0 && open[k].ok && Object.keys(open).length > 11) { gl.deleteTexture(open[k]); delete open[k]; } });
      L.forEach(function (k) { if (busy > 2 || open[k] || !fr[k]) return; open[k] = {}; busy++; bmp(fr[k]).then(function (b) { busy--; if (!open[k]) return; var t = tex(b); t.ok = 1; open[k] = t; if (b.close) b.close(); }, function () { busy--; }); }); }
    function size() { dpr = Math.min(root.devicePixelRatio || 1, 2); W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight; var k = Math.min(1, 2400 / Math.max(W, H) / dpr); cv.width = Math.round(W * dpr * k); cv.height = Math.round(H * dpr * k); gl.viewport(0, 0, cv.width, cv.height); if (o.name) word(); }
    /* where a picture of that shape sits so that it fills the screen, in screen parts */
    function cover(ar, z, cx, cy) { var sa = W / H, w = sa > ar ? 1 : ar / sa, h = sa > ar ? sa / ar : 1; z = z || 1; w *= z; h *= z; cx = cx == null ? .5 : cx; cy = cy == null ? .5 : cy; return [(1 - w) * cx, (1 - h) * cy, w, h]; }
    function use(p) { gl.useProgram(p); gl.bindBuffer(34962, qb); gl.vertexAttribPointer(0, 2, 5126, false, 0, 0); }
    function bind(p, n, t, i) { gl.activeTexture(33984 + i); gl.bindTexture(3553, t); gl.uniform1i(p.u[n], i); }
    function pic(t, R, x) { x = x || {}; if (!t) return; use(P1); gl.uniform4fv(P1.u.R, R); gl.uniform4fv(P1.u.U, x.U || [0, 0, 1, 1]); bind(P1, "t", t, 0); bind(P1, "t2", x.t2 || t, 1); gl.uniform1f(P1.u.mx, x.t2 ? x.mx : 0); gl.uniform1f(P1.u.a, x.a == null ? 1 : x.a); gl.uniform1f(P1.u.n, x.n || 0); gl.uniform1f(P1.u.w, x.w || 0); gl.uniform4fv(P1.u.g, x.g || [1, 1, 0, 0]); gl.drawArrays(5, 0, 4); }
    var wt = null;
    function word() { var c = document.createElement("canvas"), x = c.getContext("2d"), tw = Math.round(Math.min(2200, W * dpr * (W < H ? .9 : .74))), L = o.name.split(" "), rows = [o.name]; if (W < H && L.length > 1) { var best = 1e9; for (var i = 1; i < L.length; i++) { var a = L.slice(0, i).join(" "), b = L.slice(i).join(" "), m = Math.max(a.length, b.length); if (m < best) { best = m; rows = [a, b]; } } }
      x.font = "400 100px '" + o.font + "'"; var mw = Math.max.apply(0, rows.map(function (r) { return x.measureText(r).width; })), fs = Math.min(100 * tw / mw * .96, H * dpr * .2); c.width = tw; c.height = Math.ceil(fs * (rows.length * .98 + .34)); x.font = "400 " + fs + "px '" + o.font + "'"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillStyle = "#fff"; x.shadowColor = "rgba(8,40,80,.35)"; x.shadowBlur = fs * .22; rows.forEach(function (r, i) { x.fillText(r, tw / 2, fs * (.92 + i * .98)); }); if (wt) gl.deleteTexture(wt); wt = tex(c); wt.r = rows.length; }
    /* the yard camera, the same as in the render: where a point of the lawn lands in the picture */
    function cam(x, y, z) { var c = ph ? [-17.6, 1.65, 1.5, .98, 9 / 16] : [-17.2, 1.7, .5, 1.5, 16 / 9], a = c[2] * Math.PI / 180, dy = y - c[0], dz = z - c[1], de = dy * Math.cos(a) + dz * Math.sin(a), up = -dy * Math.sin(a) + dz * Math.cos(a); return [.5 + c[3] * x / de / c[4], .5 - c[3] * up / de, c[3] / de]; }
    var LY = [-5.2, -8.3, -11.4, -14.1], seeds = []; for (var i = 0; i < 260; i++) seeds.push([Math.random(), Math.random(), Math.random(), Math.random(), Math.random()]);
    function mow(m, time, n, z, al) {
      var k = Math.min(3, Math.floor(m * 4)), u = m * 4 - k, R = cover(ph ? 9 / 16 : 16 / 9, z, .5, .62), going = m > 0 && m < 1; if (m >= 1) { k = 3; u = 1; }
      var d = k % 2 ? -1 : 1, g = cam(0, LY[k], 0), ar = ph ? 9 / 16 : 16 / 9, sw = 2.75 * g[2] / ar, sh = sw * ar * 844 / 951, e = u, x = d > 0 ? mix(-sw * .6, 1 + sw * .6, e) : mix(1 + sw * .6, -sw * .6, e), vis = cover(ar, 1, .5, .62);
      /* only the part of the picture that the screen shows has to be crossed */
      var l = -vis[0] / vis[2], w = 1 / vis[2]; x = l + x * w * 1; if (d > 0) x = mix(l - sw * .55, l + w + sw * .55, e); else x = mix(l + w + sw * .55, l - sw * .55, e);
      var bob = Math.sin(time * 31) * .0012 * sh + Math.sin(time * 13) * .003 * sh;
      use(P2); gl.uniform4fv(P2.u.R, R); gl.uniform4fv(P2.u.U, [0, 0, 1, 1]); bind(P2, "A", tx["k" + (m >= 1 ? 4 : k)], 0); bind(P2, "B", tx["k" + (m >= 1 ? 4 : k + 1)], 1); bind(P2, "M", tx["m" + Math.min(3, k + 1)] || tx.none, 2); bind(P2, "Q", tx.ride, 3);
      gl.uniform1f(P2.u.f, x); gl.uniform1f(P2.u.d, d); gl.uniform1f(P2.u.bl, going ? Math.min(.045, sw * .03) : 0); gl.uniform1f(P2.u.n, n); gl.uniform1f(P2.u.T, m > .98 ? 0 : time); gl.uniform1f(P2.u.on, going ? 1 : m >= 1 ? 1 : -1); gl.uniform1f(P2.u.la, al == null ? 1 : al); gl.uniform4fv(P2.u.S, going ? [x - sw * .5, g[1] - sh * .985 + bob, sw, sh] : [-9, -9, 1, 1]); if (m >= 1) gl.uniform1f(P2.u.f, 9), gl.uniform1f(P2.u.d, 1); gl.drawArrays(5, 0, 4);
      if (going) { /* cut grass flying out behind the wheels */
        var A = new Float32Array(seeds.length * 4), hs = g[2]; seeds.forEach(function (s, i) { var a = (s[0] + time * (1.5 + s[4])) % 1, bx = x - d * sw * (.12 + .3 * s[1]), px = bx - d * a * hs * (.7 + 2.2 * s[2]) / ar, py = g[1] - hs * (.12 + a * (1.9 + 1.7 * s[3]) - a * a * (2.6 + 1.1 * s[3])); A.set([R[0] + px * R[2], R[1] + py * R[3], hs * (.028 + .035 * s[4]) * R[3] * (a < .94 ? 1 : 0), s[2] + a * 1.5], i * 4); });
        gl.useProgram(P3); gl.bindBuffer(34962, pb); gl.bufferData(34962, A, 35048); gl.vertexAttribPointer(0, 4, 5126, false, 0, 0); gl.uniform2f(P3.u.z, cv.height, 0); gl.drawArrays(0, 0, seeds.length); }
    }
    var CL = [[.18, .74, .9, 0, .0], [.86, .66, .8, 1, .05], [.45, 1.02, 1.25, 2, .1], [.95, .28, .7, 0, .16], [.05, .3, .75, 1, .2], [.6, .5, .7, 2, .26], [.3, .6, .9, 0, .33], [.75, .85, .95, 1, .38], [.5, .35, 1, 2, .45]];
    function draw(p, m, time) {
      gl.clearColor(.72, .8, .88, 1); gl.clear(16384); var sa = W / H;
      /* p: 0-.2 sky, .1-.32 through the clouds, .24-.76 the fall, .76-1 the landing */
      var fall = c1((p - .24) / .52), land = c1((p - .76) / .24), s0 = c1(p / .3);
      if (p < .34) { var z = 1.04 + .05 * Math.sin(time * .05) + s0 * s0 * 2.4, cl = cover(tx.sky.w / tx.sky.h, z, .5 + .1 * Math.sin(time * .03), .5 + .5 * sm(s0 * 1.4)); pic(tx.sky, cl, {}); }
      var fa = sm((p - .22) / .08);
      if (fa > 0 && p < 1) {
        var x = fall * (NF - 1), i = Math.floor(x), set = "f", N = NF; if (land > 0) { set = "l"; x = land * (NL - 1); i = Math.floor(x); N = NL; } want = set; wi = i; ask();
        var a = near(set, i, 8) || near("f", NF - 1, 8), b = near(set, Math.min(N - 1, i + 1), 2) || a, R = cover(ph ? 9 / 16 : 16 / 9, 1, .5, mix(.5, .62, land)), dr = [1.18, 1.16, .02, 1];
        if (set === "l") { if (land > .2) { var sky = tx.grey, y = mix(-1.1, 0, sm((land - .2) / .8)); pic(sky, back(sky, y), {}); }
          if (land < .22) { var q = near("f", NF - 1, 6); pic(q, cover(ph ? 9 / 16 : 16 / 9, 1 + land * .5, .5, .5), { g: dr, n: .25 }); }
          pic(a, R, { t2: b, mx: st(x - i), n: mix(.35, 1, land), a: sm(land / .2) }); if (land > .86) mow(0, time, 1, 1, sm((land - .86) / .13)); }
        else { if (land === 0 && fa < 1) gl.enable(3042); pic(a, R, { t2: b, mx: b === a ? 0 : st(x - i), g: dr, n: .25, a: fa, w: .55 * (1 - sm((p - .26) / .16)) }); }
      }
      if (p >= 1) { var n = 1 - sm(m * 1.15 - .1); pic(tx.grey, back(tx.grey, 0), {}); if (n < 1) pic(tx.blue, back(tx.blue, 0, time), { a: 1 - n }); mow(m, time, n, 1 + .035 * sm(m)); }
      if (p < .5) CL.forEach(function (c, i) { var t = (p - c[4] * .55 - .015) / .16, z = Math.pow(2.9, t * 3.1 - .4), a = sm((t + .7) / .5) * (1 - sm((t - .62) / .34)); if (i < 3) a = Math.max(a, p < .1 ? sm(1 - t * .2) : 0) * (1 - sm((t - .62) / .34)); if (a <= .003) return; var w = c[2] * z * (sa < 1 ? 1.5 : .8), T = tx["cloud" + c[3]], h = w * sa * T.h / T.w, x = .5 + (c[0] - .5) * z * 1.15 + Math.sin(time * .07 + i) * .012, y = .55 + (c[1] - .45) * z * 1.1; pic(T, [x - w / 2, y - h / 2, w, h], { a: a * .97 }); });
      if (p < .2 && wt) { var q = 1 + p * 3.4, ww = wt.w / cv.width * q, hh = wt.h / cv.height * q; pic(wt, [.5 - ww / 2, (sa < 1 ? .3 : .36) - hh / 2 - p * .9, ww, hh], { a: 1 - sm((p - .075) / .09) }); }
    }
    function back(t, y, time) { var r = cover(t.w / t.h, sizeSky(t), .5 + .12 * Math.sin((time || 0) * .02), 0); r[1] = y; return r; }
    function sizeSky(t) { var a = t.w / t.h, sa = W / H; return sa < a ? .66 : 1; }
    function start() { ph = W / H < .9; var d = ph ? "p/" : "w/", first = [ph ? "sky-p.webp" : "sky-w.webp", "cloud0.webp", "cloud1.webp", "cloud2.webp"].map(img); return Promise.all(first.concat(document.fonts && o.font ? document.fonts.load("400 60px '" + o.font + "'").catch(function () {}) : [])).then(function () { tx.sky = tx[ph ? "sky-p" : "sky-w"]; size(); (async function () { for (var k = 0; k < 6; k++) await bundle("f", k); await Promise.all(["grey.webp", "blue.webp", "ride.webp", d + "k0.webp"].map(img)); for (k = 0; k < 4; k++) await bundle("l", k); await Promise.all(["k1", "k2", "k3", "k4", "m1", "m2", "m3"].map(function (n) { return img(d + n + ".webp"); })); api.ready = true; })().catch(function (e) { console.warn("yard: " + e.message); }); }); }
    var none = document.createElement("canvas"); none.width = none.height = 1; tx.none = tex(none); W = innerWidth; H = innerHeight;
    var api = { start: start, draw: draw, size: size, ready: false, busy: function () { return busy; }, has: function (k) { return !!fr[k]; }, open: open }; return api;
  }
  root.SebaYard = { create: create };
})(window);
