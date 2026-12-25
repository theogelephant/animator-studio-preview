/* scenes/family.js: two very serious owls have their picture taken. One blinks, the other one hides. Two hundred photos later there is one, and it goes on the wall.
   The owls are one real photo: they breathe, blink, tip their heads, open and close their pupils at the flash, and hide behind the trunk. The grass behind goes up as far as the phone needs. The frame, the wall light and the camera marks are worked out here.
   SebaFamily.create({canvas, base}).start() then draw(SebaFamily.at(t, wide)). Units: pixels of a photo 1600 wide, y down */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,E,H,F,L;uniform sampler2D owls_,blade_,back_,oak_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec3 bk(vec2 p){return lin(textureLod(back_,vec2(p.x/1600.,(p.y+1400.)/2600.),0.).rgb);}
  vec3 ph(vec2 p,float l){vec2 q=p;float m=1.;if(q.y>1190.){float e=q.y-1190.;q.y=1190.-abs(mod(e+150.,300.)-150.);q.x+=e*.12;l+=min(4.,e/60.);}m*=exp(-max(p.y-1150.,0.)/230.);vec3 c=lin(textureLod(owls_,clamp(q/vec2(1600.,1200.),.001,.999),l).rgb)*mix(.05,1.,m);if(p.y<170.)c=mix(bk(p),c,smoothstep(-0.,170.,p.y));return c;}
  /* one eye: the pupil and the lid */
  void eye(inout vec3 c,vec2 q,vec2 e,vec2 pc,float an,float lid,float l){vec2 d=q-e;if(abs(d.x)>80.||abs(d.y)>70.)return;
    vec2 z=q-pc;float r=length(z);float s=H.w;if(abs(s-1.)>.01&&r<44.){float R=44.,r0=26.;float k=r<s*r0?r/s:mix(r0,R,(r-s*r0)/(R-s*r0));vec3 n=ph(pc+z*(k/max(r,.01)),l);c=mix(c,n,smoothstep(44.,40.,r));}
    if(lid>.01){vec2 n=rt(an)*d/vec2(60.,46.);float sh=smoothstep(1.13,mix(.97,.66,smoothstep(.1,-.6,n.y)),length(n));float top=mix(-1.25,1.02,lid)-.18*n.x*n.x*lid;float cov=smoothstep(top+.05,top-.05,n.y);vec3 f=ph(vec2(q.x*.96+e.x*.04,e.y-58.+(n.y+1.)*13.),l);f=mix(f,vec3(dot(f,vec3(.33)))*vec3(1.28,1.02,.74),.75)*.74+vec3(.020,.014,.008);f*=mix(.62,1.12,smoothstep(1.,-.6,abs(n.y+.1)));f*=.96+.07*sin((n.y-n.x*n.x*.25)*26.+3.*ns(q*.12));f*=mix(1.,.55,smoothstep(.34,.0,top-n.y));c=mix(c,f,cov*sh);c*=1.-.85*smoothstep(.13,.03,abs(n.y-top))*sh;}}
  vec3 at_(vec2 p,float l){float lg=768.-(p.x-820.)*.068;float hi=smoothstep(lg+5.,lg-5.,p.y);vec2 q=p;
    /* the first owl */vec2 a0=vec2(512.,405.);float fa=smoothstep(405.,262.,length((p-a0)*vec2(1.,.97)));vec2 qa=a0+rt(H.x)*(p-a0);q=mix(q,qa,fa);q.y+=2.2*sin(T*1.5)*smoothstep(420.,620.,p.y)*smoothstep(860.,760.,p.y)*smoothstep(860.,780.,p.x)*smoothstep(170.,260.,p.x);
    /* the second one, who also hides */float bl=848.-(p.y-250.)*.046;float zb=smoothstep(bl-20.,bl+20.,p.x)*smoothstep(1600.,1572.,p.x);vec2 pb=p-vec2(0.,H.z);vec2 b0=vec2(1240.,475.);float fb=smoothstep(405.,300.,length((pb-b0)*vec2(1.,1.04)))*smoothstep(lg+6.,lg-60.,p.y+H.z*0.);vec2 qb=mix(pb,b0+rt(H.y)*(pb-b0),fb);qb.y+=1.8*sin(T*1.3+1.)*smoothstep(560.,700.,pb.y);
    vec3 c=ph(q,l);if(zb*hi>.001){vec3 d;if(H.z>1.){float k=smoothstep(60.,190.,qb.y);d=k>.001?ph(qb,l):vec3(0.);d=mix(bk(p),d,k);}else d=ph(qb,l);eye(d,qb,vec2(1104.,431.),vec2(1107.,423.),-.10,E.z,l);eye(d,qb,vec2(1379.,436.),vec2(1376.,428.),.06,E.w,l);/* the trunk keeps some light away */d*=1.-.35*smoothstep(60.,0.,lg-p.y)*step(1.,H.z);c=mix(c,d,zb*hi);}
    eye(c,q,vec2(383.,341.),vec2(382.,332.),-.05,E.x,l);eye(c,q,vec2(640.,342.),vec2(639.,334.),.05,E.y,l);
    /* the blade of grass in front */vec2 g=p;g.x-=5.*sin(T*.9+p.y*.002)*smoothstep(780.,200.,p.y);if(g.y<0.)g.y=-g.y;vec2 u=(g-vec2(1430.,0.))/vec2(140.,800.);if(p.y>-700.&&u.x>0.&&u.x<1.&&u.y<1.){vec4 b=textureLod(blade_,u,l);c=mix(c,lin(b.rgb),clamp((b.a*255.-2.)/250.,0.,1.));}
    return c;}
  float bx(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
  const vec2 PC=vec2(872.,540.),PH=vec2(700.,500.);
  void main(){vec2 s=vec2((v.x-.5)*A,.5-v.y);vec2 p=C.xy+s*C.z;float px=C.z/1000.;float l=max(0.,log2(3400./1600.*px*.75));vec3 c;
    if(C.w<.5){
      if(F.x>.004){c=vec3(0.);float j=h1(gl_FragCoord.xy)*6.28;for(int i=0;i<18;i++){float a=float(i)*2.4+j,r=sqrt((float(i)+.5)/18.)*F.x*70.;c+=at_(p+vec2(cos(a),sin(a))*r,max(l,log2(1.+F.x*34.)));}c/=18.;}else c=at_(p,l);
      c*=1.+F.y*1.8;c+=F.y*F.y*vec3(.3,.3,.28);
      /* the little squares of the camera */if(F.z>.01){vec3 k=mix(vec3(.9),vec3(.10,.95,.22),F.w);for(int i=0;i<2;i++){vec2 q=p-(i==0?vec2(512.,372.):vec2(1240.,478.));float hs=i==0?196.:212.;float d=abs(bx(q,vec2(hs)));vec2 aq=abs(q);float cn=step(hs*.66,min(aq.x,aq.y));c=mix(c,k,smoothstep(px*2.1,px*1.2,d)*cn*F.z*.92*(L.y<.5||abs(L.y-1.-float(i))<.5?1.:0.));}}
      c=mix(c,vec3(dot(c,vec3(.25,.6,.15)))*vec3(1.05,1.,.92),L.z);
    }else{
      /* on the wall */vec2 q=p-PC;float d=bx(q,PH),dm=bx(q,PH+vec2(118.)),df=bx(q,PH+vec2(168.));
      float hh=ns(p*.045)+.5*ns(p*.11+7.)+.25*ns(p*.25);float h2=ns((p+vec2(5.,7.))*.045)+.5*ns((p+vec2(5.,7.))*.11+7.)+.25*ns((p+vec2(5.,7.))*.25);vec3 wall=vec3(.50,.455,.37)*(1.+(h2-hh)*.16)*(.93+.14*ns(p*.0022));
      /* window light on the wall */vec2 sl=rt(-.42)*(p-vec2(300.,-420.));float wn=smoothstep(-60.,60.,sl.x+900.)*smoothstep(1500.,1360.,sl.x)*smoothstep(26.,60.,abs(sl.x-230.));wn*=.72+.28*ns(p*.006+T*.05);float li=.42+.62*wn;
      vec2 sh=q-vec2(34.,62.);float so=bx(sh,PH+vec2(150.));wall*=1.-.62*smoothstep(110.,-60.,so);wall*=1.-.5*smoothstep(26.,0.,df);c=wall*li;
      if(df<0.){vec2 a=abs(q)-(PH+vec2(118.));bool ho=a.y>a.x;vec2 u=ho?q.xy:q.yx;vec3 o=lin(texture(oak_,u/vec2(1500.,900.)+.2).rgb);o=mix(vec3(dot(o,vec3(.33))),o,.45)*vec3(.50,.45,.40);float t=clamp(-df/50.,0.,1.);vec2 nn=ho?vec2(0.,sign(q.y)):vec2(sign(q.x),0.);float bev=smoothstep(.0,.16,t)*smoothstep(1.,.86,t);float lt=1.+(1.-bev)*(t<.5?1.:-1.)*dot(nn,vec2(-.5,-.75));c=o*lt*(li*1.05);c*=1.-.6*smoothstep(3.5,0.,abs(abs(a.x-a.y)))*step(-50.,-60.+60.*step(0.,min(a.x,a.y))-0.)*.5;}
      if(dm<0.){vec3 mt=vec3(.80,.78,.72)*(.975+.05*ns(p*.5));float in_=1.-.38*smoothstep(-46.,0.,dm)*smoothstep(40.,-40.,q.x*.4+q.y*.6+300.);c=mt*li*in_;if(d<8.){c=mt*li*(.70+.45*step(0.,q.y*PH.x-abs(q.x)*0.));}}
      if(d<0.){c=at_(p,l)*mix(.62,1.05,li*.7);c+=vec3(.9,.95,1.)*.020*wn;}
      c*=1.+F.y*1.6;c+=F.y*F.y*vec3(.7,.7,.66);
    }
    c*=L.x;c=c*(1.+c*.12)/(1.+c*.32)*1.10;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.014;vec2 y=v-.5;c*=1.-.38*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["owls", "blade", "back", "oak"], RP = { oak: 1 }, AL = { blade: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, hw; if (!s.wall && a > .8) { s.z = Math.min(s.z, 1590 / a); hw = s.z * a / 2; s.x = Math.max(hw + 4, Math.min(1596 - hw, s.x)); s.y = Math.min(s.y, 1190 - s.z / 2); } g.uniform1f(U.A, a); g.uniform4f(U.C, s.x, s.y, s.z, s.wall); g.uniform4f(U.E, s.a1, s.a2, s.b1, s.b2); g.uniform4f(U.H, s.ta, s.tb, s.duck, s.pu); g.uniform4f(U.F, s.blur, s.flash, s.af, s.lock); g.uniform4f(U.L, s.lum, s.still, s.bw, s.wd); g.uniform1f(U.T, s.life); g.drawArrays(5, 0, 4);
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
  function pop(t, a) { return t < a ? 0 : Math.exp(-(t - a) * 7); }
  function at(t, wd) {
    var o = { t: t, life: t, wall: 0, a1: 0, a2: 0, b1: 0, b2: 0, ta: 0, tb: 0, duck: 0, pu: 1.12, blur: 0, flash: 0, af: 0, lock: 0, still: 0, bw: 0, wd: wd ? 1 : 0, lum: ease(lin(t, 0, .7)) }, k;
    /* the same three views on a phone and on a wide screen */
    var A = wd ? [760, 470, 860] : [512, 560, 1330], B = wd ? [1010, 500, 860] : [1240, 640, 1330], W = wd ? [800, 540, 1000] : [838, 690, 2960];
    function cam(a, b, q) { o.x = mx(a[0], b[0], q); o.y = mx(a[1], b[1], q); o.z = mx(a[2], b[2], q); }
    if (t < 5.35) { /* everybody smile */
      o.blur = 1 - ease(lin(t, .25, 1.15)) + .55 * bump(t, 2.5, 2.9, 3.0, 3.45); cam(A, B, ease(lin(t, 2.2, 3.7))); o.z *= 1 - .035 * lin(t, 0, 5.3); o.af = lin(t, .3, .5); o.still = t < 2.9 ? 1 : 2; o.lock = (t > 1.1 && t < 2.3) || t > 3.5 ? 1 : 0;
      o.flash = pop(t, 4.75); o.pu = 1.12 - .5 * ease(lin(t, 4.78, 4.95)); var b = bump(t, 1.7, 1.78, 1.82, 1.98); o.a1 = o.a2 = b; if (t > 4.75) o.af = 0; if (t > 5.22) o.lum = 0; return o;
    }
    if (t < 8.75) { /* that was the smile */
      cam(W, W, 0); o.z *= 1.0 - .03 * lin(t, 5.35, 8.7); o.af = lin(t, 5.6, 5.8); o.lock = t > 7.9 ? 1 : 0; o.pu = mx(.62, 1.1, ease(lin(t, 5.5, 7.4))); o.b1 = o.b2 = bump(t, 6.2, 6.29, 6.33, 6.5); o.ta = -.17 * bump(t, 6.7, 7.3, 8.05, 8.4) ; o.tb = .10 * bump(t, 7.2, 7.7, 8.1, 8.45);
      k = ease(lin(t, 8.28, 8.38)); o.a1 = .52 * k; o.a2 = .86 * k; o.flash = pop(t, 8.4); if (t > 8.4) o.af = 0; if (t > 8.66) o.lum = 0; return o;
    }
    if (t < 11.7) { /* somebody blinked */
      var q = lin(t, 8.75, 11.7); o.life = 8.4; o.a1 = .52; o.a2 = .86; o.pu = .8; var f = wd ? [640, 420, 700] : [512, 470, 1120]; cam(f, [f[0], f[1], f[2] * .9], q); o.bw = 0; o.flash = .5 * pop(t, 8.75); if (t > 11.6) o.lum = 0; return o;
    }
    if (t < 17.75) { /* and the other one? */
      cam(W, W, 0); o.z *= 1.0 - .035 * lin(t, 11.7, 17.7); o.af = lin(t, 11.9, 12.1) * (1 - ease(lin(t, 12.6, 12.8))) + lin(t, 16.2, 16.4); o.af = Math.min(1, o.af); o.duck = 560 - 250 * ease(lin(t, 13.4, 14.3)) - 310 * ease(lin(t, 15.1, 15.8)); o.b1 = o.b2 = Math.max(bump(t, 14.55, 14.63, 14.67, 14.82), bump(t, 14.9, 14.97, 15.0, 15.12));
      o.ta = .20 * bump(t, 12.3, 12.8, 14.6, 15.1); o.a1 = o.a2 = bump(t, 13.0, 13.08, 13.12, 13.3); k = ease(lin(t, 16.1, 16.9)); o.ta += -.13 * k; o.tb = .15 * k; o.lock = t > 16.9 ? 1 : 0; o.flash = pop(t, 17.35); if (t > 17.35) o.af = 0; if (t > 17.66) o.lum = 0; return o;
    }
    /* two hundred photos, this one */
    o.wall = 1; o.life = 17.35; o.ta = -.13; o.tb = .15; o.pu = .85; var e = ease(lin(t, 17.75, 22.4)); cam(wd ? [820, 560, 1010] : [872, 700, 2700], wd ? [470, 640, 1900] : [872, 860, 4000], e); o.z *= 1 - .02 * lin(t, 22, 24); o.life = 17.35; o.flash = .4 * pop(t, 17.75); return o;
  }
  G.SebaFamily = { create: create, at: at, end: 24 };
})(window);
