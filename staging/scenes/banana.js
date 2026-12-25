/* scenes/banana.js: nobody starts on you, a tattoo artist starts on a banana. A hand in a black glove draws a heart for Mom on it, the banana does not cry, it goes brown in nine days. Yours stays.
   The banana, the hand and the shop are photos. The ink follows the needle (ink.webp: line, time, red).
   SebaBanana.create({canvas, base}).start() then draw(SebaBanana.at(t, wide)). Units: the banana photo is 1300 x 650, y down; the drawing is centered on 600,466 */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,K,H,Q;uniform sampler2D fruit_,hand_,ink_,shop_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  vec2 h2(vec2 p){return vec2(h1(p),h1(p+17.3));}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.1+3.)*.25+ns(p*4.3+7.)*.15+ns(p*8.7+1.)*.1;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec4 ta(sampler2D s,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(s,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-2.)/252.,0.,1.));}
  /* brown spots: every cell has its own day */
  float spots(vec2 p,float s,float o,float sd){vec2 q=p/s+(vec2(ns(p/s*1.5+sd),ns(p/s*1.5+9.+sd))-.5)*.62,i=floor(q),f=q-i;float r=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=h2(i+g+sd);float d=length(g+.2+c*.6-f),b=h1(i+g+sd*3.1),R=clamp((o-b)*1.5,0.,1.)*.92;r=max(r,smoothstep(R,R*.45-.03,d)*step(.001,R));}return r;}
  vec4 fruit(vec2 p,float px,float bl){vec2 u=p/vec2(1300.,650.);float l=max(0.,log2(px))+bl*4.6;vec4 k=ta(fruit_,u,l);if(k.a<.003)return k;
    float th=textureLod(fruit_,u,6.).a,e=26.;vec2 gr=vec2(textureLod(fruit_,u+vec2(e/1300.,0.),5.).a-textureLod(fruit_,u-vec2(e/1300.,0.),5.).a,textureLod(fruit_,u+vec2(0.,e/650.),5.).a-textureLod(fruit_,u-vec2(0.,e/650.),5.).a);
    vec3 b=k.rgb;b=mix(b,b*b*1.25+b*.18,.55)*vec3(.96,1.02,.50);float o=K.y;
    /* the drawing */vec2 w=(p-vec2(600.,466.)-vec2(0.,-(p.x-600.)*(p.x-600.)*.00022))/vec2(448.,246.)+.5;float dl=0.,dr=0.,hal=0.;
    if(w.x>.002&&w.x<.998&&w.y>.002&&w.y<.998){float li=max(0.,log2(px*3.))+bl*4.;vec3 t=textureLod(ink_,w,li).rgb;float on=K.x>.995?1.:smoothstep(-.004,.004,K.x-textureLod(ink_,w,0.).g);dl=t.r*on;dr=t.b*(K.x>.995?1.:smoothstep(.77,.785,K.x)*on);hal=textureLod(ink_,w,4.5).r*step(.99,K.x);}
    /* it gets old */float sp=spots(p,64.,o*1.15-.12,1.)*.9;sp=max(sp,spots(p,27.,o*1.2-.1,5.));sp=max(sp,spots(p,11.,o*1.1,9.)*.9);sp=mix(sp,smoothstep(.1,.8,o)*.72,K.w*.8);float all=smoothstep(.45,1.05,o+.5*(fb(p*.012)-.5));vec3 oc=b*mix(vec3(.90,.80,.62),vec3(.42,.27,.16),smoothstep(.35,.95,o)),br=vec3(.040,.017,.008)*(.45+1.3*fb(p*.05))+b*.022;b=mix(b,oc,smoothstep(0.,.8,o));b=mix(b,br,clamp(max(sp*(.92-.55*hal),all*.62*(1.-.6*hal)),0.,1.));b=mix(b,b*vec3(.75,.60,.50),hal*o*.6);
    b*=.93+.14*ns(p*vec2(.7,1.6));
    /* ink sits in the peel */vec3 red=vec3(.52,.022,.028)*(.75+.5*dot(k.rgb,vec3(.4)))*mix(1.,.42,o);b=mix(b,red,dr*.90);b=mix(b,vec3(.010,.010,.014),dl*.95);
    /* light from above on a round thing */float lt=clamp(.50+.62*dot(gr,vec2(.35,.95)),0.,1.35);lt*=mix(.55,1.,smoothstep(.25,.95,th));vec3 key=mix(vec3(1.12,1.,.86),vec3(1.10,.92,.72),Q.w);b*=key*(.20+1.55*lt);
    float sh=pow(clamp(dot(gr,vec2(.25,1.))*1.05,0.,1.),5.)*(.6+.4*ns(p*.35));b+=vec3(1.,.95,.85)*sh*.10*(1.-.7*o);
    k.rgb=b;return k;}
  vec3 shop(vec2 s,float ex){vec2 u=vec2(.5+s.x/1900.,.44+s.y/1500.);u=clamp(u,.01,.99);vec3 c=lin(textureLod(shop_,u,2.).rgb);float g=dot(c,vec3(.3,.6,.1));c=mix(vec3(g),c,.8)*vec3(.95,1.,1.08);return c*ex+vec3(.004,.007,.010);}
  void main(){vec2 s=vec2((v.x-.5)*A*1000.,(.5-v.y)*1000.);vec2 p=C.xy+s*C.z;float px=C.z,B=606.;
    float day=K.z;vec3 c=shop(s+vec2((C.x-600.)*.25,(C.y-420.)*.25)*1.,.62*mix(1.,.45,Q.x));
    /* the table: dark steel, it holds the light and the banana upside down */float y=p.y-B+66.;float tb=smoothstep(-7.*(1.+6.*K.w),7.*(1.+6.*K.w),y);
    {float dp=max(y,0.);vec2 tp=vec2((p.x-600.)/(1.+dp*.0016),dp);float br=ns(vec2(tp.x*.018,tp.y*1.9))*.5+ns(vec2(tp.x*.05,tp.y*4.3))*.5;vec3 t=shop(vec2(s.x+(br-.5)*34.,-s.y*.55-260.),.34)+vec3(.012,.014,.018)*(.7+.6*br);
      float pool=exp(-dot((p-vec2(560.,B+36.))/vec2(760.,150.),(p-vec2(560.,B+36.))/vec2(760.,150.)));t+=vec3(.085,.074,.060)*pool*(.75+.5*br)*(1.-.4*day);
      vec2 r=vec2(p.x+(br-.5)*10.,2.*B-p.y+4.);float dd=max(0.,p.y-B)/260.;float rl=2.6+3.*dd;vec4 f=ta(fruit_,r/vec2(1300.,650.),rl);t=mix(t,t*.4+mix(f.rgb*vec3(.9,.72,.4),vec3(.03,.014,.008),smoothstep(.2,1.,K.y))*.34,f.a*(1.-smoothstep(.0,.9,dd))*.85*step(B-14.,p.y));
      vec2 q=(p-vec2(620.,B+4.))/vec2(400.,24.);t*=1.-.93*exp(-pow(dot(q,q),.8));q=(p-vec2(600.,B+16.))/vec2(660.,70.);t*=1.-.55*exp(-dot(q,q));
      c=mix(c,t,tb);}
    /* the banana */vec4 f=fruit(p,px,K.w);
    /* the shadow of the hand and the machine */{vec2 d=(p-H.xy)-vec2(26.,34.)*Q.z-vec2(-190.,-215.)*H.z;float a1=-.66;vec2 e=mat2(cos(a1),-sin(a1),sin(a1),cos(a1))*d/vec2(235.,150.)/max(H.z,.2);float sh=exp(-dot(e,e))*.55*(1.-Q.x);vec2 n=(p-H.xy-vec2(7.,8.)*Q.z*6.)/vec2(20.,16.);sh=max(sh,.6*exp(-dot(n,n))*(1.-Q.x));f.rgb*=1.-sh;}
    c=mix(c,f.rgb,f.a);
    /* nine days go by */c*=1.-day*vec3(.62,.50,.28);
    /* the hand */if(H.z>.01){float cs=cos(H.w),sn=sin(H.w);vec2 d=p-H.xy;if(Q.x>.5)d=s-H.xy;float u1=Q.x>.5?1.:px;d=mat2(cs,-sn,sn,cs)*d/(H.z*.57);d+=vec2(sin(T*151.),cos(T*173.))*Q.y*2.2;vec2 q=(d+vec2(1140.,1652.));float l=max(0.,log2(u1/(H.z*.57)))+Q.z*1.6*(1.-Q.x);vec4 k=ta(hand_,q/vec2(1183.,1700.),l);
      if(k.a>.002){vec3 b=k.rgb;float g=dot(b,vec3(.3,.6,.1));b=mix(vec3(g),b,.55);b=pow(b*1.9,vec3(1.12));float e=1.-textureLod(hand_,q/vec2(1183.,1700.),5.).a;b+=vec3(.30,.20,.10)*pow(clamp(e,0.,1.),2.)*.42*smoothstep(1200.,200.,q.y);b*=vec3(1.06,1.,.94);b*=mix(1.,.55,smoothstep(900.,1500.,q.y)*smoothstep(700.,100.,q.x));c=mix(c,b,k.a);}}
    c*=C.w;c=c*(1.+c*.10)/(1.+c*.26)*1.10;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.25);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;vec2 y2=v-.5;c*=1.-.55*dot(y2,y2);O=vec4(clamp(c,0.,1.),1.);
  }`;
  /* where the needle is while it draws: [time, x, y] from the middle of the drawing */
  var PA = [[0.0,0,-43],[0.0037,3,-54],[0.0078,9,-64],[0.0116,17,-72],[0.0159,27,-79],[0.0203,39,-82],[0.0249,53,-82],[0.0284,63,-79],[0.032,72,-75],[0.0356,80,-68],[0.0392,87,-60],[0.0438,92,-48],[0.0484,93,-34],[0.052,91,-24],[0.0558,87,-14],[0.0598,80,-4],[0.064,72,5],[0.0685,63,14],[0.073,53,23],[0.0775,43,31],[0.0819,33,39],[0.0859,24,47],[0.0895,17,55],[0.0937,9,64],[0.0974,3,73],[0.1012,0,79],[0.1048,-5,70],[0.1092,-12,59],[0.1137,-21,50],[0.1176,-30,42],[0.1219,-39,34],[0.1263,-49,26],[0.1309,-60,17],[0.1354,-69,8],[0.1397,-78,-1],[0.1438,-85,-11],[0.1477,-90,-21],[0.1513,-93,-31],[0.1559,-93,-44],[0.1606,-88,-57],[0.1641,-83,-66],[0.1677,-75,-73],[0.1712,-66,-78],[0.1748,-56,-81],[0.1795,-43,-82],[0.1839,-30,-80],[0.1882,-19,-74],[0.1922,-10,-66],[0.1957,-5,-58],[0.1995,-1,-47],[0.204,-128,-11],[0.2087,-114,-12],[0.2134,-100,-14],[0.2181,-87,-15],[0.2228,-73,-16],[0.2275,-59,-17],[0.2322,-46,-18],[0.2369,-32,-18],[0.2416,-18,-18],[0.2462,-5,-19],[0.2509,9,-19],[0.2556,23,-18],[0.2603,36,-18],[0.265,50,-17],[0.2697,64,-16],[0.2744,77,-15],[0.2791,91,-14],[0.2838,105,-13],[0.2885,118,-12],[0.2932,132,-10],[0.3116,137,39],[0.3163,123,38],[0.321,109,37],[0.3257,96,35],[0.3304,82,34],[0.3351,68,33],[0.3398,55,32],[0.3445,41,32],[0.3492,27,31],[0.3539,14,31],[0.3585,0,31],[0.3632,-14,31],[0.3679,-27,31],[0.3726,-41,32],[0.3773,-55,32],[0.382,-68,33],[0.3866,-82,34],[0.3913,-96,35],[0.396,-109,37],[0.4007,-123,38],[0.4055,-137,39],[0.4223,137,1],[0.435,173,-3],[0.4449,159,23],[0.4557,176,49],[0.4748,120,48],[0.4811,-137,39],[0.4875,-120,48],[0.5067,-176,49],[0.5175,-159,23],[0.5274,-173,-3],[0.56,-73,11],[0.5659,-69,25],[0.5719,-64,-3],[0.5778,-60,11],[0.5838,-55,25],[0.5897,-50,-3],[0.5956,-46,12],[0.6016,-41,25],[0.6075,-37,-3],[0.6134,-32,12],[0.6194,-28,24],[0.6253,-23,-3],[0.6313,-18,12],[0.6372,-14,24],[0.6431,-9,-3],[0.6491,-5,12],[0.655,0,24],[0.6609,5,-4],[0.6669,9,13],[0.6728,14,24],[0.6788,18,-4],[0.6847,23,13],[0.6906,28,24],[0.6966,32,-4],[0.7025,37,13],[0.7084,41,24],[0.7144,46,-4],[0.7203,50,13],[0.7263,55,23],[0.7322,60,-4],[0.7381,64,14],[0.7441,69,23],[0.75,73,-4],[0.77,-90,-27],[0.7755,-86,-53],[0.781,-81,-27],[0.7865,-76,-53],[0.792,-72,-27],[0.7975,-68,-53],[0.803,-63,-27],[0.8085,-58,-53],[0.814,-54,-27],[0.8195,-50,-53],[0.825,-45,-27],[0.8305,-40,-53],[0.836,-36,-27],[0.8415,-32,-53],[0.847,-27,-27],[0.8525,-22,-53],[0.858,-18,-27],[0.8635,-14,-53],[0.869,-9,-27],[0.8745,-4,-53],[0.88,0,-27],[0.8855,4,-53],[0.891,9,-27],[0.8965,14,-53],[0.902,18,-27],[0.9075,22,-53],[0.913,27,-27],[0.9185,32,-53],[0.924,36,-27],[0.9295,40,-53],[0.935,45,-27],[0.9405,50,-53],[0.946,54,-27],[0.9515,58,-53],[0.957,63,-40],[0.9625,68,-40],[0.968,72,-40],[0.9735,76,-40],[0.979,81,-40],[0.9845,86,-40],[0.99,90,-40]];
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["fruit", "hand", "ink", "shop"], RP = {}, AL = { fruit: 1, hand: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      g.uniform1f(U.A, w / h); g.uniform1f(U.T, s.t); [["C", s.x, s.y, s.z, s.lum], ["K", s.ink, s.old, s.day, s.blur], ["H", s.hx, s.hy, s.hs, s.hr], ["Q", s.near, s.hum, s.hb, s.warm]].forEach(function (q) { g.uniform4f(U[q[0]], q[1], q[2], q[3], q[4]); }); g.drawArrays(5, 0, 4);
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
  function tip(q) { for (var i = 1; i < PA.length - 1; i++) if (PA[i][0] >= q) break; var a = PA[i - 1], b = PA[i], k = Math.max(0, Math.min(1, (q - a[0]) / Math.max(.0001, b[0] - a[0]))), x = mx(a[1], b[1], k); x *= 1.12; return [600 + x, 466 + 1.12 * mx(a[2], b[2], k) - x * x * .00022]; }
  function at(t, wd) {
    var o = { t: t, lum: E(t, -.2, 1.4), x: wd ? 430 : 640, y: wd ? 400 : 470, z: wd ? 1.02 : 2.95, ink: 0, old: 0, day: 0, blur: 0, hx: -900, hy: -900, hs: .62, hr: 0, near: 0, hum: 0, hb: 0, warm: 0 }, k, q, p;
    o.x += Math.sin(t * .4) * 3; o.y += Math.sin(t * .31) * 3; o.z *= 1 - .07 * E(t, 0, 5);
    /* in, to see the needle */
    k = E(t, 3.9, 6.2) * (1 - E(t, 11.3, 13.4)); o.z = mx(o.z, wd ? .60 : 1.22, k); o.x = mx(o.x, wd ? 520 : 590, k); o.y = mx(o.y, wd ? 440 : 520, k);
    /* the hand draws */
    if (t > 3.8 && t < 13.2) { q = lin(t, 5.6, 11.5); q = q < .02 ? q : q; o.ink = q; p = tip(q); var up = 1 - E(t, 4.0, 5.55) + E(t, 11.6, 13.0); o.hx = p[0] - 900 * up; o.hy = p[1] - 1100 * up - 14 * Math.min(1, up * 20); o.hb = Math.min(1, up * 3); o.hum = up < .02 ? 1 : .25; o.hr = .05 * Math.sin(t * .9) - .12 * up; }
    if (t >= 11.5) o.ink = 1;
    /* a little closer to see what he made, and nine days */
    k = E(t, 12.4, 15.2); o.z *= 1 - (wd ? .10 : .22) * k;
    o.old = .10 * E(t, 13.8, 15) + .70 * E(t, 14.6, 19.2); q = lin(t, 14.6, 18.8); o.day = q > 0 && q < 1 ? .5 - .5 * Math.cos(q * 9 * 6.2832) : 0; o.day *= .62; o.warm = q > 0 && q < 1 ? .5 + .5 * Math.sin(q * 9 * 6.2832) : 0;
    /* your turn: the machine comes to the front */
    k = E(t, 19.9, 22.0); if (k > 0) { o.near = 1; o.hs = wd ? .86 : .80; o.hx = mx(wd ? -900 : -560, wd ? 260 : 96, k); o.hy = mx(-900, wd ? 190 : 60, k) + Math.sin(t * 1.1) * 5; o.hr = .10 * (1 - k) + .015 * Math.sin(t * .8); o.hum = .5; o.blur = k; }
    return o;
  }
  G.SebaBanana = { create: create, at: at, end: 24 };
})(window);
