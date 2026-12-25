/* scenes/phone.js: a phone falls in slow motion, lands face down, and nobody wants to turn it over. It turns over. Then the cracks go back to where they came from and your mother has called fourteen times.
   The phone, its glass, the cracks and the light are worked out here in 3D. The ground, the street and the dog on the screen are photos.
   SebaPhone.create({canvas, base}).start() then draw(SebaPhone.at(t, wide)). Units: centimeters; the phone's own axes: x right, y up the screen, z out of the screen */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec3 ro,ta,P;uniform mat3 M;uniform vec4 V,K,L;uniform float T;uniform sampler2D road_,oak_,street_,screen_,note_,crack_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  const vec3 B=vec3(3.62,7.70,.42);const float RC=1.05;
  float d2(vec2 p){vec2 q=abs(p)-B.xy+RC;return length(max(q,0.))+min(max(q.x,q.y),0.)-RC;}
  float bod(vec3 p){float d=d2(p.xy);vec2 w=vec2(d+.16,abs(p.z)-B.z+.16);return min(max(w.x,w.y),0.)+length(max(w,0.))-.16;}
  float bump(vec3 p){vec2 q=p.xy-vec2(2.02,5.95);vec2 e=abs(q)-vec2(.95,1.05)+.5;float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.5;vec2 w=vec2(d,abs(p.z+B.z)-.13);return min(max(w.x,w.y),0.)+length(max(w,0.))-.05;}
  float len(vec3 p){float d=9.;for(int i=0;i<2;i++){vec2 q=p.xy-vec2(2.02,6.44-.98*float(i));vec2 w=vec2(length(q)-.40,abs(p.z+B.z+.12)-.13);d=min(d,min(max(w.x,w.y),0.)+length(max(w,0.))-.03);}return d;}
  vec2 map(vec3 p){float a=bod(p);vec2 r=vec2(a,1.);if(a>3.)return r;float b=bump(p);if(b<r.x)r=vec2(b,2.);b=len(p);if(b<r.x)r=vec2(b,3.);return r;}
  vec3 nor(vec3 p){vec2 h=vec2(1.,-1.)*.004;return normalize(h.xyy*map(p+h.xyy).x+h.yyx*map(p+h.yyx).x+h.yxy*map(p+h.yxy).x+h.xxx*map(p+h.xxx).x);}
  /* a ray against the phone, in the phone's own space */
  float hit(vec3 o,vec3 d,out float id){vec3 q=B+vec3(.05,.05,.30);vec3 iv=1./(d+vec3(1e-6)),a=(-q-o)*iv,b=(q-o)*iv;vec3 n=min(a,b),f=max(a,b);float t0=max(max(n.x,n.y),n.z),t1=min(min(f.x,f.y),f.z);id=0.;if(t1<max(t0,0.))return -1.;float t=max(t0,0.);for(int i=0;i<70;i++){vec2 r=map(o+d*t);if(r.x<.0015){id=r.y;return t;}t+=r.x*.96;if(t>t1+.1)break;}return -1.;}
  const vec3 SD=vec3(-.46,.70,.545);
  /* everything around: sky, houses, sun. In the shop: a dark room with two long lamps */
  vec3 env(vec3 d,float l){if(L.z>.5){float a=smoothstep(.16,.05,abs(d.x-.25))*smoothstep(.75,.55,abs(d.z+.1))*step(0.,d.y);a+=.7*smoothstep(.10,.03,abs(d.x+.55))*smoothstep(.6,.4,abs(d.z))*step(0.,d.y);return vec3(.10,.085,.07)*(.5+.8*max(d.y,0.))+vec3(1.,.93,.82)*3.2*a;}
    vec3 sk=mix(vec3(.50,.66,.86),vec3(.13,.30,.66),smoothstep(.0,.8,d.y));float cl=smoothstep(.48,.72,fb(d.xz/(max(d.y,.05)+.25)*1.7+4.));sk=mix(sk,vec3(.95,.95,.94),cl*.8*smoothstep(.05,.3,d.y));sk+=vec3(1.,.85,.6)*(1.6*pow(max(dot(d,SD),0.),40.)+14.*smoothstep(.9985,.9995,dot(d,SD)));
    float a=atan(d.x,-d.z)*.40+.5;vec2 u=vec2(1.-abs(1.-mod(a,2.)),.70-d.y*.95);if(u.y>.02&&u.y<.98){vec3 h=lin(textureLod(street_,vec2(u.x,u.y),l).rgb);sk=mix(sk,h*1.1,smoothstep(.02,.22,u.y));}if(d.y<-.25)sk=vec3(.16,.155,.15);return sk;}
  vec3 pic(vec2 u,float e){vec3 c=lin(textureLod(screen_,u,e).rgb);if(K.z>.001){float k=K.z;vec2 n=(u-vec2(.5,.478-.03*(1.-min(k,1.))))/vec2(.907*k,.100*k)+.5;if(n.x>0.&&n.x<1.&&n.y>0.&&n.y<1.){vec4 t=textureLod(note_,n,max(0.,e-.4));c=mix(c,lin(t.rgb),clamp((t.a*255.-1.)/254.,0.,1.));}}return c;}
  vec3 shade(vec3 o,vec3 rd,float t,float id){vec3 lp=o+rd*t;vec3 n=nor(lp);vec3 wn=M*n,wp=P+M*lp,wd=M*rd;bool face=id<1.5&&n.z>.6&&d2(lp.xy)<-.10;
    vec3 sun=L.z>.5?vec3(.9,.80,.66):vec3(2.6,2.2,1.75);vec3 sd=L.z>.5?normalize(vec3(.25,.9,-.1)):SD;float gy=smoothstep(.0,3.5,wp.y);vec3 am=(L.z>.5?vec3(.20,.17,.14):mix(vec3(.10,.095,.09),vec3(.42,.48,.60),.5+.5*wn.y))*mix(.35,1.,max(gy,step(0.,wn.y)));
    float nl=max(dot(wn,sd),0.);
    if(face){vec2 u=vec2(.5+lp.x/7.02,.5-lp.y/15.18);float e=log2(max(1.,t*2300./(15.2*1400.*V.x)));vec3 sc=vec3(0.);float inb=step(d2(lp.xy),-.19);float fr=.040+.955*pow(1.-max(dot(-wd,wn),0.),5.);vec3 rn=wn;float ck=0.,dust=0.;
      if(K.w>.5){vec4 c=textureLod(crack_,u,0.);vec3 c1=textureLod(crack_,u,max(0.,e-.7)).rgb;float vis=smoothstep(0.,.05,(1.-K.y)*1.05-c.r*1.0-.0);vis*=step(K.y,.999);ck=c1.b*vis;vec2 tl=(vec2(c.g,fract(c.g*7.31))-.5)*vis*step(.0,1.);if(abs(c.g-.502)<.004)tl=vec2(0.);rn=normalize(wn+M*vec3(tl*.10,0.));vec2 off=tl*.012;u+=off*inb;dust=vis*exp(-c.r*22.)*.5;}
      if(inb>.5){sc=pic(u,e)*K.x*(L.z>.5?.95:1.15);if(K.w>.5&&K.y<.999){vec4 c=textureLod(crack_,u,0.);float w=smoothstep(0.,.05,(1.-K.y)*1.05-c.r);sc*=mix(1.,.55+.9*c.g,w*step(.004,abs(c.g-.502)));/* dead lines */sc=mix(sc,vec3(.55,1.,.65)*K.x*.8,w*step(abs(u.x-.655),.0022)*.8);sc=mix(sc,sc*vec3(.35,.2,.5),w*smoothstep(.10,.02,length((u-vec2(.80,.70))*vec2(1.,2.1))));}sc*=1.-.5*dust;}
      vec3 rf=reflect(wd,rn);vec3 ev=env(rf,3.);if(rf.y<0.)ev=vec3(.08);vec3 c=vec3(.004)+sc+ev*fr*(L.z>.5?.8:1.);c+=sun*pow(max(dot(rf,sd),0.),900.)*3.;c=mix(c,c*.35,clamp(ck*1.2,0.,1.)*.5);float gl=.35+.65*ns(lp.xy*7.+wd.xz*9.);c+=ck*gl*(vec3(.80,.86,.92)*(am*2.0+sun*.8)+sc*.45);c*=1.-.35*dust;return c;}
    vec3 al;float F=.05,ro_=.3;if(id<1.5){bool side=abs(n.z)<.80;if(side){al=vec3(.52,.53,.55);F=.6;ro_=.32;/* the little lines of the antenna and the buttons */float b=step(abs(lp.y-2.6),1.05)+step(abs(lp.y-5.0),.55);if(abs(n.x)>.7&&b>0.&&abs(lp.z)<.16)al*=.82;if(abs(abs(lp.y)-6.1)<.06)al*=.55;}else{al=vec3(.012,.030,.060);F=.05;ro_=.10;al+=.004*ns(lp.xy*90.);}}
    else if(id<2.5){al=vec3(.014,.034,.066);F=.06;ro_=.12;}else{vec2 q=lp.xy-vec2(2.02,lp.y>5.95?6.44:5.46);float r=length(q);al=r<.30?vec3(.004):vec3(.35);F=r<.30?.08:.6;ro_=.12;}
    vec3 rf=reflect(wd,wn);float fr=F+(1.-F)*pow(1.-max(dot(-wd,wn),0.),5.);vec3 ev=rf.y<-.02?vec3(.085,.08,.075):env(rf,2.+ro_*8.);vec3 h=normalize(sd-wd);float al2=ro_*ro_;float nh=max(dot(wn,h),0.),dd=nh*nh*(al2*al2-1.)+1.;float D=al2*al2/(3.14*dd*dd);return al*(am+sun*nl*.8)*(1.-F*.6)+ev*fr*(F>.3?al*1.5:vec3(1.))+sun*D*fr*nl*.20;}
  void main(){vec2 s=vec2((v.x-V.w)*V.y,v.y-V.z)/V.x;vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f),rd=normalize(f+s.x*r+s.y*u);
    vec3 c;vec3 sd=L.z>.5?normalize(vec3(.25,.9,-.1)):SD;float tg=rd.y<-.001?-ro.y/rd.y:1e5;
    if(tg>900.){c=vec3(0.);float j=h1(gl_FragCoord.xy)*6.28;for(int i=0;i<10;i++){float a=float(i)*2.4+j,q=sqrt((float(i)+.5)/10.)*.035;c+=env(normalize(rd+(r*cos(a)+u*sin(a))*q),3.5);}c/=10.;}
    else{vec3 p=ro+rd*tg;vec3 a;float l=log2(max(1.,tg*1024./(46.*1500.*V.x)/max(.12,-rd.y)*.8));if(L.z>.5){a=lin(textureLod(oak_,p.xz/vec2(60.,100.)+.3,l+.3).rgb)*vec3(.26,.27,.27);}else{a=lin(textureLod(road_,p.xz/30.,l+.6).rgb);a=a*a*1.6+a*.62;a*=.80+.4*fb(p.xz*.03);/* the white line of the parking space */float ln=smoothstep(.4,.0,abs(p.x-13.)-4.2)*smoothstep(.36,.52,fb(p.xz*.7)+.15);a=mix(a,vec3(.62,.60,.55)*(.6+.8*a.r*2.),ln*.85);}
      /* shadow of the phone */vec3 lo=(p-P)*M,ld=sd*M;float sh=1.;float id;float dp=max(0.,dot(P-p,sd));float bl=L.z>.5?.16:.030;float j=h1(gl_FragCoord.xy+3.)*6.28;float ac=0.;for(int i=0;i<10;i++){float an=float(i)*2.4+j,q=sqrt((float(i)+.5)/10.)*bl;vec3 dd=normalize(sd+vec3(cos(an),0.,sin(an))*q)*M;vec3 iv=1./(dd+1e-5),x0=(-B-lo)*iv,x1=(B-lo)*iv;vec3 n=min(x0,x1),x=max(x0,x1);float t0=max(max(n.x,n.y),n.z),t1=min(min(x.x,x.y),x.z);if(t1>max(t0,0.)){vec3 q3=lo+dd*(t0+t1)*.5;ac+=smoothstep(.25,-.25,d2(q3.xy));}}sh=1.-ac/10.;
      float cd=max(bod(lo),0.);float ao=1.-.75*exp(-cd*1.5);if(P.y>6.)ao=1.;
      vec3 sun=L.z>.5?vec3(1.25,1.05,.82):vec3(2.5,2.1,1.65),am=L.z>.5?vec3(.24,.20,.17):vec3(.36,.42,.54);c=a*(sun*max(sd.y,0.)*sh+am*ao);if(K.x>.01){float up=(M*vec3(0.,0.,1.)).y;c+=a*vec3(1.,.75,.45)*K.x*.5*exp(-cd*.7)*smoothstep(.2,.9,abs(up))*step(.02,P.y);}
      if(L.z<.5)c=mix(c,env(normalize(vec3(rd.x,.02,rd.z)),4.),smoothstep(120.,900.,tg));}
    vec3 o=(ro-P)*M,d=rd*M;float id;float t=hit(o,d,id);if(t>0.&&t<tg+.05)c=shade(o,d,t,id);
    c*=L.x;c+=L.y;c=c*(1.+c*.06)/(1.+c*.40);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.30);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;vec2 y=v-.5;c*=1.-.5*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["road", "oak", "street", "screen", "note", "crack"], RP = { road: 1, oak: 1 }, AL = { note: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform3fv(U.ro, s.ro); g.uniform3fv(U.ta, s.ta); g.uniform4f(U.V, s.f, a, s.vy, s.vx); g.uniform3fv(U.P, s.P); g.uniformMatrix3fv(U.M, false, s.M); g.uniform4f(U.K, s.on, s.heal, s.note, s.broke); g.uniform4f(U.L, s.lum, s.flash, s.shop, s.blur); g.uniform1f(U.T, s.t); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function m3(a, b, k) { return [mx(a[0], b[0], k), mx(a[1], b[1], k), mx(a[2], b[2], k)]; }
  function mul(a, b) { var o = [], i, j; for (j = 0; j < 3; j++) for (i = 0; i < 3; i++) o[j * 3 + i] = a[i] * b[j * 3] + a[3 + i] * b[j * 3 + 1] + a[6 + i] * b[j * 3 + 2]; return o; }
  function rot(x, y, z, a) { var l = Math.sqrt(x * x + y * y + z * z), c = Math.cos(a), s = Math.sin(a), k = 1 - c; x /= l; y /= l; z /= l; return [k * x * x + c, k * x * y + s * z, k * x * z - s * y, k * x * y - s * z, k * y * y + c, k * y * z + s * x, k * x * z + s * y, k * y * z - s * x, k * z * z + c]; }
  var H = [3.62, 7.7, .42];
  function low(M) { return Math.abs(M[1]) * (H[0] - .5) + Math.abs(M[4]) * (H[1] - .5) + Math.abs(M[7]) * H[2] + .42 * Math.min(1, Math.abs(M[1]) + Math.abs(M[4])); }
  function at(t, wd) {
    var o = { t: t, on: 0, heal: 0, note: 0, broke: 1, lum: ease(lin(t, 0, .8)), flash: 0, shop: 0, blur: 0, f: wd ? 1.25 : 1.0, vy: wd ? .52 : .62, vx: wd ? .69 : .5 }, X = Math.PI / 2, lie = mul(rot(0, 1, 0, .20), rot(1, 0, 0, -X)), M, y, a = 0;
    if (t < 5.6) { /* it is still falling */
      var T0 = 4.55, th, e; if (t < T0) { var q = t < 4.05 ? t * .52 : 2.106 + (t - 4.05) * (.52 + (t - 4.05) * 3.2); th = 4.85 - q * 1.42; y = t < 4.05 ? 62 - 2.1 * t : 53.5 - 2.1 * (t - 4.05) - 200 * (t - 4.05) * (t - 4.05); M = mul(mul(lie, rot(0, 1, 0, Math.PI)), rot(.62, .30, .5, th)); y = Math.max(y, low(M)); }
      else { e = t - T0; var th0 = .52, k = e < .62 ? th0 * (1 - e / .62) * (1 + 1.3 * Math.sin(e / .62 * Math.PI)) : .055 * Math.exp(-(e - .62) * 9) * Math.abs(Math.sin((e - .62) * 22)); M = mul(mul(lie, rot(0, 1, 0, Math.PI)), rot(.62, .30, .5, k)); y = low(M) + (e < .62 ? 2.6 * 4 * (e / .62) * (1 - e / .62) * .8 : 0); }
      o.broke = t < T0 ? 0 : 1; o.on = t < T0 ? 1 : 0; o.P = [0, y, 0]; o.M = M;
      var b = ease(lin(t, 0, 4.1)), c = lin(t, 4.05, 4.75); c = c * c * (3 - 2 * c); var ya = 60 - 1.6 * t, A = [mx(5, -5, b), ya - 3, mx(40, 33, b)], C = [0, ya, 0], sk = t > T0 ? Math.exp(-(t - T0) * 7) * .5 : 0;
      o.ro = m3(A, wd ? [5, 19, 21] : [5, 21, 20], c); o.ta = m3(C, [0, 1.0, 0], c); o.ro[1] += sk * Math.sin(t * 70); o.ta[0] += sk * .6 * Math.sin(t * 57); return o;
    }
    if (t < 16.9) { /* nobody wants to know */
      var g = ease(lin(t, 5.6, 11.8)), fl = ease(lin(t, 12.0, 13.3)), z = ease(lin(t, 12.2, 14.4)); a = Math.PI * (1 - fl); M = mul(lie, rot(0, 1, 0, a)); o.M = M; o.P = [0, low(M) + 1.6 * Math.sin(Math.PI * fl), 0];
      o.on = fl > .55 ? ease(lin(t, 13.0, 13.25)) * (t > 13.35 && t < 13.42 ? .25 : 1) * (t > 13.55 && t < 13.6 ? .4 : 1) : 0; o.ro = m3(m3(wd ? [5, 19, 21] : [5, 21, 20], wd ? [-11, 9, 18] : [-10, 11, 21], g), wd ? [1, 24, 9] : [1, 29, 9], z); o.ta = m3([0, 1.0, 0], [0, .9, 1], g); o.ta = m3(o.ta, [0, .4, 0], z); o.flash = Math.pow(lin(t, 16.5, 16.9), 2) * 1.6; if (t < 5.7) o.ro[1] += 0; return o;
    }
    /* fixed. Call your mother */
    o.shop = 1; o.M = mul(rot(0, 1, 0, .20 - .26 * ease(lin(t, 16.9, 22))), rot(1, 0, 0, -X)); o.P = [0, .42, 0]; o.on = 1; o.flash = 1.6 * Math.pow(1 - lin(t, 16.9, 17.5), 2); o.heal = ease(lin(t, 17.4, 19.6)); if (t > 19.7) o.broke = 0;
    var n = lin(t, 20.1, 20.7), bz = 0; o.note = n <= 0 ? 0 : 1 - Math.exp(-6 * n) * Math.cos(9 * n); [20.1, 23.2, 27.4].forEach(function (b) { if (t > b && t < b + .7) bz = 1; }); o.P[0] += bz * .035 * Math.sin(t * 160); o.M = mul(o.M, rot(0, 0, 1, bz * .004 * Math.sin(t * 131)));
    var h = ease(lin(t, 16.9, 23)); o.ro = m3(wd ? [4, 23, 11] : [4, 29, 13], wd ? [-1, 21, 7] : [-1, 26.5, 8], h); o.ta = m3([0, .4, 0], [0, .4, -.3], h); return o;
  }
  G.SebaPhone = { create: create, at: at, end: 24 };
})(window);
