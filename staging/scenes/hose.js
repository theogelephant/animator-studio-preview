/* scenes/hose.js: one house, one driveway, twelve years of dirt. The water takes it off line by line, and under it there are two little hands, a name and a year. Then the whole driveway is clean.
   The house is a real photo from the air, laid back on its own measures (meters): the driveway of the photo is the one the camera goes down to. The hands were pressed from a photo of real ones.
   SebaHose.create({canvas, base}).start() then draw(SebaHose.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D house_,drive_,grain_,dirt_,hands_;
uniform vec3 C,J;uniform vec2 k,o;uniform float S[4],ph,T,px,rest,wet,gold;
const float XL=-.727,XR=5.07,ZN=3.0,ZF=16.85,HC=10.69,F0=2474.,SI=.44373,CO=.89616;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float no(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){return no(q)*.5+no(q*2.1+7.)*.27+no(q*4.3+3.)*.15+no(q*8.7)*.08;}
vec2 uvp(vec3 P){float dy=P.y-HC,zz=-SI*dy+CO*P.z,yy=CO*dy+SI*P.z;return vec2(1855.5+F0*P.x/zz,1042.-F0*yy/zz)/vec2(3711.,2084.);}
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.));}
/* where the water has been: four slow lines close by, then the rest of the driveway */
float been(vec2 p,out float edge){float r=(no(p*vec2(26.,26.))-.5)*.030+(no(p*90.)-.5)*.016,m=-1.;
  for(int i=0;i<4;i++){if(S[i]<=0.)continue;float z=10.80+.262*float(i);bool l=i%2==0;float x0=l?1.7:4.9,x1=l?4.9:1.7;float d=seg(p,vec2(x0,z),vec2(mix(x0,x1,S[i]),z));m=max(m,.150-d+r);}
  if(rest>0.){float n=rest*15.,z=(p.y-3.)/.93,q=floor(z),f=clamp(n-q,0.,1.);float x=(p.x-XL)/(XR-XL);if(mod(q,2.)>.5)x=1.-x;m=max(m,min((f*1.04-x)*3.,1.)*.2+r*1.5-step(f,0.)*2.);}
  edge=m;return smoothstep(-.006,.010,m);}
