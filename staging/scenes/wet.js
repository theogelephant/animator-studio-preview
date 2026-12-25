/* scenes/wet.js: fresh concrete, and nobody was supposed to touch it. A dog walks over it, then a small bike. The worker smooths it all again. Then a small hand, the year and one paw, and those stay.
   The concrete, the boards, the grass and the hand with the float are real photos, and the handprint is a real hand. The path is worked out in metres: how deep every print is, the low sun, the wet shine.
   SebaWet.create({canvas, base}).start() then draw(SebaWet.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec3 C;uniform vec2 th,k,o;uniform vec4 fl;uniform float px,T,paws,bike,hand,year,paw2,sun;uniform sampler2D conc_,wood_,grass_,float_,marks_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*9.)*.08;}
  vec2 mr(vec2 p){return 1.-abs(1.-mod(p,2.));}
  const float HW=.78;
  float el(vec2 p,vec2 c,vec2 r,float a){p-=c;float s=sin(a),q=cos(a);p=mat2(q,s,-s,q)*p;float l=length(p/r);return (l-1.)*min(r.x,r.y);}
  float sm2(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
  /* one paw, about nine centimetres, toes to +y */
  float paw(vec2 p){if(dot(p,p)>.0121)return 0.;p*=.95;p.x=abs(p.x);float d=sm2(el(p,vec2(0.,-.012),vec2(.018,.015),0.),el(p,vec2(.015,-.022),vec2(.013,.012),.5),.010);float t=min(el(p,vec2(.012,.026),vec2(.0098,.0145),-.05),el(p,vec2(.032,.007),vec2(.0092,.0140),-.42));float c=min(el(p,vec2(.013,.046),vec2(.0022,.0050),-.05),el(p,vec2(.040,.024),vec2(.0022,.0046),-.45));
    d=min(d,t);float hh=-.0125*smoothstep(.0035,-.0060,d)-.007*smoothstep(.002,-.002,c);return hh+.0021*exp(-pow((d-.0068)/.0055,2.));}
  float smoothed(vec2 p,out float fresh){fresh=0.;if(fl.w<=0.)return 0.;float m=0.;for(int j=0;j<4;j++){float t=fl.w-float(j);if(t<=0.)break;t=min(t,1.);float x=-.585+.39*float(j);float up=mod(float(j),2.);float y=up<.5?mix(3.3,-.5,t):mix(-.5,3.3,t);float w=ns(vec2(p.y*7.,float(j)*5.))*.016;float a=1.-smoothstep(.205,.217,abs(p.x-x)+w);float b=up<.5?smoothstep(y-.004,y+.004,p.y):1.-smoothstep(y-.004,y+.004,p.y);float q=a*b;m=max(m,q);if(q>.5)fresh=max(fresh,exp(-abs(p.y-y)*1.1)*(1.-step(1.,t)*.0));}return m;}
  float marks(vec2 p){float hh=0.;
    /* Pancho goes across, left and right */
    if(paws>0.){vec2 a=vec2(-.62,.12),d=normalize(vec2(.62,1.)),n=vec2(d.y,-d.x);vec2 q=p-a;float s=dot(q,d),x=dot(q,n)-.05*sin(s*2.4);float st=.17,i0=floor(s/st);
      for(float i=i0-1.;i<=i0+1.5;i+=1.){if(i<0.||i>15.)continue;float g=clamp(paws-i,0.,1.);if(g<=0.)continue;float sd=mod(i,2.)<.5?1.:-1.;vec2 c=vec2(x-sd*.062,s-(i+.5)*st);float r=(h1(vec2(i,3.))-.5)*.5+sd*.12;float cr=cos(r),sr=sin(r);hh+=paw(mat2(cr,sr,-sr,cr)*c)*g*(.8+.4*h1(vec2(i,8.)));}}
    /* the bike, two wheels, not very straight */
    if(bike>0.){float yf=mix(3.4,-.6,bike);for(int i=0;i<2;i++){float o2=float(i);float yy=p.y+o2*.5;float xc=-.04+.17*sin(p.y*2.3+.6+o2*.22)+.05*sin(p.y*5.1+o2*.3)*(1.+.3*o2);float sl=.17*2.3*cos(p.y*2.3+.6)+.05*5.1*cos(p.y*5.1);float d=(p.x-xc)/sqrt(1.+sl*sl);if(abs(d)>.06)continue;float on=smoothstep(-.01,.03,p.y-yf-o2*.62);float e=abs(d)-.0165;float tr=abs(fract(p.y*42.+abs(d)*26.)-.5);
        hh+=on*(-.0125*smoothstep(.004,-.005,e)+.0044*smoothstep(.10,.22,tr)*smoothstep(-.001,-.006,e)*smoothstep(.0015,.004,abs(d))+.0024*exp(-pow((e-.0080)/.0060,2.)));}}
    float fr;hh*=1.-smoothed(p,fr);
    /* the ones that stay */
    if(hand>0.){vec2 q=(p-vec2(-.03,1.02));float r=.16,cr=cos(r),sr=sin(r);q=mat2(cr,sr,-sr,cr)*q;vec2 u=q/.185+.5;u.y=1.-u.y;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 m=textureLod(marks_,u,.5);float d=-(m.r-.498)*.24*.185;hh+=hand*(-.0118*smoothstep(.0016,-.0075,d)-.0018*(m.g-.5)*2.*smoothstep(.0,-.004,d)+.0018*exp(-pow((d-.0060)/.0050,2.)));}}
    if(year>0.){vec2 q=(p-vec2(.145,.875));q=mat2(.995,.09,-.09,.995)*q;vec2 u=q/.20+.5;u.y=1.-u.y;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float d=-(textureLod(marks_,u,.5).b-.498)*.12*.20;float on=smoothstep(.0,.03,year-u.x);hh+=on*(-.0066*smoothstep(.0008,-.0034,d)+.0013*exp(-pow((d-.0034)/.0030,2.)));}}
    if(paw2>0.){vec2 q=p-vec2(.150,1.055);float r=-.30,cr=cos(r),sr=sin(r);hh+=paw(mat2(cr,sr,-sr,cr)*q)*paw2*1.15;}
    return hh;}
  float base(vec2 p){return (fb(p*vec2(5.,2.4))-.5)*.0042+(ns(p*vec2(90.,16.))-.5)*.00030+(ns(p*260.)-.5)*.00016;}
  float H(vec2 p){return marks(p)+base(p);}
  /* palm leaves over the path, moving a little */
  float leaf(vec2 p){float s=1.;for(int i=0;i<2;i++){float f=float(i);vec2 c=vec2(1.55-f*.35,2.5-f*1.35);float an=2.75+f*.5+.035*sin(T*.7+f*2.);vec2 q=p-c;float ca=cos(an),sa=sin(an);q=mat2(ca,-sa,sa,ca)*q;q.y+=q.x*q.x*.16;if(q.x<0.||q.x>1.9)continue;float w=.50*sin(clamp(q.x/1.9,0.,1.)*2.6+.35);float a=abs(q.y);float fq=q.x*15.-a*9.+.25*sin(T*1.1+q.x*4.);float bl=smoothstep(.16,.42,abs(fract(fq)-.5)*(1.15-a/max(w,.01)*.6));float in_=1.-smoothstep(w*.8,w,a);s=min(s,1.-in_*bl);s=min(s,smoothstep(.006,.022,a));}return s;}
  void main(){vec2 r=(v*2.-1.)*k-o*k;vec3 f=vec3(0.,th.x,-th.y),up=vec3(0.,th.y,th.x);vec3 R=f+vec3(r.x,0.,0.)+up*r.y;float t=C.z/max(-R.z,.05);vec3 P=C+R*t;vec2 p=P.xy;vec3 V=-normalize(R);float e1=t/px;
    vec3 L=normalize(mix(vec3(.62,.42,.62),vec3(.80,.34,.36),sun));vec3 sunc=mix(vec3(1.08,1.02,.92),vec3(1.25,1.00,.76),sun),amb=mix(vec3(.50,.56,.64),vec3(.42,.48,.58),sun);
    float sh=mix(1.,leaf(p),.80);vec3 c;float ax=abs(p.x);
    if(ax<HW){
      float fr;float sm=smoothed(p,fr);float e=max(.0011,e1*.9);float h0=H(p),hx=H(p+vec2(e,0.)),hy=H(p+vec2(0.,e));vec2 gd=vec2(h0-hx,h0-hy)/e;gd/=1.+.55*length(gd);vec3 N=normalize(vec3(gd*.85,1.));
      vec2 ls=L.xy/L.z;float occ=1.;for(int i=1;i<=4;i++){float s=.0032*float(i)*float(i)*.55;float hh=marks(p+ls*s*.62);occ=min(occ,1.-smoothstep(-.0002,.0016,hh-(h0+s)));}
      float cav=clamp(1.+marks(p)*42.,.46,1.05);
      vec3 al=texture(conc_,mr(p*.62+vec2(.3,.1))).rgb;al=mix(al,texture(conc_,mr(p*2.3+.4)).rgb,.35);al=pow(al,vec3(1.25))*vec3(.74,.755,.78);float wetn=fb(p*3.1+2.);al*=.90+.20*wetn;
      float df=max(dot(N,L),0.)/L.z;c=al*(amb*cav+sunc*.62*min(df,1.5)*mix(.16,1.,occ)*sh);
      /* wet: the sky and the sun in it */
      vec3 rf=reflect(-V,normalize(mix(N,vec3(0.,0.,1.),.35)));float fz=pow(1.-clamp(dot(N,V),0.,1.),4.);vec3 sky=mix(vec3(.86,.90,.95),vec3(.42,.60,.86),clamp(rf.z*1.1-.05+.3*(fb(rf.xy*2.6+T*.01)-.5),0.,1.));sky=mix(sky,sky*vec3(1.2,.96,.78),sun);
      float gl=.105+.60*fz;gl*=.45+1.1*smoothstep(.25,.75,wetn);gl*=.25+.75*smoothstep(-.006,.0,marks(p));gl*=1.+.3*fr*(1.-sun);c+=sky*gl*(.55+.45*sh);vec3 hf=normalize(L+V);float sp=max(dot(normalize(mix(N,vec3(0.,0.,1.),.1)),hf),0.);c+=sunc*(pow(sp,40.)*.26+pow(sp,260.)*.22*step(-.001,marks(p)))*sh*occ;
      float ed=HW-ax;c*=1.-.35*exp(-ed*38.);
    } else if(ax<HW+.042){
      float x=(ax-HW)/.042;vec3 w=texture(wood_,mr(vec2(p.y*.42+(p.x>0.?.3:0.),.06+x*.16+(p.x>0.?.45:.0)))).rgb;c=w*vec3(.92,.90,.88)*(amb+sunc*.62*sh);c*=.80+.28*smoothstep(0.,.12,x)*(1.-smoothstep(.9,1.,x));float sp=smoothstep(.52,.75,ns(vec2(p.y*30.,x*2.+(p.x>0.?9.:0.)))-x*.35);c=mix(c,vec3(.50,.50,.49)*(amb+sunc*.5*sh),sp*.8);
    } else {vec3 g=texture(grass_,mr(p*vec2(.62,.93)+vec2(.1,.3))).rgb;g=mix(g,texture(grass_,mr(p.yx*.35+.2)).rgb,.25);c=pow(g,vec3(1.05))*vec3(.86,.80,.66)*(amb*.85+sunc*.66*sh);float d=ax-HW-.042;c*=1.-(p.x<0.?.50:.28)*exp(-d*(p.x<0.?12.:26.));c*=.80+.35*fb(p*1.8);}
    /* the hand with the float; its shadow first */
    if(fl.z>0.){for(int i=0;i<2;i++){vec3 Q=C+R*((C.z-.03*float(i))/max(-R.z,.05));vec2 q=(i==0?p+L.xy/L.z*.035:Q.xy)-fl.xy;vec2 dr=normalize(vec2(fl.x*.55,2.2));q=vec2(dot(q,dr),dot(q,vec2(dr.y,-dr.x)));
        /* photo: arm along x, 1500 wide; the float is centred at .918, .455 and .37 of the height */
        vec2 u=vec2(q.x/1.34+.918,.459+q.y/(1.34*665./1500.));if(u.x<0.){float X=u.x*2472.,X0=mod(-X,1500.);X0=X0<750.?X0:1500.-X0;float cy=524.3,h=2472.*665./1500.;float vv=(u.y*h-(cy+(995.-X)*.075))/(346.6-X*.03);u=vec2(X0/2472.,((cy+(995.-X0)*.075)+vv*(262.+(995.-X0)*.085))/h);}if(u.x>1.||u.y<0.||u.y>1.)continue;float ld=log2(max(1.,1500./1.34*e1));if(i==0){float a=textureLod(float_,u,4.).a;c*=1.-.55*a;}else{vec4 s=textureLod(float_,u,ld);vec3 k1=s.rgb*mix(vec3(1.06,1.03,1.),vec3(1.18,1.,.84),sun)*(.72+.42*sh);c=mix(c,k1,s.a);}}}
    c=mix(c,c*c*(3.-2.*c),.30);c*=mix(vec3(1.08),vec3(1.17,1.14,1.09),sun);vec2 z=v-.5;c*=1.-.45*dot(z,z);O=vec4(c,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["conc", "wood", "grass", "float", "marks"], RP = { }, AL = { "float": 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = .40; kx = ky * a; } else { kx = .34; ky = kx / a; }
      g.uniform3f(U.C, s.x, s.y - Math.sin(s.th) * s.d, Math.cos(s.th) * s.d); g.uniform2f(U.th, Math.sin(s.th), Math.cos(s.th)); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox, s.oy); g.uniform1f(U.px, o.canvas.height / (2 * ky));
      g.uniform4f(U.fl, s.fl[0], s.fl[1], s.fl[2], s.fl[3]); ["T", "paws", "bike", "hand", "year", "paw2", "sun"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function at(t, wd) {
    var p = lin(t, 8.0, 10.9) * 4, j = Math.min(3, Math.floor(p)), q = p - j, e = q * q * (3 - 2 * q) * .5 + q * .5, up = j % 2, y = up ? -.5 + 3.8 * e : 3.3 - 3.8 * e, x = -.585 + .39 * j, on = p > 0 && p < 4 ? 1 : 0;
    /* between two columns the hand is out of the picture on one side only at the top, so it slides over */
    if (j < 3 && q > .9) x += .39 * sm((q - .9) / .1) * (up ? 1 : 1);
    var K = wd ? { d: [[0, 3.1], [2.8, 2.9], [4.0, 2.2], [5.8, 2.3], [6.8, 2.9], [10.8, 2.9], [12.0, .84], [17, .74]], x: [[0, -.42], [5.8, -.36], [10.8, -.42], [12.0, -.05], [17, -.04]], y: [[0, 1.15], [2.8, 1.15], [5.8, 1.0], [10.8, 1.2], [12.0, .98], [17, .98]], th: [[0, .72], [10.8, .70], [12, .52], [17, .46]] }
      : { d: [[0, 3.05], [2.8, 2.85], [4.0, 2.3], [5.8, 2.35], [6.8, 2.85], [10.8, 2.8], [12.0, .68], [17, .61]], x: [[0, .0], [5.8, .03], [10.8, 0], [12.0, .062], [17, .066]], y: [[0, 1.1], [2.8, 1.1], [5.8, 1.02], [10.8, 1.1], [12.0, .98], [17, .985]], th: [[0, .74], [10.8, .72], [12, .50], [17, .44]] };
    return { t: t, T: t, fl: [x, y, on, p], paws: Math.max(0, (t - 3.1) * 6.2), bike: t < 5.9 ? 0 : lin(t, 5.9, 7.7), hand: sm(lin(t, 11.7, 12.1)), year: lin(t, 12.7, 13.9) * 1.05, paw2: sm(lin(t, 14.6, 14.75)), sun: key(t, [[0, 0], [8, .15], [12.5, 1]]),
      d: key(t, K.d), x: key(t, K.x), y: key(t, K.y), th: key(t, K.th), ox: wd ? .30 : 0, oy: wd ? 0 : .30 };
  }
  W.SebaWet = { create: create, at: at, end: 16.6 };
})(window);
