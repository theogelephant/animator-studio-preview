/* scenes/bottle.js: one bottle of anything (perfume first), made by us, no outside tool. A light finds the empty bottle, a real simulated stream fills it, filmed smoke covers it and clears,
   it turns once with the shop's name on the label, then the camera goes around it and into the liquid.
   Every picture holds the liquid at three strengths (red, green, blue), so the page works out ANY liquid color per pixel. cam.json says where the label is in every picture.
   SebaBottle.create({canvas, base, smoke, name, font}).start() then draw(state). SebaBottle.at(t) = the film, SebaBottle.stand(k, color) = the bottle turned to k (0 to 1) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D a_,b_,name_,puff_,wisp_;
uniform vec4 R;uniform vec3 abs0,warm;uniform float mixk,lit,sweep,fog,fogk,haze,T,asp,face,wide,inn,blk;uniform mat3 Hm;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
vec3 li(vec3 c){return pow(max(c,vec3(0.)),vec3(2.2));}
float at(vec3 L,float a){return a<.36?L.x+(L.y-L.x)*(a-.06)/.30:L.y+min(0.,L.z-L.y+.03)*(a-.36)/.64;}
/* the flat dark wall behind it gets smoothed, the glass stays sharp */
vec3 bottle(vec2 q){vec3 c=mix(textureLod(a_,q,0.).rgb,textureLod(b_,q,0.).rgb,mixk);float an=h1(gl_FragCoord.xy*.017)*6.28;vec2 e=vec2(cos(an),sin(an))*.011,f=vec2(-e.y,e.x);vec3 n0=textureLod(a_,q+e,0.).rgb,n1=textureLod(a_,q-e,0.).rgb,n2=textureLod(a_,q+f,0.).rgb,n3=textureLod(a_,q-f,0.).rgb,hi=max(max(n0,n1),max(n2,n3)),lo=min(min(n0,n1),min(n2,n3));vec3 dv=max(hi,c)-min(lo,c);c=mix((n0+n1+n2+n3)*.25,c,smoothstep(.022,.05,max(dv.r,max(dv.g,dv.b))));c=c*c*4.0+1e-5;vec3 L=log(c);return exp(vec3(at(L,abs0.x),at(L,abs0.y),at(L,abs0.z)));}
void main(){vec2 s=vec2(v.x,1.-v.y),q=R.xy+(s-.5)*R.zw;vec3 c=bottle(clamp(q,.001,.999));
  /* the name, printed on the paper: it takes the light and the grain of the label */
  if(face>.02){vec3 p=Hm*vec3(q,1.);vec2 n=p.xy/p.z;if(p.z>0.&&n.x>0.&&n.x<1.&&n.y>0.&&n.y<1.){float i=textureLod(name_,n,clamp(log2(.9*max(length(dFdx(n)),length(dFdy(n)))*1024.),0.,5.)).r;c*=mix(vec3(1.,.985,.94),vec3(.035,.03,.028),i*smoothstep(.02,.12,face));}}
  /* evening light: the greys go down into warm dark, the bright parts stay clean */
  float l0=dot(c,vec3(.3,.6,.1));c*=warm*mix(vec3(1.10,.80,.52),vec3(1.),smoothstep(.0,.42,l0))*(.42+.58*smoothstep(.0,.16,l0));float lu=dot(c,vec3(.3,.6,.1));
  /* a light finds it in the dark: first the edges of the glass, then the rest */
  float band=exp(-pow((s.x+s.y*.35-sweep)*3.2,2.));c*=mix(smoothstep(.10,.9,lu)*.55*band+band*.55,1.,lit);
  /* wide screens: the stage ends in the dark */
  float ex=min(q.x,1.-q.x);c*=mix(smoothstep(-.07,-.005,ex),smoothstep(-.02,.30,ex),wide);if(q.y>1.||q.y<0.)c*=0.;
  /* filmed smoke, lit from behind on the right */
  vec3 gl=mix(vec3(.60,.50,.42),vec3(1.5,.72,.24),exp(-dot((s-vec2(.80,.42))*vec2(1.5,1.2),(s-vec2(.80,.42))*vec2(1.5,1.2))*2.6));
  if(haze>.004){vec2 u=vec2(.5+(s.x-.5)*min(.91,asp*.62)+.04*sin(T*.11),s.y);float w=li(textureLod(wisp_,u,0.).rgb).r;c+=gl*w*haze*(1.-.5*smoothstep(.0,.5,lu));}
  if(fog>.002){vec2 u=vec2(.5+(s.x-.5)*min(.91,asp*.62),1.-(1.-s.y)*.62+.62*(1.-fogk)*1.35-.10);float p=li(textureLod(puff_,clamp(u,.004,.996),0.).rgb).r*(1.-smoothstep(.66,.97,u.y));float d=smoothstep(.02,.42,p);d=max(d,smoothstep(.0,.5,fogk*1.9-1.05-(1.-s.y)*.25));d*=fog;float w=li(textureLod(wisp_,vec2(.5+(s.x-.5)*min(.91,asp*.62),s.y),0.).rgb).r;vec3 f=gl*(.05+.34*p+.42*w*fogk);c=mix(c,f,clamp(d*(1.-(1.-fog)*(1.-w)*1.2),0.,1.));}
  c=mix(c,vec3(0.),blk);
  c=mix(c,vec3(.55)+.45*(1.-exp(-(c-.55)/.45*.62)),step(.55,c));c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;c*=1.-.35*dot(g,g);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.014;O=vec4(c,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  var clamp = function (x, a, b) { return Math.min(b == null ? 1 : b, Math.max(a || 0, x)); }, sm = function (x) { x = clamp(x); return x * x * (3 - 2 * x); }, mix = function (a, b, k) { return a + (b - a) * k; }, seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  /* liquids: how hard red, green and blue are swallowed */
  var COLOR = { amber: [.04, .78, 3.0], gold: [.02, .30, 1.9], rose: [.03, .95, .62], green: [.80, .08, .62], night: [.12, 1.7, 3.4], clear: [.03, .03, .035] };
  /* where the label lies, as a map from the picture to the paper (4 corners: up left, up right, down right, down left) */
  function paper(p) {
    var x0 = p[1], y0 = p[2], x1 = p[3], y1 = p[4], x2 = p[5], y2 = p[6], x3 = p[7], y3 = p[8], dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1 || 1e-9, g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;
    var a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, c = x0, D = y1 - y0 + g * y1, e = y3 - y0 + h * y3, f = y0, A = e - f * h, B = c * h - b, C = b * f - c * e, E = f * g - D, F = a - c * g, G = c * D - a * f, I = D * h - e * g, J = b * g - a * h, K = a * e - b * D, s = (I * (x0 + x2) / 2 + J * (y0 + y2) / 2 + K) < 0 ? -1 : 1;
    return new Float32Array([A * s, E * s, I * s, B * s, F * s, J * s, C * s, G * s, K * s]);
  }
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: !!W.__film }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram(); [[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1, TX = {}, SH = {}, J = null, miss = 0, clips = {}; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    ["a", "b", "name", "puff", "wisp"].forEach(function (k, i) { var t = TX[k] = g.createTexture(); g.activeTexture(33984 + i); g.bindTexture(3553, t); g.texImage2D(3553, 0, 6407, 1, 1, 0, 6407, 5121, new Uint8Array([0, 0, 0])); g.texParameteri(3553, 10241, 9729); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); g.uniform1i(U[k + "_"], i); TX[k + "i"] = i; });
    function put(k, im) { g.activeTexture(33984 + TX[k + "i"]); g.bindTexture(3553, TX[k]); g.texImage2D(3553, 0, 6407, 6407, 5121, im); }
    /* packs: all pictures of a shot in one file, [length, bytes] one after the other */
    function pack(k) { var s = SH[k] = { n: 0, bl: [], bm: {} }; return fetch(o.base + k + ".bin").then(function (r) { if (!r.ok) throw new Error("missing " + k); return r.arrayBuffer(); }).then(function (b) { var d = new DataView(b), p = 0; while (p < b.byteLength) { var l = d.getUint32(p, true); s.bl.push(new Blob([new Uint8Array(b, p + 4, l)], { type: "image/webp" })); p += 4 + l; } s.n = s.bl.length; }); }
    function bmp(s, i) { if (s.bm[i] !== undefined || !s.bl[i]) return; s.bm[i] = null; createImageBitmap(s.bl[i], { colorSpaceConversion: "none" }).then(function (im) { s.bm[i] = im; }, function () { delete s.bm[i]; }); }
    function near(s, i) { for (var d = 0; d < s.n; d++) { if (s.bm[i - d]) return i - d; if (s.bm[i + d]) return i + d; } return -1; }
    var on = { a: "", b: "" };
    function set(k, sh, i) { var s = SH[sh], j = near(s, i); if (j !== i) miss = 1; if (j < 0) return 0; var key = sh + j; if (on[k] !== key) { put(k, s.bm[j]); on[k] = key; } return j === i; }
    function name() {
      var c = document.createElement("canvas"), x = c.getContext("2d"), L = String(o.name || ""), r, z; c.width = 1024; c.height = 990; x.fillStyle = "#000"; x.fillRect(0, 0, 1024, 990); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic";
      var ws = L.split(/\s+/), rows = [L], best = 1e9; if (ws.length > 1) for (r = 1; r < ws.length; r++) { var p = [ws.slice(0, r).join(" "), ws.slice(r).join(" ")], m = Math.max(p[0].length, p[1].length); if (m < best) { best = m; rows = p; } } if (ws.length > 3 && best > 12) { rows = []; ws.forEach(function (q) { if (rows.length && (rows[rows.length - 1] + q).length < 11) rows[rows.length - 1] += " " + q; else rows.push(q); }); }
      x.font = "100px " + o.font; z = Math.min(210, 100 * 760 / Math.max.apply(0, rows.map(function (q) { return x.measureText(q).width; })), 620 / rows.length / 1.1); x.font = z + "px " + o.font; var y = 470 - (rows.length - 1) * z * .52; rows.forEach(function (q, i) { x.fillText(q, 512, y + i * z * 1.04 + z * .32); });
      x.font = "500 38px " + (o.small || "sans-serif"); if ("letterSpacing" in x) x.letterSpacing = "7px"; x.fillText(String(o.line || "").toUpperCase(), 512, 850); x.fillRect(472, 772, 80, 3); x.strokeStyle = "#fff"; x.lineWidth = 3; x.strokeRect(46, 46, 932, 898); put("name", c); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987);
    }
    function clip(k, u) { var c = clips[k] = { ok: 0 }, v = c.v = document.createElement("video"); v.muted = v.defaultMuted = v.loop = v.playsInline = true; v.crossOrigin = "anonymous"; v.setAttribute("playsinline", ""); v.setAttribute("muted", ""); v.preload = "auto"; v.src = u + ".mp4"; v.style.cssText = "position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none"; o.canvas.parentNode.appendChild(v);
      c.sheet = function () { if (c.s) return; c.s = 1; var im = new Image(); im.crossOrigin = "anonymous"; im.onload = function () { var q = document.createElement("canvas"); q.width = im.naturalWidth / 2; q.height = im.naturalHeight / 2; q.getContext("2d").drawImage(im, 0, 0); if (!c.ok) put(k, q); }; im.src = u + "-s.jpg"; }; v.addEventListener("error", c.sheet); }
    function run(k, want) { var c = clips[k]; if (!c || W.__film) return; if (!want) { if (!c.v.paused) c.v.pause(); return; } if (c.v.paused && !c.no) { var r = c.v.play(); if (r) r.catch(function (e) { if (e.name !== "AbortError") { c.no = 1; c.sheet(); } }); } if (c.v.readyState > 1 && !c.v.paused) { put(k, c.v); c.ok = 1; } }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2.5), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1700 / (Math.max(w, h) * d)); o.canvas.width = Math.round(w * d * k); o.canvas.height = Math.round(h * d * k); g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      miss = 0; var S = SH[s.shot], f = clamp(s.f, 0, (S.n || 1) - 1), i = Math.floor(f), j = Math.min(S.n - 1, i + 1), d, a = w / h, wd = a > .9;
      for (d = 0; d < 7; d++) { bmp(S, i + d); if (d < 3) bmp(S, i - d); } (s.next || []).forEach(function (x) { bmp(SH[x[0]], x[1]); bmp(SH[x[0]], x[1] + 1); });
      for (var k in SH) for (d in SH[k].bm) if (SH[k].bm[d] && !(k === s.shot && Math.abs(d - i) < 9) && !(s.next || []).some(function (x) { return x[0] === k && Math.abs(x[1] - d) < 2; })) { SH[k].bm[d].close(); delete SH[k].bm[d]; }
      var ok = set("a", s.shot, i) & set("b", s.shot, j), q = (S.bm[near(S, i)] || {}).width ? S.bm[near(S, i)].width / S.bm[near(S, i)].height : .8;
      /* tall screens: the picture covers. wide ones: the whole bottle stands on the right, the words on the left, and the camera comes closer until it covers */
      var big = s.fill || 0, zh = 1, zw = a / q, cx = .5, cy = .5; if (!wd && zw > 1) { zh = 1 / zw; zw = 1; } if (wd) { cx = mix(.5 - (a > 1.2 ? .20 : 0) * zw, .5, big); var z = mix(1, Math.min(1, 1 / zw), big); zh *= z; zw *= z; } if (s.z) { zh /= s.z; zw /= s.z; }
      g.uniform4f(U.R, cx, cy + (s.dy || 0), zw, zh); g.uniform1f(U.wide, wd ? 1 - big : 0); g.uniform1f(U.asp, a); g.uniform1f(U.mixk, ok && s.blend !== 0 ? f - i : 0); g.uniform3fv(U.abs0, s.color); var e = s.gain || 1; g.uniform3f(U.warm, 1.38 * e, 1.13 * e, .90 * e);
      var c0 = J && J[s.shot], lab = c0 && s.shot !== "fill" ? c0[i].map(function (x, n) { return mix(x, c0[j][n], ok ? f - i : 0); }) : null; g.uniform1f(U.face, lab ? lab[0] : 0); if (lab) g.uniformMatrix3fv(U.Hm, false, paper(lab));
      ["lit", "sweep", "fog", "fogk", "haze", "T", "blk"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k] || 0); }); run("puff", s.fog > 0 || s.soon); run("wisp", s.fog > 0 || s.haze > 0 || s.soon); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all([fetch(o.base + "cam.json").then(function (r) { return r.json(); }).then(function (j) { J = j; }), pack(o.first || "fill"), document.fonts.load("100px " + o.font, o.name).then(name, name)]).then(function () { if (o.smoke) { clip("puff", o.smoke + "billow"); clip("wisp", o.smoke + "wisp"); } ["fill", "turn", "dive"].forEach(function (k) { SH[k] = SH[k] || { n: 0, bl: [], bm: {} }; }); var rest = (o.shots || ["fill", "turn", "dive"]).filter(function (k) { return k !== (o.first || "fill"); }); return (rest.length ? pack(rest[0]).then(function () { return rest[1] ? (pack(rest[1]), 0) : 0; }) : 0, 0); }); }, draw: draw, size: size, label: function (l) { o.line = l; name(); }, put: put, miss: function () { return miss; }, has: function (k) { return SH[k] && SH[k].n > 0; }, wide: function () { return w / h > .9; } };
  }
  /* the film, in seconds */
  function at(t) {
    var c = COLOR.amber, s = { color: c, T: t, lit: sm(seg(t, .5, 1.7)), sweep: mix(1.6, .2, seg(t, .1, 1.6)), haze: 0, z: 1 };
    if (t < 8.0) { s.shot = "fill"; s.f = clamp((t - .9) * 17, 0, 99); s.next = t > 5.6 ? [["turn", 0]] : []; }
    else if (t < 15.4) { s.shot = "turn"; s.f = 119 * mix(seg(t, 8.0, 15.2), sm(seg(t, 8.0, 15.2)), .6); s.next = t > 13 ? [["dive", 0]] : []; }
    else if (t < 20.2) { s.shot = "dive"; s.f = 63 * seg(t, 15.4, 19.6); s.fill = sm(seg(t, 15.8, 18.8)); var u = 1 - .5 * sm(seg(t, 16.4, 18.4)); s.gain = 1 + 1.6 * sm(seg(t, 17.2, 18.8)); s.color = c.map(function (x) { return x * u; }); s.next = [["turn", 0]]; }
    else { s.shot = "turn"; s.f = 0; s.haze = .38 * sm(seg(t, 20.4, 23)); s.fill = 0; }
    s.soon = t > 4.8 && t < 9.6 || t > 17.6 ? 1 : 0;
    /* smoke comes up, covers it, and lets go */
    if (t > 6.5 && t < 10.6) { s.fogk = sm(seg(t, 6.5, 8.0)); s.fog = 1 - sm(seg(t, 8.15, 10.5)); }
    if (t > 18.4 && t < 22.8) { s.fogk = sm(seg(t, 18.4, 20.05)); s.fog = 1 - sm(seg(t, 20.3, 22.7)); }
    return s;
  }
  function stand(k, color, T) { return { shot: "turn", f: clamp(k) * 119, color: color, T: T || 0, lit: 1, z: 1 }; }
  W.SebaBottle = { create: create, at: at, stand: stand, COLOR: COLOR, mix: function (a, b, k) { return a.map(function (x, i) { return Math.exp(mix(Math.log(x), Math.log(b[i]), k)); }); } };
})(window);
