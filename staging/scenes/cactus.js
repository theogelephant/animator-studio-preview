/* scenes/cactus.js: a cactus lives in the desert for years with no water. Then it meets you, and you water it. It is not dead, it is dramatic.
   The cactus, its flower and its pot are one real photo in three pieces: the plant bends along a circle, loses its color and gets up again. Shadows, water, wall and light are worked out here.
   SebaCactus.create({canvas, base}).start() then draw(SebaCactus.at(t, wide)). Units: 1 = 1000 pixels of the photo, x from the middle of the pot, y up from the table */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,B,F,S,M;uniform vec2 L;uniform sampler2D plant_,pot_,flower_,desert_,green_,oak_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec4 tx(sampler2D s,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(s,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-1.)/254.,0.,1.));}
  vec2 px(vec2 p){return vec2(p.x*1000.+315.,1010.-p.y*1000.);}
  const vec2 Q0=vec2(.0,.362);const float ST=.335;
  /* where a point of the bent plant was before it bent */
  vec2 un(vec2 q){float k=B.x/.157;if((q.y>ST||(q.x>.038+.9/max(k,.01)&&q.y>ST-.17))&&abs(k)>.01){vec2 w=q-vec2(.038,ST);float R=1./k;vec2 c=w-vec2(R,0.);float r=length(c)*sign(R);float an=atan(w.y*sign(R),-c.x*sign(R));if(an<-.4)an+=6.2832;q=vec2(.038+R-r,ST+an*R);}return q;}
  vec2 sg(vec2 p){vec2 q=p-Q0;q.y/=1.-.13*B.z;q.x/=1.+.16*B.z*smoothstep(.0,.25,q.y)*(1.-smoothstep(.27,.33,q.y));return q;}
  vec4 pt(vec2 q,float l){vec2 u=(px(q+Q0)-vec2(100.,40.))/vec2(500.,620.);return tx(plant_,u,l);}
  float col(vec2 q){return smoothstep(-.018,-.012,q.x)*smoothstep(.094,.088,q.x);}
  vec4 plant(vec2 p,float l){vec2 q=sg(p);q.x+=B.y*.004*sin(q.y*38.+2.)*smoothstep(.15,.4,q.y);vec4 t=pt(q,l);
    if(abs(B.x)>.01){t.a*=1.-col(q)*smoothstep(ST+.002,ST+.006,q.y);vec2 z=un(q);if(z.y>ST&&q.y<.60){vec4 e=pt(z,l);e.a*=col(z)*step(z.y,ST+.17);t=vec4(mix(t.rgb,e.rgb,e.a),max(t.a,e.a));}q=mix(q,z,step(ST,z.y));}
    if(B.y>.001){float g=dot(t.rgb,vec3(.3,.6,.1));float n=fb(q*13.);vec3 d=mix(vec3(.95,.80,.26),vec3(.62,.40,.17),smoothstep(.35,.70,n))*(g*1.6+.012);t.rgb=mix(t.rgb,d,B.y*(.55+.40*smoothstep(.25,.6,n)));}return t;}
  vec4 pot(vec2 p,float l){return tx(pot_,(px(p)-vec2(80.,600.))/vec2(480.,430.),l);}
  vec4 flow(vec2 p,float l){vec2 q=p-F.xy;float s=sin(F.z),c=cos(F.z);q=mat2(c,s,-s,c)*q/max(F.w,.01);vec2 u=vec2(q.x*1000.+73.,118.-q.y*1000.)/vec2(150.,135.);vec4 t=tx(flower_,u,l);t.a*=step(.02,F.w);t.rgb=mix(t.rgb,t.rgb*vec3(.75,.55,.40),B.y*.6);return t;}
  vec4 obj(vec2 p,float l){vec4 a=pot(p,l),b=plant(p,l),f=flow(p,l);vec4 c=a;c=vec4(mix(c.rgb,b.rgb,b.a),max(c.a,b.a));/* the soil is in front of the feet */float so=step(p.y,.362)*a.a;c.rgb=mix(c.rgb,a.rgb,so);return vec4(mix(c.rgb,f.rgb,f.a),max(c.a,f.a));}
  float sil(vec2 p,float l){vec4 a=pot(p,l),b=plant(p,l);return max(max(a.a,b.a),flow(p,l).a);}
  /* a window lights the wall */
  float win(vec2 p){p=vec2(p.x+p.y*.42,p.y);vec2 q=p-vec2(L.y*.55-.10,.62);float s=.035;vec2 e=smoothstep(vec2(.40+s,.56+s),vec2(.40-s,.56-s),abs(q));float b=smoothstep(.010,.050,abs(q.x))*smoothstep(.010,.050,abs(q.y+.02))*smoothstep(.010,.050,abs(q.y-.30))*smoothstep(.010,.050,abs(q.y+.34));return e.x*e.y*b;}
  vec3 back(vec2 s,vec2 p){
    if(M.y>.5){vec3 c=vec3(0.);float j=h1(gl_FragCoord.xy)*6.28,n=0.;vec2 u=vec2(.42,.52)+vec2(p.x-0.,-(p.y-.45))*vec2(.42,.63);u.x=abs(u.x);u.x=1.-abs(1.-u.x);for(int i=0;i<18;i++){float a=float(i)*2.4+j,r=sqrt((float(i)+.5)/18.)*.0065;vec3 k=lin(textureLod(green_,clamp(u+vec2(cos(a),sin(a)*1.5)*r,.003,.997),2.).rgb);float w=1.+3.*dot(k,vec3(.33));c+=k*w;n+=w;}return c/n*1.05;}
    if(M.x>.5){float n=fb(p*7.);vec3 c=vec3(.60,.575,.53)*(.93+.10*n+.03*ns(p*160.));vec2 q=p-vec2(.13,-.05);float sh=0.;for(int i=0;i<7;i++){float a=float(i)*.9;sh+=sil(vec2(q.x,q.y)+vec2(cos(a),sin(a))*.014,3.);}sh/=7.;float w=win(p);c*=vec3(.32,.36,.44)+vec3(1.35,1.12,.80)*w*(1.-.85*sh)*S.z;return c;}
    /* the desert */vec2 u=vec2(.60,.795)+vec2(p.x,-(p.y-C.w))*vec2(.52,1.)*.62;u.x+=.0;float hz=smoothstep(.10,.0,abs(p.y-C.w));u.x+=hz*.0012*sin(p.y*240.+T*5.);vec3 c=lin(textureLod(desert_,clamp(u,.002,.998),1.6).rgb);if(u.y<.0)c*=1.;
    vec3 nt=vec3(dot(c,vec3(.3,.5,.2)))*vec3(.05,.08,.17);vec2 g=p*46.;float st=smoothstep(.09,.0,length(fract(g)-.5-.6*(vec2(h1(floor(g)),h1(floor(g)+3.))-.5)))*step(.80,h1(floor(g)+8.))*step(C.w+.1,p.y);return mix(c*vec3(1.05,1.,.95)*mix(1.,1.15,S.z),nt+st*vec3(.8,.85,1.)*.8,S.w);}
  void main(){vec2 s=vec2((v.x-.5)*A,v.y-.5);vec2 p=C.xy+s/C.z;float l=max(0.,log2(1./(C.z*.30))-1.2);vec3 c;
    float hz=C.w;bool gr=p.y<(M.x+M.y>.5?.125:hz);
    if(!gr)c=back(s,p);
    else{/* the ground: the pot stands at depth 1 */float H=M.x+M.y>.5?.125:hz;float yb=.012;float d=(H-yb)/(H-p.y+1e-4);float D=M.x+M.y>.5?1.5:1.35;vec2 g=vec2(p.x*d,(d-1.)*D);vec3 a;float wt=0.,sp=0.;
      if(M.x+M.y>.5){vec2 uv=vec2(g.y*.55+.3,g.x*.42+.35);a=lin(texture(oak_,uv,-.6).rgb)*vec3(.80,.72,.66);if(g.y>.62){c=back(s,p);gr=false;}
        /* the water that did not fit */vec2 q=g-vec2(.02,-.03);float e=length(q*vec2(1.,.9))+.10*(fb(g*7.)-.5);wt=smoothstep(.0,.02,.52*M.z-e)*step(.01,M.z);sp=smoothstep(.03,.0,abs(.52*M.z-e-.004))*step(.01,M.z);}
      else{float n=fb(g*5.),n2=fb(g*52.),r=ns(g*170.);a=mix(vec3(.46,.165,.080),vec3(.62,.27,.135),n)*(.66+.42*n2+.16*r);for(int i=0;i<2;i++){float q=i==0?17.:41.;vec2 z=g*q+float(i)*5.,id=floor(z);vec2 e=fract(z)-.5-.5*(vec2(h1(id),h1(id+3.))-.5);float ro=.07+.17*h1(id+7.);e.x*=.8+.4*h1(id+4.);float on=step(.80,h1(id+12.))*smoothstep(7.,2.,d);float dd=length(e)*(.8+.5*ns(id*3.+e*9.));a*=1.-.55*on*smoothstep(ro*1.5,ro*.7,length(e-vec2(S.x,S.y)*ro*.7));a=mix(a,mix(vec3(.52,.24,.14),vec3(.58,.33,.21),h1(id+9.))*(.62+.22*clamp(dot(e/ro,-normalize(vec2(S.x,S.y))),-1.,1.)+.30*ns(e*60.+id)),on*smoothstep(ro,ro*.75,dd));}a=mix(a,vec3(.50,.27,.17),smoothstep(3.,14.,d)*.6);}
      if(gr){/* the shadow of the whole thing, laid on the ground */float sh=0.;float n=0.;float hh=g.y/S.y;vec2 q=vec2(g.x-S.x*hh,hh);if(hh>-.02&&hh<1.05){float bl=.004+.030*max(hh,0.);for(int i=0;i<9;i++){float a1=float(i)*2.4+h1(gl_FragCoord.xy)*6.28,r=sqrt((float(i)+.5)/9.)*bl;sh+=sil(q+vec2(cos(a1),sin(a1))*r,2.5);n+=1.;}sh/=n;}
        float co=smoothstep(1.35,.75,length(vec2(g.x/.185,(g.y)/.24)));vec3 su,am;
        if(M.y>.5){su=vec3(.95,.90,.72)*(.55+.5*smoothstep(.35,.65,ns(g*3.+vec2(T*.05,0.))));am=vec3(.34,.40,.34);}else if(M.x>.5){su=vec3(1.35,1.12,.80)*1.1*smoothstep(-.1,.5,g.x+.65-L.y*.3);am=vec3(.34,.37,.44);}else{su=mix(vec3(1.75,1.40,1.05),vec3(.06,.09,.18),S.w);am=mix(vec3(.30,.32,.42),vec3(.03,.045,.09),S.w);}
        c=a*(su*S.z*(1.-sh*.94)+am*(1.-.35*sh))*(1.-.72*co);
        if(wt+sp>.001){vec2 rp=vec2(ns(g*30.+T*.7),ns(g*34.-T*.6))-.5;vec2 mp=vec2(p.x,(yb-p.y)*1.9)+rp*.010;vec4 o=obj(mp,2.5);vec3 rf=mix(back(s,vec2(p.x,H+(H-p.y)*2.2)),o.rgb,o.a);c=mix(c,c*.55+rf*.42,wt);c+=sp*vec3(.5,.47,.4)*.35;}
        if(M.x+M.y<.5)c=mix(c,back(s,vec2(p.x,H+.002)),smoothstep(9.,40.,d));}}
    /* the cactus */
    vec4 o=obj(p,l);if(o.a>.003){vec3 k=o.rgb;float si=clamp(p.x*2.4*sign(-S.x),-1.,1.);vec3 li;if(M.y>.5)li=vec3(1.12,1.10,.98)*(.85+.25*si);else if(M.x>.5)li=mix(vec3(.62,.66,.74),vec3(1.38,1.22,1.00),(.55+.45*si)*S.z);else li=mix(vec3(1.30,1.14,.98)*(.80+.35*si)+vec3(.10,.04,.0),vec3(.10,.14,.27)*(1.+.8*max(si,0.)),S.w);k*=li;
      /* water runs over the edge */if(M.z>.01&&p.y<.36){float y=.352-p.y,wx=p.x+.0022*sin(p.y*17.)+.0008*sin(p.y*61.);float n=ns(vec2(wx*46.,2.)),n1=ns(vec2((wx+.0035)*46.,2.));float len=smoothstep(0.,.03,M.z*.60*(.3+n)-y);float w=smoothstep(.60,.66,n)*len*step(0.,y);float sl=clamp((n1-n)*7.,-1.,1.);float e=ns(vec2(wx*60.,p.y*20.+T*4.));k=mix(k,k*vec3(.66,.56,.52),w);k+=w*vec3(.95,.97,1.)*.42*smoothstep(.35,.85,sl)*smoothstep(.35,.75,e);}
      c=mix(c,k,o.a);}
    /* the water */
    if(B.w>.01){float y=p.y-.375;float cx=-.085+.020*y+.0014*sin(p.y*22.-T*16.)+.001*sin(p.y*61.-T*31.);float w=(.021+.012*y)*(1.+.12*sin(p.y*34.-T*19.));float x=(p.x-cx)/w;float top=step(1.-B.w*3.2,0.)>0.?1.:step(1.9-B.w*5.2,y);if(y>0.&&abs(x)<1.&&top>0.){float nz=sqrt(1.-x*x);vec2 rp=p-vec2(x*.07*(1.-nz*.4),0.);vec4 ob=obj(rp,2.);vec3 b=mix(back(s,rp),ob.rgb,ob.a);float hl=smoothstep(.35,.0,abs(x+.45))+.6*smoothstep(.2,.0,abs(x-.62));float rn=ns(vec2(x*2.,p.y*20.-T*17.));vec3 k=b*(.72+.3*nz)*vec3(.94,1.,1.02)+hl*vec3(.85,.90,.95)*(.35+.75*rn);c=mix(c,k,smoothstep(1.,.86,abs(x)));}
      for(int i=0;i<26;i++){float f=float(i),q=fract(T*1.9+h1(vec2(f,3.))),a=(h1(vec2(f,floor(T*1.9+h1(vec2(f,3.)))+1.))-.5)*2.;vec2 z=vec2(-.085+a*.26*q,.372+(.42+.3*h1(vec2(f,7.)))*q-.95*q*q);float r=.0032+.0045*h1(vec2(f,9.));vec2 e=(p-z)/r;float d=length(e);if(d<1.){c=mix(c,c*.8+vec3(.16)+vec3(.9)*smoothstep(.5,.1,length(e-vec2(-.35,.4))),smoothstep(1.,.75,d)*min(1.,B.w*2.));}}}
    c*=L.x;c+=M.w*vec3(1.,.97,.90);c=c*(1.+c*.08)/(1.+c*.34);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.28);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.014;vec2 y=v-.5;c*=1.-.4*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["plant", "pot", "flower", "desert", "green", "oak"], RP = { oak: 1 }, AL = { plant: 1, pot: 1, flower: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform1f(U.A, a); g.uniform4f(U.C, s.x, s.y, s.z, s.hz); g.uniform4f(U.B, s.bend, s.wilt, s.sag, s.pour); g.uniform4f(U.F, s.fx, s.fy, s.fr, s.fs); g.uniform4f(U.S, s.sx, s.sz, s.sun, s.night); g.uniform4f(U.M, s.home, s.shop, s.wet, s.flash); g.uniform2f(U.L, s.lum, s.day); g.uniform1f(U.T, s.t); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function bump(t, a, b, c, d) { return Math.min(ease(lin(t, a, b)), 1 - ease(lin(t, c, d))); }
  function at(t, wd) {
    var o = { t: t, bend: 0, wilt: 0, sag: 0, pour: 0, home: 0, shop: 0, wet: 0, flash: 0, sun: 1, night: 0, day: 0, hz: .17, sx: .9, sz: .55, lum: ease(lin(t, 0, .9)), fs: 1 }, a;
    if (t < 8.6) { /* years in the desert: the sun goes around and around */
      var k = lin(t, 3.9, 8.1), sp = k * k * (3 - 2 * k) * 3; a = .15 + sp; var f = a - Math.floor(a), d = lin(f, 0, .62); o.night = 1 - bump(f, 0, .08, .54, .62); if (t < 3.9) { o.night = 0; d = lin(f, 0, .62); }
      o.sun = o.night > .98 ? .7 : 1 - .3 * o.night; o.sx = o.night > .5 ? .6 : mx(1.35, -1.35, d); o.sz = o.night > .5 ? -.45 : -.34 - .30 * Math.abs(d - .5); o.flash = Math.pow(lin(t, 8.2, 8.6), 2) * 1.5;
    } else if (t < 17.0) { /* then it met you */
      o.home = 1; o.flash = 1.5 * Math.pow(1 - lin(t, 8.6, 9.2), 2) + 1.5 * Math.pow(lin(t, 16.6, 17.0), 2); o.sx = .8; o.sz = .5; o.day = t < 10.7 ? 0 : t < 12.3 ? .32 : .62; o.day += .012 * (t - 8.6);
      o.pour = Math.max(bump(t, 9.1, 9.45, 10.25, 10.5), bump(t, 10.8, 11.05, 11.95, 12.15), bump(t, 12.4, 12.65, 14.2, 14.5)); o.wet = .30 * ease(lin(t, 9.9, 10.6)) + .30 * ease(lin(t, 11.3, 12.2)) + .40 * ease(lin(t, 12.8, 14.6));
      o.wilt = .12 * ease(lin(t, 10.6, 12)) + .88 * ease(lin(t, 12.4, 15.4)); o.sag = ease(lin(t, 12.4, 15.4)); o.bend = 2.25 * Math.pow(ease(lin(t, 12.2, 15.6)), 1.4) + .03 * Math.sin(Math.max(0, t - 15.5) * 9) * Math.exp(-Math.max(0, t - 15.5) * 2) * (t > 15.5 ? 1 : 0);
    } else { /* it is dramatic */
      o.shop = 1; o.flash = 1.5 * Math.pow(1 - lin(t, 17.0, 17.6), 2); o.sx = -.7; o.sz = .5; o.sun = .8; var u = ease(lin(t, 19.4, 21.6)), w = Math.max(0, t - 21.3); o.bend = 2.25 * (1 - u) - .16 * Math.sin(w * 7) * Math.exp(-w * 2.6) * (w > 0 ? 1 : 0) + .012 * Math.sin(t * 1.1) * u; o.wilt = 1 - ease(lin(t, 19.6, 22)); o.sag = 1 - u; var fo = lin(t, 21.7, 22.4); o.fs = fo <= 0 ? 0 : 1 - Math.exp(-6 * fo) * Math.cos(9 * fo); if (fo >= 1) o.fs = 1;
    }
    /* the flower sits on the tip of the bent plant */
    var K = o.bend / .157, th = o.bend, bx = .038, by = .335 + .157; if (Math.abs(K) > .01) { bx = .038 + (1 - Math.cos(th)) / K; by = .335 + Math.sin(th) / K; } o.fx = bx; o.fy = .362 + by * (1 - .13 * o.sag); o.fr = -th;
    if (o.home && t > 15.1) { var T0 = 15.1, q = at.f || (at.f = (function () { var z = at(15.0999, wd); return [z.fx, z.fy, z.fr]; })()), e = t - T0, fl = .035, y = q[1] - 1.7 * e * e, tt = Math.sqrt(Math.max(0, q[1] - fl) / 1.7); if (e > tt) { var b = e - tt; y = fl + Math.max(0, .42 * b - 1.7 * b * b); } o.fx = mx(q[0], .275, Math.min(1, e / (tt + .25))); o.fy = Math.max(fl, y); o.fr = q[2] - 1.2 * Math.min(e, tt + .25); }
    var g = ease(lin(t, 0, 8.4)), h = ease(lin(t, 8.8, 15)), s = ease(lin(t, 17, 23));
    if (wd) { o.z = t < 8.6 ? mx(.66, .82, g) : t < 17 ? mx(.86, .92, h) : mx(.94, .84, s); o.x = -.36; o.y = t < 8.6 ? mx(.52, .47, g) : t < 17 ? .46 : mx(.42, .47, s); o.x *= .82 / o.z; }
    else { o.z = t < 8.6 ? mx(.50, .62, g) : t < 17 ? mx(.62, .66, h) : mx(.70, .62, s); o.x = .01; o.y = t < 8.6 ? mx(.24, .28, g) : t < 17 ? mx(.27, .25, h) : mx(.24, .28, s); }
    return o;
  }
  G.SebaCactus = { create: create, at: at, end: 24 };
})(window);
