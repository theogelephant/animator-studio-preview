/* scenes/ants.js: a croissant on a plate at night, seen from above. One ant finds it, then its cousins do. They lift it, carry it across the kitchen counter and it doesn't fit in their hole. Then they bring it back, it's morning, there is coffee.
   The ant is a real filmed ant (its own legs, moved like a real ant walks), the croissant, the plate, the coffee and the stone are real photos. The camera and the counter are measured in centimeters.
   SebaAnts.create({canvas, base}).start() then draw(SebaAnts.at(t, wide)) */
(function (W) {
  "use strict";
  var CAM = `uniform vec3 C;uniform vec2 k,o;uniform float ph;vec3 F(){return vec3(0,sin(ph),-cos(ph));}vec3 U(){return vec3(0,cos(ph),sin(ph));}
vec4 pj(vec3 w){vec3 r=w-C;float z=dot(r,F());return vec4((vec2(r.x,dot(r,U()))-o*z)/k,z*.5,z);}
`, LI = `uniform float day,T;uniform vec4 bp;uniform float lf;uniform sampler2D high;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float bx(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)*smoothstep(b+s,b-s,x);}
/* night: one warm lamp over the counter, the rest is the window; day: the sun through the window bars */
vec3 light(vec3 P){vec2 d=(P.xy-vec2(4.,30.))/vec2(40.,58.);float l=1./(1.+2.6*dot(d,d)*dot(d,d)+.5*dot(d,d));vec3 n=vec3(1.0,.62,.31)*l*.50+vec3(.016,.030,.060);
  vec2 q=mat2(.86,.51,-.51,.86)*(P.xy+vec2(P.z*.7,-P.z*.4));float x=q.x+4.,b=bx(x,-34.,40.,3.4);float m=mod(q.y+30.,34.);b*=1.-.9*bx(m,-1.,2.2,1.5);b*=1.-.9*bx(x,3.,6.,1.5);
  vec3 s=vec3(.50,.55,.63)+b*vec3(.78,.66,.47);return mix(n,s,day);}
`, TM = `vec3 tm(vec3 c,vec2 v){c*=1.12;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;return c*(1.-mix(.62,.25,day)*dot(g,g));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
`, HD = "#version 300 es\nprecision highp float;precision highp sampler2D;\n";
  var BG = HD + CAM + LI + TM + `in vec2 v;out vec4 O;uniform sampler2D stone,plate,coffee,bread;uniform float mug,px,hx,wy,fix_;
float no(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec4 pre(vec4 c){return vec4(li(c.rgb)*c.a,c.a);}
float lod(float tx,float cm,float t){return max(0.,log2(tx/cm*t/px)-.3);}
float shade(vec2 p,vec2 of,float l,float g){p-=bp.xy+of;float c=cos(bp.z),s=sin(bp.z);p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);vec2 a=p/vec2(7.9*g,15.1*g)+.5;a.y=1.-a.y;if(a.x<-.4||a.y<-.4||a.x>1.4||a.y>1.4)return 0.;vec2 e=smoothstep(vec2(-.32),vec2(.0),a)*smoothstep(vec2(1.32),vec2(1.),a);return textureLod(bread,clamp(a,.01,.99),l).a*e.x*e.y;}
void main(){vec2 s=(v*2.-1.)*k+o;vec3 D=F()+s.x*vec3(1,0,0)+s.y*U(),P;vec3 c;float tw=D.y>1e-4?(wy-C.y)/D.y:1e5,tz=D.z<-1e-4?-C.z/D.z:1e5;
  if(tw<tz){P=C+D*tw;                      /* the wall: glazed tiles */
    vec2 g=vec2(P.x+3.3,P.z)/10.4,i=floor(g),f=fract(g)-.5;float e=max(abs(f.x),abs(f.y)),r=h1(i+3.7);float gr=smoothstep(.482,.489,e);
    vec2 n=(vec2(r,h1(i+9.1))-.5)*.10+vec2(no(P.xz*.33+r*30.),no(P.xz*.33+r*60.))*.09-.045;n+=sign(f)*smoothstep(.44,.487,abs(f))*.55;
    vec3 a=mix(vec3(.68,.70,.62),vec3(.78,.77,.70),r)*(1.-.10*no(P.xz*1.7+r*9.)-.05*no(P.xz*7.));vec3 L=light(vec3(P.x,wy-9.,P.z));
    vec3 q=a*L*(.60+.40*exp(-P.z/22.));q*=1.+n.y*1.1+n.x*.5;float sp=pow(max(0.,1.-length(vec2((P.x-4.-n.x*60.)/13.,(P.z-19.-n.y*70.)/6.))),2.);q+=sp*mix(vec3(1.,.72,.42)*.5,vec3(.9,.95,1.)*.35,day);
    q=mix(q,vec3(.42,.40,.36)*L*.55,gr);
    /* the hole in the corner of a tile */
    float ang=P.x*2.3;vec2 hd=vec2((P.x-hx)/2.5,P.z/3.5);float hr=length(pow(abs(hd),vec2(1.35,1.6)))+(no(P.xz*1.4+4.)-.5)*.42+(no(P.xz*4.7)-.5)*.16;
    float px2=.02*tw/60.;vec3 br=vec3(.40,.33,.26)*L*(.35+.6*no(P.xz*5.));float ed=smoothstep(1.16,1.16-px2*2.,hr);q*=1.-.35*smoothstep(1.5,1.1,hr)*(1.-ed);q=mix(q,br*(hd.y>.3?.45:.9),ed);q=mix(q,vec3(.0035,.003,.0025)+br*.06*smoothstep(.55,1.,hr),smoothstep(1.0,.92,hr));
    q*=1.-.55*exp(-P.z/1.1);c=q;
  }else{P=C+D*tz;float l=lod(2048.,86.,tz);vec2 u=P.xy/86.+vec2(.42,.2);u.y=-u.y/1.5;vec3 a=li(textureLod(stone,u,l).rgb);a=pow(a,vec3(1.25))*1.04;vec3 L=light(P);float w=wy-P.y;
    float sh=1.;sh*=1.-.5*exp(-w/3.)*1.;
    vec2 so=mix(vec2(-.5,-.9),vec2(-2.2,1.2),day);float pd=length(P.xy-so*.6),ps=smoothstep(14.6,11.8,pd);sh*=1.-.62*ps;
    float up=lf;float b1=shade(P.xy,so*(.9+up*.6),5.2+up*.3,1.06),b2=shade(P.xy,so*.25,3.6+up,1.);float bs=(1.-.55*b1)*(1.-.60*b2);
    vec2 mc=vec2(16.6,10.4);sh*=1.-mug*.55*smoothstep(8.6,6.4,length(P.xy-mc-so*.8));
    c=a*L*sh;c+=vec3(.9,.95,1.)*.012*pow(1.-abs(normalize(D).z),2.);
    vec2 q=P.xy/26.8+.5;q.y=1.-q.y;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 t=pre(textureLod(plate,q,lod(1200.,26.8,tz)));t.rgb*=L*1.35;c=c*(1.-t.a)+t.rgb;}
    c*=bs;
    q=(P.xy-mc)/16.4+.5;q.y=1.-q.y;if(mug>0.&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 t=pre(textureLod(coffee,q,lod(900.,16.4,tz)))*mug;t.rgb*=L*1.05;c=c*(1.-t.a)+t.rgb;}
    /* what falls off a croissant */
    for(int i=0;i<9;i++){float z=float(i);vec2 p=vec2(h1(vec2(z,1.3))-.5,h1(vec2(z,5.1))-.5)*vec2(11.,15.);float R=.10+.20*h1(vec2(z,8.));vec2 d=P.xy-p;float e=length(d)*(1.+.22*sin(atan(d.y,d.x)*2.+z*2.)+.12*sin(atan(d.y,d.x)*5.+z))/R;c*=1.-.4*smoothstep(2.2,.8,length(d-so*.06)/R)*(1.-step(e,1.));c=mix(c,vec3(.50,.25,.07)*L*(.7+.5*no(P.xy*9.)),smoothstep(1.,.8,e));}
  }
  c=tm(c,v);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.016;O=vec4(c,1.);}`;
  var BR = HD + CAM + LI + TM + `in vec2 v;out vec4 O;uniform sampler2D bread;uniform float px;const vec3 Z=vec3(7.9,15.1,4.9);
float hh(vec2 a){return textureLod(high,a,0.).r;}
void main(){vec2 s=(v*2.-1.)*k+o;vec3 D=F()+s.x*vec3(1,0,0)+s.y*U();vec3 p=C-vec3(bp.xy,lf);float c=cos(bp.z),n=sin(bp.z);mat2 R=mat2(c,-n,n,c);p.xy=R*p.xy;vec3 d=D;d.xy=R*D.xy;
  float t0=(Z.z-p.z)/d.z,t1=-p.z/d.z,t=t0,dt=(t1-t0)/36.,z;vec2 a;bool hit=false;for(int i=0;i<37;i++){vec3 q=p+d*t;a=vec2(q.x/Z.x+.5,.5-q.y/Z.y);if(a.x>0.&&a.x<1.&&a.y>0.&&a.y<1.&&q.z<hh(a)*Z.z*.96+.02){hit=true;break;}t+=dt;}
  if(!hit)t=t1;else{float lo=t-dt,hi=t;for(int i=0;i<5;i++){float m=(lo+hi)*.5;vec3 q=p+d*m;if(q.z<hh(vec2(q.x/Z.x+.5,.5-q.y/Z.y))*Z.z*.96+.02)hi=m;else lo=m;}t=hi;}
  vec3 q=p+d*t;a=vec2(q.x/Z.x+.5,.5-q.y/Z.y);if(a.x<0.||a.x>1.||a.y<0.||a.y>1.)discard;vec4 b=textureLod(bread,a,max(0.,log2(768./Z.x*t/px)-.4));if(b.a<.01)discard;
  float e=.02;vec2 g=vec2(hh(a+vec2(e,0))-hh(a-vec2(e,0)),hh(a-vec2(0,e))-hh(a+vec2(0,e)))/(2.*e)/Z.xy*Z.z;vec3 N=normalize(vec3(-g*.6,1.));N.xy=transpose(R)*N.xy;
  vec3 w=C+D*t,L=light(w),I=normalize(mix(vec3(.15,.45,1.),vec3(.75,-.35,.9),day));float df=clamp(dot(N,I),0.,1.);vec3 al=li(b.rgb);al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,mix(.86,.98,day));
  vec3 col=al*L*(.42+1.02*df)*mix(1.30,1.36,day)*(.55+.45*smoothstep(0.,1.6,q.z));O=vec4(tm(col,v)*b.a,b.a);}`;
  var AV = `#version 300 es
precision highp float;
in vec2 a;in vec4 i0;in vec4 i1;out vec2 q,vs;out vec3 w;out float z_;flat out float cell;` + CAM + `uniform float shd;uniform vec2 so;void main(){float s=i0.w;vec2 p=(a-.5)*s;q=vec2(a.x,1.-a.y);float c=cos(i0.z),n=sin(i0.z);vec3 P=vec3(i0.xy+vec2(c*p.x-n*p.y,n*p.x+c*p.y)+so*shd*s*.10,i1.x);cell=i1.y;w=P;gl_Position=pj(P);z_=gl_Position.w;vs=gl_Position.xy/gl_Position.w*.5+.5;}`;
  var AF = HD + LI + TM + `in vec2 q,vs;in vec3 w;in float z_;flat in float cell;out vec4 O;uniform sampler2D ants;uniform float shd,wy;void main(){if(w.y>wy-.05)discard;vec2 c=vec2(mod(cell,4.),floor(cell/4.));vec2 u=(c+clamp(q,.012,.988))/4.;vec2 dx=dFdx(q)/4.,dy=dFdy(q)/4.;
  if(shd>.5){float a=textureGrad(ants,u,dx*3.+vec2(.004,0),dy*3.+vec2(0,.004)).a;O=vec4(0,0,0,a*mix(.42,.50,day));return;}
  vec4 t=textureGrad(ants,u,dx*.8,dy*.8);if(t.a<.01)discard;vec3 b=li(t.rgb),L=light(w);vec3 col=b*L*1.5+vec3(.0015)+vec3(.010,.004,.002)*L;O=vec4(tm(col,vs)*t.a,t.a);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  var WY = 72, HX = 9, N = 340, TA = 6.3, TW = 11, TB = 13.1, TE = 15.6, TL = 15.3;
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function sm(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function rn(i, j) { var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
  function road(u) { return [HX + (1.5 - HX) * u + 7 * Math.sin(u * 3.3) * (1 - u) * -.9 + 1.3 * Math.sin(u * 9), WY + (2 - WY) * u]; }
  /* where the croissant is: x, y, turn, lift */
  function bun(t) {
    var s = key(t, [[TA, 0], [TW, 1]]), m = 0; if (t > TB) s = 1 - key(t, [[TB, 0], [TE, 1]]);
    [[TW + .25, 1], [TW + .85, 1.15], [TW + 1.4, .9]].forEach(function (b) { var d = t - b[0]; if (d > -.28 && d < .3) m += b[1] * (d < 0 ? -.9 * Math.sin((d + .28) / .28 * Math.PI) : 1 * Math.exp(-d * 9) * .35); });
    var P = road(1 - s), w = Math.sin(s * Math.PI), go = s > .001 && s < .999 ? 1 : 0, l = sm(TA - .55, TA - .1, t) * (1 - sm(TE, TE + .2, t));
    var end = [HX, WY - 8.1], k = sm(.86, 1, s), k0 = sm(.12, 0, s), x = P[0] * (1 - k) + end[0] * k, y = P[1] * (1 - k) + end[1] * k; y = Math.min(y, end[1]); x = x * (1 - k0); y = y * (1 - k0);
    var a = .42 * (1 - sm(0, .3, s)) - .10 * w + (go || l > 0 ? (.030 * Math.sin(t * 9) + .022 * Math.sin(t * 14.3)) * l : 0);
    return [x + .10 * Math.sin(t * 11) * l * go, y + m, a, l * (.32 + .07 * Math.sin(t * 13) * go)];
  }
  function outline(an) { /* half size of the croissant in the direction an */ var c = Math.cos(an) / 3.5, s = Math.sin(an) / 7.0; return 1 / Math.sqrt(c * c + s * s); }
  function place(i, t) {
    var r1 = rn(i, 1), r2 = rn(i, 2), r3 = rn(i, 3), r4 = rn(i, 4), B, x, y, z = 0, face = null;
    if (i === 0) { /* the first one */
      if (t < 2.7) { var q = Math.min(1, t / 2.7), e = q; return [8.6 - 5.2 * e + 1.1 * Math.sin(e * 7), 21.5 - 16.6 * e, 0, null]; }
    }
    var carrier = i < 40, rider = i >= 40 && i < 44, v = 17 + 7 * r2, ts = i === 0 ? -9 : -.1 + 5.4 * Math.pow(r1, .8), L = 74, u = (t - ts) * v / L, ta = ts + L / v;
    var lane = (r3 - .5) * 4.6 + .5 * Math.sin(t * 2.1 + r4 * 40), out = TL + (i === 0 ? 1.5 : r4 * .75), sl;
    function slot() {
      B = bun(carrier || rider ? t : t - .35 * r4 * (t > TB ? .4 : 1)); var c = Math.cos(B[2]), s = Math.sin(B[2]), lx, ly;
      if (rider) { lx = [.2, -.9, .5, -.4][i - 40]; ly = [4.3, 1.4, -1.8, -4.4][i - 40] + .25 * Math.sin(t * 1.3 + i); z = (4.5 - Math.abs(ly) * .16) * sm(ta + .8, ta + 1.6, t) + .1; face = B[2] + .5 * Math.sin(t * .9 + i * 2); }
      else if (carrier) { var a = (i + .5 * r3) / 40 * 6.2832, R = outline(a) * (.97 + .16 * r4); lx = Math.cos(a) * R; ly = Math.sin(a) * R; var inn = Math.atan2(-Math.sin(a), -Math.cos(a)) - Math.PI / 2, go = sm(TA - .4, TA + .3, t), dir = t > TB - .2 ? Math.PI : 0, df = Math.atan2(Math.sin(dir - inn), Math.cos(dir - inn)); face = B[2] + inn + df * go * .72 + .10 * Math.sin(t * 5 + i); }
      else { var a2 = r3 * 6.2832 + .22 * Math.sin(t * .8 + r1 * 20) + .12 * Math.sin(t * 2.3 + r4 * 30), k = 1.35 + 1.55 * Math.pow(r2, 1.3) + .16 * Math.sin(t * 1.1 + r1 * 50); R = outline(a2) * k; if (R > 15) R = 15 + (R - 15) * .3; lx = Math.cos(a2) * R * 1.15; ly = Math.sin(a2) * R * (Math.sin(a2) > 0 ? .95 : 1.25); }
      var X = B[0] + c * lx - s * ly, Y = B[1] + s * lx + c * ly; if (Y > WY - 1.2 && !carrier) Y = WY - 1.2 - (Y - WY + 1.2) * .5; return [X, Y];
    }
    if (u < 0) return [HX, WY + 5, 0, null];
    if (t > out) { var uo = 1 - (t - out) * 46 / L; if (uo < -.06) return [HX, WY + 5, 0, null]; var p = road(Math.max(0, uo)); if (uo < 0) p[1] = WY - uo * 74; sl = slot(); var b = sm(0, .55, t - out); return [sl[0] + (p[0] + lane * Math.min(1, uo * 6) - sl[0]) * b, sl[1] + (p[1] - sl[1]) * b, z * (1 - b), b > .1 ? null : face]; }
    if (t > ta + 1) { sl = slot(); return [sl[0], sl[1], z, face]; }
    var P = road(Math.min(1, u)), ln = lane * Math.min(1, u * 7); x = P[0] + ln; y = P[1]; if (t > ta - .25) { var bb = sm(ta - .25, ta + 1, t); sl = slot(); x += (sl[0] - x) * bb; y += (sl[1] - y) * bb; if (bb < .8) face = null; } return [x, y, z, face];
  }
  var buf = new Float32Array(N * 8);
  function swarm(t) { /* every ant: where, which way it looks, which step of the walk */
    for (var i = 0; i < N; i++) {
      var p = place(i, t), q = place(i, t - .035), dx = p[0] - q[0], dy = p[1] - q[1], sp = Math.sqrt(dx * dx + dy * dy) / .035, a = p[3]; if (a === null) a = Math.atan2(dy, dx) - Math.PI / 2;
      var busy = i < 40 && t > TA - .6 && t < TE + .1, f = (sp > .7 || busy) ? t * (i === 0 && t < 2.8 ? 2.6 : 4.4) + rn(i, 7) : rn(i, 7), s = i === 0 ? 1.25 : .92 + .26 * rn(i, 5), k = i * 8;
      buf[k] = p[0]; buf[k + 1] = p[1]; buf[k + 2] = a; buf[k + 3] = 2.75 * s; buf[k + 4] = p[2] + .12; buf[k + 5] = Math.floor((f - Math.floor(f)) * 16); buf[k + 6] = 0; buf[k + 7] = 0;
    }
    return buf;
  }
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: true, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    function prog(vs, fs) { var P = g.createProgram();[[vs, 35633], [fs, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.bindAttribLocation(P, 0, "a"); g.bindAttribLocation(P, 1, "i0"); g.bindAttribLocation(P, 2, "i1"); g.linkProgram(P); var U = {}, n = g.getProgramParameter(P, 35718); for (var i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); } return { P: P, U: U }; }
    var A = prog(VS, BG), B = prog(VS, BR), Z = prog(AV, AF), w = 1, h = 1, low = 1, tex = {};
    var b0 = g.createBuffer(), b1 = g.createBuffer(); g.bindBuffer(34962, b0); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, 5126, false, 0, 0);
    g.bindBuffer(34962, b1); g.bufferData(34962, buf.byteLength, 35048);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al, rep) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.pixelStorei(37441, false); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, rep ? 33648 : 33071); g.texParameteri(3553, 10243, rep ? 33648 : 33071); }
    var T = ["stone", "plate", "coffee", "bread", "high", "ants"], AL = { plate: 1, coffee: 1, bread: 1, ants: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function set(p, s, kx, ky) { g.useProgram(p.P); var U = p.U; g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); if (U.bp) g.uniform4f(U.bp, s.b[0], s.b[1], s.b[2], 0);["T", "day", "mug", "ph"].forEach(function (n) { if (U[n]) g.uniform1f(U[n], s[n]); }); if (U.lf) g.uniform1f(U.lf, s.b[3]); if (U.hx) g.uniform1f(U.hx, HX); if (U.wy) g.uniform1f(U.wy, WY); if (U.px) g.uniform1f(U.px, o.canvas.height / (2 * ky)); }
    function herd(s, kx, ky, from, n) { set(Z, s, kx, ky); g.bindBuffer(34962, b1);[1, 2].forEach(function (l) { g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 4, 5126, false, 32, (l - 1) * 16 + from * 32); g.vertexAttribDivisor(l, 1); });
      g.uniform2f(Z.U.so, -.5 - 1.1 * s.day, -.8 + 1.4 * s.day); g.enable(3042); [1, 0].forEach(function (m) { g.uniform1f(Z.U.shd, m); if (m) g.blendFunc(770, 771); else g.blendFunc(1, 771); g.drawArraysInstanced(5, 0, 4, n); }); g.disable(3042);[1, 2].forEach(function (l) { g.disableVertexAttribArray(l); g.vertexAttribDivisor(l, 0); }); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      set(A, s, kx, ky); g.drawArrays(5, 0, 4);
      g.bindBuffer(34962, b1); g.bufferSubData(34962, 0, swarm(s.t));
      herd(s, kx, ky, 44, N - 44); herd(s, kx, ky, 0, 40);
      set(B, s, kx, ky); g.enable(3042); g.blendFunc(1, 771); g.drawArrays(5, 0, 4); g.disable(3042); herd(s, kx, ky, 40, 4);
    }
    return { start: function () { size(); return Promise.all(T.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f], f === "stone");[A, B, Z].forEach(function (p) { if (p.U[f]) { g.useProgram(p.P); g.uniform1i(p.U[f], i); } }); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function at(t, wd) {
    var B = bun(t), f = sm(TA, TA + 1, t) * (1 - sm(TE - 1.2, TE, t)), one = place(0, Math.min(t, 2.7)), g = 1 - sm(1.8, 3.3, t);
    var X = key(t, [[2.4, 0], [4.3, 5], [5.1, 5], [6.3, 0]]), Y = key(t, [[2.4, 2], [4.3, wd ? 34 : 32], [5.1, wd ? 34 : 32], [6.3, 0]]);
    var tx = X * (1 - f) + B[0] * f, ty = Y * (1 - f) + (B[1] + 3) * f; tx += (one[0] * .8 - tx) * g; ty += (one[1] - 1.5 - ty) * g;
    var d = key(t, wd ? [[0, 25], [2.4, 32], [4.4, 118], [5.1, 118], [6.4, 62], [8, 62], [10.8, 58], [12.8, 54], [15.9, 58]] : [[0, 30], [2.4, 40], [4.4, 100], [5.1, 100], [6.4, 54], [8, 54], [10.8, 50], [12.8, 46], [16, 60]]);
    var ph = key(t, [[0, .25], [2.4, .12], [4.2, wd ? .42 : .10], [5.1, wd ? .42 : .10], [6.3, .18], [8.2, .62], [11, .98], [12.8, 1.02], [15.6, .10]]);
    return { t: t, T: t, day: key(t, [[TB - .3, 0], [TE - .4, 1]]), mug: t > TB + .6 ? 1 : 0, b: B, ph: ph, C: [tx, ty - Math.sin(ph) * d, Math.cos(ph) * d], k: wd ? .33 : .30, ox: wd ? key(t, [[13, -.40], [15.8, -.30]]) : 0, oy: wd ? -.02 : -.20 };
  }
  W.SebaAnts = { create: create, at: at, end: 18 };
})(window);
