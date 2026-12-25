/* scenes/stain.js: red wine on a white rug. Nobody saw it. Somebody puts a plant on it. It grows. Then a machine, two passes, and the plant goes back because it looks nice.
   The rug, the glass, the plant and the machine are real photos; the glass is kept as what it does to the light, so the rug shows through it. How the wine runs along the wool is worked out here.
   SebaStain.create({canvas, base}).start() then draw(SebaStain.at(t, wide)). Units: the rug is 1500 x 1059 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,GL,PL,HD,CL;uniform float T,R,conc,wet,fl;uniform sampler2D rug_,glass_,plant_,head_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}
  vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,-s*p.x+c*p.y);}
  float al(sampler2D s,vec2 u,float b){return u.x<0.||u.y<0.||u.x>1.||u.y>1.?0.:smoothstep(.02,1.,textureLod(s,u,b).a);}
  void main(){
    vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;vec2 u=p/vec2(1500.,1059.);
    /* where the machine already went: the wool lies down, one way and then the other */
    float s1=smoothstep(3.,-3.,abs(p.x-CL.x)-126.)*step(p.y,CL.y),s2=smoothstep(3.,-3.,abs(p.x-CL.z)-126.)*step(CL.w,p.y);float cl=max(s1,s2);
    vec3 c=texture(rug_,u).rgb;float L=dot(c,vec3(.333));
    if(cl>0.){vec3 q=vec3(0.);for(int i=0;i<5;i++)q+=texture(rug_,u+vec2(0.,(float(i)-2.)*.0030)).rgb;q/=5.;float tr=ns(vec2(p.x*.32,p.y*.012));q*=.965+.07*tr;q*=s2>s1?.945:1.035;c=mix(c,q,cl*.42);}
    /* the wine: it runs along the wool, deep in the middle, with a darker edge where it dries */
    if(R>1.){vec2 d=(p-vec2(772.,452.))*vec2(1.,1.12);float an=atan(d.y,d.x);float l=length(d);float n=fb(vec2(cos(an),sin(an))*1.7+3.)*.62+fb(p*.017)*.38;float lob=.62+.76*n+.10*sin(an*2.+.8);float edge=R*lob+(texture(rug_,u+vec2(.006,.004)).r-.72)*46.+(fb(p*.09)-.5)*13.;
      float e=l-edge;float k=smoothstep(9.,-13.,e);float ring=exp(-pow((e+9.)/9.,2.));float deep=smoothstep(R*1.1,0.,l);float q=k*(.62+.75*deep+.42*ring)*conc*(1.-cl)*(.72+.5*(1.-L)*2.2);
      c*=exp(-q*vec3(.72,2.9,2.25));c+=vec3(.9,.75,.72)*pow(max(0.,texture(rug_,u).r-.80),1.)*k*wet*.5*deep;}
    /* light from a window that moves a little */
    {vec2 w=rot(p-vec2(700.+fl*260.,380.),.42);float a=smoothstep(-26.,26.,w.x+210.)*smoothstep(26.,-26.,w.x-8.)+smoothstep(-26.,26.,w.x-44.)*smoothstep(26.,-26.,w.x-262.);a*=.86+.14*ns(p*.012+T*.12);c*=mix(vec3(.79,.805,.835),vec3(1.035,1.02,.985),clamp(a,0.,1.));}
    /* the glass: what it does to the light, multiplied */
    if(GL.w>0.){vec2 q=rot(p-GL.xy,GL.z);vec2 z=q/vec2(300.,325.)+.5;float sh=smoothstep(150.,40.,length((q-vec2(26.,34.))*vec2(1.1,.95)));c*=1.-.20*sh*GL.w;if(z.x>0.&&z.y>0.&&z.x<1.&&z.y<1.){vec3 r=texture(glass_,z).rgb*(255./220.);c*=mix(vec3(1.),r,GL.w);c+=vec3(1.,.98,.95)*.16*smoothstep(1.03,1.12,r.g)*GL.w;}}
    /* the machine */
    if(HD.w>0.){vec2 q=p-HD.xy;vec2 z=(q+vec2(618.,54.))/vec2(760.,143.);float sh=0.;for(int i=0;i<4;i++)sh+=al(head_,z+vec2(-.012-.006*float(i),-.10-.05*float(i)),3.5);c*=1.-.115*sh;if(z.x<0.&&z.x>-3.)z.x=.02;if(z.x>0.&&z.y>0.&&z.x<1.&&z.y<1.){vec4 k=texture(head_,z);c=mix(c,k.rgb,smoothstep(.02,1.,k.a));}}
    /* the plant */
    if(PL.w>0.){vec2 q=rot(p-PL.xy,PL.z)/PL.w;vec2 z=q/vec2(470.,357.)+.5;float sh=0.;for(int i=0;i<6;i++){float f=float(i);sh+=al(plant_,z-vec2(.012+.008*f,.02+.013*f),3.+f*.35);}c*=1.-.105*sh;if(z.x>0.&&z.y>0.&&z.x<1.&&z.y<1.){vec4 k=texture(plant_,z);c=mix(c,k.rgb*vec3(1.03,1.02,.98),smoothstep(.02,1.,k.a));}}
    c+=(h1(p*3.1+T)-.5)*.014;O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["rug", "glass", "plant", "head"], RP = {}, AL = { plant: 1, head: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; if (kh > 1054) { kh = 1054; kw = kh * a; } var x = Math.max(4, Math.min(1496 - kw, s.x - kw * s.ax)), y = Math.max(2, Math.min(1057 - kh, s.y - kh * s.ay));
      g.uniform4f(U.F, x, y, kw, kh); ["T", "R", "conc", "wet", "fl"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); ["GL", "PL", "HD", "CL"].forEach(function (k) { if (U[k]) g.uniform4f(U[k], s[k][0], s[k][1], s[k][2], s[k][3]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function out(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
  var DROP = 2.7, AWAY = 6.4, HIDE = 7.5, GROW = 10.2, LIFT = 13.3, P1 = 14.2, P2 = 15.9, BACK = 18.1;
  function at(t, wd) {
    /* the glass comes down fast, rocks a little and stays, then somebody takes it */
    var d = lin(t, DROP - .32, DROP), k = t - DROP, rock = k > 0 ? .10 * Math.exp(-k * 3.2) * Math.sin(k * 11) : 0, aw = lin(t, AWAY, AWAY + .75); aw = aw * aw;
    var GL = [716 - 150 * (1 - d) - 330 * aw, 326 - 420 * (1 - d * d) - 560 * aw, -.95 * (1 - d) + rock - .25 * aw, t > DROP - .32 && aw < 1 ? 1 : 0];
    /* the wine: a rush, then slowly, then under the plant when nobody looks */
    var s = Math.max(0, t - DROP), R = s <= 0 ? 0 : 118 * (1 - Math.exp(-s * 2.6)) + 30 * (1 - Math.exp(-s * .5)) + 82 * sm(lin(t, GROW, LIFT - .1));
    var h = lin(t, HIDE, HIDE + 1.05), ho = 1 - out(h), PL; if (t < LIFT) PL = [784 + 760 * ho, 446 + 60 * ho, -.10 + .30 * ho + (h >= 1 ? .02 * Math.exp(-(t - HIDE - 1.05) * 4) * Math.sin((t - HIDE - 1.05) * 16) : 0), t > HIDE ? .87 : 0];
    else if (t < BACK) { var l = lin(t, LIFT, LIFT + .8); l = l * l; PL = [784 + 800 * l, 446 - 60 * l, -.10 + .2 * l, l < 1 ? .87 + .06 * l : 0]; } else { var bk = 1 - out(lin(t, BACK, BACK + 1.1)); PL = [786 + 760 * bk, 440 + 50 * bk, -.16 + .3 * bk, .87]; }
    /* two passes: down the left, up the right */
    var a = sm(lin(t, P1, P1 + 1.45)), b = sm(lin(t, P2, P2 + 1.45)), hx = 652 + 240 * sm(lin(t, P1 + 1.4, P2 + .05)), hy = t < P1 + 1.42 ? 60 + 760 * a : 820 - 950 * b;
    var inn = lin(t, P1 - .55, P1), HD = [hx, hy - 260 * (1 - inn), 0, t > P1 - .55 && t < P2 + 1.6 ? 1 : 0], CL = [652, t < P1 ? -900 : t < P1 + 1.42 ? hy : 2000, 892, t < P2 ? 3000 : t < P2 + 1.46 ? hy + 30 : -900];
    var z = sm(t / 6), q = sm(lin(t, GROW, LIFT)), e = sm(lin(t, LIFT, P1 + .8)), V = wd ? { w: 1330 - 110 * z - 50 * q + 150 * e, x: 780, ax: .62, y: 430, ay: .46 } : { w: 470 - 16 * z - 14 * q + 26 * e, x: 772, ax: .5, y: 440, ay: .405 };
    return { t: t, T: t % 9, R: t > P2 + 1.6 ? 0 : R, conc: .55 + .45 * sm(s / 2.2), wet: Math.exp(-s * .45), fl: t / 20, GL: GL, PL: PL, HD: HD, CL: CL, w: V.w, x: V.x, ax: V.ax, y: V.y, ay: V.ay };
  }
  W.SebaStain = { create: create, at: at, end: 20 };
})(window);
