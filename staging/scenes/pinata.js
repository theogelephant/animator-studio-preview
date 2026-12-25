/* scenes/pinata.js: a pinata in a backyard. Everybody gets a turn. Uncle Tito misses. Grandma does not.
   The yard, the pinata, the leaves in front of it and the candy are real photos; the swing, the break and where every candy lands are worked out here.
   SebaPinata.create({canvas, base}).start() then draw(SebaPinata.at(t, wide)). Units: pixels of the photo at 1500 x 1000, the lawn goes on to 1400 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,L,K,P[112];uniform float T,ang,br,hit,fl;uniform int n;uniform sampler2D yard_,pinata_,leaf_,candy_;
  const vec2 PV=vec2(512.,-60.);
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,-s*p.x+c*p.y);}
  vec4 pin(vec2 p){vec2 u=(p-vec2(290.,270.))/vec2(450.,590.);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);vec4 k=texture(pinata_,u);k.a=smoothstep(.06,.95,k.a);return k;}
  /* where it tears: along a row of paper, not straight */
  float tear(vec2 p){return p.y-(588.+(p.x-515.)*.10+(ns(vec2(p.x*.045,3.))-.5)*52.+(ns(vec2(p.x*.16,7.))-.5)*22.);}
  void main(){vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;if(fl>.5)p.x=1030.-p.x;
    vec2 u=p/vec2(1500.,1400.);u.y=1.-abs(1.-u.y);vec3 c=texture(yard_,u).rgb;
    /* its shadow on the lawn */
    {vec2 s=vec2(512.+sin(ang)*760.,1130.);float r=length((p-s)/vec2(230.,46.));c*=1.-.42*smoothstep(1.,.25,r)*(1.-br*.35);}
    /* the ribbon */
    vec2 l=rot(p-PV,-ang);l+=PV;{float x=l.x-(505.+4.*sin(l.y*.02));float w=5.5+1.5*sin(l.y*.05);float a=smoothstep(w,w-1.2,abs(x))*step(l.y,300.);c=mix(c,vec3(.80,.55,.55)*(.55+.3*smoothstep(-w,w,x))*(.9+.2*ns(l*.3)),a);}
    /* the half that falls */
    if(br>0.){vec2 q=rot(p-L.xy,-L.z)+vec2(500.,700.);if(L.w>.5){vec2 g=(p-vec2(L.x,min(L.y+58.,1290.)));c*=1.-.45*smoothstep(1.2,.3,length(g/vec2(120.,30.)));}vec4 k=pin(q);float t=tear(q);k.a*=smoothstep(0.,3.,t);
      /* the open mouth of it */
      float ey=(q.y-592.-(q.x-515.)*.10);float ex=(q.x-512.)/112.;vec3 kr=vec3(.60,.43,.27);float e=1.-ex*ex;if(e>0.){float hh=21.*sqrt(e);float in_=smoothstep(hh,hh-2.,abs(ey));c=mix(c,mix(kr*.30,kr*.85,smoothstep(-hh,hh,ey)),in_);}
      c=mix(c,k.rgb*(.80+.2*smoothstep(1200.,700.,p.y)),k.a);}
    /* the pinata, or its top half: a hit goes through it like a wave */
    {vec2 q=l;q.x+=hit*9.*sin(q.y*.022-T*26.);q.y+=hit*5.*sin(q.x*.03+T*21.);if(br>0.){float ey=(q.y-596.-(q.x-515.)*.10);float ex=(q.x-512.)/122.;float e=1.-ex*ex;if(e>0.){float hh=24.*sqrt(e);vec3 kr=vec3(.58,.41,.26);c=mix(c,mix(kr*.62,kr*.16,smoothstep(-hh,hh*.8,ey)),smoothstep(hh,hh-2.,abs(ey)));}}
      vec4 k=pin(q);float flu=.5+.5*sin(q.x*.21+T*3.+q.y*.05);vec3 kc=k.rgb*(.95+.07*flu);float a=k.a;if(br>0.){float t=tear(q);a*=smoothstep(6.,0.,t+3.*ns(q*.6));kc*=1.-.30*smoothstep(-60.,0.,t);}c=mix(c,kc,a);}
    /* leaves in front */
    {vec2 q=p;float sw=sin(T*1.1+p.x*.01)*1.6+hit*5.*sin(T*24.+p.x*.03);q+=vec2(sw,sw*.5);vec2 w=(q-vec2(390.,0.))/vec2(280.,340.);if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){vec4 k=texture(leaf_,w);c=mix(c,k.rgb,smoothstep(.1,.9,k.a));}}
    /* the stick: K = the hand end, the angle, how fast */
    if(K.w>0.){vec2 d=vec2(cos(K.z),sin(K.z));vec2 r=p-K.xy;float x=dot(r,d),y=dot(r,vec2(-d.y,d.x));float bl=2.+K.w*(6.+x*.050);float w=12.5;float a=smoothstep(w+bl,w-bl*.4,abs(y))*smoothstep(622.+bl,618.-bl,x)*(1.-.40*clamp(K.w,0.,1.));float q=y/w;vec3 wd=mix(vec3(.55,.40,.26),vec3(.78,.62,.44),ns(vec2(x*.02,y*.35)));wd*=.45+.65*sqrt(max(0.,1.-q*q))-.22*q;float tp=smoothstep(-.12,.12,sin(x*.075+y*.06));wd=mix(wd,vec3(.93,.62,.64)*(.42+.66*sqrt(max(0.,1.-q*q))-.2*q),tp*step(200.,x));c=mix(c,wd,a);}
    /* candy and bits of paper: x, y, turn, size and kind */
    for(int i=0;i<112;i++){if(i>=n)break;vec4 k=P[i];float kd=floor(k.w/1000.),sz=k.w-kd*1000.;vec2 r=p-k.xy;if(abs(r.x)<sz*1.5&&abs(r.y)<sz*1.5){
      if(kd<6.){if(k.y>1010.){float g=length((r-vec2(3.,sz*.62))/vec2(sz*.95,sz*.34));c*=1.-.55*smoothstep(1.1,.3,g);}vec2 q=rot(r,k.z)/sz*.5+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec2 w=(vec2(mod(kd,3.),floor(kd/3.))+q)/vec2(3.,2.);vec4 t=texture(candy_,w);float sh=.66+.30*smoothstep(.6,-.6,r.y/sz);float gr=k.y>1010.?smoothstep(.16,-.10,r.y/sz-.60+texture(yard_,u+vec2(.0,.006)).g*1.1-.16):1.;c=mix(c,t.rgb*sh*vec3(.98,1.,1.),smoothstep(.1,.9,t.a)*gr);}}
      else{vec2 q=rot(r,k.z);q.x+=q.y*q.y/sz*.30;q.y+=ns(q.xx*.9+float(i))*2.;float f=abs(sin(k.z*1.7+float(i)))*.8+.2;float a=smoothstep(1.5,0.,max(abs(q.x)-sz*.34*f,abs(q.y)-sz*.80));vec3 t=kd<7.?vec3(.90,.92,.94):vec3(.96,.70,.71);c=mix(c,t*(.55+.30*f+.22*q.y/sz),a);}}}
    vec2 z=v-.5;c*=1.05-.42*dot(z,z);c=mix(c,c*c*(3.-2.*c),.22);O=vec4(c+(h1(v*913.+T)-.5)*.012,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["yard", "pinata", "leaf", "candy"], RP = {}, AL = { pinata: 1, leaf: 1, candy: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; g.uniform4f(U.F, s.x - kw * s.ax, s.y, kw, kh); g.uniform1f(U.fl, s.fl);
      ["T", "ang", "br", "hit"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.uniform4f(U.L, s.L[0], s.L[1], s.L[2], s.L[3]); g.uniform4f(U.K, s.K[0], s.K[1], s.K[2], s.K[3]); g.uniform4fv(U["P[0]"], s.P); g.uniform1i(U.n, s.n); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function rnd(i, k) { var x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }
  var HIT = 9.0, MISS = 4.35;
  /* time runs slow right after the hit */
  function slow(t) { var x = t - HIT; return x <= 0 ? 0 : x < .16 ? x : x < 2.4 ? .16 + (x - .16) * .40 : .16 + 2.24 * .40 + (x - 2.4); }
  /* one candy: out of the tear, down, two small bounces, still */
  function fall(i, s) {
    var pa = i >= 88, t0 = pa ? rnd(i, 1) * .05 : Math.pow(rnd(i, 1), 1.6) * .85, x = s - t0; if (x < 0) return null;
    var gy = 1035 + 325 * Math.pow(rnd(i, 2), 1.15), z = .62 + .75 * (gy - 1000) / 380, x0 = 512 + (rnd(i, 3) - .5) * 170, y0 = 590 + rnd(i, 4) * 40, vx = (rnd(i, 5) - .62) * 560 * z, vy = -(pa ? 160 : 30) - rnd(i, 6) * 330, G = 1500, r0 = rnd(i, 7) * 6.28, w = (rnd(i, 8) - .5) * 16;
    if (pa) { var k = 1 - Math.exp(-x * 2.6), fy = y0 + vy * .36 * k + 92 * x + 15 * Math.sin(x * 5 + i), dn = Math.min(fy, gy), st = lin(gy - fy, 0, 30); return [x0 + vx * .62 * k + 34 * Math.sin(x * 2.6 + i) * lin(gy - fy, -10, 60), dn, r0 + x * w * .35 * (dn < gy ? 1 : 0) + (dn < gy ? 0 : 1.2), (13 + 9 * rnd(i, 9)) * z + (rnd(i, 10) > .5 ? 7000 : 6000)]; }
    var fx = x0 + vx * .9, aw = fx > 180 && fx < 455 && gy < 1262 ? 1 : 0; if (aw) vx += 330 * z; var h = gy - y0, tf = (-vy + Math.sqrt(vy * vy + 2 * G * h)) / G, X, Y, R;
    if (x < tf) { X = x0 + vx * x; Y = y0 + vy * x + G * x * x / 2; R = r0 + w * x; }
    else { var q = x - tf, b1 = .30 + .12 * rnd(i, 11), b2 = .16; X = x0 + vx * (tf + .22 * (1 - Math.exp(-q * 5))); R = r0 + w * (tf + .25 * (1 - Math.exp(-q * 4))); Y = q < b1 ? gy - 4 * 62 * z * (q / b1) * (1 - q / b1) : q < b1 + b2 ? gy - 4 * 14 * z * ((q - b1) / b2) * (1 - (q - b1) / b2) : gy; }
    return [X, Y, R, 21 * z * (.9 + .25 * rnd(i, 12)) + 1000 * (i % 6)];
  }
  function at(t, wd) {
    var ang = .035 * Math.sin(t * 1.25), hit = 0, br = 0, K = [0, 0, 0, 0], L = [0, 0, 0, 0], P = [], i, s = slow(t);
    /* Uncle Tito: a big swing at the air */
    if (t > MISS - .75 && t < MISS + .55) { var m = lin(t, MISS - .25, MISS + .10), e = m * m * (3 - 2 * m); K = [1050 + 260 * (1 - sm(lin(t, MISS - .75, MISS - .3))) + 340 * sm(lin(t, MISS + .15, MISS + .55)), 1090, 3.14 + 1.05 - 1.62 * e + .05 * Math.sin(t * 9), m > 0 && m < 1 ? 1 : .01]; }
    if (t > MISS) ang += .05 * Math.exp(-(t - MISS) * .7) * Math.sin((t - MISS) * 3.1);
    /* Grandma */
    if (t > HIT - 1.5 && t < HIT + 1.3) { var g = lin(t, HIT - .20, HIT + .02), f = g * g, a2 = sm(lin(t, HIT + .3, HIT + 1.2)); K = [1035 + 420 * (1 - sm(lin(t, HIT - 1.5, HIT - .8))) + 560 * a2, 960 + 60 * a2, 3.14 + .98 + .10 * Math.sin((t - HIT) * 5) * (1 - g) - .52 * f - .10 * sm(lin(t, HIT + .02, HIT + .5)), g > 0 && g < 1 ? 1 : .01]; }
    if (t > HIT) { br = 1; hit = Math.exp(-s * 5.5); ang += -.34 * Math.exp(-s * .55) * Math.sin(s * 3.3); var y = s, gy = 1165, tl = Math.sqrt(2 * (gy - 700) / 1250); L = y < tl ? [500 - 190 * y, 700 + 625 * y * y, -1.9 * y, 0] : [500 - 190 * tl - 40 * (1 - Math.exp(-(y - tl) * 5)), gy - 26 * Math.exp(-(y - tl) * 6) * Math.abs(Math.sin((y - tl) * 9)), -1.9 * tl - .42 * (1 - Math.exp(-(y - tl) * 5)), 1]; var all = []; for (i = 0; i < 72; i++) { var q = fall(i, s); if (q) all.push(q); } all.sort(function (a, b) { return a[1] - b[1]; }); all.forEach(function (q) { P.push(q[0], q[1], q[2], q[3]); }); }
    var n = P.length / 4; while (P.length < 448) P.push(0);
    var sk = hit * 7, dn = sm((t - HIT - .5) / 3.6), V = wd ? { w: 1420 - 130 * sm(t / 8) * (1 - dn) - 60 * dn, y: 40 + 45 * sm(t / 8) * (1 - dn) + 420 * dn, x: 515, ax: .70 } : { w: 585 - 45 * sm(t / 8.6) * (1 - dn) + 25 * dn, y: 78 + 60 * sm(t / 8.6) * (1 - dn) + 345 * dn, x: 512, ax: .5 };
    return { t: t, T: t, x: V.x + sk * Math.sin(t * 61), y: V.y + sk * Math.sin(t * 53), w: V.w, ax: V.ax, ang: ang, br: br, hit: hit, L: L, K: K, P: P, n: n, fl: wd ? 1 : 0 };
  }
  W.SebaPinata = { create: create, at: at, end: 17 };
})(window);
