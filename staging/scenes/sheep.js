/* scenes/sheep.js: three in the morning, a bedroom, a new mattress. You count sheep: one, two, three jump over the bed. The fourth one lands on it, looks at you and stays. In the morning he is still asleep.
   The room and the sheep are photos. His legs swing when he jumps, the mattress gives, his eyes close.
   SebaSheep.create({canvas, base}).start() then draw(SebaSheep.at(t, wide)). Units: the room photo is 1500 x 1000, y down; the mattress is around 740,760 */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,S,L,D;uniform sampler2D room_,sheep_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec4 ta(sampler2D s,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(s,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-2.)/252.,0.,1.));}
  float box(vec2 p,vec2 b,float e){vec2 d=abs(p)-b;return smoothstep(e,-e,max(d.x,d.y));}
  /* the window's light on the wall: four panes, soft */
  float win(vec2 p,vec2 o){vec2 q=p-o;q.y-=q.x*-.42;q/=vec2(150.,190.);float w=0.;for(int i=0;i<4;i++){vec2 c=vec2(i%2==0?-.5:.5,i<2?-.5:.5);w+=box(q-c,vec2(.44,.45),.07);}return w;}
  void main(){vec2 s=vec2((v.x-.5)*A*1000.,(.5-v.y)*1000.);vec2 p=C.xy+s*C.z;float px=C.z;
    /* the mattress gives under him */vec2 md=(p-vec2(S.x,406.))/vec2(230.,60.);float dn=D.z*exp(-dot(md,md));vec2 q=p;q.y-=dn*15.;
    q.x=q.x<130.?4.+126.*exp((q.x-130.)/126.):q.x>1440.?1496.-56.*exp(-(q.x-1440.)/56.):q.x;float up=smoothstep(5.,1.,q.y);vec2 r=q;if(q.y<5.)r.y=5.;r.y=min(r.y,996.);
    float l0=max(0.,log2(px*1.6));vec3 a=lin(textureLod(room_,r/vec2(1500.,1000.),l0).rgb);
    if(up>0.){/* the wall goes on above the bed: the same stripes */float yy=clamp(abs(mod(q.y+200.,400.)-200.),5.,200.),xl=min(q.x,262.),xr=max(q.x,1310.),bl=mix(l0,3.,smoothstep(262.,300.,q.x)*smoothstep(1310.,1280.,q.x));vec3 w=mix(lin(textureLod(room_,vec2(xl,yy)/vec2(1500.,1000.),bl).rgb),lin(textureLod(room_,vec2(xr,yy)/vec2(1500.,1000.),bl).rgb),smoothstep(262.,1310.,q.x));w*=.97+.06*ns(q*.6);w*=1.-.45*exp(-max(0.,5.-q.y)/14.)*smoothstep(345.,365.,q.x)*smoothstep(1245.,1225.,q.x);a=mix(a,w,up);}
    float g=dot(a,vec3(.3,.6,.1)),day=D.x;vec3 n=mix(vec3(g),a,.30);
    /* night */float wall=smoothstep(130.,90.,p.y)*1.;float mw=win(p,vec2(560.,-215.));float fl=exp(-dot((p-vec2(420.,330.))/vec2(420.,140.),(p-vec2(420.,330.))/vec2(420.,140.)));vec3 nt=n*vec3(.55,.80,1.45)*(.30+.55*fl);nt+=n*vec3(.62,.88,1.40)*mw*2.3*smoothstep(4.,-6.,p.y);nt*=mix(1.,.55,smoothstep(560.,900.,p.y));
    /* morning */float mw2=mw;vec3 dy=mix(vec3(g),a,.72)*vec3(1.10,1.02,.94)*(1.05+.35*fl)+a*vec3(1.5,1.18,.80)*mw2*1.9*smoothstep(4.,-6.,p.y);
    vec3 c=mix(nt,dy,day);
    /* his shadow on the mattress and the floor */{float hgt=max(0.,(L.z<2000.?0.:400.-S.y)/300.);vec2 e=(p-vec2(S.x+6.-40.*hgt,403.))/vec2(196.+60.*hgt,(20.+26.*hgt)*(1.+.5*D.z));float k=exp(-pow(dot(e,e),1.3))*(.80-.45*min(hgt,1.));k*=smoothstep(1000.,760.,S.x)*smoothstep(1090.,1040.,p.x)*step(236.,p.y)*smoothstep(470.,430.,p.y);c*=1.-k;}
    /* the sheep: 1280 x 1110, his feet are S.xy */
    {float sc=350./1110.;vec2 u=rt(-S.z)*(p-(S.xy-vec2(0.,175.)));u.y=(u.y-175.)/S.w+175.;u.x*=mix(1.,S.w,.5);u+=vec2(0.,175.);vec2 t=vec2(u.x/sc+620.,u.y/sc-(340.-340.)/sc);t.y=u.y/sc;
      if(t.x>-100.&&t.x<1400.&&t.y>-50.&&t.y<1250.){float lk=max(0.,t.y-745.);float fr=smoothstep(430.,600.,t.x);float an=mix(L.y,L.x,fr);vec2 w=t;w.x-=lk*an*smoothstep(0.,130.,lk);w.y+=lk*abs(an)*.22;
        /* wool moves a little when he flies */w.y+=sin(t.x*.012+T*7.)*5.*D.w*smoothstep(700.,100.,t.y);w+=vec2(ns(t*.03+T*3.)-.5,ns(t*.03+9.-T*3.)-.5)*9.*D.w;
        float l=max(0.,log2(px/sc));vec4 k=ta(sheep_,w/vec2(1280.,1110.),l);
        /* his eyes */for(int i=0;i<2;i++){vec2 ec=i==0?vec2(982.,107.):vec2(1149.,103.);vec2 r=i==0?vec2(25.,19.):vec2(11.,17.);vec2 e=rt(i==0?.25:-.15)*(w-ec)/r;float d=dot(e,e);if(d<1.7){float yl=mix(-1.25,1.05,L.w);vec3 fur=ta(sheep_,(ec+vec2(e.x*r.x*(i==0?.9:.4)+(i==0?4.:-8.),(i==0?40.:34.)+e.y*8.))/vec2(1280.,1110.),l).rgb*1.02;fur*=1.-.35*smoothstep(.35,0.,abs(e.y-yl));float cover=smoothstep(.12,-.12,e.y-yl)*smoothstep(1.55,.70,d);k.rgb=mix(k.rgb,fur,cover*step(.01,L.w));float ln=smoothstep(.20,.04,abs(e.y-(.62-.45*e.x*e.x)))*smoothstep(1.1,.7,abs(e.x))*smoothstep(.85,1.,L.w);k.rgb*=1.-.85*ln;}}
        vec3 b=k.rgb;float bg=dot(b,vec3(.3,.6,.1));/* night on the wool, a rim of moon on his back */vec3 nb=mix(vec3(bg),b,.45)*vec3(.52,.76,1.36)*(.20+.40*smoothstep(700.,60.,t.y));nb+=vec3(.42,.62,1.)*bg*.55*smoothstep(330.,60.,t.y);vec3 db=b*vec3(1.16,1.0,.80)*(.62+.42*smoothstep(800.,100.,t.y))+vec3(1.,.70,.36)*bg*.25*smoothstep(500.,1200.,t.x);
        vec3 z=mix(nb,db,day);float cl=smoothstep(3.,-3.,p.y-(L.z+(ns(vec2(p.x*.09,3.))-.5)*7.+(ns(vec2(p.x*.33,8.))-.5)*4.)-5.*cos((p.x-S.x)/150.));z*=mix(1.,.45,smoothstep(34.,0.,L.z-p.y)*step(L.z,2000.));c=mix(c,z,k.a*cl);}}
    c*=C.w;/* your eyelids */{vec2 e=(v-.5)*vec2(1.,1.);float o=D.y*1.25;float lid=smoothstep(-.16,.10,o*(1.-.55*e.x*e.x*2.)*.62-abs(e.y+.03));c*=lid;}
    c=c*(1.+c*.10)/(1.+c*.26)*1.08;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;vec2 y=v-.5;c*=1.-.42*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["room", "sheep"], RP = {}, AL = { sheep: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      g.uniform1f(U.A, w / h); g.uniform1f(U.T, s.t); [["C", s.x, s.y, s.z, s.lum], ["S", s.sx, s.sy, s.sr, s.sq], ["L", s.lf, s.lb, s.clip, s.lid], ["D", s.day, s.eye, s.dent, s.puff]].forEach(function (q) { g.uniform4f(U[q[0]], q[1], q[2], q[3], q[4]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function E(t, a, b) { return ease(lin(t, a, b)); }
  function at(t, wd) {
    var o = { t: t, lum: 1, x: wd ? 700 : 545, y: wd ? 262 : 232, z: wd ? .95 : 1.46, sx: -900, sy: 480, sr: 0, sq: 1, lf: 0, lb: 0, clip: 4000, lid: 0, day: 0, eye: 1, dent: 0, puff: 0 }, k, q, B = 400, X0 = wd ? -160 : -20, X1 = wd ? 1640 : 1150;
    o.z *= 1 - .05 * E(t, 0, 12); o.x += Math.sin(t * .4) * 4; o.y += Math.sin(t * .31) * 4;
    /* you open your eyes */
    o.eye = .55 * E(t, .2, .8) - .35 * E(t, .95, 1.25) + .8 * E(t, 1.35, 2.1); function blink(a) { if (t > a && t < a + .42) o.eye *= 1 - Math.sin((t - a) / .42 * 3.1416); } blink(3.5); blink(8.75); blink(11.35);
    /* one, two, three */
    [4.35, 6.5, 9.15].forEach(function (a, i) { var d = 2.0 - i * .1, u = (t - a) / d; if (u <= 0 || u >= 1) return; o.sx = mx(X0, X1, u); q = 1 - Math.pow((u - .5) / .5, 2); o.sy = 470 - ((wd ? 262 : 330) - 40 * i) * q; o.sr = mx(-.30, .34, ease(u)); o.lf = mx(1.0, -.25, E(u, .15, .85)); o.lb = mx(-1.05, .55, E(u, .2, .8)) * .9; o.puff = 1; });
    /* the fourth one stays */
    if (t > 12.0) { var u = lin(t, 12.0, 13.25); o.sx = mx(X0, 560, u); if (u < 1) { o.sy = 470 + (B - 4 - 470) * u - 4 * 230 * u * (1 - u); o.sr = mx(-.30, .05, u); o.lf = mx(1.0, .1, u); o.lb = mx(-1.0, 0, u); o.puff = 1; }
      else { var h = t - 13.25, z = Math.exp(-h * 3.2) * Math.cos(h * 11); o.sr = .05 * Math.exp(-h * 4) * Math.cos(h * 9); k = E(t, 14.9, 16.1); o.clip = B + 4 + 7 * Math.exp(-h * 3) * Math.sin(h * 11); o.sy = B + 20 * (1 - z * .9) * lin(h, 0, .08) + 108 * k; o.sq = 1 - .05 * Math.exp(-h * 3.4) * Math.sin(h * 11 + .6) + .008 * Math.sin(t * 1.9) * E(t, 16, 17); o.dent = .7 * lin(h, 0, .1) * (1 + .4 * z) + .5 * k; o.puff = Math.exp(-h * 3); } }
    /* he looks at you, slowly closes his eyes */
    function lid(a) { var u = (t - a) / .26; if (u > 0 && u < 1) o.lid = Math.sin(u * 3.1416); } lid(14.35); lid(16.7); if (t > 17.5) o.lid = .62 * E(t, 17.5, 18.4) - .22 * E(t, 18.5, 18.75) + .6 * E(t, 18.9, 19.9); o.lid = Math.min(1, o.lid);
    /* closer, and it is morning */
    k = E(t, 13.6, 18.6); o.z = mx(o.z, wd ? .72 : 1.02, k); o.x = mx(o.x, wd ? 612 : 572, k); o.y = mx(o.y, wd ? 285 : 300, k); k = E(t, 20.2, 23.6); o.day = k; o.z *= 1 + .20 * k; o.y -= 26 * k;
    return o;
  }
  G.SebaSheep = { create: create, at: at, end: 24 };
})(window);
