/* scenes/tow.js: one car on one road. The lights blink, the sky turns, the battery goes, the stars come out. Then other lights come down the road, and it leaves on the truck when the sun comes up.
   The road, the sky and the car are one real photo; the hours, the stars and every light on it are worked out here.
   SebaTow.create({canvas, base}).start() then draw(SebaTow.at(t, wide)). Units: the photo is 1600 x 2400 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,C,HL,BC;uniform float T,night,dawn,lampI,st,flare;uniform sampler2D road_,car_,lamp_,mask_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,-s*p.x+c*p.y);}
  float box(vec2 p,vec2 c,vec2 h,float r){vec2 d=abs(p-c)-h+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
  const vec2 VP=vec2(790.,1668.);
  vec2 mir(vec2 u){u.x=abs(u.x);u.x=u.x>1.?2.-u.x:u.x;float b=.948;if(u.y>b){float z=mod((u.y-b)/.050,2.);u.y=b+.050*(z>1.?2.-z:z);}return clamp(u,vec2(.002),vec2(.998));}
  float star(vec2 p,float n,float cut){vec2 q=p/n,i=floor(q),f=fract(q)-.5;float h=h1(i+n);if(h<cut)return 0.;vec2 o=(vec2(h1(i+7.),h1(i+19.))-.5)*.7;float d=length(f-o)*n;return exp(-d*d/(1.1+2.2*pow(h1(i+3.),6.)))*(.35+.9*pow(h1(i+31.),3.))*(.75+.25*sin(T*5.+h*90.));}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=F.xy+y*F.zw;float px=F.z*fwidth(v.x);
    vec2 u=mir(p/vec2(1600.,2400.));vec3 r=texture(road_,u).rgb;vec3 mk=texture(mask_,u).rgb;float sky=mk.r;if(p.y<500.)sky=1.;
    float gd=smoothstep(1690.,1830.,p.y);
    /* the hours */
    float lr=dot(r,vec3(.33));vec3 dk=r*1.12;vec3 ng=mix(vec3(lr),r,.45)*vec3(.26,.36,.58)*mix(1.,.55,sky*smoothstep(1100.,1650.,p.y))+vec3(.004,.007,.016);
    vec3 dw=r*mix(vec3(1.9,1.75,1.75),vec3(1.75,1.28,1.02),smoothstep(700.,1600.,p.y))+vec3(.20,.085,.045)*smoothstep(500.,1600.,p.y)*sky+gd*r*vec3(.45,.5,.5);
    vec3 col=mix(dk,ng,night);col=mix(col,dw,dawn);
    if(st>0.&&sky>.01){vec2 q=rot(p-vec2(980.,420.),-T*0.+BC.w);float s=star(q,34.,.72)*.75+star(q+400.,19.,.86)*.42+star(q+900.,90.,.55)*1.25;float mw=exp(-pow(dot(q-vec2(-120.,200.),vec2(.72,.69))/150.,2.))*(.5+.8*ns(q*.006)*ns(q*.017+4.));s+=star(q+77.,9.,.80)*.30*mw;col+=(vec3(.86,.92,1.)*s*1.7+vec3(.10,.11,.16)*mw)*sky*st*smoothstep(1660.,1350.,p.y+0.);}
    /* the ground, lit by whoever is coming */
    vec2 cp=VP+(p-VP-vec2(0.,C.y))/C.x;vec2 cu=(cp-vec2(440.,1690.))/vec2(730.,530.);bool in_=cu.x>0.&&cu.y>0.&&cu.x<1.&&cu.y<1.;
    float S=HL.z;float on=HL.w;
    if(on>0.&&gd>0.){vec2 d=(p-vec2(HL.x,HL.y+60.*S))/vec2(1.,.42);float I=on*620.*S/(length(d)+130.*S+40.);float sh=0.;if(p.y>1960.&&C.z>0.){float kk=(p.y-2120.)/max(60.,2120.-HL.y);float xl=478.+(478.-HL.x)*kk,xr=1132.+(1132.-HL.x)*kk;float so=14.+max(0.,p.y-2120.)*.16;sh=smoothstep(xl-so,xl+so,p.x)*smoothstep(xr+so,xr-so,p.x)*smoothstep(2060.,2160.,p.y);}
      col+=mix(r,vec3(lr),.8)*vec3(3.7,3.2,2.5)*I*gd*(1.-.93*sh)*(.75+.5*ns(p*vec2(.03,.055)));}
    if(BC.z>0.&&gd>0.){vec2 d=(p-vec2(BC.x,1900.))/vec2(1.,.40);col+=r*vec3(5.2,2.5,.5)*BC.z*500./(length(d)+260.)*gd;}
    if(lampI>0.&&C.z>.5){float d=length((p-VP-(vec2(805.,2262.)-VP)*C.x-vec2(0.,C.y))/vec2(400.,80.)/C.x);col+=r*vec3(1.9,.16,.12)*lampI*exp(-d*d);}
    /* the lights far away */
    if(on>0.){for(int i=0;i<2;i++){vec2 q=vec2(HL.x+(i==0?-62.:62.)*S,HL.y);float d=length(p-q);float R=15.*S+1.2;col+=vec3(1.,.95,.84)*on*(6.*exp(-d*d/(R*R))+.55*exp(-d/(34.*S+6.))+.10*S*exp(-d/(230.*S+20.)));float sr=abs(rot(p-q,.10).y);col+=vec3(.9,.93,1.)*on*.16*S*exp(-sr/2.4)*exp(-d/(330.*S+10.));}}
    /* the truck: the bed, the frame behind the cab, the bar of lights on top */
    if(C.w>0.){vec2 q=cp;float e=px/C.x;float a=min(box(q,vec2(805.,1710.),vec2(268.,136.),34.),box(q,vec2(805.,1556.),vec2(200.,13.),6.));a=min(a,box(q,vec2(805.,2196.),vec2(372.,26.),5.));a=min(a,box(q,vec2(805.,2262.),vec2(300.,46.),8.));a=min(a,min(box(q,vec2(540.,2290.),vec2(66.,96.),22.),box(q,vec2(1070.,2290.),vec2(66.,96.),22.)));
      vec3 b=mix(vec3(.030,.032,.040),vec3(.105,.085,.088),dawn)*(.8+.4*smoothstep(1560.,1850.,q.y));b+=vec3(.16,.09,.06)*dawn*smoothstep(8.,0.,abs(a+4.))*smoothstep(1900.,1540.,q.y);
      float win=box(q,vec2(805.,1628.),vec2(176.,30.),12.);b=mix(b,mix(vec3(.05),vec3(.42,.27,.21),dawn)*(.8+.3*(1700.-q.y)/60.),smoothstep(e,-e,win));
      if(abs(q.y-2196.)<11.&&abs(q.x-805.)<340.){float z=fract((q.x-805.)/92.);b=mix(b,z<.5?vec3(.55,.05,.05):vec3(.62),.55+.3*dawn);}
      for(int i=0;i<2;i++){float d=box(q,vec2(805.+(i==0?-344.:344.),2240.),vec2(20.,13.),4.);b=mix(b,vec3(1.,.13,.07),smoothstep(e,-e,d));a=min(a,d);}
      float gs=smoothstep(1.,0.,length((q-vec2(805.,2384.))/vec2(430.,40.)));col*=1.-.75*gs;
      col=mix(col,b,smoothstep(e,-e,a));for(int i=0;i<2;i++){float d=length(q-vec2(805.+(i==0?-344.:344.),2240.));col+=vec3(1.,.10,.05)*.35*exp(-d/46.);}
      for(int i=0;i<2;i++){float f=pow(max(0.,sin(T*8.+(i==0?0.:2.4))),6.);vec2 z=q-vec2(805.+(i==0?-120.:120.),1556.);float d=length(z);col+=vec3(1.,.55,.10)*f*(2.4*exp(-d*d/500.)+.75*exp(-d/60.)+.20*exp(-d/330.));}}
    /* the car */
    if(in_&&C.z>0.){vec4 c=texture(car_,cu);float a=smoothstep(.02,.98,c.a);if(a>.002){vec3 b=c.rgb/1.6;float lb=dot(b,vec3(.33));vec3 k=mix(b*1.15,mix(vec3(lb),b,.5)*vec3(.38,.50,.76),night);k=mix(k,mix(max(vec3(0.),b-.045),vec3(max(0.,lb-.045)),.62)*vec3(2.7,2.3,2.2)*(1.+0.*lb)+max(0.,b.r-max(b.g,b.b)-.05)*vec3(1.6,.1,.08)+vec3(.030,.024,.026)*(1.+.6*smoothstep(1950.,1720.,cp.y)),dawn);
        float gl=texture(mask_,cp/vec2(1600.,2400.)).g;float back=on*S*1.15+BC.z*.5;vec3 bc=mix(vec3(1.,.93,.80),vec3(1.,.55,.12),clamp(BC.z*.5/(back+.001),0.,1.));
        if(back>0.){float up=textureLod(car_,cu-vec2((HL.x-805.)/730.*-.030,.020),3.).a,sd=textureLod(car_,cu+vec2(sign(cu.x-.5)*.016,0.),3.).a;float rm=clamp(1.-min(up,sd),0.,1.);float dirl=smoothstep(.95,.05,abs(cp.x-HL.x)/760.);k+=bc*back*(1.25*pow(rm,2.2)*(1.-gl)*dirl*smoothstep(2080.,1800.,cp.y)+gl*smoothstep(.105,.30,lb*1.9)*.85*exp(-abs(cp.x-HL.x)/520.));}
        vec3 lp=texture(lamp_,cu).rgb;k+=lp*lampI*1.18;col=mix(col,k,a);}}
    if(lampI>0.&&C.z>0.){for(int i=0;i<2;i++){float d=length((cp-vec2(i==0?524.:1076.,1938.))*vec2(.8,1.));col+=vec3(1.,.09,.05)*lampI*.26*exp(-d/85.);}}
    /* glare over everything when it stops in front of you */
    if(on>0.){float d=length(p-HL.xy);col+=vec3(1.,.93,.80)*on*S*S*(.30*exp(-d/420.));}
    if(BC.z>0.)col+=vec3(1.,.50,.10)*BC.z*(.55*exp(-length(p-BC.xy)/90.)+.12*exp(-length(p-BC.xy)/560.));
    col*=1.-.55*smoothstep(2330.,2900.,p.y)*(1.-flare);col=mix(col,1.-exp(-col*1.1),smoothstep(.6,1.1,max(col.r,max(col.g,col.b)))*.5);
    col=mix(col+vec3(1.6,1.5,1.3)*flare*flare,vec3(1.,.97,.90),smoothstep(.5,1.,flare));col+=(h1(p*3.1+T)-.5)*.016;O=vec4(clamp(col,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["road", "car", "lamp", "mask"], RP = {}, AL = { car: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a, x = s.x - kw * s.ax, y = s.y - kh * s.ay;
      g.uniform4f(U.F, x, y, kw, kh); ["T", "night", "dawn", "lampI", "st", "flare"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); ["C", "HL", "BC"].forEach(function (k) { if (U[k]) g.uniform4fv(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  var NIGHT = 3.0, DEAD = 8.9, COME = 11.0, STOP = 14.4, FLASH = 15.0, GO = 15.2;
  function blink(t) { var p = (t % .82) / .82; return p < .5 ? Math.min(1, p * 14) : Math.max(0, 1 - (p - .5) * 9); }
  function at(t, wd) {
    var ng = sm(lin(t, NIGHT, NIGHT + 4.2)), bat = 1 - sm(lin(t, 4.6, DEAD)) * .93, lamp = t < DEAD ? .10 * bat + blink(t) * bat : 0; if (t > DEAD - .5 && t < DEAD) lamp *= Math.abs(Math.sin(t * 41));
    /* the lights come from far away, a little to the left of the car, and stop right there */
    var k = lin(t, COME, STOP), z = k * k * (3 - 2 * k), S = .05 / (1 - .95 * Math.min(1, z * 1.0)); S = Math.min(1, S); var on = t > COME && t < FLASH + .3 ? Math.min(1, (t - COME) * 1.6) : 0;
    var hx = mx(640, 452, Math.pow(S, .8)), hy = mx(1684, 1905, S) + (S < .98 ? Math.sin(t * 13) * 2.2 * S : 0);
    var f = Math.pow(Math.max(0, Math.sin((t - COME) * 8)), 6), bz = on && t > 12.2 ? f * Math.min(1, S * 1.5) : 0;
    var fl = t < FLASH ? Math.pow(lin(t, STOP - .1, FLASH), 2.2) : 1 - sm(lin(t, FLASH + .05, FLASH + 1.1)), dw = t > FLASH ? 1 : 0;
    var g = lin(t, GO + .5, 23.5), s = 1 / (1 + 6.2 * Math.pow(g, 1.7)), up = dw ? -74 * s + Math.sin(t * 9) * 1.4 * s * Math.min(1, g * 9) : 0;
    var c1 = sm(t / 7), c2 = sm(lin(t, COME, STOP)), c3 = sm(lin(t, FLASH, 20)), V = wd ? { w: 2050 - 190 * c1 - 60 * c2 + 190 * c3, x: 805, ax: .67, y: 1880 - 60 * c3, ay: .60 } : { w: 900 - 60 * c1 - 40 * c2 + 110 * c3, x: 800, ax: .5, y: 1925 - 150 * c3, ay: .455 - .02 * c3 };
    return { t: t, T: t % 20, night: dw ? 0 : ng, dawn: dw, lampI: dw ? 0 : lamp, st: dw ? 0 : sm(lin(t, NIGHT + 1.2, NIGHT + 4.6)) * (1 - .5 * S * on), flare: Math.max(0, fl), C: [dw ? s : 1, up, 1, dw], HL: [hx, hy, S, dw ? 0 : on], BC: [hx, hy - 210 * S, dw ? 0 : bz, .10 * sm(lin(t, NIGHT, 9)) * 3.2 + t * .004], w: V.w, x: V.x, ax: V.ax, y: V.y, ay: V.ay };
  }
  W.SebaTow = { create: create, at: at, end: 20 };
})(window);