void main(){vec2 s=(v*2.-1.)*k+o;vec3 F=vec3(0,sin(ph),cos(ph)),U=vec3(0,cos(ph),-sin(ph)),D=F+s.x*vec3(1,0,0)+s.y*U;vec3 P,c;
  float tg=D.y<0.?-C.y/D.y:1e6;P=C+D*tg;bool gr=P.z<17.15&&D.y<0.;if(!gr){tg=(17.15-C.z)/D.z;P=C+D*tg;}
  vec2 u=uvp(P);c=li(textureLod(house_,vec2(clamp(u.x,.001,.999),1.-abs(1.-max(u.y,.001))),max(0.,log2(F0/13./(px/tg)))).rgb);
  if(gr&&P.x>XL&&P.x<XR&&P.z<ZF&&P.z>ZN){vec2 p=P.xz;float ppm=px/tg;   /* pixels in a meter here */
    vec2 dv=vec2((P.x+.9)/6.2,(15.9-P.z)/5.967);float in_=smoothstep(0.,.10,dv.y);dv.y=1.-abs(1.-dv.y);vec3 hi=li(textureLod(drive_,clamp(dv,.001,.999),max(0.,log2(300./ppm))).rgb);
    vec3 a=mix(c,hi,in_);
    float lg=log2(1536./.62/ppm)*1.;vec3 gn=textureLod(grain_,p/.62,max(0.,lg)).rgb-.502;vec3 g2=textureLod(grain_,p.yx/2.3+.3,max(0.,log2(1536./2.3/ppm))).rgb-.502;a*=1.+(gn.g*1.7+g2.g*1.1)*smoothstep(150.,600.,ppm);
    float lum=dot(a,vec3(.33,.56,.11));vec3 cl=mix(vec3(lum),a,.46)*vec3(1.24,1.205,1.12);
    /* the dirt: old rain, tires, leaves */
    float l1=max(0.,log2(1370./1.25/ppm)),l2=max(0.,log2(1370./4.6/ppm));float t1=textureLod(dirt_,p/1.25,l1).g,t2=textureLod(dirt_,p.yx/4.6+.2,l2).g;float big=fbm(p*vec2(.55,.8)+3.);
    float dk=clamp(.60+(.40-t1)*1.15+(.40-t2)*.9+(big-.5)*.9,.12,1.);float tire=exp(-pow((P.x-1.05)/.22,2.))+exp(-pow((P.x-3.05)/.22,2.));dk=clamp(dk+tire*.12+.25*smoothstep(.35,.0,min(P.x-XL,XR-P.x)),0.,1.);
    vec3 di=mix(vec3(lum),a,.35)*mix(vec3(.74,.72,.60),vec3(.20,.205,.165),dk);
    float ed;float cn=been(p,ed);
    /* the hands */
    vec2 hu=(p-vec2(2.75,10.93))/vec2(1.10,.74);hu.y=1.-hu.y;vec3 hm=vec3(.502,.502,0);if(hu.x>0.&&hu.x<1.&&hu.y>0.&&hu.y<1.)hm=textureLod(hands_,hu,max(0.,log2(1862./ppm))).rgb;
    vec2 sl=(hm.rg-.502)*2.;float dp=hm.b;float up=smoothstep(130.,500.,ppm);float rel=1.+(sl.x*-1.05+sl.y*.62)*.80;rel*=1.-.22*dp;
    vec3 wetc=cl*mix(vec3(1.),vec3(.58,.57,.56),wet);c=mix(di*mix(1.,rel,.10*up),wetc*mix(1.,rel,up),cn);
    c=mix(c,di*.9,cn*dp*.35*(1.-smoothstep(.02,.13,ed)));
    /* dirty water running from the fresh line, down to the street */
    float ru=smoothstep(-.34,-.02,ed)*(1.-cn)*step(-.9,ed)*smoothstep(.36,.62,fbm(p*vec2(7.,3.)+vec2(0.,T*.9))+.12);c=mix(c,di*vec3(.62,.58,.50),ru*.75*step(0.,S[0]-.001));
    /* wet shine */
    vec3 vd=normalize(D);float fr=.03+.5*pow(1.-abs(vd.y),5.);float w=wet*cn+ru*.9;vec2 nn=vec2(no(p*34.+T*.8)-.5,no(p*31.-T*.7)-.5)+gn.rg*3.*smoothstep(300.,900.,ppm)+sl*.8*cn*up;vec3 R=reflect(vd,normalize(vec3(nn.x*.16,1.,nn.y*.16)));
    vec3 sky=mix(vec3(.62,.72,.86),vec3(1.,.86,.66),smoothstep(-.2,.7,R.x))*(.55+.45*R.y);float sp=pow(max(0.,dot(R,normalize(vec3(.62,.50,.45)))),60.);c+=w*(fr*sky*.9+sp*vec3(1.,.86,.62)*.55*smoothstep(150.,500.,ppm));
  }
  c*=mix(vec3(1.),vec3(1.10,1.03,.93),gold);
  /* the water itself: a flat fan from the nozzle, white where it hits */
  if(J.z>.01){vec3 Q=vec3(J.x,0.,J.y),N=Q+vec3(.62,.40,-.50);vec3 e;float ti=T;
    if(gr){vec2 d=P.xz-Q.xz;float an=atan(d.y,d.x),r=length(d*vec2(1.,.72));float st=no(vec2(an*13.,r*9.-ti*17.))*no(vec2(an*31.+4.,r*22.-ti*29.));
      float hit=exp(-pow(d.x/.030,2.))*smoothstep(.165,.12,abs(d.y))*(.7+.5*no(vec2(d.y*70.,ti*40.)));float foam=exp(-pow(d.x/.055,2.))*smoothstep(.23,.10,abs(d.y))*(.25+.75*no(d*62.+ti*vec2(9.,-7.)));float sp=exp(-r/.11)*smoothstep(.22,.50,st)*.5*smoothstep(-.10,.10,d.x*-.7+d.y+.10*no(vec2(an*5.,ti*8.)));
      vec2 md=d-vec2(-.05,.07);float mist=exp(-dot(md,md)/.10)*(.10+.62*fbm(d*7.+ti*vec2(-1.6,1.1)));float a=clamp(hit*1.0+foam*.62+sp*.8+mist*.62,0.,1.)*J.z;c=mix(c,vec3(.93,.95,.97)*(.80+.2*gold),a*.93);}
    /* the fan in the air, on the screen */
    vec3 a=N-C,b=Q+vec3(0,0,.150)-C,q=Q-vec3(0,0,.150)-C;vec2 A=vec2(a.x,dot(a,U))/dot(a,F),B=vec2(b.x,dot(b,U))/dot(b,F),G=vec2(q.x,dot(q,U))/dot(q,F);
    if(dot(a,F)>.15){vec2 m=(B+G)*.5,ax=m-A;float al=dot(s-A,ax)/dot(ax,ax);vec2 E=mix(A,B,al),H=mix(A,G,al);vec2 w=H-E;float be=dot(s-E,w)/max(dot(w,w),1e-7);float off=length(s-E-w*be);
      if(al>0.&&al<1.02){float wd=length(w);float inside=smoothstep(-.10,.06,be)*smoothstep(1.10,.94,be)*smoothstep(.02+wd*.3,.0,off);float fi=.55+.75*no(vec2(be*26.,al*7.-ti*34.))*no(vec2(be*60.,al*16.-ti*52.));c=mix(c,vec3(.95,.97,1.)*(.85+.15*gold),clamp(inside*fi*mix(.72,.42,al)*J.z,0.,.85));}
      /* drops flung up to the lens */
      for(int i=0;i<16;i++){float fi=float(i),tt=fract(ti*1.9+fi*.618),an=fi*2.4+floor(ti*1.9+fi*.618)*1.7;vec2 dp=m+vec2(cos(an),abs(sin(an))*1.2-.1)*tt*(.10+.16*h1(vec2(fi,3.)))*k.y*2.2-vec2(0,tt*tt*.10);float r=length((s-dp)*vec2(1.,.8));c=mix(c,vec3(.95),smoothstep(.0045,.0012,r)*(1.-tt)*J.z*.8);}}}
  c*=1.08;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;c*=1.-.32*dot(g,g);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.014;O=vec4(c,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["house", "drive", "grain", "dirt", "hands"], RP = { grain: 1, dirt: 1 }, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform1f(U.px, o.canvas.height / (2 * ky)); g.uniform1fv(U["S[0]"], s.S); g.uniform3f(U.J, s.J[0], s.J[1], s.J[2]);
      ["ph", "T", "rest", "wet", "gold"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function at(t, wd) {
    var Tm = [2.5, 4.3, 10.3, 13.6], A = [[3.5, 4.5], [4.9, 5.9], [6.3, 7.3], [7.6, 8.6]];
    function way(a, b, c, d1, d2) { return key(t, [[0, a], [Tm[0], a + (d1 || 0)], [Tm[1], b], [Tm[2], b + (d2 || 0)], [Tm[3], c], [18, c]]); }
    var S = A.map(function (a) { var x = (t - a[0]) / (a[1] - a[0]); return x < 0 ? 0 : x > 1 ? 1 : x * .7 + .3 * ease(x); }), J = [0, 0, 0];
    A.forEach(function (a, i) { if (t > a[0] - .05 && t < a[1] + .02) { var l = i % 2 === 0, x0 = l ? 1.7 : 4.9, x1 = l ? 4.9 : 1.7; J = [x0 + (x1 - x0) * S[i], 10.80 + .262 * i, 1]; } });
    return { t: t, T: t, S: S, J: J, rest: key(t, [[10.6, 0], [13.9, 1]]), wet: key(t, [[3, 1], [11, 1], [16, .35]]), gold: key(t, [[10.5, 0], [14.5, 1]]),
      C: [way(0, wd ? 3.22 : 3.28, wd ? .3 : .25, .15, 0), way(10.69, 1.34, 10.2, -.5, -.22), way(0, 10.06, .7, .6, .12)], ph: way(-.4598, -.86, -.4598, -.02, -.02), k: wd ? way(.40, .42, .40) : way(.195, .30, .195), ox: wd ? way(.10, -.42, .10) : way(.72, .02, .74), oy: wd ? way(0, .02, 0) : way(-.02, -.22, -.12) };
  }
  W.SebaHose = { create: create, at: at, end: 16.6 };
})(window);
