/* scenes/tries.js: a student parks a blue truck between two others, seen from above. A bus fits there. It takes fourteen tries, it gets dark, and at the end everybody was looking.
   The parking lot and every truck in it are one real photo; the blue truck was lifted out of it. How it backs in (rear wheels, turning circle) is worked out here, in pixels of the photo at 1800 wide.
   SebaTries.create({canvas, base}).start() then draw(SebaTries.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F;uniform vec3 B[6];uniform float T,dusk,n,brk,rev,head,haz,all;uniform sampler2D lot_,near_,truck_,lights_,nums_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  vec2 loc(vec2 p,vec3 k){vec2 r=p-k.xy;float c=cos(k.z),s=sin(k.z);return vec2(c*r.x+s*r.y,-s*r.x+c*r.y);}
  float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  float dig(vec2 q,float d){if(q.x<.02||q.x>.98||q.y<0.||q.y>1.)return 0.;return texture(nums_,vec2((d+q.x)/10.,q.y)).r;}
  float lamp(vec2 p,vec2 c,float s){vec2 d=p-c;return exp(-dot(d,d)/(2.*s*s));}
  void main(){
    vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;vec2 u=p/vec2(1800.,1350.);vec3 c=texture(lot_,u).rgb;
    vec2 w=(p-vec2(840.,330.))/vec2(450.,1020.);vec2 e=min(w,1.-w)*vec2(450.,1020.);float nr=smoothstep(2.,26.,min(e.x,e.y+step(.97,w.y)*30.));if(nr>0.)c=mix(c,texture(near_,w).rgb,nr);
    /* the number, painted on the ground like the others in this lot */
    if(n>.5){vec2 q=(p-vec2(1160.,812.))/vec2(62.,93.);float k;if(n<9.5)k=dig(q+.5,floor(n+.5));else{float m=floor(n+.5);k=max(dig(q+vec2(.5+.37,.5),1.),dig(q+vec2(.5-.37,.5),m-10.));}c=mix(c,vec3(.93,.94,.93)*(.72+.5*c),k*.92);}
    vec3 day=c;
    /* the light goes away while they try */
    float gd=4.*dusk*(1.-dusk);c*=mix(vec3(1.),vec3(1.10,.92,.70),gd*.75);float lm=dot(c,vec3(.3,.6,.1));c=mix(c,mix(vec3(lm),c,.80)*vec3(.30,.36,.50),dusk);
    vec3 k=B[0];vec2 r=loc(p,k);
    float sh=1.-smoothstep(-16.,20.,box(r-vec2(3.,5.),vec2(38.,103.),12.));c*=1.-.62*sh;
    /* head lights, tail lights and the white one that says I am going back */
    if(head>0.){vec2 h=vec2(abs(r.x)-29.,-r.y-100.);float sp=26.+max(h.y,0.)*.42;float cone=smoothstep(-6.,14.,h.y)*exp(-h.y/120.)*exp(-h.x*h.x/(2.*sp*sp)*2.2);c+=day*vec3(1.35,1.25,1.0)*cone*head*dusk;}
    {vec2 h=vec2(abs(r.x)-30.,r.y-103.);float d=dot(h,h),bk=smoothstep(-8.,10.,h.y);float s1=exp(-d/800.);c+=day*(vec3(1.5,.10,.05)*brk*(.45+dusk)+vec3(1.1,1.12,1.15)*rev*(.25+dusk))*s1*bk;
     vec2 a=vec2(abs(r.x)-36.,abs(r.y)-100.);c+=day*vec3(2.0,.95,.12)*haz*exp(-dot(a,a)/900.)*(.35+dusk);}
    vec3 tc=vec3(0.);float ta=0.;for(int i=0;i<6;i++){vec2 q=loc(p,B[i]);vec2 z=(q+vec2(60.,119.))/vec2(120.,240.);if(z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.){vec4 x=texture(truck_,z);float al=smoothstep(.02,1.,x.a);tc+=x.rgb*al;ta+=al;}}
    if(ta>0.){tc/=ta;ta/=6.;tc*=mix(vec3(1.),vec3(1.08,.93,.76),gd*.75);float l2=dot(tc,vec3(.3,.6,.1));tc=mix(tc,mix(vec3(l2),tc,.92)*vec3(.36,.43,.60),dusk);c=mix(c,tc,ta);}
    {vec2 a=abs(r)-vec2(34.,99.);float x=lamp(a,vec2(0.),4.5),y=lamp(a,vec2(0.),15.);c+=vec3(1.,.58,.08)*haz*(x*1.3+y*.45);
     vec2 b=vec2(abs(r.x)-34.,r.y-101.);c+=vec3(1.,.08,.04)*brk*(lamp(b,vec2(0.),4.)+.25*lamp(b,vec2(0.),12.))*(.6+.5*dusk);vec2 b2=vec2(abs(r.x)-27.,r.y-102.);c+=vec3(1.,.98,.92)*rev*lamp(b2,vec2(0.),2.8);
     vec2 b3=vec2(abs(r.x)-29.,r.y+101.);c+=vec3(1.,.96,.86)*head*dusk*(lamp(b3,vec2(0.),4.5)+.3*lamp(b3,vec2(0.),14.));}
    /* everybody in the lot was looking */
    if(all>0.){vec3 g=texture(lights_,u).rgb;float t0=all-length(p-vec2(950.,840.))/620.;vec3 bl=smoothstep(vec3(-.25),vec3(.35),sin(vec3(t0*8.6,t0*7.7-1.9,t0*9.3-3.6)+.6))*smoothstep(vec3(0.,.12,.24),vec3(.06,.18,.30),vec3(t0));c+=(vec3(1.,.60,.10)*1.25+day*vec3(.8,.4,.05))*dot(g,bl);}
    c+=(h1(p*3.1+T)-.5)*.018;O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["lot", "near", "truck", "lights", "nums"], RP = {}, AL = { truck: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; if (kh > 1350) { kh = 1350; kw = kh * a; } var x = Math.max(0, Math.min(1800 - kw, s.x - kw * s.ax)), y = Math.max(0, Math.min(1350 - kh, s.y - kh * s.ay));
      g.uniform4f(U.F, x, y, kw, kh); ["T", "dusk", "n", "brk", "rev", "head", "haz", "all"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.uniform3fv(U["B[0]"], s.B); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  var X0 = 1062, XF = 950, YF = 906, PI = Math.PI, FI = 48 * PI / 180, RR = (X0 - XF) / 2 / (1 - Math.cos(FI)), YS = YF - 2 * RR * Math.sin(FI);
  /* one way of backing in: where it starts, how tight, how far it turns, and how much it straightens */
  function way(q, ys, R, f, back) { var A = R * f, L = A + R * back * f, s = q * L, a, x, y; if (s < A) { a = s / R; x = X0 - R * (1 - Math.cos(a)); y = ys + R * Math.sin(a); } else { var x1 = X0 - R * (1 - Math.cos(f)), y1 = ys + R * Math.sin(f), b = f - (s - A) / R; a = b; x = x1 - R * (Math.cos(b) - Math.cos(f)); y = y1 + R * (Math.sin(f) - Math.sin(b)); } return [x, y, a]; }
  /* the tries nobody wants to talk about: start, turning circle, turn, straighten */
  var BAD = [[20, 200, 50, .2], [-4, 230, 34, .7], [26, 215, 46, .5], [6, 260, 30, .9], [30, 205, 52, .3], [-6, 240, 36, .6], [22, 220, 44, .75], [10, 250, 33, .8], [28, 210, 48, .4], [0, 235, 37, .8], [18, 225, 42, .6], [6, 222, 41, .85]];
  var T1 = 2.7, T2 = 6.7, T3 = 11.5, T4 = 12.1, T5 = 14.8;
  function seq(t) { var x = lin(t, T2, T3); x = x * (.62 + .38 * x) ; return x * 12; }
  function pose(t) {
    var p, y0 = YS;
    if (t < T1) { var u = lin(t, 0, T1 - .15); p = [X0, YS + 560 * Math.pow(1 - u, 2.2), 0]; }
    else if (t < T2) { var q = sm(lin(t, T1 + .1, T1 + 1.9)) * (1 - sm(lin(t, T2 - 1.0, T2))); p = way(q, YS, 200, 58 * PI / 180, 0); }
    else if (t < T3) { var s = seq(t), i = Math.min(11, Math.floor(s)), f = s - i, b = BAD[i], q2 = f < .14 || f > .90 ? 0 : f < .56 ? sm((f - .14) / .40) : 1 - sm((f - .56) / .34), a = i ? BAD[i][0] : b[0], pr = i ? 0 : 0; p = way(q2, YS - 12 * sm(lin(t, T2, T2 + .3)) * (1 - sm(lin(t, T3 - .4, T3))) + b[0] * sm(Math.min(f / .14, 1)) * (1 - sm(Math.max(0, (f - .90) / .10))), b[1], b[2] * PI / 180, b[3]); }
    else p = way(sm(lin(t, T4, T5)), YS, RR, FI, 1);
    return [p[0] + Math.sin(p[2]) * 52, p[1] - Math.cos(p[2]) * 52, p[2]];
  }
  function at(t, wd) {
    var B = [], i, d = t > T2 && t < T3 ? .0042 : .003; for (i = 0; i < 6; i++) { var p = pose(t - i * d); B.push(p[0], p[1], p[2]); }
    var a = pose(t), z = pose(t - .03), dy = a[1] - z[1], sp = Math.abs(dy) + Math.abs(a[0] - z[0]), n = t < T1 + .1 ? 0 : t < T2 ? 1 : t < T3 ? 2 + Math.floor(Math.min(11.99, seq(t))) : 14;
    var dusk = .05 * sm(t / 6) + .95 * sm(lin(t, T2 + .2, T3 + .3)), rev = dy > .12 && t > T1 ? 1 : 0, brk = sp < .25 ? 1 : 0, haz = t > T5 + .15 ? sm((Math.sin((t - T5 - .15) * 8.6 + .3) + .2) * 2.2) : 0;
    var out = sm(lin(t, T5 + .9, T5 + 4.2)), k = sm(t / 9);
    var V = wd ? { w: 1010 - 70 * k * (1 - out) + 790 * out, x: 1000, ax: .66 - .1 * out, y: 800, ay: .52 } : { w: 392 - 12 * k * (1 - out) + 232 * out, x: 1026 - 26 * out, ax: .47 - .05 * out, y: 760 + 40 * out, ay: .46 };
    return { t: t, T: t % 7, B: B, n: n, dusk: dusk, rev: t < T5 ? rev : 0, brk: t < T5 + 1.2 ? brk : 0, head: 1, haz: haz, all: Math.max(0, t - T5 - 1.3), w: V.w, x: V.x, ax: V.ax, y: V.y, ay: V.ay };
  }
  W.SebaTries = { create: create, at: at, end: 19.5, pose: pose };
})(window);
