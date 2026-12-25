/* scenes/wobble.js: a cup of coffee on a patio table that wobbles, seen from above. Somebody leans on it. The table goes up and there they are, all the napkins. Then the pavers come down one by one, the table comes back, and nobody can move it.
   Real photos: the cup, the bricks, the dry ground, the wood. The light, the coffee, the napkins and how everything falls are worked out here.
   SebaWobble.create({canvas, base}).start() then draw(SebaWobble.at(t, wide)). Units: the table is a circle of radius .46 at 0,0 and y goes down */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,C,L,K;uniform float T;uniform sampler2D cup_,brick_,ground_,oak_;
  const float R=.46,S=.150;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec2 mi(vec2 u){return 1.-abs(1.-mod(u,2.));}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
  /* a paper napkin folded in four, a little dirty */
  void nap(inout vec3 c,vec2 p,vec2 o,float a,float s,float id){vec2 q=rt(a)*(p-o);float sh=bx(rt(a)*(p-o-vec2(.010,.012)),vec2(s,s*.94));c*=1.-.55*smoothstep(.014,-.006,sh);
    float e=bx(q+.0025*(vec2(ns(q*70.+id),ns(q*70.+id+9.))-.5),vec2(s,s*.94)-.004)-.004;float m=smoothstep(.0015,-.0015,e);if(m<=0.)return;
    float cr=fb(q*26.+id*7.),cx=fb((q+vec2(.004,.005))*26.+id*7.);vec3 n=vec3(.80,.785,.75)*(.86+1.6*(cr-cx));n*=1.-.30*smoothstep(.004,.0,abs(q.x-s*.02+.002*ns(q*60.)))*step(q.y,s);n*=1.+.16*smoothstep(.006,.002,abs(q.x-s*.02-.005));
    float g=max(abs(fract(q.x*90.)-.5),abs(fract(q.y*90.)-.5));n*=.975+.05*g;
    float st=length(q-vec2(s*.35,-s*.2)*(id-2.)*.5);n=mix(n,n*vec3(.62,.42,.24),.75*smoothstep(.006,.0,abs(st-.030+.006*ns(q*90.)))+.28*smoothstep(.034,.02,st));n=mix(n,n*vec3(.70,.60,.46),.6*smoothstep(.5,.75,fb(q*14.+id)));
    n*=1.-.25*smoothstep(-.006,0.,e);c=mix(c,n,m);}
  vec3 dirt(vec2 p){vec3 c=lin(texture(ground_,V.x>V.y?vec2((p.x+1.72)/2.62,(p.y+.76)/1.74):vec2((p.y+1.12)/2.86,.5-p.x/1.90)).rgb)*1.25;return c*vec3(1.06,.98,.86);}
  /* the pavers: a herringbone of bricks, each one falls in its turn */
  vec4 brick(vec2 p,out float air){vec2 g=p/S+vec2(.5,1.0);vec2 c0=floor(g);vec4 best=vec4(0.);float bh=-1.,shd=0.;air=0.;
    for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 c=c0+vec2(i,j);float d=mod(c.x-c.y,4.);bool H=d<.5,Vv=d>2.5;if(!H&&!Vv)continue;
      vec2 ce=c+(H?vec2(1.,.5):vec2(.5,1.));vec2 w=(ce-vec2(.5,1.))*S;float r1=h1(c+3.1),r2=h1(c+17.7);
      float t0=length(w-vec2(-.1,.1))*1.22+r1*.42;float k=(K.w-t0)/.34;if(k<0.)continue;float h=k<1.?1.-k*k:0.;
      float an=(r2-.5)*.022+(r1-.5)*.5*h;vec2 q=rt(an)*(g-ce-vec2(r2-.5,r1-.5)*.025);
      vec2 qs=q-vec2(.10,.14)*(h*4.+.0);float sc=1.+h*.55;q/=sc;if(!H)q=vec2(q.y,-q.x);if(!H)qs=vec2(qs.y,-qs.x);
      if(h>0.){float s=bx(qs,vec2(1.,.5)-.03);shd=max(shd,(1.-h)*.65*smoothstep(.05+h*.5,-.08-h*.2,s));}
      float e=bx(q,vec2(.975,.475)-.05)-.05;if(e<.0&&h>=bh){bh=h+.001;vec2 u=vec2(q.x*.5+.5,q.y+.5);if(r1>.5)u=1.-u;float id=floor(h1(c+7.7)*16.);
        vec3 x=lin(textureGrad(brick_,(vec2(mod(id,4.),floor(id/4.))+u*.96+.02)*.25,dFdx(p)/S*.125,dFdy(p)/S*.125).rgb);
        float lu=dot(x,vec3(.4,.5,.1));vec3 tn=mix(vec3(1.45,.66,.42),vec3(1.28,.80,.58),r2);tn=mix(tn,vec3(1.12,.50,.36),step(.78,r1));x=mix(vec3(lu),x,.45)*tn*1.30*(.84+.32*r2);
        vec2 wq=H?q:vec2(-q.y,q.x);float ed=smoothstep(-.055,-.0,e);float li=dot(normalize(wq+1e-4),vec2(-.6,-.8));x*=1.+ed*(li>0.?.30:-.42);x*=1.-.35*smoothstep(-.02,0.,e);best=vec4(x*(1.+h*.12),min(1.,k*7.));}
    }
    air=shd;return best;}
  vec3 table(vec2 p,out float a){float r=length(p),f=fwidth(r);a=smoothstep(R+f,R-f,r);if(a<=0.)return vec3(0.);
    float n=(p.x+R)/(2.*R)*7.,id=floor(n),u=fract(n);vec2 w=vec2((u*.5+.25+id*.13),p.y*.75+.5+h1(vec2(id,4.))*.4);
    vec3 o=lin(texture(oak_,mi(vec2(p.x*.9+.5+id*.21,w.y))).rgb);float gr=dot(o,vec3(.3,.5,.2));
    float wn=fb(vec2(p.x*46.+id*9.,p.y*3.+id*4.)),wo=smoothstep(.60,.74,wn*.75+.35*fb(p*9.+id));
    vec3 pa=vec3(.040,.235,.250)*(.60+1.45*gr)*(.92+.16*h1(vec2(id,1.)));pa*=.88+.24*ns(vec2(p.x*220.,p.y*11.));
    vec3 c=mix(pa,o*vec3(.72,.56,.42),wo*.85);
    float ed=min(u,1.-u);c*=1.+.35*smoothstep(.07,.03,u)*step(.02,u);c*=1.-.42*smoothstep(.07,.015,1.-u);float gp=smoothstep(.020,.012,ed);
    /* two screws on every board */
    for(int i=0;i<2;i++){vec2 q=vec2((u-.5)*2.*R/7.,p.y-(i==0?-.245:.245));float d=length(q);if(abs(id-3.)<3.1&&d<.012){c*=1.-.5*smoothstep(.012,.007,d);if(d<.0072){vec3 nn=vec3(q/.0072,.7);c=vec3(.30,.29,.27)*(.75-.35*dot(nn.xy,vec2(.6,.8)));c*=1.-.6*step(abs(dot(q,rt(id+float(i))[0])),.0011);}}}
    c=mix(c,vec3(.012,.012,.011),gp);
    /* the metal hoop */
    float h=(R-r)/.013;if(h<1.){vec2 d=p/max(r,.001);c=vec3(.030,.034,.036)*(1.1-.2*h)+vec3(.55)*pow(clamp(dot(d,normalize(vec2(-.6,-.8))),0.,1.),5.)*exp(-pow((h-.45)*3.2,2.))*.6;}else c*=1.-.4*exp(-(h-1.)*1.6);
    return c;}
  float pud(vec2 q){vec2 d=q-vec2(.085,.150);d.y*=.62;d.x*=1.15;float a=length(d)-(.012+.120*C.w)*(.75+.5*ns(q*16.+4.));vec2 b=q-vec2(-.012,.118);float e=length(b)-.05*C.w*(.7+.6*ns(q*24.));vec2 z=q-vec2(.205,.245);float f=length(z)-.018*step(.55,C.w)*(.8+.5*ns(q*60.));vec2 z2=q-vec2(.235,.175);float f2=length(z2)-.011*step(.7,C.w);return min(min(a,e),min(f,f2));}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=C.xy+(y-V.zw)*V.xy;vec3 c;
    /* leaves of a tree that is not in the picture */
    vec2 lp=p*1.35+vec2(sin(T*.55)*.035,cos(T*.43)*.03)+3.;float lf=smoothstep(.42,.60,fb(lp*2.1)+.20*(ns(lp*7.+sin(T*.8)*.12)-.5));float sun=mix(.40,1.,lf);
    float up=C.z,ts=1.+up*.9;vec2 to=vec2(.55,-2.1)*up*up;
    vec2 tl=(p-to)/ts;tl/=max(.4,1.+dot(L.xy,tl));float ta;vec3 tc=table(tl,ta);
    if(ta<1.){
      c=dirt(p);
      /* the marks of the legs, and what somebody put under them */
      for(int i=0;i<4;i++){vec2 f=vec2(i<2?-.215:.215,(i==0||i==2)?-.20:.20);float d=length(p-f);c*=1.-.62*smoothstep(.034,.020,d+.006*ns(p*70.));c*=1.+.22*smoothstep(.050,.036,d)*smoothstep(.030,.036,d);}
      if(K.z<.999){vec2 a=vec2(.215,.20);nap(c,p,a+vec2(.012,.018),.55,.082,1.);nap(c,p,a+vec2(-.022,-.010),-.35,.074,2.);nap(c,p,a+vec2(.020,-.016),1.12,.066,3.);nap(c,p,a+vec2(.002,.006),.12,.056,4.);nap(c,p,vec2(-.215,.20),.28,.070,5.);nap(c,p,vec2(.205,-.205),-.62,.060,6.);
        /* and one beer cap */{vec2 q=p-vec2(-.213,-.198);float d=length(q),an=atan(q.y,q.x),r=.027+.0016*cos(an*21.);vec2 s=q-vec2(.006,.008);c*=1.-.5*smoothstep(.034,.02,length(s));vec3 k=vec3(.55,.045,.035)*(1.-.35*dot(q/.027,vec2(.6,.8)));k+=vec3(.9)*pow(clamp(1.-length(q-vec2(-.008,-.011))*70.,0.,1.),2.)*.5;k*=1.-.3*smoothstep(.020,.022,d);k+=.12*smoothstep(.0035,.0,abs(d-.0205));c=mix(c,k,smoothstep(r+.001,r-.001,d));}}
      /* clean sand, flat */
      float se=length(p-vec2(-.1,.1))-K.z*3.4+.18*fb(p*5.);float sd=smoothstep(.03,-.05,se);vec3 sa=vec3(.60,.47,.31)*(.82+.30*fb(p*3.))*(.86+.28*ns(p*340.));c=mix(c,sa,sd);
      if(K.w>0.){float ar;vec4 b=brick(p,ar);c=mix(c*(K.w>2.2?mix(1.,.66,smoothstep(2.2,3.2,K.w)):1.),b.rgb,b.a);c*=1.-ar*(1.-0.);c*=.90+.20*fb(p*1.6+5.);}
      /* the shadow of the table */
      vec2 so=p-to-vec2(.075,.105)*(1.+up*7.);float sl=length(so)/ts-R;float sw=.030+up*.35;c*=1.-(.66-.4*min(1.,up))*smoothstep(sw,-sw,sl);
      c*=sun;
    } else c=vec3(0.);
    if(ta>0.){
      vec2 q=tl;float ln=dot(L.xy,q);vec3 t=tc;
      /* what was spilled */
      if(C.w>0.){float d=pud(q),e=.003;float m=smoothstep(.0015,-.0015,d);vec2 n=vec2(pud(q+vec2(e,0.))-d,pud(q+vec2(0.,e))-d)/e;float rim=smoothstep(-.012,0.,d);vec3 k=mix(t*vec3(.9,.30,.10),vec3(.105,.040,.013),.62);k*=1.-.35*rim;float sp=pow(clamp(dot(normalize(vec3(n*rim*1.2,1.)),normalize(vec3(-.50,-.62,.60))),0.,1.),26.);k+=vec3(1.,.97,.9)*sp*.85;k+=vec3(.05,.05,.05)*smoothstep(.54,.66,fb(q*8.+T*.05))*(1.-rim);t*=1.-.30*smoothstep(.010,.0,d)*step(0.,d);t=mix(t,k,m*.96);}
      /* the cup */
      vec2 cp=q-vec2(0.,-.005)-L.xy*-.02;float cr=.148;vec2 s=cp-vec2(.016,.024);t*=1.-.62*smoothstep(.030,-.026,length(s)-cr*.97);
      vec2 u=cp/(2.*cr*1.031)+.5;vec4 k=texture(cup_,u);float in1=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);
      vec3 w=lin(k.rgb)*vec3(1.42,1.36,1.26);
      /* the coffee: it stays level when the cup does not */
      vec2 o=(u-vec2(.501,.448))/.300;float cd=length(o);if(cd<1.02){vec2 sl=K.xy;vec2 oo=o-sl*.30;float rd=1.-.5*length(sl)*.30;float dd=length(oo)/rd;vec3 wl=vec3(.70,.66,.58)*(.55+.45*dot(o,vec2(.55,.7)))*(.6+.4*smoothstep(1.02,.9,cd));wl*=mix(vec3(1.),vec3(.62,.40,.24),smoothstep(1.35,1.0,dd));
        float rr=length(oo);vec2 nr=oo/max(rr,.001)*sin(rr*26.-T*16.)*L.w*smoothstep(1.,.2,rr*.6)*smoothstep(0.,.35,rr);vec2 rf=oo+nr*.18+sl*.8+vec2(sin(T*.9+oo.y*3.),cos(T*.7+oo.x*3.))*.018;
        vec3 cf=mix(vec3(.050,.018,.007),vec3(.020,.007,.003),smoothstep(1.,.3,dd));cf+=vec3(.30,.13,.045)*smoothstep(.93,.985,dd)*.55;
        /* the sky and the leaves in it */float sky=smoothstep(.46,.60,fb(rf*1.5+vec2(5.3,1.2)));cf+=vec3(.20,.25,.30)*sky*.50*smoothstep(1.,.86,dd);vec2 hq=rf-vec2(-.42,-.46);cf+=vec3(1.,.96,.88)*smoothstep(.17,.10,length(hq*vec2(1.,1.25)))*.9;
        float mm=smoothstep(1.02,.985,dd);vec3 ins=mix(wl,cf,mm);w=mix(w,ins,smoothstep(1.005,.965,cd));}
      /* a drip on the saucer */
      if(C.w>0.){vec2 z=(u-vec2(.60,.845))*vec2(1.7,.80);float d=length(z)-.075*min(1.,C.w*2.)*(.8+.4*ns(u*22.));w=mix(w,w*vec3(.30,.15,.06),smoothstep(.004,-.004,d)*.92);w+=vec3(.8)*smoothstep(.004,.0,abs(d+.010))*smoothstep(.2,-.6,z.y*20.)*.25;}
      t=mix(t,w,k.a*in1);
      float su=mix(sun,1.,.25);t*=su*(1.-ln*1.1);
      c=mix(c,t,ta);}
    c*=L.z*vec3(1.08,1.,.88);c=c/(1.+c*.20);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.30);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018;vec2 vq=y-.5;c*=1.-.40*dot(vq,vq);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["cup", "brick", "ground", "oak"], RP = {}, AL = { cup: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h;
      g.uniform4f(U.V, s.wid, s.wid / a, s.vx, s.vy); g.uniform4f(U.C, s.cx, s.cy, s.lift, s.spill); g.uniform4f(U.L, s.tx, s.ty, s.lum, s.rip); g.uniform4f(U.K, s.sx, s.sy, s.sand, s.lay);
      if (U.T) g.uniform1f(U.T, s.T); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  /* the table goes to one side, then to the other, less every time */
  function rock(t) { return osc(t, .7, .13, 7.5, 1.5) + (t > 3.1 ? (t < 3.75 ? .42 * sm((t - 3.1) / .22) * (1 - .0 * t) : .42 * Math.exp(-(t - 3.75) * 1.9) * Math.cos((t - 3.75) * 8.5)) : 0); }
  function at(t, wd) {
    var o = { t: t, T: t, lum: 1.55 }, old = t < 8.4, k = old ? rock(t) : 0, sl = old ? rock(t - .09) : 0;
    o.tx = -k * .55; o.ty = -k * .85; o.sx = sl * 1.25 + (old ? osc(t, 3.9, .16, 13, 1.3) : 0); o.sy = sl * 1.7; if (Math.abs(o.sy) > .8) { o.sx *= .8 / Math.abs(o.sy); o.sy = o.sy > 0 ? .8 : -.8; }
    o.rip = old ? .12 + Math.min(.9, Math.abs(k) * 3) : t > 16.4 ? .5 * Math.exp(-(t - 16.4) * 2.2) + (t > 19.3 ? .30 * Math.exp(-(t - 19.3) * 2) : 0) : 0;
    o.spill = t < 11 ? sm((t - 3.45) / 1.7) : 0;
    o.lift = t < 12 ? Math.pow(lin(t, 6.6, 8.0), 2.2) * 1.5 : 1.5 * Math.pow(1 - lin(t, 14.9, 16.3), 2.4);
    o.sand = ease(lin(t, 10.5, 11.5)); o.lay = Math.max(0, t - 11.1);
    var a = wd ? 1.45 : .56, b = wd ? 2.30 : 1.22, c = wd ? 1.55 : .92, d = wd ? 3.0 : 1.62, e = wd ? 1.42 : .60;
    o.wid = key(t, [[0, a], [2.6, a * .97], [4.4, a * 1.06], [6.4, b], [7.4, b], [8.6, c], [10.4, c * .97], [12.6, d], [16.2, d * .96], [18.8, e], [23, e * .95]]);
    o.cx = key(t, [[0, 0], [4.4, .02], [6.4, 0], [7.4, 0], [8.6, wd ? .03 : .10], [10.4, wd ? .03 : .10], [12.6, 0], [99, 0]]); o.cy = key(t, [[0, 0], [4.4, .03], [6.4, 0], [7.4, 0], [8.6, .08], [10.4, .08], [12.6, 0], [99, 0]]);
    var bump = t > 16.3 ? Math.exp(-(t - 16.3) * 10) * Math.sin((t - 16.3) * 60) * .010 : 0; o.cy += bump;
    o.vx = wd ? .67 : .5; o.vy = wd ? .5 : .385; return o;
  }
  W.SebaWobble = { create: create, at: at, end: 22 };
})(window);
