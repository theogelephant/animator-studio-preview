/* scenes/tale.js: a small fish next to a lime. Then somebody tells the story: on Monday it was as big as a dog, on Wednesday as big as the boat, by Sunday it covers the sky. At the end, the photo: the fish, the lime.
   It is always the same fish, one photo, only the size changes. The sea at sunset with the boat, the dock and the lime are photos too; the splashes are worked out here.
   SebaTale.create({canvas, base}).start() then draw(SebaTale.at(t, wide)). Units: the sea photo is 1000 x 1333, the dock is 1500 x 1000, y down */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,F,S1,S2,K;uniform sampler2D fish_,lime_,sea_,dock_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec4 ta(sampler2D s,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(s,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-2.)/252.,0.,1.));}
  /* one fish: middle, angle, length; the tail moves */
  vec2 fuv(vec2 p,vec2 c,float a,float L,float wag){vec2 q=rt(a)*(p-c)/L;float k=smoothstep(-.15,.5,q.x);q.y-=wag*k*k;q.y+=wag*.25*smoothstep(-.1,-.5,q.x);return vec2(q.x+.5,q.y*2.727+.5);}
  float seax(float x){return x<520.?520.-520.*(1.-exp(-(520.-x)/620.)):x>830.?830.+170.*(1.-exp(-(x-830.)/170.)):x;}
  vec3 seat(vec2 p,float l){float y=p.y;float x=seax(p.x);if(y>1150.){float n=y-1150.;y=1150.+175.*(1.-exp(-n/260.));}if(y<6.)y=6.*exp((y-6.)/60.);return lin(textureLod(sea_,vec2(x/1000.,clamp(y/1333.,.002,.996)),l).rgb);}
  vec3 sea(vec2 p,float l,float px){vec2 q=p;if(p.y>812.){float d=(p.y-808.)/300.;q.y+=(ns(vec2(p.x*.05/(d+.2),p.y*.16/(d*.3+.6)-T*1.2))-.5)*7.*min(d,1.6);q.x+=(ns(vec2(p.x*.03,p.y*.2+T))-.5)*5.*min(d,1.5);if(p.y<1126.&&p.y>1015.&&p.x>600.&&p.x<825.)q=p+vec2(0.,1.2*sin(T*1.3));}
    else q.x+=T*1.2;vec3 c=seat(q,l+3.2*smoothstep(1190.,1420.,p.y));
    /* near us: long slow waves */float k=smoothstep(1135.,1230.,p.y);if(k>0.){float D=600./(p.y-808.);vec2 a=vec2((p.x-700.)*D,2600.*D);float s=0.,am=1.;vec2 b=a/vec2(120.,60.);for(int i=0;i<4;i++){float f=float(i);vec2 o=b+vec2(T*.12,-T*(.25+.1*f));s+=am*(ns(o+vec2(0.,.25))-ns(o));b=mat2(1.9,.3,-.3,1.9)*b+5.;am*=.72;}c=mix(c,c*(1.+s*1.5)+vec3(.10,.05,.04)*s,k);c*=mix(1.,.55,smoothstep(1150.,1700.,p.y));}
    return c;}
  vec4 splash(vec2 p,vec4 S,float wl){float base=0.;if(S.y<=0.||S.z<0.)return vec4(0.);float w=S.y;vec2 q=(p-vec2(S.x,wl))/w;float t=S.z;float gone=smoothstep(3.2,1.2,t);vec3 col=vec3(1.,.80,.74);float a=0.;
    float gr=1.-exp(-t*1.7);
    /* white water spreading on the sea */{vec2 e=vec2(q.x,q.y*5.2);float r=length(e)/(.16+.62*gr);float n=fb(e*vec2(22.,15.)/(.5+gr)+vec2(S.x,T*.35))*.65+ns(e*vec2(110.,60.)/(.6+gr)+vec2(T*.5,-T*.3))*.35;float ring=smoothstep(1.15,.75,r)*(.35+.65*smoothstep(.15,.9,r));float th=mix(.34,.64,clamp(t*.42,0.,1.));if(q.y>-.02)a=max(a,smoothstep(th,th+.30,n)*ring*gone*.90);}
    /* the water that jumps up: thin threads from the middle, thicker at the bottom */float up=max(0.,2.0*t-1.75*t*t);float hh=up*.62;if(q.y<.05&&hh>.015){float a0=a;a=0.;base=smoothstep(.045,-.03,q.y+(ns(vec2(q.x*30.+S.x,T*2.))-.5)*.06+q.x*q.x*.5);vec2 e=q-vec2(0.,.16);float ra=length(e)-.16;float an=atan(e.x,-e.y);an*=1.-.55*max(ra,0.);an+=(ns(e*16.+S.x)-.5)*.10;float lobes=.55+.75*fb(vec2(an*5.+S.x,3.))*(.6+.8*ns(vec2(an*17.,S.x)));float H=hh*lobes*smoothstep(1.15,.25,abs(an));float k=ra/max(H,.001);if(k<1.15){float n=ns(vec2(an*38.+S.x,ra*17.-t*8.))*.52+ns(vec2(an*96.,ra*58.-t*24.))*.48;float n2=ns(vec2(an*210.,ra*170.-t*50.));float th=mix(.22,.66,smoothstep(0.,1.1,k))+.25*smoothstep(.7,1.5,t);a=max(a,smoothstep(th,th+.22,n*.66+n2*.34)*smoothstep(1.35,.6,t)*.95);/* mist */a=1.-(1.-a)*(1.-.62*smoothstep(1.15,.0,k)*smoothstep(1.5,.3,t)*(.35+.9*fb(e*11.+vec2(0.,t*3.))));a=max(a0,a*base);}}
    /* drops */for(int i=0;i<46;i++){float f=float(i);float r1=h1(vec2(f,S.x)),r2=h1(vec2(f+9.,S.x)),r3=h1(vec2(f+21.,S.x));vec2 vv=vec2((r1-.5)*1.25,-(.55+1.35*r2));float tt=max(0.,t-.05*r3);vec2 o=vec2((r1-.5)*.25,0.)+vv*tt+vec2(0.,1.75*tt*tt);if(o.y>.02)continue;vec2 vel=normalize(vv+vec2(0.,3.5*tt));vec2 d=q-o;float al=dot(d,vel),ac=dot(d,vec2(-vel.y,vel.x));float R=min(.0022+.0062*r3*r3,(1.6+4.*r3*r3)/w);a=max(a,smoothstep(R,R*.35,length(vec2(al*.45,ac)))*.95);}
    return vec4(col,clamp(a,0.,1.));}
  vec3 day(vec2 p,float px,float sm){/* the dock, the fish, the lime */vec2 u=p/vec2(1500.,1000.);u=1.-abs(1.-mod(u+2.,2.));float l=max(0.,log2(px*1.4));vec3 c=lin(textureLod(dock_,u,l).rgb)*vec3(1.12,1.03,.92)*.92;
    vec2 fc=vec2(700.,470.);float fa=-.10,fl=430.;float wg=K.w;vec2 lc=vec2(872.,642.);float lr=196.;
    /* wet wood */float wet=smoothstep(.34,.60,ns(p*.012+3.)*.35+.75*exp(-dot((p-fc-vec2(10.,20.))/vec2(270.,140.),(p-fc-vec2(10.,20.))/vec2(270.,140.))));c*=mix(vec3(1.),vec3(.52,.50,.50),wet);
    /* shadows: the sun is high on the left */float s1=ta(fish_,fuv(p-vec2(20.,26.),fc,fa,fl,wg),4.6).a;float s2=ta(lime_,(p-vec2(34.,44.)-lc)/lr+.5,5.2).a;float s3=ta(fish_,fuv(p-vec2(5.,7.),fc,fa,fl,wg),2.6).a;c*=1.-.62*max(max(s1,s3),s2);
    float lf=max(0.,log2(px*1200.*1.7/fl));vec4 f=ta(fish_,fuv(p,fc,fa,fl,wg),lf);vec3 k=f.rgb*vec3(1.18,1.12,1.02)*1.10;float sp=smoothstep(.62,.80,ns(p*.09+T*.05))*smoothstep(.22,.5,dot(f.rgb,vec3(.33)));k+=sp*.25;c=mix(c,k,f.a);
    vec2 lu=rt(.5)*(p-lc)/lr+.5;vec4 li=ta(lime_,lu,max(0.,log2(px*600./lr)));vec2 ld=(p-lc)/(lr*.44);float nl=clamp(.62-dot(ld,vec2(.42,.50))*.55,.18,1.3);c=mix(c,li.rgb*1.55*nl,li.a);
    /* drops of water on the wood */for(int i=0;i<2;i++){float g=26.+18.*float(i);vec2 id=floor(p/g),o=(fract(p/g)-.5)*g;float r=h1(id+float(i)*7.);if(r>.86&&f.a<.1&&li.a<.1){float R=3.+5.*h1(id+4.);vec2 e=o-(vec2(h1(id+1.),h1(id+2.))-.5)*10.;float d=length(e);float a=smoothstep(R,R-1.6,d);c=mix(c,c*.62,a);c+=vec3(1.)*smoothstep(R*.34,0.,length(e+R*.36))*.9;c+=c*.7*smoothstep(R,R*.5,length(e-R*.4))*a;}}
    c*=.80+.36*smoothstep(900.,-100.,p.x*.5+p.y*.7);return c;}
  void main(){vec2 s=vec2((v.x-.5)*A,.5-v.y);vec2 p=C.xy+s*C.z;float px=C.z/1000.;vec3 c;
    if(C.w<.5)c=day(p,px,0.);
    else if(C.w<1.5){float wl=S1.w;float l=max(0.,log2(px*2.*.8));c=sea(p,l,px);float bl=dot(seat(vec2(p.x,p.y+1.2*sin(T*1.3)),0.),vec3(.33));float boat=(p.x>605.&&p.x<815.&&p.y>1025.&&p.y<1123.)?smoothstep(.17,.07,bl):0.;vec3 b0=c;
      c*=mix(vec3(1.),vec3(.62,.60,.70),K.z);vec3 b1=c;
      /* fish in the water mirror */float L=F.w;float lf=max(0.,log2(px*2040./max(L,1.)));float wag=.10*sin(T*(L>400.?5.:13.));
      if(p.y>wl&&L>1.){float dd=p.y-wl;vec2 r=vec2(p.x+(ns(vec2(p.x*.03,p.y*.12-T*2.))-.5)*(10.+dd*.10),wl-dd*1.2);vec4 f=ta(fish_,fuv(r,F.xy,F.z,L,wag),lf+2.5);float k=f.a*.42*smoothstep(L*.9,0.,dd)*(.6+.6*ns(vec2(p.x*.02,p.y*.15-T)));c=mix(c,f.rgb*vec3(.5,.34,.32)+vec3(.03,.02,.025),k);}
      if(p.y<wl+4.&&L>1.){vec2 u=fuv(p,F.xy,F.z,L,wag);vec4 f=ta(fish_,u,lf);if(f.a>.002){vec2 n=vec2(0.,-1.)*min(L*.022,7.);float e=ta(fish_,fuv(p+n,F.xy,F.z,L,wag),lf+min(2.,6.-log2(max(L,64.))*.5)).a;float rim=clamp(f.a-e,0.,1.);float br=dot(f.rgb,vec3(.33));vec3 k=f.rgb*vec3(1.02,.74,.68)*(.86-.28*K.z)+vec3(.012,.010,.014);k+=vec3(1.,.62,.48)*rim*(.45+.6*ns(u*vec2(30.,12.)))*mix(1.,.6,smoothstep(300.,900.,L));k+=vec3(1.,.70,.58)*pow(clamp(br*1.25,0.,1.),3.)*.35;/* water still on him */float w=smoothstep(.60,.75,ns(vec2(u.x*260.,u.y*46.)+vec2(0.,-T*4.)));k+=vec3(1.,.8,.74)*w*.05;
          /* far things have air in front */k=mix(k,vec3(.50,.32,.30),.10+.10*step(1.5,S2.w));c=mix(c,k,f.a*smoothstep(3.,-3.,p.y-wl-3.*sin(p.x*.05+T*3.)));}
        /* water that falls from him */if(L>150.){vec2 q=p-F.xy;float n=ns(vec2(p.x*90./L+3.,(p.y)*7./L-T*2.4))*ns(vec2(p.x*260./L,p.y*11./L-T*3.4));float in_=smoothstep(.46,.25,abs(q.x)/L)*smoothstep(0.,.12,q.y/L)*smoothstep(.75,.15,q.y/L);c+=vec3(1.,.76,.68)*smoothstep(.34,.66,n)*in_*.42*smoothstep(.75,.15,abs(F.z))*(1.-f.a);}}
      vec4 z=splash(p,S1,wl);c=mix(c,z.rgb*(.80+.1*z.a),z.a*.92);z=splash(p,vec4(S2.xyz,0.),wl);c=mix(c,z.rgb*(.80+.1*z.a),z.a*.92);
      /* the boat stays in front of the big one */if(S2.w>1.5)c=mix(c,vec3(.012,.018,.020),boat);}
    else{/* the photo, on the same dock */vec2 pc=vec2(735.,525.);vec2 q=rt(.055)*(p-pc);vec2 hb=vec2(330.,330.);vec2 o=abs(q-vec2(0.,26.))-(hb+vec2(30.,56.));float dp=max(o.x,o.y);vec2 u=(p.yx+vec2(300.,900.))/vec2(1000.,667.)*.62;u=1.-abs(1.-mod(u+2.,2.));c=lin(textureLod(dock_,u,max(0.,log2(px*2.2*.62))).rgb)*vec3(.50,.55,.60);vec2 os=abs(q-vec2(0.,26.)-vec2(16.,24.))-(hb+vec2(30.,56.));float ds=length(max(os,0.));c*=1.-.62*smoothstep(46.,0.,ds);
      if(dp<px){vec3 w=vec3(.90,.885,.85)*(.93+.07*ns(p*.4));w*=.96+.05*smoothstep(-400.,400.,q.x-q.y);vec2 oi=abs(q)-hb;float di=max(oi.x,oi.y);if(di<0.){vec3 d=day(q*.93+vec2(745.,528.),px,1.);d=mix(vec3(dot(d,vec3(.33))),d,.92)*1.02+vec3(.018,.014,.010);w=d;w+=.05*smoothstep(-60.,60.,q.x+q.y*.6+120.)*smoothstep(180.,60.,q.x+q.y*.6+120.);}else w*=1.-.25*smoothstep(3.,0.,di);c=mix(c,w,smoothstep(px,-px,dp));}}
    c*=K.x;c=c*(1.+c*.10)/(1.+c*.24)*1.06;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.20);c=mix(c,vec3(1.),K.y);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;vec2 y=v-.5;c*=1.-.32*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["fish", "lime", "sea", "dock"], RP = {}, AL = { fish: 1, lime: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform1f(U.A, a); g.uniform4f(U.C, s.x, s.y, s.z, s.sc); g.uniform4f(U.F, s.fx, s.fy, s.fa, s.fl); g.uniform4f(U.S1, s.ax, s.aw, s.at, s.wl); g.uniform4f(U.S2, s.bx, s.bw, s.bt, s.back); g.uniform4f(U.K, s.lum, s.flash, s.dark, s.flop); g.uniform1f(U.T, s.t); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  /* one jump: from x0 to x1 (to the left), as high as h, in the time a..b */
  function jump(o, t, a, b, x0, x1, h, L, wl) {
    var k = (t - a) / (b - a); if (k > -.02 && k < 1.02) { var y = 4 * k * (1 - k), vy = -h * 4 * (1 - 2 * k), vx = x1 - x0; o.fx = mx(x0, x1, k); o.fy = wl + L * .30 - (h + L * .30) * y; o.fa = Math.atan2(vy, vx); o.fa = o.fa < 0 ? o.fa + Math.PI : o.fa - Math.PI; o.fa *= .86; o.fl = L; }
    o.wl = wl; o.ax = x0 - (x0 - x1) * .03; o.aw = L * 1.5; o.at = (t - a - (b - a) * .03) / Math.sqrt(b - a) * 1.15; o.bx = x1 + (x0 - x1) * .03; o.bw = L * 1.75; o.bt = (t - b + (b - a) * .10) / Math.sqrt(b - a) * 1.15;
  }
  function at(t, wd) {
    var o = { t: t, sc: 0, fx: 0, fy: 0, fa: 0, fl: 0, ax: 0, aw: 0, at: -1, wl: 1130, bx: 0, bw: 0, bt: -1, back: 0, lum: 1, flash: 0, dark: 0, flop: 0 }, q;
    if (t < 4.5) { q = ease(lin(t, 0, 5)); o.x = wd ? mx(470, 490, q) : mx(738, 742, q); o.y = wd ? 545 : mx(690, 680, q); o.z = (wd ? 720 : 1130) * (1 - .06 * q); o.flop = .16 * Math.sin((t - 1.6) * 17) * Math.max(0, 1 - Math.abs(t - 2) / .45); o.lum = ease(lin(t, 0, .7)) * (1 - ease(lin(t, 4.2, 4.5))); return o; }
    if (t < 17.9) { o.sc = 1; o.lum = ease(lin(t, 4.5, 4.9)) * (1 - ease(lin(t, 17.5, 17.9)));
      /* Monday, Wednesday, Sunday */
      if (t < 8.6) jump(o, t, 5.7, 7.1, 925, 835, 96, 78, 1130); else if (t < 12.4) jump(o, t, 9.2, 11.2, 960, 520, 270, 235, 1136); else { jump(o, t, 13.1, 16.9, 1290, 210, 640, 1000, 1010); o.back = 2; }
      var a = ease(lin(t, 8.1, 9.6)), b = ease(lin(t, 12.0, 14.0)); o.z = mx(mx(wd ? 420 : 760, wd ? 640 : 1130, a), wd ? 1150 : 1680, b) * (1 - .02 * Math.sin(t * .4)); o.x = mx(mx(wd ? 600 : 770, wd ? 520 : 735, a), wd ? 420 : 728, b); o.y = mx(mx(wd ? 1080 : 1190, wd ? 1020 : 1150, a), wd ? 770 : 990, b); o.dark = b;
      if (o.bt > 0 && o.back) { q = Math.exp(-o.bt * 2.4) * 7; o.x += Math.sin(t * 39) * q; o.y += Math.cos(t * 33) * q; } return o; }
    o.sc = 2; q = ease(lin(t, 17.9, 22.5)); o.flash = Math.exp(-(t - 17.9) * 3.4); o.z = wd ? mx(560, 1000, q) : mx(720, 1640, q); o.x = wd ? mx(700, 390, q) : 742; o.y = wd ? mx(520, 545, q) : mx(560, 800, q); return o;
  }
  G.SebaTale = { create: create, at: at, end: 24 };
})(window);
