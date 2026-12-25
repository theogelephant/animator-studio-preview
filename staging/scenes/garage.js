/* scenes/garage.js: one real garage at the end of one real driveway. The photo is laid back on the shape of the place (driveway, the two garden walls, the front of the garage), so the camera
   can really drive up to it. The door is the door of the photo, cut free: it opens, gets stuck, hangs crooked. Behind it stands an old car, asleep or with its lights on.
   SebaDoor.create({canvas, base}).start() then draw({z: meters driven, x, y: camera left/right and height, u: look up/down, r: turn, k: field of view, e: door open 0..1, c: crooked in meters,
   d: daylight that gets in 0..1, l: headlights 0..1, s: [shake x, shake y], b: brightness}) */
(function (W) {
  "use strict";
  var FS = "#version 300 es\nprecision highp float;in vec2 v;out vec4 O;uniform sampler2D hs,nr,fr,dr,on,of;uniform vec3 p;uniform vec2 k,sh;uniform float u,r,e,c,d,l,b,px;" +
    "const float F=1750.,H=1.26,Z=14.5,ZI=10.5,ZC=16.53,FI=1900.,HI=1.2,DH=2.105;" +
    "float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}vec3 li(vec3 c){return pow(c,vec3(2.2));}vec2 fo(vec2 t){return 1.-abs(1.-abs(t));}" +
    /* a point outside -> its place in the photo (1800 x 1200) */
    "vec2 ph(vec3 q){float z=max(q.z,.6);return vec2(885.+F*q.x/z,720.-F*(q.y-H)/z);}" +
    "vec3 ex(vec3 q){vec2 a=ph(q);float l0=log2(max(.01,F/max(q.z,.6)*max(q.z-p.z,.05)/px));vec3 A=li(textureLod(hs,fo(a/vec2(1800.,1200.)),l0+.585).rgb);vec2 m=(a-vec2(560.,400.))/vec2(720.,560.);vec2 g=smoothstep(vec2(0.),vec2(.06),m)*smoothstep(vec2(0.),vec2(.06),1.-m);float w=g.x*g.y;if(w>0.)A=mix(A,li(textureLod(nr,m,l0+1.474).rgb),w);return A;}" +
    /* a point inside -> the garage photo */
    "vec3 inn(vec3 q,float fl){float z=max(q.z-ZI,.5);vec2 a=vec2(900.+FI*q.x/z,420.-FI*(q.y-HI)/z)/vec2(1800.,1200.);float l0=log2(max(.01,FI/z*max(q.z-p.z,.05)/px));vec3 N=li(textureLod(on,fo(a),l0+.32).rgb),S=li(textureLod(of,fo(a),l0-.26).rgb);" +
    "float op=e*DH,lit=smoothstep(q.y*.86-.2,q.y*.86+.75,op)*smoothstep(0.,.25,op),in1=q.z-Z;float ne=fl*exp(-max(in1,0.)*.75);vec3 day=vec3(1.,.98,.92)*d*lit*(3.4+ne*9.);" +
    "vec3 C=S*(1.15+day);vec3 Y=max(N-S*.9,0.);C+=Y*l*1.6;return C;}" +
    "void main(){vec2 s=(v*2.-1.)*k;vec3 D=vec3(s.x+sh.x,s.y+u+sh.y,1.);float cy=cos(r),sy=sin(r);D=vec3(D.x*cy+sy,D.y,cy-D.x*sy);vec3 C;float tg=D.y<0.?-p.y/D.y:1e5,ts=D.x<0.?(-2.5-p.x)/D.x:(3.16-p.x)/max(D.x,1e-5),tw=(Z-p.z)/D.z;" +
    "bool in0=p.z>=Z;if(!in0){float t=min(tg,min(ts,tw));vec3 q=p+D*t;C=ex(tg<=min(ts,tw)?vec3(q.xy,q.z>13.5?27.-q.z:q.z):q);if(tg<=min(ts,tw)){float gw=smoothstep(8.,12.2,q.z);if(gw>0.){float zz=q.z>13.1?26.2-q.z:q.z;vec2 a=ph(vec3(q.xy,zz));vec3 G=li(textureLod(hs,a/vec2(1800.,1200.),5.).rgb);G=mix(G,vec3(dot(G,vec3(.333)))*vec3(.92,1.05,1.),.6);float fw=t*t/(px*1.26);float n1=n(q.xz*vec2(95.,95.)),n2=n(q.xz*38.),n3=n(q.xz*7.);G*=1.+(n1-.5)*.75*exp(-fw*95.*.8)+(n2-.5)*.45*exp(-fw*38.*.8)+(n3-.5)*.28;C=mix(C,G,gw*.86);}float sd=exp(-(Z-q.z)*3.2)*step(-1.94,q.x)*step(q.x,2.17);C*=1.-sd*.25;C*=1.-.85*smoothstep(.05,.02,Z-q.z)*step(abs(q.x-.06),2.12);}" +
    "if(tw<=min(tg,ts)){vec2 a=ph(q);vec2 fm=(a-vec2(600.,560.))/vec2(160.,340.);float m=fm.x>0.&&fm.x<1.&&fm.y>0.&&fm.y<1.?textureLod(fr,fm,0.).r:0.;float aa=Z/F*max(1.,F/Z*tw/px)*.7;" +
    "float o=smoothstep(-aa,aa,q.x+2.045)*smoothstep(-aa,aa,2.165-q.x)*smoothstep(-aa,aa,DH-.012-q.y);if(o*(1.-m)>.002){vec3 I;float t2=(Z+.12-p.z)/D.z;vec3 w=p+D*t2;float ed=e*DH+c*(w.x-.115)/2.05,yy=w.y-ed;" +
    "if(w.x<-2.06||w.x>2.17)I=vec3(.17,.19,.19);else if(w.y>DH+.02)I=vec3(.02);else{float a2=.004+aa*.7;float cov=smoothstep(-a2,a2,yy);vec3 G=vec3(0.);if(cov<.999){float t3=min(D.y<0.?-p.y/D.y:1e5,(ZC-p.z)/D.z);vec3 y=p+D*t3;G=inn(y,t3<(ZC-p.z)/D.z?1.:0.);}" +
    "vec3 K=vec3(0.);if(cov>.001){vec2 tx=vec2((w.x+2.06)/4.23,1.-yy/DH);float ld=log2(max(.01,362.*t2/px));K=li(textureLod(dr,clamp(tx,0.,1.),ld).rgb)*.62;K*=1.-.72*smoothstep(1.62,2.05,w.y);K=mix(vec3(.006),K,smoothstep(.028,.04,yy));K*=1.-.5*smoothstep(1.4,2.1,abs(w.x-.115))*.4;}I=mix(G,K,cov);}C=mix(C,I,o*(1.-m));}}}" +
    "else{float tc=(ZC-p.z)/D.z,t=min(tg,tc);C=inn(p+D*t,tg<tc?1.:0.);}" +
    /* the glow of the two lamps */
    "if(l>.001&&p.z<ZC-.3){for(int i=0;i<2;i++){vec3 L=vec3((i==0?-204.:201.)/FI*6.03,HI-(i==0?211.:222.)/FI*6.03,ZC);float tz=(ZC-p.z);vec2 g=(p.xy+D.xy/D.z*tz)-L.xy;float R=length(g);vec3 hp=p+(L-p)*((Z+.12-p.z)/(ZC-p.z));bool vis=in0||hp.y<e*DH+c*(hp.x-.115)/2.05;if(vis){C+=l*vec3(1.,.72,.38)*(.16*exp(-R*5.5)+.035*exp(-R*1.7)+.05*exp(-abs(g.y)*38.)*exp(-abs(g.x)*2.6));}}}" +
    "C*=b;C=C/(1.+max(0.,max(C.r,max(C.g,C.b))-.92));C=pow(max(C,0.),vec3(1./2.2));C+=(h1(gl_FragCoord.xy)-.5)*.008;O=vec4(C,1.);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2"); var P = g.createProgram();
    [["#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}", 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); });
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); var at = g.getAttribLocation(P, "a"); g.enableVertexAttribArray(at); g.vertexAttribPointer(at, 2, 5126, false, 0, 0);
    var N = ["hs", "nr", "fr", "dr", "on", "of"], u = {}, w = 1, h = 1, low = 1; N.concat(["p", "k", "sh", "u", "r", "e", "c", "d", "l", "b", "px"]).forEach(function (n) { u[n] = g.getUniformLocation(P, n); });
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function tex(i, s) { return pic(s, 1).catch(function () { return pic(s); }).then(function (im) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, 6407, 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); }); }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 2200 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1.5) { kx = .5; ky = kx / a; } else { ky = .3333; kx = ky * a; } kx *= s.k; ky *= s.k;
      g.uniform3f(u.p, s.x, s.y, s.z); g.uniform2f(u.k, kx, ky); g.uniform2f(u.sh, s.s[0], s.s[1]); g.uniform1f(u.px, o.canvas.height / (2 * ky));
      ["u", "r", "e", "c", "d", "l", "b"].forEach(function (n) { g.uniform1f(u[n], s[n]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); N.forEach(function (n, i) { g.uniform1i(u[n], i); }); return Promise.all(["house.webp", "near.webp", "front.png", "door.webp", "in.webp", "off.webp"].map(function (n, i) { return tex(i, o.base + n); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  /* the film as one line of time */
  function c1(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = c1(x); return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K, f) { f = f || ease; if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * f((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function hit(t, a, f, d) { return t < a ? 0 : Math.sin((t - a) * f) * Math.exp(-(t - a) * d); }
  function at(t, wd) {
    /* up a little, stuck, tries again, drops, hangs there; then with a new spring it goes up in one breath */
    var run = t > 2.3 && t < 3.5 || t > 4.9 && t < 5.5 ? Math.sin(t * 71) * .0022 + Math.sin(t * 43) * .0016 : 0;
    var e = key(t, [[2.2, 0], [3.5, .33]], function (x) { return c1(x); }) + run; if (t >= 3.5) e = .33 + hit(t, 3.5, 34, 5) * .012 + key(t, [[4.9, 0], [5.45, .07]], c1); if (t >= 5.5) { var f = t - 5.5; e = Math.max(.155, .40 - 2.6 * f * f); if (e === .155) e += Math.abs(hit(t, 5.807, 26, 6)) * .018; }
    e = t < 7.7 ? e : key(t, [[7.7, .155], [10.7, 1.02]]);
    var c = key(t, [[3.35, 0], [3.55, .10], [5.5, .13], [5.8, .19], [7.3, .19], [7.75, 0]]) + hit(t, 3.5, 30, 4) * .02 + hit(t, 5.8, 24, 4.5) * .035;
    return { z: key(t, wd ? [[0, .4], [6.2, 5.2], [7.6, 5.4], [13.8, 12.6]] : [[0, .2], [6.2, 2.9], [7.6, 3.1], [13.8, 13.3]], function (x) { return x * x * (3 - 2 * x); }), x: key(t, [[0, .12], [7, .02], [13.6, .02]]), y: key(t, [[0, 1.26], [8, 1.30], [13.8, 1.12]]), u: key(t, [[0, .069], [6, .015], [9, .02], [13.8, wd ? -.10 : -.24]]), r: 0, k: key(t, wd ? [[0, 1], [7, .92], [13.8, 1.08]] : [[0, 1.16], [7, 1.02], [13.8, 1.72]]), e: e, c: c,
      d: key(t, [[8, 1], [11, 1], [13.4, .32]]), l: t < 11.9 ? 0 : t < 12.02 ? .8 : t < 12.2 ? .08 : key(t, [[12.2, .1], [12.6, 1]]), s: [hit(t, 5.8, 47, 6) * .0022 + hit(t, 3.5, 47, 7) * .0012, hit(t, 5.8, 39, 6) * .005 + hit(t, 3.5, 39, 7) * .0022], b: key(t, [[0, 1.12], [9, 1.12], [12, 1.25], [13.8, 1.55]]) };
  }
  W.SebaDoor = { create: create, at: at, end: 14 };
})(window);
