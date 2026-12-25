/* scenes/screw.js: a bookcase that somebody builds at home. It takes four hours, one screw is left over, it's fine; then the weight goes to one side and everything comes down. Then somebody who knows builds it again.
   Real photos: the screw, the oak, the plant, the cactus, the books. The bookcase is six boards worked out here, with their light, their shadows and their weight.
   SebaScrew.create({canvas, base}).start() then draw(SebaScrew.at(t, wide)). Units: meters; the screw photo is 3000 by 2008 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,V,K,S,B[6],H[6],I[3];uniform float T,shot;uniform sampler2D left_,oak_,plant_,cactus_,books_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*9.1)*.08;}
  const float ZW=-.152;const vec3 SD=vec3(-.50,.52,.69);
  mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  /* one board: where the line enters it */
  bool box(vec3 o,vec3 d,int i,out float t,out vec3 n){t=1e5;if(H[i].w<.5)return false;mat2 r=R(-B[i].w);vec3 p=o-B[i].xyz;p.xy=p.xy*r;vec3 e=d;e.xy=e.xy*r;vec3 m=1./(e+vec3(1e-6)),q=m*p,k=abs(m)*H[i].xyz,a=-q-k,b=-q+k;float tn=max(max(a.x,a.y),a.z),tf=min(min(b.x,b.y),b.z);if(tn>tf||tf<0.||tn<0.)return false;t=tn;n=-sign(e)*step(a.yzx,a.xyz)*step(a.zxy,a.xyz);return true;}
  float dst(vec3 p){float d=1e5;for(int i=0;i<6;i++){if(H[i].w<.5)continue;vec3 q=p-B[i].xyz;q.xy=q.xy*R(-B[i].w);q=abs(q)-H[i].xyz;d=min(d,length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.));}return d;}
  vec4 it(int i,vec2 u,float lo){if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return vec4(0.);return i==0?textureLod(plant_,u,lo):i==1?textureLod(cactus_,u,lo):textureLod(books_,u,lo);}
  /* I: x, y of the foot, width, angle. The pictures stand in the middle of the shelf */
  vec2 iu(int i,vec2 p){float as=i==0?1.340:i==1?1.402:.618;float hh=I[i].z*as;vec2 q=p-I[i].xy-vec2(0.,hh*.5);q=q*R(-I[i].w);return vec2(q.x/I[i].z+.5,.5-q.y/hh);}
  float ZI(int i){return i==0?.06:i==1?.08:.02;}
  /* the sun comes through a window that is behind us, on the left */
  float win(vec3 p){vec3 q=p-SD*((p.z-ZW)/SD.z);vec2 w=q.xy-vec2(S.x,1.18);w.x+=w.y*.20;float s=.035;float f=smoothstep(-.62-s,-.62+s,w.x)*smoothstep(.62+s,.62-s,w.x)*smoothstep(-.86-s,-.86+s,w.y)*smoothstep(.86+s,.86-s,w.y);f*=1.-smoothstep(.028+s*.7,.028-s*.5,abs(w.x))*.92;f*=1.-smoothstep(.022+s*.7,.022-s*.5,abs(w.y-.10))*.92;
    vec2 lv=w*3.+vec2(T*.02,0.);float tr=smoothstep(.50,.66,fb(lv*1.3+vec2(sin(T*.4)*.05,0.))+.28*(w.x+.1));return f*(1.-.55*tr);}
  float shade(vec3 p,vec3 n,vec2 fc){float a=0.;float r0=fract(52.9829189*fract(dot(fc,vec2(.06711056,.00583715))));for(int k=0;k<6;k++){float an=(float(k)+r0)*2.39996,ra=sqrt((float(k)+.5)/6.)*.020;vec3 d=normalize(SD+vec3(cos(an)*ra,sin(an)*ra,0.));float hit=0.;for(int i=0;i<6;i++){float t;vec3 m;if(box(p+n*.0025,d,i,t,m)){hit=1.;break;}}a+=hit;}a=1.-a/6.;
    for(int i=0;i<3;i++){float t=(ZI(i)-p.z)/SD.z;if(t<=.004||I[i].z<=0.)continue;vec3 q=p+SD*t;a*=1.-it(i,iu(i,q.xy),clamp(2.+t*9.,0.,5.)).a*.96;}return a;}
  float occ(vec3 p,vec3 n){float o=0.,w=1.;for(int i=1;i<5;i++){float h=.022*float(i*i)*.55+.006;o+=(h-min(dst(p+n*h),p.y+n.y*h+.0))*w*.0+max(0.,h-dst(p+n*h))*w;w*=.62;}return clamp(1.-o*7.5,0.,1.);}
  vec3 light(vec3 alb,vec3 p,vec3 n,vec2 fc,float gl){float nl=max(dot(n,SD),0.),w=win(p);float sh=nl>0.&&w>.01?shade(p,n,fc):0.;vec3 sc=mix(vec3(1.,.93,.80),vec3(1.,.66,.36),S.y)*2.55;vec3 sky=mix(vec3(.60,.64,.70),vec3(.50,.46,.50),S.y)*(.62+.38*n.y*.6+.25*max(n.z,0.));float ao=occ(p,n);ao*=.55+.45*smoothstep(0.,.25,p.y);
    return alb*(sky*ao+sc*nl*w*sh+vec3(.30,.17,.12)*.30*ao);}
  vec3 oak(int i,vec3 q,vec3 n){vec3 h=H[i].xyz;float o=float(i);vec2 u;if(abs(n.x)>.5)u=vec2(q.y*3.+o*.3,q.z*1.2);else if(abs(n.y)>.5)u=vec2(q.x,q.z);else u=vec2(q.x,q.y+h.z);vec2 g=u*vec2(.62,.95)+vec2(o*.37+.1,o*.29);vec3 c=texture(oak_,g).rgb;c=pow(c,vec3(2.0))*1.22;c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.22,1.,.74),.35);if(abs(n.x)>.5)c*=.80;return c;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y);vec3 c;vec2 fc=gl_FragCoord.xy;
    if(shot>.5){vec2 p=F.xy+y*F.zw;float lo=max(0.,log2(F.z*dFdx(v.x))-.4);c=textureLod(left_,clamp(p/vec2(3000.,2008.),.001,.999),lo).rgb;c=pow(c,vec3(1.08))*vec3(1.05,.99,.93);}
    else{
      vec2 s=(y-V.zw)*V.xy;vec3 o=K.xyz,d=vec3(s.x+K.w,-s.y,-1.);float t=1e5;int hit=-1;vec3 n=vec3(0.);
      float tw=(o.z-ZW),tf=d.y<0.?-o.y/d.y:1e5;vec3 pw=o+d*tw,pf=o+d*min(tf,50.);vec2 fu=pf.xz;vec2 gx=dFdx(fu),gy=dFdy(fu);
      for(int i=0;i<6;i++){float a;vec3 m;if(box(o,d,i,a,m)&&a<t){t=a;n=m;hit=i;}}
      vec3 col;float base=min(tw,tf);
      if(hit>=0&&t<base){vec3 p=o+d*t;vec3 q=p-B[hit].xyz;mat2 r=R(-B[hit].w);q.xy=q.xy*r;vec3 al=oak(hit,q,n);/* the edges are a little round */vec3 e=H[hit].xyz-abs(q);e+=abs(n)*9.;float m=min(e.x,min(e.y,e.z));float ed=smoothstep(.0045,.0,m);vec3 wn=n;wn.xy=r*n.xy;al*=1.+.22*ed*step(0.,wn.y+wn.z);wn=normalize(wn+vec3(0.,.25,.25)*ed);col=light(al,p,wn,fc,0.);}
      else if(tw<tf){vec3 p=pw;/* painted wall */float r=fb(p.xy*7.)*.5+fb(p.xy*34.)*.5;vec3 al=vec3(.50,.125,.062)*(.90+.20*r);/* the white board at the foot of the wall */if(p.y<.105){al=vec3(.70,.66,.60);al*=1.-.55*smoothstep(.100,.105,p.y);al*=1.-.18*smoothstep(.004,.0,abs(p.y-.082));}
        col=light(al,p,vec3(0.,0.,1.),fc,0.);if(p.y>=.105)col*=1.-.35*smoothstep(.05,.0,p.y-.105)*step(.0,1.);}
      else{vec3 p=pf;/* long boards */float wd=.145;float k=floor(p.z/wd);float off=h1(vec2(k,3.))*2.;float lx=(p.x+off)/1.5;float bl=floor(lx);vec2 g=vec2(p.x*.55+h1(vec2(k,bl))*5.,(p.z-k*wd)*.62+h1(vec2(bl,k+9.))*7.);vec3 al=textureGrad(oak_,g,gx*vec2(.55,.62),gy*vec2(.55,.62)).rgb;al=pow(al,vec3(2.1))*vec3(.62,.50,.40)*(.82+.40*h1(vec2(k+4.,bl)));float ez=abs(fract(p.z/wd)-.5),fw=fwidth(p.z/wd);al*=1.-.65*smoothstep(.5-.010-fw,.5,ez)*smoothstep(.6,.1,fw);al*=1.-.6*smoothstep(.0022,.0,abs(fract(lx)-.0)*1.5);
        col=light(al,p,vec3(0.,1.,0.),fc,0.);/* the floor shines a little: the wall is in it */float fr=pow(1.-clamp(-d.y/length(d),0.,1.),4.);vec3 wl=vec3(.34,.10,.055)*(.5+1.6*win(vec3(p.x,.35,ZW)));col=mix(col,wl,fr*.32);}
      /* the things on the shelves */
      for(int i=0;i<3;i++){if(I[i].z<=0.)continue;float a=o.z-ZI(i);if(a>t+.0||a>base+.12)continue;vec3 p=o+d*a;vec2 u=iu(i,p.xy);float as=i==0?900.:i==1?700.:1300.;float lo=max(0.,log2(dFdx(v.x)*V.x*a/I[i].z*as)-.3);vec4 b=it(i,u,lo);if(b.a<.01)continue;vec3 al=pow(b.rgb,vec3(2.));float w=win(p);vec3 sc=mix(vec3(1.,.93,.80),vec3(1.,.66,.36),S.y);float sh=w>.02?shade(p+vec3(0.,0.,.02),vec3(0.,0.,1.),fc):0.;vec3 k=al*(mix(vec3(.66,.67,.70),vec3(.58,.50,.50),S.y)*.95+sc*1.35*w*sh);k*=.80+.20*smoothstep(1.,.85,u.y);col=mix(col,k,b.a);}
      /* what the fall leaves in the air */
      float hz=S.w*smoothstep(1.7,.0,pw.y)*smoothstep(-1.5,-.1,pw.y)*(.35+.9*fb(vec2(pw.x*2.2+T*.12,pw.y*2.6-T*.22)));col=mix(col,vec3(.46,.27,.19)*.85,clamp(hz,0.,.6));
      col*=S.z;c=col/(1.+col*.30);c=pow(max(c,0.),vec3(1./2.05));c=mix(c,c*c*(3.-2.*c),.25);}
    c+=(h1(fc+fract(T)*61.)-.5)*.020;vec2 q=y-.5;c*=1.-.38*dot(q,q);
    O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["left", "oak", "plant", "cactus", "books"], RP = { oak: 1 }, AL = { plant: 1, cactus: 1, books: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, vw = s.w, vh = vw / a;
      g.uniform4f(U.F, s.x - vw * s.ax, s.y - vh * s.ay, vw, vh); g.uniform4f(U.V, s.fov, s.fov / a, s.vx, s.vy); g.uniform4f(U.K, s.kx, s.ky, s.kz, s.px); g.uniform4f(U.S, s.sun, s.warm, s.lum, s.dust);
      ["T", "shot"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.uniform4fv(U["B[0]"], s.B); g.uniform4fv(U["H[0]"], s.H); g.uniform4fv(U["I[0]"], s.I); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  var HS = 1.72, WD = .86, TH = .013, YK = [.075, .62, 1.165, 1.707], G = 9.8, P = Math.PI;
  /* when each board shows up, in jumps, as in a film of one picture a minute */
  var IN = [[1.0, -.5, .5, 0], [1.9, .6, .3, 0], [1.4, 0, .5, -.25], [2.3, 0, .6, .2], [2.8, -.2, .6, .3], [3.4, .1, .5, -.12]];
  /* where each one ends after the fall: x, y, z, angle */
  var END = [[.16, .150, .10, .075], [.84, .032, .02, .02], [.02, .016, .0, 0], [.22, .044, .10, -.02], [.36, .078, .16, .05], [.06, .118, .05, -.06]];
  var T0 = 12.9, T1 = 13.62;
  function pose(t, wd) {
    var B = new Float32Array(24), H = new Float32Array(24), I = new Float32Array(12), th = 0, i, u;
    var good = t < 12.3 || t >= 17; if (!good) { th = .012 * sm(lin(t, 12.3, 12.45)) + .010 * sm(lin(t, 12.62, 12.74)); if (t > T0) th += .55 * Math.pow((Math.min(t, T1) - T0) / (T1 - T0), 2.3); }
    var S = Math.sin(th), C = Math.cos(th), fr = Math.max(0, t - T1);
    for (i = 0; i < 6; i++) {
      var side = i < 2, x, y, z = 0, a;
      if (side) { x = (i ? 1 : -1) * WD / 2 + HS / 2 * S; y = HS / 2 * C; a = P / 2 - th; } else { u = YK[i - 2]; x = u * S; y = u * C; a = 0; }
      if (fr > 0 && !good) { var e = END[i], vy = -(side ? HS / 2 : YK[i - 2]) * S * 1.5, d = i === 0 ? .06 : 0, f = Math.max(0, fr - d), yy = y + vy * f - .5 * G * f * f, land = (-vy * 0 + 1) * Math.sqrt(2 * Math.max(.02, y - e[1]) / G) * .82 + d, k = Math.min(1, fr / land), kk = k * k * (3 - 2 * k), bo = fr > land ? Math.exp(-(fr - land) * 9) * Math.abs(Math.sin((fr - land) * 16)) * .035 * (i % 3 ? 1 : .5) : 0;
        y = Math.max(yy, e[1]) + bo; if (k >= 1) y = e[1] + bo; x = mx(x, e[0], kk); z = mx(0, e[2], kk); a = mx(a, e[3], k * k) + bo * (i % 2 ? 1 : -1) * .5; }
      var on = 1; if (t < 6.2) { var q = IN[i]; on = t >= q[0] ? 1 : 0; u = 1 - lin(t, q[0], q[0] + .34); u = Math.round(u * 4) / 4; x += q[1] * u * .5; z += q[2] * u; a += q[3] * u * 1.4; if (i === 4 && t < 4.0) a += .06; }
      B.set([x, y, z, a], i * 4); H.set([side ? HS / 2 : WD / 2 - TH, TH, .15, on], i * 4);
    }
    /* plant, cactus, books */
    var top = [[-.17, 3, .30], [.20, 1, .15], [-.05, 2, .37]], fin = [[.66, .05, 1.42], [.16, .165, -.05], [-.36, .02, .10]];
    for (i = 0; i < 3; i++) { var p = top[i], h = YK[p[1]] + TH, x1 = p[0] + h * S + (good ? 0 : (t > T0 ? .10 * Math.pow(lin(t, T0, T1), 2) : 0)), y1 = h * C, an = 0, w = p[2]; if (t < 9.6) w = 0; if (!good) an = -.10 * lin(t, T0, T1);
      if (fr > 0 && !good) { var E2 = fin[i], ld = Math.sqrt(2 * Math.max(.05, y1 - E2[1]) / G) + .05 * i + (i === 1 ? .22 : 0), kq = Math.min(1, fr / ld), b2 = fr > ld ? Math.exp(-(fr - ld) * 7) * Math.abs(Math.sin((fr - ld) * 13)) * .05 : 0; x1 = mx(x1, E2[0], kq); y1 = y1 + (E2[1] - y1) * kq * kq + b2 + (i === 1 ? .35 * kq * (1 - kq) : 0); an = mx(an, i === 1 ? E2[2] + 0 : E2[2], kq) + (i === 1 ? Math.sin(kq * P) * .5 : 0) + b2 * (i === 1 ? 2.2 : .6) * Math.cos((fr - ld) * 13); }
      I.set([x1, y1, w, an], i * 4); }
    return [B, H, I];
  }
  function at(t, wd) {
    var o = { t: t, T: t, shot: t >= 6.2 && t < 9.6 ? 1 : 0, w: 1, x: 0, y: 0, ax: .5, ay: .5 }, p = pose(t, wd); o.B = p[0]; o.H = p[1]; o.I = p[2];
    /* the leftover screw */
    var z = lin(t, 6.2, 9.6); o.w = wd ? mx(3000, 2800, z) : mx(925, 840, z); o.x = wd ? 1500 : 705; o.y = wd ? 1004 : 1000; o.ax = wd ? .5 : .5; o.ay = wd ? .5 : .49; if (wd) { o.ax = .5; }
    /* the room: hours go by on the wall */
    var hr = t < 6.2 ? t / 6.2 : 1; o.sun = t < 6.2 ? mx(-.55, .35, Math.floor(hr * 14) / 14) : t < 17 ? .30 : -.12; o.warm = t < 6.2 ? hr * .55 : t < 17 ? .75 : .05; o.lum = t >= 17 ? 1.06 : 1; o.dust = t > 13.9 && t < 17 ? .62 * sm(lin(t, 13.9, 14.5)) * (1 - .75 * sm(lin(t, 14.8, 17))) : 0;
    var e = lin(t, 17, 21), g = t < 6.2 ? lin(t, 0, 6.2) : t < 17 ? lin(t, 9.6, 17) : e, sk = t > T1 + .30 ? Math.exp(-(t - T1 - .30) * 6) * .012 : 0;
    o.kz = 3.6; o.fov = wd ? 1.05 : .455; o.fov *= t < 6.2 ? mx(1.04, 1, g) : t < 17 ? mx(1.0, .97, g) : mx(.97, 1.0, ease(e)); o.vx = wd ? .62 : .5; o.vy = wd ? .54 : .40; o.ky = wd ? 1.0 : 1.03; o.kx = 0; o.px = 0;
    if (t >= 9.6 && t < 17) { var pn = ease(lin(t, 13.3, 14.4)); o.kx = pn * (wd ? .1 : .30); o.ky -= pn * (wd ? .10 : .22); }
    o.fov *= t >= 9.6 && t < 17 && !wd ? 1 + .16 * ease(lin(t, 13.2, 14.3)) : 1; o.kx += sk * Math.sin(t * 71); o.ky += sk * Math.sin(t * 83);
    return o;
  }
  W.SebaScrew = { create: create, at: at, end: 21 };
})(window);
