/* scenes/fence.js: one real dog in one real open yard, and a fence that stands up behind him, board by board. The yard is one photo laid back on its shape (lawn and houses), the dog is cut free
   from the same photo and stands in his own place, and every board is a real plank with thickness that swings up from the grass.
   SebaFence.create({canvas, base}).start() then draw({p: [x, y, z] camera in meters from where the photo was taken, k: field of view, u: look up/down, r: turn, b: clock of the boards in seconds,
   h: head tilt, br: breath, g: golden light 0..1, ox: the dog's place across the picture}) */
(function (W) {
  "use strict";
  var F = 1200, HZ = 673, EY = .47, DZ = 1.11, FZ = 4.3, FAR = 9;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,.9999,1);}",
    LIB = "vec3 li(vec3 c){return pow(c,vec3(2.2));}float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}vec3 fin(vec3 C,float g,vec2 v){C*=mix(vec3(1.),vec3(1.12,.86,.60),g);C*=1.-.22*g*length(v-.5);C=C/(1.+max(0.,max(C.r,max(C.g,C.b))-.9));C=pow(max(C,0.),vec3(1./2.2));return C+(h1(gl_FragCoord.xy)-.5)*.006;}",
    /* the yard: lawn below, houses, trees and sky behind; it goes on to both sides like in a mirror */
    FB = "#version 300 es\nprecision highp float;in vec2 v;out vec4 O;uniform sampler2D t,sd;uniform vec3 p;uniform vec2 k;uniform float u,r,g,px,sh,ox;" + LIB +
      "vec2 fo(vec2 a){return 1.-abs(1.-mod(a,2.));}void main(){vec2 s=(v*2.-1.)*k;vec3 D=vec3(s.x+ox,s.y+u,1.);float cy=cos(r),sy=sin(r);D=vec3(D.x*cy+sy,D.y,cy-D.x*sy);float tg=D.y<0.?-p.y/D.y:1e5,tw=(9.-p.z)/D.z;float T=min(tg,tw);vec3 q=p+D*T;vec2 a=vec2(600.+1200.*q.x/q.z,673.-1200.*(q.y-.47)/q.z);" +
      "vec2 uv=a/vec2(1200.,1600.);float l=log2(max(.01,2400./q.z*max(q.z-p.z,.05)/px));vec2 f=vec2(fo(uv).x,uv.y<0.?-uv.y:uv.y>1.?2.-uv.y:uv.y);vec3 C=li(textureLod(t,f,l).rgb);if(tg<tw){if(uv.x>0.&&uv.x<1.&&uv.y<1.)C*=pow(textureLod(sd,uv,0.).r,2.2);float e=abs(q.z-4.3);C*=1.-sh*.62*exp(-e*e*18.)*smoothstep(4.36,4.2,q.z);C*=1.-sh*.18*smoothstep(3.2,4.2,q.z)*step(q.z,4.3);}" +
      "else{float sk=smoothstep(.0,.10,C.b-C.r*1.02)*smoothstep(440.,400.,a.y+0.*uv.x);sk=max(sk,smoothstep(180.,120.,a.y));float hy=clamp((a.y+200.)/620.,0.,1.);vec3 E=mix(vec3(.42,.60,.98),vec3(.98,.66,.44),hy*hy)*(.75+.35*dot(C,vec3(.33)));C=mix(C,E,sk*g);}O=vec4(fin(C,g,v),1.);}",
    VP = "#version 300 es\nuniform vec3 p;uniform vec2 k;uniform float u,r,ox,tall;vec4 pr(vec3 q){q-=p;float cy=cos(r),sy=sin(r);q=vec3(q.x*cy-q.z*sy,q.y,q.z*cy+q.x*sy);return vec4((q.x-ox*q.z)/k.x,(q.y-u*q.z)/k.y,q.z*1.0-.2,q.z);}",
    BV = VP + "in vec4 a;in vec4 b;out vec3 c;out float ao;flat out vec4 id;void main(){float x=b.x,A=b.y;id=b;vec3 q=vec3(x+a.x*.0685,a.y*tall,a.z*.021);float s=sin(A),o=cos(A);vec3 w=vec3(q.x,q.y*o+q.z*s,4.3+q.y*s-q.z*o);c=vec3(a.x,a.y,a.z);ao=a.w;gl_Position=pr(w);}",
    BF = "#version 300 es\nprecision highp float;in vec3 c;in float ao;flat in vec4 id;out vec4 O;uniform sampler2D t;uniform float g,ph;uniform vec2 vp;" + LIB +
      "void main(){float bi=floor(id.z*16.),y=c.y*.80+.1*fract(id.z*7.3);float X=(PLK(int(bi))+ (c.x*.5+.5)*.0555*.94+.0017);vec2 uv=vec2(X,1.-y);vec3 C=li(texture(t,uv).rgb);vec3 L=li(textureLod(t,uv,5.5).rgb);float lm=dot(L,vec3(.3,.5,.2)),lum=dot(C,vec3(.3,.5,.2))*mix(1.,.30/max(lm,.03),.86);lum=pow(max(lum,.0)/.30,.72)*.30;C=mix(vec3(1.),C/max(dot(C,vec3(.3,.5,.2)),.01),.55)*lum;C*=vec3(1.26,.96,.70)*(.92+.42*fract(id.z*31.7))*mix(vec3(1.),vec3(1.05,.94,.86),fract(id.z*57.3))*1.1;" +
      "if(ao<.5)C*=vec3(.50,.45,.42);else{float ex=min(1.-abs(c.x),1.)*.0685;C*=.62+.38*smoothstep(0.,.006,ex);C*=.80+.20*smoothstep(0.,.45,c.y);float ny=min(abs(c.y-.17),abs(c.y-.80));vec2 d=vec2((abs(c.x)-.5)*.0685,ny*1.83);C*=.45+.55*smoothstep(.0032,.0052,length(d));}" +
      /* the light turns with the board while it stands up */
      "C*=.45+.55*cos(id.y*.9);float gr=c.y*1.83-(.028+.05*n(vec2(gl_FragCoord.x*ph,3.))*n(vec2(gl_FragCoord.x*ph*3.1,9.)));if(ao>.5&&id.y<.35&&gr<0.)discard;vec2 v=gl_FragCoord.xy/vp;O=vec4(fin(C,g,v),1.);}",
    DV = VP + "in vec2 a;out vec2 v;const vec4 R=vec4(280.,800.,230.,1310.);void main(){v=a;vec2 i=vec2(mix(R.x,R.y,a.x),mix(R.z,R.w,a.y));vec3 q=vec3((i.x-600.)/1200.*1.11,.47-(i.y-673.)/1200.*1.11,1.11);gl_Position=pr(q);}",
    DF = "#version 300 es\nprecision highp float;in vec2 v;out vec4 O;uniform sampler2D t;uniform float h,br,g;uniform vec2 vp;" + LIB +
      "void main(){vec2 i=vec2(mix(280.,800.,v.x),mix(230.,1310.,v.y));float w=smoothstep(668.,540.,i.y);vec2 P=vec2(585.,600.),d=i-P;float a=h*w,cs=cos(a),sn=sin(a);i=P+vec2(d.x*cs+d.y*sn,d.y*cs-d.x*sn);float bw=smoothstep(560.,700.,i.y)*smoothstep(1000.,800.,i.y);i.x=580.+(i.x-580.)*(1.-br*bw);i.y+=br*170.*smoothstep(1000.,620.,i.y);" +
      "vec2 uv=(i-vec2(280.,230.))/vec2(520.,1080.);vec4 c=texture(t,uv);vec3 C=li(c.rgb);C+=C*g*vec3(.25,.12,.0)*smoothstep(500.,760.,i.x);O=vec4(fin(C,g,gl_FragCoord.xy/vp),1.)*c.a;}";
  /* where the good planks start in the photo of the wood (part of its width) */
  var PL = [.004, .062, .122, .184, .247, .307, .368, .430, .492, .553, .613, .675, .737, .797, .858, .918];
  BF = BF.replace("void main()", "float PLK(int i){float a[16]=float[16](" + PL.map(function (x) { return x.toFixed(4); }).join(",") + ");return a[clamp(i,0,15)];}void main()");
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: true, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    function prog(v, f) { var P = g.createProgram(); [[v, 35633], [f, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); var u = {}, n = g.getProgramParameter(P, 35718), i; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; u[a] = g.getUniformLocation(P, a); } return { p: P, u: u }; }
    var bg = prog(VS, FB), bd = prog(BV, BF), dg = prog(DV, DF), w = 1, h = 1, low = 1;
    function vao(P, name, data, n) { var V = g.createVertexArray(); g.bindVertexArray(V); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array(data), 35044); var l = g.getAttribLocation(P.p, name); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, n, 5126, false, 0, 0); return V; }
    var q = [0, 0, 1, 0, 0, 1, 1, 1], vb = vao(bg, "a", q, 2), vd = vao(dg, "a", q, 2), T = [];
    /* one board: the front with its two cut corners, both sides and the top (x, y, z, front or side) */
    (function () { var s = [[-1, 0], [1, 0], [1, .972], [.55, 1], [-.55, 1], [-1, .972]], i; for (i = 1; i < 5; i++) [s[0], s[i], s[i + 1]].forEach(function (p) { T.push(p[0], p[1], 1, 1); }); for (i = 0; i < 6; i++) { var a = s[i], b = s[(i + 1) % 6];[[a, 1], [b, 1], [b, 0], [a, 1], [b, 0], [a, 0]].forEach(function (p) { T.push(p[0][0], p[0][1], p[1], 0); }); } })();
    var vv = vao(bd, "a", T, 4), N = 88, I = new Float32Array(N * 4), ib = g.createBuffer(), st = [], i; g.bindBuffer(34962, ib); g.bufferData(34962, I.byteLength, 35048); var lb = g.getAttribLocation(bd.p, "b"); g.enableVertexAttribArray(lb); g.vertexAttribPointer(lb, 4, 5126, false, 0, 0); g.vertexAttribDivisor(lb, 1);
    for (i = 0; i < N; i++) { var s = Math.sin(i * 91.7) * 43758.5; st.push([(i - N / 2 + .5) * .1395, s - Math.floor(s)]); }
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    var TX = []; function tex(i, s, al) { return pic(s, 1).catch(function () { return pic(s); }).then(function (im) { TX[i] = g.createTexture(); g.activeTexture(33984 + i); g.bindTexture(3553, TX[i]); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); var x = g.getExtension("EXT_texture_filter_anisotropic"); if (x) g.texParameterf(3553, 34046, 4); }); }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 2200 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function cam(P, s, kx, ky) { g.useProgram(P.p); if (P.u.tall) g.uniform1f(P.u.tall, s.tall || 1.83); g.uniform3f(P.u.p, s.p[0], s.p[1], s.p[2]); g.uniform2f(P.u.k, kx, ky); g.uniform1f(P.u.u, s.u); g.uniform1f(P.u.r, s.r); g.uniform1f(P.u.ox, s.ox); g.uniform1f(P.u.g, s.g); if (P.u.vp) g.uniform2f(P.u.vp, o.canvas.width, o.canvas.height); }
    /* a board swings up from the grass, passes the vertical a little and settles */
    function up(x) { if (x <= 0) return 1.62; if (x < .42) { var y = x / .42; return 1.62 * (1 - y * y * (1.6 - .6 * y)); } x -= .42; return -.085 * Math.sin(x * 15) * Math.exp(-x * 7); }
    function draw(s) {
      var a = w / h, ky = .6667 * s.k, kx = ky * a, n = 0, done = 0;
      g.disable(3042); g.disable(2929); cam(bg, s, kx, ky); g.uniform1i(bg.u.t, 0); g.uniform1i(bg.u.sd, 3); g.uniform1f(bg.u.px, o.canvas.height / (2 * ky));
      for (var i = 0; i < N; i++) { var x = st[i][0], t0 = (i / (N - 1)); t0 = Math.abs(x - .32) < .08 ? 3.75 : 3.1 * (1 - Math.pow(1 - Math.min(1, Math.max(0, (x + 2.2) / 4.6)), .72)) + st[i][1] * .10; if (x < -2.2) t0 = (x + 2.2) * .03; var an = up(s.b - t0); if (an > 1.6) continue; if (an < .4) done++; I.set([x, an, st[i][1], st[(i * 7) % N][1]], n * 4); n++; }
      g.uniform1f(bg.u.sh, Math.min(1, done / N * 1.05)); g.bindVertexArray(vb); if (s.only === 2) { g.clearColor(0, 0, 1, 1); g.clear(16384); } else g.drawArrays(5, 0, 4); if (s.only === 1) return;
      if (n) { g.enable(2929); g.clear(256); cam(bd, s, kx, ky); g.uniform1i(bd.u.t, 1); g.uniform1f(bd.u.ph, .25 * 1000 / o.canvas.height); g.bindVertexArray(vv); g.bindBuffer(34962, ib); g.bufferSubData(34962, 0, I.subarray(0, n * 4)); g.drawArraysInstanced(4, 0, T.length / 4, n); g.disable(2929); }
      if (s.only === 2) return;
      g.enable(3042); g.blendFunc(1, 771); cam(dg, s, kx, ky); g.uniform1i(dg.u.t, 2); g.uniform1f(dg.u.h, s.h); g.uniform1f(dg.u.br, s.br); g.bindVertexArray(vd); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(["plate.webp", "wood.webp", "dog.webp", "shade.png"].map(function (n, i) { return tex(i, o.base + n, i === 2); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  /* the film as one line of time */
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function at(t, wd) {
    var z = wd ? [[0, .42], [1.2, .40], [4.2, .02], [9.8, -.10], [13.5, .10]] : [[0, .46], [1.2, .43], [4.2, .04], [9.8, -.03], [13.5, .08]];
    return { p: [key(t, [[0, -.03], [4.4, .10], [10, -.10], [13.6, 0]]), key(t, [[0, .60], [4.2, .47], [9.8, .52], [13.6, .50]]), key(t, z)], k: key(t, wd ? [[0, .80], [4.4, .80]] : [[0, .98], [4.4, .99]]), u: key(t, wd ? [[0, .02], [4.4, -.065], [13.6, -.03]] : [[0, -.10], [4.4, -.11], [13.6, -.11]]), r: key(t, [[0, .0], [4.4, -.02], [10, .02], [13.6, 0]]), ox: wd ? key(t, [[0, -.33], [4.4, -.34], [10, -.30], [13.6, -.33]]) : 0,
      b: t - 6, h: key(t, [[2.0, 0], [2.6, -.13], [4.4, -.13], [5, .02], [6.2, 0], [7, .10], [9.4, .10], [10, 0], [11.9, 0], [12.5, -.16]]), br: .006 * Math.sin(t * 2.6), g: key(t, [[9.6, 0], [13.2, .75]]) };
  }
  W.SebaFence = { create: create, at: at, end: 14 };
})(window);
