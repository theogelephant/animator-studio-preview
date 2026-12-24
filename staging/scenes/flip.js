/* scenes/flip.js: a real room with an old clay floor. Its own tiles turn over one after the other, starting in the sun, and what is on the other side is a Havana pattern floor. The room is one untouched photo; the floor's grid, the camera and the sunlight were measured from it.
   scenes/flip/{p,w}/room.webp + light.webp, scenes/flip/tile.webp. Made by Seba-brain animator/scenes/flip/{geo,maps,art}.py */
(function (W) {
  "use strict";
  var F = 838.82, CX = 750, CY = 500, V1 = [121.93, 469.3], V2 = [1871.8, 469.3], A0 = 119.34, DA = 160.25, B0 = 149.23, DB = 211.5, UM = 9.06, WM = -9.03, CR = { p: [225, 0, 570, 1000], w: [0, 120, 1500, 880] };
  function cr(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; } function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function un(a) { var l = Math.sqrt(dot(a, a)); return [a[0] / l, a[1] / l, a[2] / l]; }
  var d1 = un([V1[0] - CX, V1[1] - CY, F]), d2 = un([V2[0] - CX, V2[1] - CY, F]), N = un(cr(d1, d2)); if (N[1] < 0) N = [-N[0], -N[1], -N[2]];
  function P(u, w) { var q = cr(cr([V1[0], V1[1], 1], [A0 + DA * u, 1000, 1]), cr([V2[0], V2[1], 1], [B0 + DB * w, 1000, 1])), r = [q[0] / q[2] - CX, q[1] / q[2] - CY, F], k = dot(r, N); return [r[0] / k, r[1] / k, r[2] / k]; }
  var O = P(0, 0), p1 = P(1, 0), p2 = P(0, 1), E1 = [p1[0] - O[0], p1[1] - O[1], p1[2] - O[2]], E2 = [p2[0] - O[0], p2[1] - O[1], p2[2] - O[2]], TS = Math.sqrt(dot(E1, E1));
  var VS = "attribute vec4 a;attribute vec4 b;uniform vec4 bx;varying vec2 g;varying vec4 k;void main(){vec2 q=(vec2(750.,500.)*a.z+838.82*a.xy-bx.xy*a.z)/bx.zw;gl_Position=vec4(q.x*2.-a.z,a.z-q.y*2.,(a.z*.02-.01)*a.z*0.,a.z);g=vec2(a.w,b.x);k=vec4(b.yzw,1.);}";
  /* g = place on the floor in tiles, k.x = what it is (0 old, 1 new, 2 side, 3 bed, 4 shadow), k.y = light on it, k.z = shadow strength */
  var FS = "precision highp float;varying vec2 g;varying vec4 k;uniform sampler2D ph,li,ti;uniform vec3 O,A,B;uniform vec4 cr;uniform float sun;" +
    "float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}vec3 L(vec3 c){return pow(c,vec3(2.2));}" +
    "void main(){vec3 p=O+A*g.x+B*g.y;vec2 q=(vec2(750.,500.)+838.82*p.xy/p.z-cr.xy)/cr.zw;q=abs(q);q=1.-abs(1.-q);float l=pow(texture2D(li,q).r,2.5)*16.;vec2 c=fract(g),id=floor(g);" +
    "if(k.x<.5){vec3 o=L(texture2D(ph,q).rgb)*k.y;gl_FragColor=vec4(pow(o,vec3(.4545)),1.);return;}" +
    "if(k.x>3.5){vec2 z=abs(c-.5)*2.;float s=(1.-smoothstep(.55,1.,z.x))*(1.-smoothstep(.55,1.,z.y));gl_FragColor=vec4(0.,0.,0.,s*k.z);return;}" +
    "float s=l<1.5?l:1.5+(l-1.5)*1.0;s*=.31;vec3 warm=mix(vec3(1.,.86,.70),vec3(1.,.95,.82),smoothstep(1.4,3.,l));" +
    "vec3 a;if(k.x<1.5){a=L(texture2D(ti,c).rgb);a*=.90+.2*h(id+3.);a*=mix(vec3(1),vec3(1.03,.99,.94),h(id+9.));}else if(k.x<2.5)a=vec3(.36,.30,.24);else a=vec3(.36,.30,.25)*1.55*(.86+.28*h(floor(c*46.)));" +
    "vec3 o=a*warm*s*1.95*k.y;if(k.x>.5&&k.x<1.5)o+=vec3(1.,.9,.75)*.012*l*k.y;o=o/(1.+max(o-.70,0.)*.50);gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(.4545)),1.);}";
  var BV = "attribute vec2 a;varying vec2 v;uniform vec4 u;void main(){v=u.xy+vec2(a.x,1.-a.y)*u.zw;gl_Position=vec4(a*2.-1.,0,1);}", BF = "precision mediump float;varying vec2 v;uniform sampler2D ph;void main(){gl_FragColor=texture2D(ph,v);}";
  function create(o) {
    var g = o.canvas.getContext("webgl", { alpha: false, antialias: true }); if (!g) return null;
    function prog(v, f) { var p = g.createProgram(); [[v, 35633], [f, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw Error(g.getShaderInfoLog(s)); g.attachShader(p, s); }); g.linkProgram(p); return p; }
    var S = prog(VS, FS), Bk = prog(BV, BF), qb = g.createBuffer(), vb = g.createBuffer(), ph = true, c = CR.p, w = 1, h = 1, T = [], buf = new Float32Array(8 * 6 * 6 * 700); g.bindBuffer(34962, qb); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044);
    var U = {}; ["bx", "ph", "li", "ti", "O", "A", "B", "cr"].forEach(function (n) { U[n] = g.getUniformLocation(S, n); });
    function pic(u, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = u; }); }
    function tex(i, n, mip) { var u = o.base + n; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { if (mip) { var cv = document.createElement("canvas"); cv.width = cv.height = 512; cv.getContext("2d").drawImage(im, 0, 0, 512, 512); im = cv; } g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, 6407, 6407, 5121, im); var r = mip ? 10497 : 33071; g.texParameteri(3553, 10242, r); g.texParameteri(3553, 10243, r); g.texParameteri(3553, 10240, 9729); if (mip) { g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); var e = g.getExtension("EXT_texture_filter_anisotropic"); if (e) g.texParameterf(3553, 34046, Math.min(8, g.getParameter(34047))); } else g.texParameteri(3553, 10241, 9729); }); }
    function size() { var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    /* the tiles: whole ones, and cut ones along the two walls */
    function lay() {
      T = []; for (var i = -9; i < UM; i++) for (var j = Math.floor(WM); j < 11; j++) { var u0 = i, u1 = Math.min(i + 1, UM), w0 = Math.max(j, WM), w1 = j + 1; if (u1 - u0 < .03 || w1 - w0 < .03) continue; var m = P((u0 + u1) / 2, (w0 + w1) / 2); if (m[2] < .35) continue; var x = CX + F * m[0] / m[2], y = CY + F * m[1] / m[2]; if (x < c[0] - 220 || x > c[0] + c[2] + 220 || y > c[1] + c[3] + 260) continue;
        var dx = (u0 + u1) / 2 - 3.2, dy = (w0 + w1) / 2 + 3.6, r = Math.sqrt(dx * dx + dy * dy), rn = Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1; T.push({ u0: u0, u1: u1, w0: w0, w1: w1, z: m[2], d: r * .33 + rn * .42 }); }
      T.sort(function (a, b) { return b.z - a.z; }); var mx = 0; T.forEach(function (t) { mx = Math.max(mx, t.d); }); T.forEach(function (t) { t.d /= mx; });
    }
    var n = 0; function vert(q, u, v, kind, lt, sh) { var i = n * 8; buf[i] = q[0]; buf[i + 1] = q[1]; buf[i + 2] = q[2]; buf[i + 3] = u; buf[i + 4] = v; buf[i + 5] = kind; buf[i + 6] = lt; buf[i + 7] = sh; n++; }
    function quad(a, b, cc, d, ua, ub, uc, ud, kind, lt, sh) { vert(a, ua[0], ua[1], kind, lt, sh); vert(b, ub[0], ub[1], kind, lt, sh); vert(cc, uc[0], uc[1], kind, lt, sh); vert(a, ua[0], ua[1], kind, lt, sh); vert(cc, uc[0], uc[1], kind, lt, sh); vert(d, ud[0], ud[1], kind, lt, sh); }
    function at(u, v, up) { return [O[0] + E1[0] * u + E2[0] * v - N[0] * up, O[1] + E1[1] * u + E2[1] * v - N[1] * up, O[2] + E1[2] * u + E2[2] * v - N[2] * up]; }
    var sm = function (x) { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }, DUR = .22;
    function flat(t, kind, lt, up) { var a = [t.u0, t.w0], b = [t.u1, t.w0], cc = [t.u1, t.w1], d = [t.u0, t.w1], e = .0008; quad(at(a[0], a[1], up), at(b[0], b[1], up), at(cc[0], cc[1], up), at(d[0], d[1], up), [a[0] + e, a[1] + e], [b[0] - e, b[1] + e], [cc[0] - e, cc[1] - e], [d[0] + e, d[1] - e], kind, lt, 0); }
    /* k: 0 = old floor, 1 = new floor; tiles that move are drawn from the back to the front */
    function draw(k, zm, fx, fy) {
      var s = w / h, a = c[2] / c[3], bw = 1, bh = 1; if (s < a) bw = s / a; else bh = a / s; bw /= zm; bh /= zm; var bx = (1 - bw) * fx, by = (1 - bh) * fy; n = 0; var mv = [];
      T.forEach(function (t) { var x = (k * (1 + DUR) - t.d) / DUR; t.x = x; if (x <= 0) return; if (x >= 1) flat(t, 1, 1, 0); else { flat(t, 3, .55 + .45 * Math.abs(x - .5) * 2, 0); mv.push(t); } });
      mv.forEach(function (t) { var e = sm(t.x), hh = Math.sin(Math.PI * e), g = .35 * hh, U = (t.u0 + t.u1) / 2, V = (t.w0 + t.w1) / 2, r = .5 + .42 * hh, off = .28 * hh, q = [at(U - r - off, V - r + off, .002), at(U + r - off, V - r + off, .002), at(U + r - off, V + r + off, .002), at(U - r - off, V + r + off, .002)]; quad(q[0], q[1], q[2], q[3], [0.001, 0.001], [.999, 0.001], [.999, .999], [0.001, .999], 4, 1, .5 * Math.min(1, hh * 1.8)); });
      mv.forEach(function (t) {
        var e = sm(t.x), an = Math.PI * e, ca = Math.cos(an), sa = Math.sin(an), hu = (t.u1 - t.u0) / 2, hw = (t.w1 - t.w0) / 2, U = (t.u0 + t.u1) / 2, V = (t.w0 + t.w1) / 2, th = .034, lift = .62 * sa + hu * sa * .55;
        /* it turns round its middle, along the line that runs away from us; x across, y = height, in tiles */
        function pt(x, y, v) { return at(U + x * ca - y * sa, V + v, ((x * sa + y * ca) + lift) * TS); }
        var top = .0, bot = -th, A = [pt(-hu, top, -hw), pt(hu, top, -hw), pt(hu, top, hw), pt(-hu, top, hw)], B = [pt(-hu, bot, -hw), pt(hu, bot, -hw), pt(hu, bot, hw), pt(-hu, bot, hw)], uv = [[t.u0 + .001, t.w0 + .001], [t.u1 - .001, t.w0 + .001], [t.u1 - .001, t.w1 - .001], [t.u0 + .001, t.w1 - .001]];
        function face(a, b, d) { return dot(cr([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [d[0] - a[0], d[1] - a[1], d[2] - a[2]]), a); }
        var f = face(A[0], A[1], A[3]), lt = .62 + .38 * Math.abs(ca) + .30 * sa * (ca > 0 ? 1 : .4), ed = [[0, 1], [1, 2], [2, 3], [3, 0]], side = [], show = [];
        ed.forEach(function (i) { quad(A[i[0]], A[i[1]], B[i[1]], B[i[0]], uv[i[0]], uv[i[1]], uv[i[1]], uv[i[0]], 2, i[0] % 2 ? 1.15 : .7, 0); });
        if (f * SG > 0) quad(A[0], A[1], A[2], A[3], uv[0], uv[1], uv[2], uv[3], 0, lt, 0); else { quad(B[0], B[1], B[2], B[3], [uv[1][0], uv[0][1]], [uv[0][0], uv[0][1]], [uv[0][0], uv[2][1]], [uv[1][0], uv[2][1]], 1, lt, 0); }
      });
      g.useProgram(Bk); g.disable(3042); g.bindBuffer(34962, qb); var al = g.getAttribLocation(Bk, "a"); g.enableVertexAttribArray(al); g.vertexAttribPointer(al, 2, 5126, false, 0, 0); g.uniform1i(g.getUniformLocation(Bk, "ph"), 0); g.uniform4f(g.getUniformLocation(Bk, "u"), bx, by, bw, bh); g.drawArrays(5, 0, 4);
      if (!n) return; g.useProgram(S); g.bindBuffer(34962, vb); g.bufferData(34962, buf.subarray(0, n * 8), 35048); var a1 = g.getAttribLocation(S, "a"), b1 = g.getAttribLocation(S, "b"); g.enableVertexAttribArray(a1); g.enableVertexAttribArray(b1); g.vertexAttribPointer(a1, 4, 5126, false, 32, 0); g.vertexAttribPointer(b1, 4, 5126, false, 32, 16); g.enable(3042); g.blendFunc(770, 771);
      g.uniform4f(U.bx, c[0] + bx * c[2], c[1] + by * c[3], bw * c[2], bh * c[3]); g.uniform4f(U.cr, c[0], c[1], c[2], c[3]); g.uniform3fv(U.O, O); g.uniform3fv(U.A, E1); g.uniform3fv(U.B, E2); g.uniform1i(U.ph, 0); g.uniform1i(U.li, 1); g.uniform1i(U.ti, 2); g.drawArrays(4, 0, n);
    }
    var A0_ = at(0, 0, 0), A1_ = at(1, 0, 0), A3_ = at(0, 1, 0), SG = dot(cr([A1_[0] - A0_[0], A1_[1] - A0_[1], A1_[2] - A0_[2]], [A3_[0] - A0_[0], A3_[1] - A0_[1], A3_[2] - A0_[2]]), A0_) > 0 ? 1 : -1;
    return { start: function () { ph = innerWidth / innerHeight < .9; c = CR[ph ? "p" : "w"]; var d = ph ? "p/" : "w/"; size(); lay(); return Promise.all([tex(0, d + "room.webp"), tex(1, d + "light.webp"), tex(2, "tile.webp", 1)]); }, draw: draw, size: size };
  }
  W.SebaFlip = { create: create };
})(window);
