/* scenes/petals.js: one daisy from above. Somebody asks it if he remembered, petal by petal. He forgot. The petals come back, and more daisies come with them.
   Every petal and the yellow middle are cut from one real photo of a daisy; the garden behind is from the same photo.
   SebaPetals.create({canvas, base}).start() then draw(SebaPetals.at(t, wide)). Units: the flower is about 720 wide and its middle is at 0, 0 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,P[28],R[28],B[26];uniform float T,gold,many,wd;uniform sampler2D petals_,mid_,garden_;
  float LO=0.;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  /* one petal: q from its root, y away from the middle; k which of the seven, f how it is turned (1 flat, 0 on its edge) */
  vec4 petal(vec2 q,float k,float f){float fa=abs(f)<.06?.06:abs(f);q.x=q.x/(fa*1.1)+q.y*q.y*.00022*(1.-fa);if(f<0.)q.x=-q.x;q=vec2(q.x,q.y);if(abs(q.x)>66.||q.y<-4.||q.y>292.)return vec4(0.);
    vec2 u=vec2((k+.5+q.x/140.)/7.,(294.-q.y)/300.);vec4 c=textureLod(petals_,u,LO);float s=clamp(q.y/60.,0.,1.);c.rgb*=mix(vec3(.62,.70,.56),vec3(1.),s);c.rgb*=f<0.?.80:1.;c.rgb*=.80+.20*fa+.10*(1.-fa)*step(0.,q.x);return c;}
  vec2 turn(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(p.x*c+p.y*s,-p.x*s+p.y*c);}
  /* a whole small daisy, quick, for the ones that come at the end */
  vec4 daisy(vec2 p,float sd,float bl){float r=length(p);if(r>392.)return vec4(0.);vec4 o=vec4(0.);
    float st=6.2832/13.;for(int l=0;l<2;l++){float a=atan(p.x,-p.y)+sd*3.+(l==0?.0:.24);float i=floor(a/st+.5);for(int j=-1;j<=1;j++){float n=i+float(j);float m=mod(n+26.,13.);float hh=h1(vec2(m,sd*7.+float(l)));float an=(n*st+(hh-.5)*.16)-(sd*3.+(l==0?.0:.24));vec2 q=vec2(p.x*cos(an)+p.y*sin(an),p.x*sin(an)-p.y*cos(an));q.y-=96.+hh*8.;q.y/=.93+.12*hh;q.x/=1.12;vec4 c=petal(q,floor(hh*6.99),hh>.5?.97:-.97);if(hh<=.5)c.rgb*=1.2;c.rgb*=l==0?.80:1.04+.1*hh;if(j!=0||l>0){float sh=petal(q+vec2(9.,-5.),floor(hh*6.99),1.).a;o.rgb*=1.-.28*sh*(1.-c.a);}o=mix(o,vec4(c.rgb,1.),c.a);}}
    vec2 u=p/340.+.5;vec4 c=textureLod(mid_,u,LO);o.rgb*=1.-.45*smoothstep(165.,95.,r);if(all(lessThan(abs(u-.5),vec2(.5))))o=mix(o,vec4(c.rgb,1.),c.a);return o;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=F.xy+y*F.zw;
    float L0=log2(max(1.,fwidth(p.x)*3.));vec2 gu=vec2(.4952,.4708)+(p*.62+vec2(sin(T*.31)*6.,cos(T*.27)*5.))/vec2(4352.,3264.);gu=1.-abs(1.-abs(gu));vec3 c=texture(garden_,gu).rgb;c=pow(c,vec3(1.12))*vec3(.80,.86,.78);
    c+=vec3(.10,.09,.03)*exp(-dot(p-vec2(-300.,-500.),p-vec2(-300.,-500.))/500000.);
    /* the ones that come at the end, from the back to the front */
    if(many>0.){for(int i=0;i<26;i++){vec4 b=B[i];if(b.z<=0.)continue;vec2 q=(p-b.xy)/b.z;float s=length(q-vec2(26.,40.));c*=1.-.40*smoothstep(430.,250.,s)*many;LO=L0+log2(1./max(b.z,.05));LO=max(0.,LO-.4);vec4 d=daisy(q,b.w,0.);float dep=float(i)/25.;d.rgb*=mix(vec3(.52,.60,.62),vec3(1.),dep*.8+.2);c=mix(c,d.rgb,d.a);}}
    LO=max(0.,L0-.4);
    /* its shadow on the green, then the petals that are still on, the back ones first */
    float r=length(p-vec2(24.,44.));float left=0.;for(int i=0;i<28;i++)left+=R[i].w;c*=1.-.42*smoothstep(430.,120.,r)*(.25+.75*left/28.);
    if(many>0.)c*=1.-.35*smoothstep(460.,300.,r)*many;
    for(int i=0;i<28;i++){vec4 a=P[i],b=R[i];if(a.w==0.)continue;vec2 q=p-a.xy;q=turn(q,a.z);q=vec2(q.x,-q.y);float k=b.x;
      vec2 o=turn(vec2(9.,13.),a.z);float sh=b.w>.5?petal(q+vec2(o.x,-o.y)*-1.,k,1.).a:0.;c*=1.-.30*sh;vec4 e=petal(q,k,b.y);e.rgb*=b.z;c=mix(c,e.rgb,e.a);}
    /* where the petals were: the green cup, then the yellow middle */
    {float rr=length(p);float a=atan(p.y,p.x);float cup=124.+7.*sin(a*13.+1.)+4.*sin(a*29.);float m=smoothstep(cup+3.,cup-3.,rr);vec3 gr=mix(vec3(.10,.17,.05),vec3(.34,.46,.15),.5+.5*sin(a*13.+1.))*(.55+.5*smoothstep(80.,130.,rr))*(1.-.35*sin(a+.6));c=mix(c,gr,m);}
    {float rr=length(p);c*=1.-.40*smoothstep(170.,100.,rr);vec2 u=p/340.+.5;if(all(lessThan(abs(u-.5),vec2(.5)))){vec4 m=texture(mid_,u);vec3 mc=m.rgb*(1.06-.30*dot(p,vec2(.55,.83))/140.);c=mix(c,mc,m.a);}}
    /* the ones in the air */
    for(int i=0;i<28;i++){vec4 a=P[i],b=R[i];if(a.w==0.||b.w>.5)continue;vec2 q=p-a.xy;q=turn(q,a.z);q=vec2(q.x,-q.y);vec4 e=petal(q,b.x,b.y);e.rgb*=b.z;c=mix(c,e.rgb,e.a);}
    c*=mix(vec3(1.),vec3(1.05,1.0,.92),gold);c*=1.-.40*pow(length((y-.5)*vec2(.95,1.05)),2.)*1.5;c+=(h1(p*31.1+T)-.5)*.018;O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["petals", "mid", "garden"], RP = {}, AL = { petals: 1, mid: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, vw = s.w, vh = vw / a;
      g.uniform4f(U.F, s.x - vw * s.ax, s.y - vh * s.ay, vw, vh); ["T", "gold", "many", "wd"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.uniform4fv(U["P[0]"], s.P); g.uniform4fv(U["R[0]"], s.R); g.uniform4fv(U["B[0]"], s.B); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function rnd(i, s) { var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
  /* 14 behind, 14 in front; the order somebody pulls them in, and when */
  var N = 28, ORD = [19, 24, 16, 22, 26, 20, 14, 17, 23, 3, 25, 9, 18, 6, 0, 21, 12, 5, 15, 10, 2, 27, 8, 1, 11, 4, 7, 13], WHEN = [], BACK = 15.0;
  (function () { var T = [3.0, 4.9, 6.7, 7.9, 8.6, 9.1]; for (var i = 0; i < N; i++) { var t = i < 6 ? T[i] : i < 27 ? 9.1 + (i - 5) * .1 : 12.7; WHEN[ORD[i]] = t; } })();
  var MANY = (function () { var L = [], g = 2.39996; for (var i = 0; i < 26; i++) { var k = 26 - i, a = k * g + .5, r = 440 * Math.sqrt(k * .56 + .75); L.push([Math.cos(a) * r, Math.sin(a) * r * 1.06, .74 + .22 * rnd(i, 2), rnd(i, 5) + .13]); } return L; })();
  function at(t, wd) {
    var P = new Float32Array(112), R = new Float32Array(112), B = new Float32Array(104), pull = 0, px = 0, py = 0, many = sm(lin(t, BACK + .5, BACK + 1.2));
    for (var i = 0; i < N; i++) {
      var fr = i >= 14, n = fr ? i - 14 : i, c = 14, a = n / c * 6.2832 + (fr ? .1 : .32) + (rnd(i, 1) - .5) * .13, w0 = WHEN[i], ux = Math.sin(a), uy = -Math.cos(a), r0 = 103 + rnd(i, 3) * 7, x, y, z = a + Math.sin(t * .9 + i) * .008, f = rnd(i, 4) > .5 ? 1 : -.98, b = (fr ? 1.13 : .88) * (f < 0 ? 1.24 : 1) * (1.02 - .10 * (ux * .55 + uy * .83)), on = 1, vis = 1, tug = 0;
      var u = t < BACK ? t - w0 : (1 - sm(lin(t, BACK + rnd(i, 8) * .45, BACK + .75 + rnd(i, 8) * .45))) * 1.15;
      if (u > -.42 && u < 0) { tug = Math.pow((u + .42) / .42, 2); }
      x = ux * (r0 + tug * 15); y = uy * (r0 + tug * 15); z += tug * .05 * Math.sin(t * 40);
      if (tug > pull) { pull = tug; px = ux; py = uy; }
      if (t < BACK ? u > 0 : u > .001) { on = 0; var s = rnd(i, 6) > .5 ? 1 : -1, e = 1 - Math.exp(-u * 5), fa = Math.max(0, u - .18); x += ux * 62 * e + s * Math.sin(fa * 3.1) * 70; y += uy * 62 * e + fa * 250 + fa * fa * 330; z += s * Math.sin(fa * 3.1 + .5) * .8 * Math.min(1, fa * 3) + s * fa * .5; f *= Math.cos(Math.min(1, fa * 4) * (Math.sin(fa * 5.2 + i) * 1.25)); if (y > 1900) vis = 0; }
      P.set([x, y, z, vis], i * 4); R.set([Math.floor(rnd(i, 7) * 6.99), f, b, on], i * 4);
    }
    /* the whole flower gives a little when one is pulled */
    var last = 0; WHEN.forEach(function (q) { var d = t - q; if (d > 0 && d < .7) last += Math.exp(-d * 6) * Math.sin(d * 30) * 5; });
    for (i = 0; i < 26; i++) { var m = MANY[i], k = lin(t, BACK + .5 + (26 - i) * .045, BACK + 1.25 + (26 - i) * .045), q2 = k <= 0 ? 0 : 1 - Math.pow(1 - k, 3) * Math.cos(k * 5); B.set([m[0], m[1], m[2] * Math.max(0, q2), m[3]], i * 4); }
    var z0 = sm(lin(t, 0, 7)), z1 = sm(lin(t, 9, 13)), z2 = sm(lin(t, BACK + .2, 18.5)), W0 = wd ? 2150 : 900;
    var vw = W0 * mx(1.10, .98, z0) * mx(1, .80, z1) * mx(1, wd ? 1.42 : 1.85, z2);
    return { t: t, T: t % 20, gold: z2, many: many, wd: wd ? 1 : 0, P: P, R: R, B: B, w: vw, x: -px * pull * 7 + last, ax: wd ? mx(.68, .70, z2) : .5, y: -py * pull * 7, ay: wd ? .48 : mx(.35, .36, z2) };
  }
  W.SebaPetals = { create: create, at: at, end: 20 };
})(window);
