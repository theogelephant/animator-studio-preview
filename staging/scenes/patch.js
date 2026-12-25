/* scenes/patch.js: a calendar from March 2019 that nobody took down. It falls, and there is the hole, with the ball still in it. Mesh, plaster, sanding, a flat wall, and the cats go back up.
   The wall, the pink inside of the wall, the ball, the cats and the hand are real photos. The hole and the plaster are worked out here, in centimetres.
   SebaPatch.create({canvas, base}).start() then draw(SebaPatch.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,C,H,M;uniform float px,T,mesh,sand,yr,hole;uniform sampler2D cal_,new_,wall_,fluff_,ball_,hand_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.)*.25+ns(p*4.1+3.)*.14+ns(p*8.3+1.)*.11;}
  float mr(float x){return 1.-abs(1.-mod(x,2.));}
  /* the broken edge: straight breaks with crumbs */
  float edge(vec2 p){vec2 q=(p-vec2(.4,1.5))/vec2(1.12,1.);float a=atan(q.y,q.x),r=length(q);float k=a/6.28318*11.;float i=floor(k),f=fract(k);float r0=h1(vec2(mod(i,11.),3.)),r1=h1(vec2(mod(i+1.,11.),3.));float R=mix(r0,r1,f)*5.2+6.6;R+=(ns(p*1.3)-.5)*1.5+(ns(p*4.)-.5)*.28;return r-R;}
  float crack(vec2 p,vec2 a,vec2 b){vec2 d=b-a;float h=clamp(dot(p-a,d)/dot(d,d),0.,1.);p+=(vec2(ns(p*1.3),ns(p*1.3+9.))-.5)*1.5+(vec2(ns(p*5.),ns(p*5.+9.))-.5)*.4;return length(p-a-d*h)-.10*(1.-h);}
  float rr(vec2 p,vec2 b){vec2 q=abs(p)-b;return min(max(q.x,q.y),0.)+length(max(q,0.));}
  /* how much plaster is on here: three passes, top to bottom */
  float mud(vec2 p,out float rl){float m=0.;rl=0.;for(int i=0;i<3;i++){float f=i==0?M.x:i==1?M.y:M.z;float yc=-9.5+float(i)*11.;float dy=abs(p.y-yc-(ns(vec2(p.x*.12,float(i)*7.))-.5)*1.6)-6.6-(ns(vec2(p.x*.5,float(i)*3.))-.5)*.9;float x0=-17.+ns(vec2(p.y*.7,float(i)))*3.;float on=smoothstep(.12,-.12,dy)*smoothstep(x0,x0+.5,p.x)*smoothstep(f+.3,f-.3,p.x+(ns(vec2(p.y*1.5,2.))-.5)*1.2);m=max(m,on);rl+=on*(exp(-dy*dy*3.)*.7);}return m;}
  void main(){vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;float e=px;vec3 L=normalize(vec3(-.62,-.50,.60));
    /* window light on the wall, moving slowly */
    vec2 w=p+vec2(T*.10,T*.05);float u=w.x+w.y*.36,q=w.y-w.x*.34;float pane=smoothstep(-31.,-24.,u)*(1.-smoothstep(28.,36.,u))*(1.-.75*smoothstep(1.6,.4,abs(u-1.5)))*smoothstep(-52.,-44.,q)*(1.-smoothstep(40.,52.,q))*(1.-.7*smoothstep(1.7,.4,abs(q+6.)));pane*=.80+.20*fb(w*.06+vec2(T*.12,0.));
    vec3 key=vec3(1.28,1.10,.86)*pane,am=vec3(.40,.42,.46);
    float tx=texture(wall_,vec2(mr(p.x/26.),mr(p.y/26.))).r-.5;float tx2=texture(wall_,vec2(mr(p.x/26.+.012),mr(p.y/26.+.010))).r-.5;
    vec3 al=vec3(.80,.785,.745);float ins=1.-smoothstep(-.4,.5,rr(p-vec2(0.,22.-24.),vec2(15.,22.)));float old=1.-sand;
    al=mix(al,mix(vec3(.72,.665,.56),vec3(.80,.785,.74),ins),old);al*=1.-old*.10*fb(p*.07+3.);
    float rl;float md=mud(p,rl);float wet=md*(1.-sand);float bump=(tx-tx2)*1.1*(1.-.8*md);
    vec2 g=vec2(0.);{float s=ns(vec2(p.x*.35,p.y*5.))*.5+ns(vec2(p.x*.6,p.y*13.))*.25,s2=ns(vec2(p.x*.35,(p.y+.06)*5.))*.5+ns(vec2(p.x*.6,(p.y+.06)*13.))*.25;float r2;mud(p+vec2(0.,.10),r2);g.y=((s-s2)*1.7+(rl-r2)*1.5)*wet;float m2x,mx=mud(p+vec2(.10,0.),m2x);g.x=(md-mx)*1.6*(1.-sand*.9);}
    vec3 N=normalize(vec3(g.x,g.y,1.));float df=max(dot(N,L),0.)/L.z;al=mix(al,mix(vec3(.86,.865,.87),vec3(.80,.785,.745),sand),md*(1.-sand*.98));
    vec3 c=al*(am+key*df)*(1.+bump*.55);
    /* the hole */
    if(hole>.5){float d=edge(p);float cv=md;float vis=1.-cv;
      vec3 h=c;
      float ck=min(crack(p,vec2(7.,-4.),vec2(13.6,-13.)),min(crack(p,vec2(-8.,4.),vec2(-14.3,9.)),crack(p,vec2(3.,9.),vec2(6.,17.))));h*=mix(1.,.30,smoothstep(e,-e,ck)*.9);
      /* torn paper and bare plaster around */
      float t=ns(p*.8+4.)*1.7*ns(p*.33+1.)*1.5+ns(p*3.)*.22;float pa=smoothstep(t+.05,t-.05,d);vec3 gy=vec3(.60,.53,.44)*(.80+.40*fb(p*vec2(3.,9.)));h=mix(h,gy*(am+key*.95),pa);h*=1.-.35*smoothstep(.12,.0,abs(d-t))*step(0.,d);
      if(d<0.1){float th=1.7+.7*ns(p*1.3);vec2 dp=vec2(.95,1.10);float din=edge(p+dp*.55*(-1.));
        /* inside the wall */
        vec2 fu=vec2(p.x+17.,p.y+18.)/vec2(33.,38.);vec3 fl=texture(fluff_,fu).rgb;fl*=fl;float sh=smoothstep(-.4,3.2,-edge(p+L.xy*3.6*vec2(1.,1.)));vec3 li=am*.34+key*.80*sh;vec3 k=fl*li*1.15;
        /* the ball, still there */
        vec2 bp=p-vec2(1.6,5.1);float sb=length(bp-vec2(1.5,1.6));k*=1.-.72*smoothstep(4.8,2.4,sb);float R=3.7;vec2 bu=bp/(2.*R*1.02)+.5;if(length(bp)<R*1.02){vec4 b=texture(ball_,bu);float z=sqrt(max(0.,1.-dot(bp,bp)/(R*R)));vec3 bn=vec3(bp/R,z);float bd=max(dot(bn,normalize(vec3(-.5,-.55,.67))),0.);vec3 bc=b.rgb*b.rgb*(am*.55+key*(.25+.85*sh)*bd*1.15);k=mix(k,bc,b.a);}
        /* the thickness of the board, seen on the lower right */
        float s=smoothstep(.0,-.10,d);float bw=smoothstep(-.02,.06,edge(p+vec2(.55,.70)*th));vec3 bo=vec3(.80,.78,.74)*(.70+.5*ns(p*7.)*ns(p*2.6+3.)*1.6);k=mix(k,bo*(am*.9+key*1.05),bw*.97);k*=1.-.35*smoothstep(.10,.0,abs(edge(p+vec2(.55,.70)*th)));h=mix(h,k,s);}
      /* mesh over it */
      if(mesh>0.){vec2 mp=p-vec2(.4,1.5);float mk=1.-smoothstep(-.05,.05,rr(mp,vec2(13.2,12.6)));vec2 gq=abs(fract(mp/.62)-.5);float ln=max(smoothstep(.34,.44,gq.x),smoothstep(.34,.44,gq.y));float far=smoothstep(.10,.30,e/.62);ln=mix(ln,.42,far);vec3 mc=vec3(.90,.90,.88)*(am+key);h=mix(h,h*.80,mk*mesh);h=mix(h,mc,mk*ln*mesh*.92);}
      c=mix(h,c,cv);}
    /* the nail */
    vec2 np=p-vec2(0.,-24.6);float nd=length(np);float ns1=length(np-vec2(.8,.7));c*=1.-.35*smoothstep(.8,.1,ns1);c=mix(c,vec3(.34,.33,.32)*(am+key)*(.7+1.3*max(0.,dot(normalize(vec3(np,.25)),L))),smoothstep(.36+e,.36-e,nd));
    /* the calendar hangs from it: C = angle, x, y, lift */
    {float ca=cos(C.x),sa=sin(C.x);vec2 o=p-vec2(C.y,C.z-24.6);vec2 l=vec2(ca*o.x+sa*o.y,-sa*o.x+ca*o.y);vec2 lc=l-vec2(0.,22.4);float curl=smoothstep(26.,44.,l.y);
      vec2 so=vec2(.9,1.1)*(.6+curl*1.5+C.w*2.2);vec2 os=o-so;vec2 ls=vec2(ca*os.x+sa*os.y,-sa*os.x+ca*os.y)-vec2(0.,22.4);float sf=.7+C.w*2.+curl;c*=1.-.55*smoothstep(sf,-sf,rr(ls,vec2(15.,22.)))*(.4+.6*pane);
      float d=rr(lc,vec2(15.,22.));if(d<e){vec2 u=vec2(lc.x/30.+.5,lc.y/44.+.5);vec3 k=mix(texture(cal_,u).rgb,texture(new_,u).rgb,yr);k*=k;k=mix(k*vec3(.95,.88,.74),k,yr);float bend=1.+.16*sin(l.y*.10+l.x*.07+C.w*3.)*(.35+C.w)-.16*curl+.10*smoothstep(43.,44.4,l.y);k*=(am*1.05+key*1.02)*bend;k*=1.-.4*smoothstep(-.35,0.,d)*step(20.,lc.y)*.4;c=mix(c,k,smoothstep(e,-e,d));}}
    /* the hand: H = x, y of the tool, angle, visible */
    if(H.w>0.){float ca=cos(H.z),sa=sin(H.z);for(int i=0;i<2;i++){vec2 o=p-H.xy-(i==0?vec2(1.6,2.):vec2(0.));o=vec2(ca*o.x+sa*o.y,-sa*o.x+ca*o.y);vec2 u=vec2((o.x+47.9)/56.6,(o.y+11.5)/25.);if(u.y>0.&&u.y<1.&&u.x<1.){vec2 uu=vec2(max(u.x,.012),u.y);if(i==0){float a=textureLod(hand_,uu,4.).a;c*=1.-.45*a*(.4+.6*pane);}else{vec4 k=texture(hand_,uu);vec3 kc=k.rgb*k.rgb*(am*1.1+key*.95);c=mix(c,kc,k.a);}}}}
    vec2 z=v-.5;c*=1.-.55*dot(z,z);c=c*1.04/(1.+c*.20);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.20);O=vec4(c+(h1(v*913.+T)-.5)*.008,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["cal", "new", "wall", "fluff", "ball", "hand"], RP = {}, AL = { ball: 1, hand: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; g.uniform4f(U.F, s.x - kw * s.ax, s.y - kh * s.ay, kw, kh); g.uniform1f(U.px, kw / o.canvas.width); g.uniform4f(U.C, s.C[0], s.C[1], s.C[2], s.C[3]); g.uniform4f(U.H, s.H[0], s.H[1], s.H[2], s.H[3]); g.uniform4f(U.M, s.M[0], s.M[1], s.M[2], s.M[3]);
      ["T", "mesh", "sand", "yr", "hole"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function at(t, wd) {
    /* the calendar: one side lets go, it swings, then it falls */
    var ft = t - 5.55, C = [.006 * Math.sin(t * 1.1), 0, 0, 0];
    if (t > 4.7 && t < 5.55) { var s = t - 4.7; C = [-.30 * (1 - Math.exp(-s * 5) * Math.cos(s * 9)), 0, .5 * sm(s / .2), .15]; }
    if (ft >= 0) C = [-.30 - ft * 1.1, -3 * ft, .5 + 150 * ft * ft, .3 + ft];
    var back = t - 13.9; if (back > 0) { var b = sm(back / 1.0); C = [osc(back, .85, .05, 7, 2.2), 0, -70 * (1 - b) * (1 - b), .8 * (1 - b)]; }
    /* plaster: three passes; then sanding */
    var P = [[8.95, -9.5], [9.6, 1.5], [10.25, 12.5]], M = P.map(function (x) { return -20 + 40 * sm((t - x[0]) / .58); }), H = [0, 0, 0, 0];
    if (t > 8.55 && t < 11.0) { var i = t < 9.55 ? 0 : t < 10.2 ? 1 : 2, x = -20 + 40 * sm((t - P[i][0]) / .58), nx = P[Math.min(2, i + 1)], r = sm((t - P[i][0] - .5) / .22), y = P[i][1] + (i < 2 ? (nx[1] - P[i][1]) * r : 0); if (i < 2) x = x - 38 * r * (r < 1 ? 1 : 1); H = [x, y, .03 * Math.sin(t * 3), 1]; if (t < 8.95) H[0] = -20 - 44 * (1 - sm((t - 8.55) / .4)); if (t > 10.78) H[0] = 20 + 90 * lin(t, 10.78, 11); }
    if (t > 11.2 && t < 12.9) { var k = t - 11.2, o2 = sm(k / .4) * (1 - sm((k - 1.3) / .4)); H = [-60 + 60 * o2 + 11 * Math.sin(k * 11) * o2, 1.5 + 11 * Math.sin(k * 3.6 - 1.4), .08 * Math.sin(k * 5), 1]; }
    var sand = sm((t - 11.5) / 1.5), K = wd ? { w: [[0, 104], [3.4, 96], [5.6, 92], [7.6, 60], [8.4, 58], [9.2, 84], [13, 84], [17, 92]], y: [[0, -3], [5.6, -2], [7.6, 2], [8.4, 2], [9.2, 0], [17, -2]] }
      : { w: [[0, 47], [3.4, 43], [5.6, 41], [7.6, 25], [8.4, 24], [9.2, 38], [13, 38], [17, 44]], y: [[0, 0], [5.6, 0], [7.6, 2.4], [8.4, 2.4], [9.2, 1.5], [13, 1.5], [17, 0]] };
    return { t: t, T: t, C: C, H: H, M: M, mesh: sm((t - 8.35) / .22), sand: sand, yr: t > 13.4 ? 1 : 0, hole: sand > .98 ? 0 : 1, w: key(t, K.w), x: 0, y: key(t, K.y), ax: wd ? .69 : .5, ay: wd ? .5 : .40 };
  }
  W.SebaPatch = { create: create, at: at, end: 17.4 };
})(window);
