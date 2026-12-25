/* scenes/dent.js: one red car alone at the end of a big empty parking lot, on purpose. One loose shopping cart, the wind, and there it goes. Bump. The door has a dent; then it pops out like nothing happened.
   Two real photos; the dent, the pop, the shadow and the way the lot goes on are worked out here.
   SebaDent.create({canvas, base}).start() then draw(SebaDent.at(t, wide)). Units: the photo of the car is 5811 by 3874 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,C,D;uniform sampler2D lot_,trolley_;
  const vec2 Z=vec2(5811.,3874.),DC=vec2(2352.,2062.);
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  vec3 raw(vec2 p,float lo){return textureLod(lot_,clamp(p/Z,.0006,.9994),lo).rgb;}
  float tri(float x,float a,float b){float w=b-a,k=mod(x-a,2.*w);return a+(k<w?k:2.*w-k);}
  /* the lot goes on: down with clean asphalt, left with the hill from the other side of the photo */
  vec3 lot(vec2 p,float lo){if(p.x>Z.x)p.x=2.*Z.x-p.x;if(p.x>=0.&&p.y>=0.&&p.y<=3600.)return raw(p,lo);
    vec2 q=p;if(q.y<0.)q.y=tri(-q.y*.6,0.,470.);vec3 c;
    if(p.x<0.){float up=smoothstep(1650.,1560.,p.y);vec3 g=raw(vec2(tri(p.x,0.,850.),q.y),lo);if(p.y>2660.)g=mix(g,raw(vec2(tri(p.x,0.,4500.),min(q.y,3874.)),lo),smoothstep(2660.,2820.,p.y));
      if(up>0.){float dy=210.*exp(p.x/900.);vec3 h=raw(vec2(5800.-tri(-p.x,0.,1880.),max(q.y-dy,2.)),lo);g=mix(g,h,up*smoothstep(0.,-260.,p.x));}c=g;}
    else c=raw(vec2(q.x,min(q.y,3874.)),lo);
    if(p.y>3600.){vec2 e=vec2(tri(p.x+700.,60.,4300.),tri(p.y-760.,2950.,3450.));vec3 d=raw(e,lo)-raw(e,max(lo,7.))+mix(raw(vec2(tri(p.x,300.,4300.),3790.),8.),vec3(.60,.62,.645),smoothstep(3700.,5200.,p.y));c=mix(c,d,smoothstep(3640.,3860.,p.y+(ns(p*.02)-.5)*60.));}
    return c;}
  float hgt(vec2 q){float r=length(q*vec2(1.,1.18)+vec2(ns(q*.012)*26.-13.,ns(q*.012+7.)*26.-13.));float a=exp(-r*r/(2.*92.*92.));float cr=exp(-pow((q.y-q.x*.16+8.)/26.,2.))*exp(-q.x*q.x/(2.*120.*120.));return a+.20*cr;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y);vec2 p=F.xy+y*F.zw;float lo=max(0.,log2(fwidth(p.x)*3600./Z.x)-.35);
    vec2 q=p-DC;vec3 c;float R=length(q);
    if(R<430.&&D.x!=0.){float e=6.;vec2 gr=vec2(hgt(q+vec2(e,0.))-hgt(q-vec2(e,0.)),hgt(q+vec2(0.,e))-hgt(q-vec2(0.,e)))/(2.*e)*92.;gr*=D.x*smoothstep(330.,170.,R);
      /* a dent is only what the paint reflects somewhere else: up it takes the sky, down it takes the ground */
      vec2 s=p+vec2(gr.x*150.,gr.y*330.);s.y=clamp(s.y,min(p.y,1735.),max(p.y,2225.));s.x=clamp(s.x,min(p.x,2000.),max(p.x,2640.));c=lot(R<330.?s:mix(s,p,(R-330.)/100.),lo);
      float up=-gr.y+gr.x*.25;c+=vec3(1.,.50,.44)*smoothstep(.16,.62,up)*.52;c*=1.-.46*smoothstep(.08,.62,-up);
      c+=vec3(1.,.82,.78)*smoothstep(.55,.80,up)*.30;
      /* where it touched */
      float sc=smoothstep(3.2,1.2,abs(q.y+6.+q.x*.10+ns(vec2(q.x*.03,1.))*8.))*smoothstep(96.,60.,abs(q.x+8.))*step(.32,ns(vec2(q.x*.09,3.)));sc+=smoothstep(2.4,.8,abs(q.y-19.+q.x*.07+ns(vec2(q.x*.04,9.))*6.))*smoothstep(52.,30.,abs(q.x-24.))*.7;c=mix(c,vec3(.80,.78,.77),sc*.85*D.z);
    }else c=lot(p,lo);
    /* the light that goes over the door when it is new again */
    if(D.y>0.&&D.y<1.){float x=mix(1700.,4100.,D.y);float in1=step(1990.,p.x)*step(p.x,3800.)*smoothstep(1660.,1740.,p.y)*smoothstep(2430.,2330.,p.y);float re=smoothstep(.12,.30,c.r-c.b);c+=vec3(1.,.72,.68)*exp(-pow((p.x-x-(p.y-2050.)*.35)/120.,2.))*.42*in1*re;}
    /* the cart: 1500 units wide, its front wheel stands on (986,1310) and its nose is at (1240,450) */
    vec2 k=(p-C.xy)/C.z;float ca=cos(C.w),sa=sin(C.w);k=mat2(ca,-sa,sa,ca)*k;vec2 u=(k+vec2(986.,1300.))/vec2(1500.,1384.);
    float sh=0.;{vec2 g=(p-C.xy)/C.z;g-=vec2(-330.,-30.);float d=length(g/vec2(640.,95.));sh=.50*smoothstep(1.,.25,d);sh=max(sh,.62*smoothstep(1.,.2,length((g-vec2(330.,24.))/vec2(110.,20.))));sh=max(sh,.60*smoothstep(1.,.2,length((g-vec2(-440.,-54.))/vec2(90.,18.))));sh=max(sh,.5*smoothstep(1.,.2,length((g-vec2(450.,-66.))/vec2(90.,18.))));}
    c*=1.-sh;
    float lc=max(0.,log2(fwidth(p.x)/C.z*1.2)-.55);vec4 t=textureLod(trolley_,clamp(u,.001,.999),lc);float in2=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);c=mix(c,t.rgb,t.a*in2);
    c+=(h1(floor(v*vec2(900.,1600.))+floor(D.w*24.))-.5)*.022;O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["lot", "trolley"], RP = {}, AL = { trolley: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, vw = s.w, vh = vw / a;
      g.uniform4f(U.F, s.x - vw * s.ax, s.y - vh * s.ay, vw, vh); g.uniform4f(U.C, s.cx, s.cy, s.cs, s.ca); g.uniform4f(U.D, s.dent, s.shine, s.scr, s.t); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  var HIT = 10.6;
  /* where the front wheel of the cart stands: it starts slow, it only gets faster, it hits, it comes back a little and stays there like it did nothing */
  function cart(t) {
    var g = lin(t, 5.1, HIT), k = g * g * (1.9 - .9 * g), back = t > HIT ? 1 - Math.exp(-(t - HIT) * 2.1) : 0;
    var x = mx(-3150, 2150, k) - 620 * back - 5200 * sm(lin(t, 12.2, 17.5)), y = mx(3040, 2775, k) + 70 * back;
    return { x: x, y: y + (g > 0 && g < 1 ? Math.sin(x * .061) * 2.2 + Math.sin(x * .147) * 1.4 : 0), s: .85 * (y - 1450) / 1325, a: (g > 0 && g < 1 ? Math.sin(x * .05) * .0035 : 0) + osc(t, HIT, -.05, 17, 6) + .03 * back };
  }
  function at(t, wd) {
    var c = cart(t), o = { t: t, cx: c.x, cy: c.y, cs: c.s, ca: c.a };
    o.dent = t < HIT ? 0 : t < 15.1 ? 1 : osc(t, 15.1, .55, 34, 9) + Math.exp(-(t - 15.1) * 26); if (Math.abs(o.dent) < .004) o.dent = 0;
    o.scr = t < HIT ? 0 : 1 - sm(lin(t, 15.1, 15.5)); o.shine = lin(t, 15.5, 17.2);
    var car = wd ? [6900, 3080, 2230] : [4400, 2900, 2130], f = c.x - (wd ? 100 : 250) * c.s, h = sm(lin(t, 3.0, 5.0)), n = sm(lin(t, 9.2, HIT)), d = ease(lin(t, 11.4, 13.4)), z = ease(lin(t, 15.7, 18.2));
    var w0 = car[0] * (1 - .03 * lin(t, 0, 3.4)), w = mx(w0, wd ? 4700 : 2050, h), x = mx(car[1], f, h), y = mx(car[2], wd ? 2350 : 2330, h);
    w = mx(w, wd ? 5200 : 2700, n); x = mx(x, wd ? 2300 : 2050, n); y = mx(y, wd ? 2200 : 2200, n);
    w = mx(w, wd ? 2300 : 1150, d); x = mx(x, wd ? 2352 : 2340, d); y = mx(y, 2062, d);
    w = mx(w, car[0] * (wd ? .97 : .93), z); x = mx(x, car[1], z); y = mx(y, car[2], z);
    o.w = w; o.x = x + osc(t, HIT, 34, 31, 6); o.y = y + osc(t, HIT, 14, 43, 7); o.ax = wd ? mx(mx(.62, .5, h), mx(.68, .64, z), Math.max(n, z)) : .5; o.ay = wd ? .5 : .37; o.wd = wd; return o;
  }
  W.SebaDent = { create: create, at: at, end: 20 };
})(window);
