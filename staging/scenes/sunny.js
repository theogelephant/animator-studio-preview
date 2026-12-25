/* scenes/sunny.js: a cat asleep on the floor for one whole day. The sun comes in by the window, crosses the floor, goes over her and leaves. It gets dark. Then a lamp comes on.
   One real photo of a real cat; the light is worked out here: the shape of the window on the floor, how it climbs over the cat, and her shadow.
   SebaSunny.create({canvas, base}).start() then draw(SebaSunny.at(t, wide)). Units: the photo is 3024 by 4032 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F;uniform vec3 AM,SC;uniform float T,px,sun,lamp;uniform sampler2D cat_,mask_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  vec2 uv(vec2 p){if(p.x<330.)p.x=330.+(330.-p.x)*.09;if(p.y>4032.)p=vec2(3024.-p.x,4032.-(p.y-4032.)*.5);vec2 u=p/vec2(3024.,4032.);u=1.-abs(1.-abs(u));return clamp(u,.001,.999);}
  vec3 mk(vec2 p){return texture(mask_,uv(p)).rgb;}
  /* the window, lying on the floor: six panes. Floor seen in perspective */
  float win(vec2 p,float soft){float z=2600./(p.y+1500.);vec2 q=vec2((p.x-1500.)*z,-z*2300.);q.x-=px;q.x+=(q.y+1500.)*.42;float d=soft*(1.+.6*z);
    vec2 a=vec2(-560.,-2010.),b=vec2(560.,-1010.);float r=smoothstep(a.x-d,a.x+d,q.x)*smoothstep(b.x+d,b.x-d,q.x)*smoothstep(a.y-d,a.y+d,q.y)*smoothstep(b.y+d,b.y-d,q.y);
    float bx=abs(q.x);float by=min(abs(q.y+1677.),abs(q.y+1343.));r*=smoothstep(12.,12.+d*1.6,bx)*smoothstep(12.,12.+d*1.6,by);return r;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=F.xy+y*F.zw;float LO=max(0.,log2(fwidth(p.x)*.75)-.3);vec3 ph=textureLod(cat_,uv(p),LO).rgb;if(p.y>3780.&&p.y<4032.){vec3 o=textureLod(cat_,uv(vec2(p.x,8064.-p.y)),LO).rgb;ph=mix(ph,o,smoothstep(3780.,4032.,p.y)*.5);}if(p.y>=4032.&&p.y<4284.){vec3 o=textureLod(cat_,uv(vec2(p.x,8064.-p.y)),LO).rgb;ph=mix(o,ph,.5+.5*smoothstep(4032.,4284.,p.y));}vec3 a=pow(ph,vec3(2.2));vec3 m=mk(p);
    vec2 e=vec2(26.,0.);vec3 n=normalize(vec3(mk(p-e).r-mk(p+e).r,mk(p-e.yx).r-mk(p+e.yx).r,.16));
    vec2 L=normalize(vec2(1.,-.34));float ht=m.r;
    /* sun: higher things catch the light sooner, and she leaves a shadow behind */
    vec2 q=p+vec2(-250.,205.)*ht;q.y+=m.g*(p.y<1400.?(1400.-p.y)*.35:0.)*0.;float w=win(q,34.+26.*ht);
    float sh=0.;for(int i=1;i<=10;i++){float s=(float(i)-.5+h1(p*.37)*.8)*42.;float hh=mk(p+L*s).r;sh=max(sh,smoothstep(.02,.22,hh-ht-s/900.)*smoothstep(420.,200.,s));}
    float sd=mix(1.,clamp(.30+1.15*dot(n,normalize(vec3(L.x*.8,L.y*.8,.62))),.12,1.5),smoothstep(.05,.45,ht));
    float lit=w*(1.-.88*sh*(1.-.6*smoothstep(.1,.5,ht)))*sd*sun;lit*=1.-.75*m.g;
    /* light that jumps back from the floor and fills the room */
    float near=exp(-pow(length((p-vec2(1500.+px*1.0,2100.))/vec2(1900.,1500.)),2.)*1.2)*sun;
    vec3 c=a*AM*(1.-.25*sh*sun)+a*SC*lit*2.7+a*SC*near*vec3(1.05,.92,.74)*.20+a*m.b*SC*w*sun*.20*(1.-m.g);
    /* the lamp, somewhere up on the right */
    if(lamp>0.){vec2 lp=vec2(2750.,500.);float d=length((p-lp)/vec2(2350.,2700.));float f=1./(1.+3.4*d*d)*smoothstep(1.9,.3,d);vec3 ld=normalize(vec3((lp-p)/2600.,.75));float nd=mix(1.,.62+.62*dot(n,ld),smoothstep(.10,.55,ht));float s2=0.;for(int i=1;i<=8;i++){float s=(float(i)-.5+h1(p*.41)*.8)*36.;s2=max(s2,smoothstep(.04,.40,mk(p+normalize(lp-p)*s).r-ht-s/560.)*smoothstep(290.,130.,s));}
      c+=a*vec3(1.75,1.02,.48)*f*nd*(1.-.62*s2*(1.-smoothstep(.0,.35,ht)))*lamp*2.6;}
    c*=mix(1.,.10,smoothstep(420.,-1100.,p.x));c*=mix(1.,.35,smoothstep(3900.,4900.,p.y));
    c*=1.-.30*pow(length((y-.5)*vec2(.95,1.05)),2.)*1.5;c=1.-exp(-c*1.25);c=pow(c,vec3(1./2.2));c+=(h1(p*.31+T)-.5)*.018;O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["cat", "mask"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, vw = s.w, vh = vw / a;
      g.uniform4f(U.F, s.x - vw * s.ax, s.y - vh * s.ay, vw, vh); ["T", "px", "sun", "lamp"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); ["AM", "SC"].forEach(function (k) { if (U[k]) g.uniform3fv(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  var LAMP = 14.9;
  /* the light of the room through the day */
  var DAY = [[0, .13, .17, .25], [2.4, .30, .33, .40], [5, .52, .52, .53], [9, .56, .54, .50], [11.6, .50, .36, .27], [13.0, .15, .13, .19], [14.2, .035, .042, .070], [20, .035, .042, .070]];
  function at(t, wd) {
    var i = 0; while (i < DAY.length - 2 && t > DAY[i + 1][0]) i++; var A = DAY[i], B = DAY[i + 1], k = sm(lin(t, A[0], B[0])), am = [mx(A[1], B[1], k), mx(A[2], B[2], k), mx(A[3], B[3], k)];
    var g = sm(lin(t, 9.2, 12.4)), e = 1 - sm(lin(t, 2.2, 4.4)), sc = [1.0, mx(mx(.90, .55, g), .70, e), mx(mx(.72, .22, g), .45, e)];
    /* clouds go by fast */
    var cl = .90 + .10 * Math.sin(t * 2.1) * Math.sin(t * 3.3 + 1), on = sm(lin(t, 2.2, 3.6)) * (1 - sm(lin(t, 12.0, 13.2)));
    var p = mx(2050, -1750, lin(t, 2.0, 13.0)); p -= 120 * Math.sin(lin(t, 2, 13) * 6.283);
    var l = t < LAMP ? 0 : t < LAMP + .07 ? .8 : t < LAMP + .14 ? .25 : 1, z = sm(lin(t, 0, 20));
    return { t: t, T: t % 20, px: p, sun: on * cl, lamp: l, AM: am, SC: sc, w: wd ? mx(4300, 4000, z) : mx(2420, 2230, z), x: wd ? 1640 : mx(1470, 1440, z), ax: wd ? .70 : .5, y: wd ? 1800 : 1900, ay: wd ? .5 : .37 };
  }
  W.SebaSunny = { create: create, at: at, end: 20 };
})(window);
