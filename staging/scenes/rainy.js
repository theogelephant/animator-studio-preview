/* scenes/rainy.js: a red paper boat rides the rain down a gutter. A heap of leaves, the water goes over the edge, a glove takes the heap out, the boat goes down the pipe and comes out in the yard.
   The boat, the leaves, the glove, the grass and the grit of the shingles are real photos. Roof, gutter, wall, pipe and water are worked out here in space, in centimetres, seen from above and from one side.
   SebaRainy.create({canvas, base}).start() then draw(SebaRainy.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,B,L,G;uniform float px,T,yw,spill,flow,sun,sink,gush;uniform sampler2D boat_,heap_,glove_,wall_,grit_,grass_;
  const vec3 R=vec3(.9063,0.,.4226),U=vec3(.2302,.8387,-.4936),D=vec3(.3544,-.5446,-.7601);
  const float XD=-300.,HH=250.;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.)*.25+ns(p*4.1+3.)*.14+ns(p*8.3+1.)*.11;}
  vec2 S(vec3 p){return vec2(dot(p,R),dot(p,U));}
  /* rings where drops land */
  float drop(vec2 p,float k){float s=0.;for(int i=0;i<2;i++){float fi=float(i);vec2 q=p/k+fi*17.3;vec2 c=floor(q);float t=T*1.5+h1(c+fi)*9.;float n=floor(t),f=t-n;vec2 o=(vec2(h1(c+n),h1(c+n+5.))-.5)*.5;float d=length(fract(q)-.5-o);s+=sin((d-f*.5)*46.)*smoothstep(.12,.0,abs(d-f*.5))*(1.-f)*step(h1(c+n+9.),.5);}return s;}
  vec4 water(vec2 p,float speed,vec3 deep,float rain){vec2 q=vec2(p.x+T*speed,p.y);float e=.25;
    float a=fb(q*vec2(.16,.5)),b=fb((q+vec2(e,0.))*vec2(.16,.5)),c=fb((q+vec2(0.,e))*vec2(.16,.5));float r=drop(p,7.5)*rain,r2=drop(p+vec2(e*.6),7.5)*rain;
    vec2 n=(vec2(a-b,a-c)*3.6+vec2(r-r2)*.22)*mix(1.,.42,step(5.5,abs(speed-3.)<.1?9.:0.));float sky=clamp(.42+n.x*1.5+n.y*2.1,0.,1.);float gl=smoothstep(.62,.95,sky);return vec4(mix(deep,mix(vec3(.50,.57,.62),vec3(.78,.86,.92),sun),sky*.62)+gl*.38,n.x);}
  vec4 spr(sampler2D s,vec2 p,vec2 c,vec2 sz,float a){vec2 o=p-c;float k=cos(a),n=sin(a);o=vec2(k*o.x+n*o.y,-n*o.x+k*o.y);vec2 u=vec2(o.x/sz.x+.5,.5-o.y/sz.y);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 c4=texture(s,u);c4.rgb*=c4.rgb;return c4;}
  void main(){vec2 q=F.xy+v*F.zw;vec3 o=R*q.x+U*q.y-D*900.;vec3 am=mix(vec3(.40,.46,.53),vec3(.50,.57,.68),sun),ky=mix(vec3(.62,.63,.62),vec3(1.30,1.12,.82),sun);
    float best=1e6,t;vec3 p,al=vec3(0.),n=vec3(0.,1.,0.);int id=0;float ao=1.;vec3 em=vec3(0.);
    /* the yard */
    t=(-HH-o.y)/D.y;p=o+D*t;if(t>0.&&p.z>0.){best=t;id=1;vec3 g=texture(grass_,p.xz/84.).rgb;g*=g;al=g*1.35*(.82+.36*fb(p.xz*.03));
      vec2 pc=(p.xz-vec2(XD-2.,62.))/vec2(50.,36.);float e=length(pc)+(fb(p.xz*.05)-.5)*.62+(ns(p.xz*.5)-.5)*.09;float wt=smoothstep(.93,.80,e);al*=1.-.45*smoothstep(1.12,.88,e);
      if(wt>0.){float d=length(p.xz-vec2(XD,42.));float r=sin(d*.75-T*9.)*exp(-d*.045)*gush*.5;vec2 pw=p.xz,bw=pw-B.xz;float bd=length(bw*vec2(.62,1.));float hh=sin(d*.62-T*8.)*exp(-d*.040)*gush+.55*sin(bd*.95-T*4.2)*exp(-bd*.055)*step(.01,B.w);vec2 nn=normalize(pw-vec2(XD,42.)+.01)*cos(d*.62-T*8.)*exp(-d*.040)*gush*1.5+normalize(bw+.01)*cos(bd*.95-T*4.2)*exp(-bd*.055)*.8+(vec2(ns(pw*.16+T*.5),ns(pw*.16-T*.4+9.))-.5)*1.6;
      vec2 sk=(pw+nn*5.5)*vec2(.020,.030);float cl=smoothstep(.42,.70,fb(sk+vec2(T*.02,3.)));vec3 rf=mix(mix(vec3(.30,.36,.42),vec3(.15,.36,.66),sun),mix(vec3(.55,.60,.64),vec3(.95,.96,.97),sun),cl);rf+=smoothstep(1.1,2.1,nn.y+nn.x*.5)*.45;vec3 un=texture(grass_,(pw+nn*.8)/84.).rgb;un*=un*vec3(.50,.52,.36);vec4 w=vec4(mix(un,rf,.70),0.);
      if(B.w>0.){vec2 c=S(vec3(B.x,-HH,B.z));vec2 r3=q-c;float m=r3.y-r3.x*.254;vec4 k=spr(boat_,vec2(q.x+nn.x*.5,c.y+r3.x*.254-m-.9+nn.y*.4),c+vec2(0.,2.45),vec2(16.6,7.42)*B.w,0.);w.rgb=mix(w.rgb,k.rgb*vec3(.80,.42,.38),k.a*.75);w.rgb*=1.-.5*exp(-pow(r3.x/7.,4.)-pow((m+.5)/1.1,2.));}
      float blade=smoothstep(.45,.7,texture(grass_,p.xz/84.).g)*smoothstep(.62,.95,e);vec3 wc=w.rgb*mix(.75,.95,sun)+gush*.5*exp(-d*d*.012)*ns(p.xz*.9+T*7.);em=mix(vec3(0.),wc,wt*(1.-blade*.8));al*=1.-wt*(1.-blade*.8);}
      ao=mix(.45,1.,smoothstep(0.,26.,p.z));}
    /* the wall */
    t=(0.-o.z)/D.z;p=o+D*t;if(p.y>-HH&&p.y<0.&&t<best){best=t;id=2;em=vec3(0.);float tx=texture(wall_,p.xy/34.).r-.5;float y=p.y/15.;float f=fract(y);al=vec3(.40,.56,.56)*(1.+tx*.30);al*=mix(.55,1.,smoothstep(.0,.07,1.-f))*(1.+.10*smoothstep(.16,.0,f));al*=.94+.12*h1(vec2(floor(y),floor((p.x+h1(vec2(floor(y),1.))*300.)/310.)));
      n=vec3(0.,.0,1.);float wet=smoothstep(.45,.75,fb(vec2(p.x*.09,p.y*.012+T*.05)));al*=1.-.22*wet*(1.-sun);ao=mix(.38,1.,smoothstep(-9.,-46.,p.y));if(p.y<-HH+13.){al=vec3(.52,.51,.48)*(1.+tx*.6);}
      ao*=1.-.42*exp(-pow((p.x-XD-3.)/7.,2.))*step(p.y,-12.);}
    /* the roof */
    {vec3 rn=vec3(0.,.927,.375);t=dot(vec3(0.,.9,3.)-o,rn)/dot(D,rn);p=o+D*t;if(p.z<3.&&t<best){best=t;id=3;em=vec3(0.);float s=(3.-p.z)/.927+.0;float row=floor(s/14.5),f=fract(s/14.5);float x=p.x/30.+row*.37;float tab=floor(x),fx=fract(x);float gt=texture(grit_,vec2(p.x,s)/17.).r;al=vec3(.105,.112,.128)*(.35+1.25*gt)*(.78+.5*h1(vec2(tab,row)));al*=mix(.30,1.,smoothstep(.0,.05,f)*smoothstep(.0,.13,1.-f+.02))*mix(.35,1.,smoothstep(.0,.014,fx)*smoothstep(.0,.014,1.-fx));
      n=rn;float rv=smoothstep(.56,.72,fb(vec2(p.x*.55+ns(vec2(s*.08,row))*1.6,s*.03+T*.9)));em=vec3(.30,.34,.38)*(rv*.20+.07+.22*max(0.,drop(vec2(p.x,s),6.)))*(.4+.9*gt)*(1.-sun);}
      t=(3.-o.z)/D.z;p=o+D*t;if(p.y<.95&&p.y>-.3&&t<best){best=t;id=3;al=vec3(.10);em=vec3(0.);n=vec3(0,0,1);}}
    /* the gutter */
    float XE=XD-9.;
    t=(yw-o.y)/D.y;p=o+D*t;if(p.z>.4&&p.z<11.5&&p.x>XE&&t<best){best=t;id=4;float cl=smoothstep(L.x-6.,L.x+3.,p.x);float sp=mix(6.,flow,cl);vec4 w=water(p.xz,sp,vec3(.13,.145,.13),1.);
      em=w.rgb*.80;al=vec3(0.);ao=mix(.55,1.,smoothstep(0.,4.5,p.z))*mix(.72,1.,smoothstep(11.5,9.5,p.z));
      /* the hole down the pipe */
      float hd=length((p.xz-vec2(XD,6.))/vec2(5.,4.4));float sw=sin(atan(p.z-6.,p.x-XD)*3.+hd*5.+T*11.)*.5+.5;em=mix(em,vec3(.02,.03,.035)+sw*.12*smoothstep(.3,1.,hd),smoothstep(1.25,.75,hd));
      /* the boat on the water */
      vec2 c=S(vec3(B.x,yw,5.6));vec2 r=q-c;float m=r.y-r.x*.254;vec4 k=spr(boat_,vec2(q.x+w.a*1.6,c.y+r.x*.254-m-.9),c+vec2(0.,2.6),vec2(16.6,7.42)*B.w,0.);em=mix(em,k.rgb*.42+em*.25,k.a*.62*step(.5,B.w)*(1.-sink));em*=1.-.45*exp(-pow(r.x/8.,4.)-pow((r.y-r.x*.254+.6)/1.3,2.))*step(.5,B.w)*(1.-sink);}
    t=(.4-o.z)/D.z;p=o+D*t;if(p.y>yw&&p.y<1.&&p.x>XE&&t<best){best=t;id=5;al=vec3(.60,.62,.62);em=vec3(0.);n=vec3(0.,0.,1.);ao=.42;}
    vec3 wh=vec3(.80,.815,.81);bool occ=false;
    t=(12.6-o.z)/D.z;p=o+D*t;if(p.y<.0&&p.y>-9.5&&p.x>XE&&t<best){best=t;id=6;occ=true;em=vec3(0.);float y=-p.y;float pr=y<1.6?.0:y<5.5?.55*sin((y-1.6)*.8):-.5*smoothstep(5.5,9.5,y);n=normalize(vec3(0.,pr+.05,1.));al=wh*(.97+.05*fb(p.xy*vec2(.06,.6)));al*=mix(.55,1.,smoothstep(.0,.16,abs(y-1.6)))*mix(.6,1.,smoothstep(0.,.13,abs(y-5.6)));float jn=mod(p.x+40.,150.);al*=mix(.55,1.,smoothstep(.0,.12,abs(jn-1.)))*mix(.8,1.,smoothstep(.0,.12,abs(jn-7.)));ao=1.-.35*smoothstep(6.,9.5,y);}
    t=(0.-o.y)/D.y;p=o+D*t;if(p.z>11.4&&p.z<12.62&&p.x>XE&&t<=best+.01){best=t;id=6;occ=true;em=vec3(0.);n=normalize(vec3(0.,1.,(p.z-12.)*1.3));al=wh*1.08;ao=1.;}
    t=(XE-o.x)/D.x;p=o+D*t;if(p.z>0.&&p.z<12.6&&p.y<0.&&p.y>-9.5&&t<best){best=t;id=6;occ=true;em=vec3(0.);n=vec3(-1.,0.,0.);al=wh;ao=.9;}
    /* the pipe on the wall */
    {float yb=-HH+27.;t=(9.-o.z)/D.z;p=o+D*t;float bz=0.;bool ok=false;if(abs(p.x-XD)<4.2&&p.y<-9.&&p.y>yb&&t<best){ok=true;n=normalize(vec3(cos((p.x-XD)*2.24)*.35,0.,1.));ao=1.;}
      float t2=(XD-4.2-o.x)/D.x;vec3 p2=o+D*t2;if(!ok&&p2.z>2.&&p2.z<9.&&p2.y<-9.&&p2.y>yb&&t2<best){ok=true;t=t2;p=p2;n=normalize(vec3(-1.,0.,cos((p2.z)*2.2)*.3));ao=.9;}
      if(ok){best=t;id=7;occ=true;em=vec3(0.);al=wh*(.97+.05*fb(p.xy*vec2(.8,.05)));ao*=mix(.5,1.,smoothstep(-9.,-20.,p.y));float st=abs(mod(p.y+30.,82.)-41.)-1.8;al*=mix(.62,1.,smoothstep(.0,.25,abs(st)));if(st<0.)al*=1.06;}
      /* the elbow: a short piece leaning out */
      vec3 ax=vec3(0.,-.62,.785),un=vec3(0.,.785,.62),c0=vec3(XD,-HH+28.5,5.5);vec3 oo=o-c0;float du=dot(D,un),da=dot(D,ax);t=(3.5-dot(oo,un))/du;vec3 r=oo+D*t;float s=dot(r,ax);if(abs(r.x)<4.2&&s>-1.&&s<27.&&t<best+3.){best=min(t,best);id=8;occ=false;em=vec3(0.);n=normalize(un+vec3(cos(r.x*2.24)*.3,0.,0.));al=wh;ao=1.;}
      t=(-4.2-oo.x)/D.x;r=oo+D*t;s=dot(r,ax);if(s>0.&&s<27.&&abs(dot(r,un))<3.5&&t<best+.1){best=t;id=8;em=vec3(0.);n=vec3(-1.,0.,0.);al=wh;ao=.8;}
      t=(27.-dot(oo,ax))/da;r=oo+D*t;float hu=dot(r,un);if(abs(r.x)<4.2&&abs(hu)<3.5&&t<best+.1){best=t;id=8;float in_=step(abs(r.x),3.8)*step(abs(hu),3.1);n=ax;al=mix(wh,vec3(.05),in_);em=vec3(0.);ao=1.;}
      /* water out of the mouth */
      if(gush>0.){vec2 m0=S(c0+ax*27.),m1=S(vec3(XD,-HH,44.));vec2 d=m1-m0;float h=clamp(dot(q-m0,d)/dot(d,d),0.,1.);vec2 cv=m0+d*h+vec2(0.,2.2*h*(1.-h));float w=length(q-cv);float al2=smoothstep(3.7,2.4,w)*gush*.8;float sk=ns(vec2(w*1.6+q.x,h*5.-T*13.));al=mix(al,vec3(0.),al2);em=mix(em,vec3(.55,.62,.64)*(.45+.8*sk)*(.7+.5*sun),al2);}}
    float df=max(dot(n,normalize(vec3(-.50,.62,.60))),0.);float shp=1.;if(sun>0.&&(id==1)){shp=1.;}
    vec3 c=al*(am*ao*(.62+.38*n.y+.25*n.z)+ky*df*mix(ao,1.,.3)*shp)+em*ao;
    /* water over the edge */
    if(spill>0.){t=(13.1-o.z)/D.z;p=o+D*t;if(p.y<.4&&p.x>L.x-9.){float ed=smoothstep(L.x-9.,L.x+3.,p.x)*(1.-smoothstep(34.,70.,p.x-L.x));float y=-p.y;float thr=y/(18.+60.*spill);float s=ns(vec2(p.x*.9+sin(y*.05)*1.2,y*.055-T*3.4))*.6+ns(vec2(p.x*2.7,y*.11-T*5.6))*.4;float a=smoothstep(.36,.72,s)*ed*spill*(1.-.35*smoothstep(0.,1.,thr))*smoothstep(-.4,.3,y);float gl=smoothstep(.62,.80,s);c=mix(c,vec3(.62,.69,.73)*(.55+.75*s)+gl*.35,a*.78);}}
    /* the boat itself */
    if(B.w>0.&&!occ){vec2 c0=S(vec3(B.x,B.y,B.z));float in_=step(-200.,B.y);vec2 r=q-c0;vec4 k=spr(boat_,q,c0+vec2(0.,2.45-sink*13.),vec2(16.6,7.42)*B.w,.03*sin(T*2.3)+.02*sin(T*3.7));float ln=r.y-r.x*.254*B.w+(.9+.25*sin(r.x*1.3+T*4.))*B.w;float wl=smoothstep(-.12,.12,ln);float sh=mix(.62,1.,smoothstep(-.4,2.6,ln/B.w));vec3 kc=k.rgb;kc=kc*vec3(1.02,.62,.55)*(am*.9+ky*.85)*sh;kc*=.55+.62*smoothstep(.25,.95,k.r);c=mix(c,kc,k.a*wl);}
    /* the leaves and the glove */
    if(L.w>0.){vec2 c0=S(vec3(L.x,1.,6.))+L.yz;float a=.26;vec2 r=q-c0;vec4 s=vec4(0.);if(L.y+L.z<1.){float d=length((r-vec2(1.,-3.))/vec2(12.,6.));c*=1.-.45*smoothstep(1.,.5,d);}vec4 k=spr(heap_,q,c0,vec2(27.,18.9),a);c=mix(c,k.rgb*(am*1.0+ky*.75),k.a);}
    if(G.w>0.){vec2 c0=S(vec3(L.x,1.,6.))+G.xy;for(int i=0;i<2;i++){vec2 of=i==0?vec2(1.5,-2.):vec2(0.);vec2 r=q-c0-of;float ca=cos(G.z),sa=sin(G.z);vec2 l=vec2(ca*r.x+sa*r.y,-sa*r.x+ca*r.y);vec2 u=vec2((l.x+9.)/52.,.5-(l.y-7.)/32.);if(u.x>.985){u.y-=(u.x-.985)*-.55;u.x=.985;}if(u.x>0.&&u.y>0.&&u.y<1.){if(i==0)c*=1.-.45*textureLod(glove_,u,4.).a;else{vec4 k=texture(glove_,u);c=mix(c,k.rgb*k.rgb*(am*1.02+ky*.8),k.a);}}}}
    vec2 z=v-.5;c*=1.-.5*dot(z,z);c=c*1.12/(1.+c*.22);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.28);O=vec4(c+(h1(v*913.+T)-.5)*.010,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["boat", "heap", "glove", "wall", "grit", "grass"], RP = { wall: 1, grit: 1, grass: 1 }, AL = { boat: 1, heap: 1, glove: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; g.uniform4f(U.F, s.x - kw * s.ax, s.y - kh * (1 - s.ay), kw, kh); g.uniform1f(U.px, kw / o.canvas.width); g.uniform4f(U.B, s.B[0], s.B[1], s.B[2], s.B[3]); g.uniform4f(U.L, s.L[0], s.L[1], s.L[2], s.L[3]); g.uniform4f(U.G, s.G[0], s.G[1], s.G[2], s.G[3]);
      ["T", "yw", "spill", "flow", "sun", "sink", "gush"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function S(x, y, z) { return [.9063 * x + .4226 * z, .2302 * x + .8387 * y - .4936 * z]; }
  function at(t, wd) {
    var HP = -168, STOP = HP + 17, HH = 250, XD = -300;
    /* the boat: sails, stops, waits, runs, falls */
    var u = lin(t, 0, 4.4), bx = STOP * (u * 1.25 - .25 * Math.pow(u, 5)); if (t > 4.4) bx = STOP + 1.6 * Math.exp(-(t - 4.4) * 3) * Math.sin((t - 4.4) * 7) + 1.2 * sm((t - 5) / 2);
    var go = t - 10.55; if (go > 0) { var k = lin(go, 0, 1.75); bx = STOP + 1.2 + (XD + 1 - STOP - 1.2) * Math.pow(k, 1.9); }
    var yw = -2.7 + 2.9 * sm((t - 4.9) / 2.3) - 3.4 * sm((t - 10.4) / .9), sink = sm((t - 12.2) / .45), B = [bx, yw, 5.6, 1];
    /* out of the pipe, into the yard */
    var y = t - 15.0; if (t > 12.7) B = [XD, -HH, 40, 0]; if (y > 0) { var e = 1 - Math.pow(1 - lin(y, 0, 1.5), 3); B = [XD - 9 * e, -HH + .2, 37 + 26 * e, .35 + .65 * sm(y / .35)]; sink = 0; }
    var lift = sm((t - 9.85) / 1.0), L = [HP, 46 * lift, 40 * lift * lift, t < 11 ? 1 : 0], hi = sm((t - 8.7) / .85), G = [46 * (1 - hi) + 46 * lift + .5 * Math.sin(t * 9) * lin(t, 9.5, 9.7) * (1 - lift), 30 * (1 - hi) + 40 * lift * lift + 1.2 - 1.4 * sm((t - 9.45) / .3), .06 * (1 - hi), t > 8.6 && t < 11 ? 1 : 0];
    /* the camera: with the boat, then down the pipe */
    var c0 = S(Math.max(bx, XD), -2.7, 5.6), c1 = S(XD, -HH, 52), d = sm((t - 12.35) / 2.6), off = -6 * sm((t - 4.6) / 1.6) * (1 - sm((t - 10.6) / 1)); d = d * d * (3 - 2 * d) * .5 + d * .5;
    var x = c0[0] + off + (c1[0] - c0[0]) * d, yy = c0[1] + off * .25 + (c1[1] - c0[1]) * d;
    return { t: t, T: t, x: x, y: yy, w: wd ? key(t, [[0, 104], [4.4, 92], [8.4, 96], [10.4, 96], [12.4, 88], [15, 128], [19, 112]]) : key(t, [[0, 32], [4.4, 30], [7, 38], [10.4, 38], [12.4, 30], [15, 54], [19, 40]]), ax: wd ? .69 : .5, ay: wd ? .5 : .40, yw: yw, flow: 8 + 26 * sm(t < 5 ? 1 - (t - 3.6) / 1.4 : (t - 10.4) / .8), spill: sm((t - 6.5) / 1.1) * (1 - sm((t - 10.5) / .7)), sun: sm((t - 15.2) / 2.2), sink: sink, gush: sm((t - 13) / .5) * (1 - .6 * sm((t - 16) / 2)), B: B, L: L, G: G };
  }
  W.SebaRainy = { create: create, at: at, end: 19 };
})(window);
