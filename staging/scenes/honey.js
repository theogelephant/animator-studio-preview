/* scenes/honey.js: honey comes out of the plug on a kitchen wall. We go in through the little hole: forty thousand bees live there. One comes out to look at us, and then they all move to a field.
   The wall, the plug, the honey and its light are worked out here. Photos: the comb, the field and one bee, whose wings are moved here.
   SebaHoney.create({canvas, base}).start() then draw(SebaHoney.at(t, wide)). On the wall the units are centimeters */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,W,H,D,B[6],E[6];uniform float T,F,X;uniform sampler2D hive_,field_,bee_,wing_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  float bx(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
  /* one run of honey: where it starts, how far down it is, how fat */
  float run(vec2 p,vec2 a,float len,float r,float s){if(len<.01)return 9.;float y=clamp(p.y,a.y-len,a.y);float x=a.x+.22*sin((a.y-y)*.42+s)*smoothstep(0.,3.,a.y-y)+.10*sin((a.y-y)*1.1+s*2.);float w=r*(.62+.30*sin((a.y-y)*.8+s*3.-T*.5)*.5-.22*smoothstep(2.,0.,a.y-y));float d=length(vec2(p.x-x,(p.y-y)))-w;float e=a.y-len;float xe=a.x+.22*sin(len*.42+s)*smoothstep(0.,3.,len)+.10*sin(len*1.1+s*2.);d=smn(d,length((p-vec2(xe,e+.1))*vec2(1.,.80))-r*1.75*smoothstep(0.,1.4,len),r*1.6);return d;}
  float hon(vec2 p){float d=run(p,vec2(-.62,-2.05),F*9.-.2,.34,0.);d=smn(d,run(p,vec2(.03,-2.75),F*13.-1.4,.40,2.1),.5);d=smn(d,run(p,vec2(2.35,-5.55),F*11.-3.6,.46,4.),.6);d=smn(d,run(p,vec2(-2.2,-5.6),F*8.-3.2,.36,5.2),.6);d=smn(d,run(p,vec2(.9,-5.6),F*15.-6.5,.30,1.),.6);
    /* a line of it under the plate */float k=smoothstep(.28,.5,F);if(k>0.)d=smn(d,bx(p-vec2(.1,-5.72),vec2(3.1*k,.20),.18),.7);return d;}
  float hh(float d,float r){float k=clamp(-d/r,0.,1.);return r*sqrt(k*(2.-k));}
  /* the plate: a height */
  float plate(vec2 p){float d=bx(p,vec2(3.5,5.7),.35);float z=.52*smoothstep(.02,-.55,d)*step(d,.02);for(int i=0;i<2;i++){vec2 q=p-vec2(0.,i==0?1.95:-1.95);float e=max(length(q)-1.72,abs(q.y)-1.42);z-=.10*smoothstep(.07,.0,abs(e));z+=.05*smoothstep(.0,-.08,e);}float s=length(p)-.36;z-=.10*smoothstep(.05,0.,abs(s))-.05*smoothstep(0.,-.2,s);z-=.09*smoothstep(.07,.03,abs(p.y-p.x*.35))*step(s,-.03);return z;}
  float holes(vec2 p){float r=9.;for(int i=0;i<2;i++){vec2 q=p-vec2(0.,i==0?1.95:-1.95);r=min(r,bx(q-vec2(-.63,.34),vec2(.095,.48),.02));r=min(r,bx(q-vec2(.63,.34),vec2(.095,.40),.02));r=min(r,max(length(q-vec2(0.,-.70))-.33,-(q.y+.98)));}return r;}
  vec3 hive(vec2 s,float bl){vec2 p=vec2(H.x+s.x*H.z,H.y+s.y*H.z);/* they never stop moving */float t=T*9.;vec2 c=p*34.;vec2 j=vec2(ns(c+vec2(t,0.))-.5,ns(c+vec2(7.,t))-.5)*.0042+vec2(ns(c*.35+T*1.3)-.5,ns(c*.35-T*1.1)-.5)*.006;vec2 u=vec2(p.x/1.5,p.y);vec3 a=lin(textureLod(hive_,u,bl).rgb);float dk=1.-smoothstep(.10,.34,dot(a,vec3(.5,.4,.1)));a=mix(a,lin(textureLod(hive_,u+j*vec2(1./1.5,1.),bl).rgb),max(dk,.35));return a*vec3(1.12,1.,.82);}
  /* the bee: b = where, size, tilt; e = side, blur, light, beat */
  vec4 bee(vec2 s,vec4 b,vec4 e){vec2 d=(s-b.xy)/b.z;float c=cos(b.w),n=sin(b.w);d=mat2(c,-n,n,c)*d;d.x*=e.x;if(abs(d.x)>.85||abs(d.y)>.85)return vec4(0.);vec2 u=d+vec2(.50,.52);float l=e.y;vec4 r=vec4(0.);
    if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){/* the legs hang */vec2 q=u;q.x+=.010*sin(T*7.+u.y*9.)*smoothstep(.62,.85,u.y);r=textureLod(bee_,q,l);r.rgb=lin(r.rgb);r.a=smoothstep(.08,.96,r.a);}
    /* the wings: many places at once */vec4 w=vec4(0.);vec2 p0=vec2(.452,.386);for(int i=0;i<17;i++){float ii=(float(i)+.45*h1(gl_FragCoord.xy+fract(T)*37.))/17.;float a=mix(-.50,1.20,ii),wt=.55+.9*pow(abs(ii-.5)*2.,2.)*smoothstep(0.,.10,ii)*smoothstep(1.,.90,ii);float c2=cos(a),s2=sin(a);vec2 q=mat2(c2,s2,-s2,c2)*(u-p0);q.y*=.55;q+=p0;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 k=textureLod(wing_,q,l+1.6);w+=vec4(lin(k.rgb)*k.a,k.a)*wt;}}w/=17.;w.rgb=w.rgb/max(w.a,.001)*1.5+.10;w.a=clamp(w.a*2.6,0.,.62)*smoothstep(.0,.05,length(u-p0));
    r.rgb*=e.z;vec4 o;o.a=r.a+w.a*(1.-r.a);o.rgb=(r.rgb*r.a*(1.-w.a*.0)+w.rgb*e.z*w.a*(1.-r.a))/max(o.a,.001);return o;}
  vec3 wall(vec2 p,out float ho){
    vec2 L=normalize(vec2(-.62,.78));float e=.02+V.z*.0006;ho=0.;
    vec2 vb=vec2(ns(vec2(T*31.,1.))-.5,ns(vec2(T*29.,5.))-.5)*.030*(1.-smoothstep(3.6,5.,T))*smoothstep(.5,1.4,T);vec2 pp=p-vb;
    float pd=bx(pp,vec2(3.5,5.7),.35);
    /* late sun through a kitchen window */vec2 q=mat2(1.,.0,.38,1.)*(p-vec2(1.5,1.));vec2 g=abs(q-vec2(0.,0.))-vec2(8.2,12.5);float so=.9;float wn=smoothstep(so,-so,max(g.x,g.y))*smoothstep(.25,.25+so*.8,abs(q.x))*smoothstep(.25,.25+so*.8,abs(q.y-1.));wn*=.86+.14*ns(p*.35+T*.25);
    vec2 n=vec2(0.);vec3 a;float ao=1.;float tx=fb(p*7.)*.5+ns(p*26.)*.3;float tx2=fb((p+L*.05)*7.)*.5+ns((p+L*.05)*26.)*.3;
    vec3 sun=vec3(1.,.74,.46)*1.55,sky=vec3(.42,.52,.66)*.42;float sh=1.;
    if(pd>0.){a=vec3(.42,.58,.50);/* a green kitchen */a*=.94+.12*fb(p*.16);float b=(tx-tx2)*1.2;n=L*b;ao=.45+.55*smoothstep(0.,1.4,pd);sh=1.-smoothstep(.35,-.25,bx(pp+L*vec2(.72,.72),vec2(3.5,5.7),.35));}
    else{a=vec3(.83,.80,.72);float z=plate(pp);n=-vec2(plate(pp+vec2(e,0.))-z,plate(pp+vec2(0.,e))-z)/e*.55;}
    vec3 N=normalize(vec3(n,1.)),Ld=normalize(vec3(L*.95,.80));float nl=max(dot(N,Ld),0.)/.64;vec3 c=a*(sun*nl*wn*sh+sky*ao+vec3(.10,.07,.04));
    if(pd<0.){float gl=pow(max(dot(normalize(Ld+vec3(0.,0.,1.)),N),0.),50.);c+=sun*gl*.10*wn;}
    /* honey shadow, gold inside */float sd=hon(p+L*vec2(.42,.42));float gs=smoothstep(.22,-.20,sd);c*=mix(vec3(1.),vec3(.92,.56,.20)*.86,gs*.8);
    /* the holes */float hd=holes(pp);float hm=smoothstep(e*.8,-e*.8,hd);c=mix(c,vec3(.010,.006,.003)+vec3(.35,.15,.02)*.10*smoothstep(.0,-.3,hd),hm);ho=hm;
    /* the honey */float d=hon(p);if(d<.02){float R=.52;float h=hh(d,R),hx=hh(hon(p+vec2(.03,0.)),R),hy=hh(hon(p+vec2(0.,.03)),R);vec2 gr=-vec2(hx-h,hy-h)/.03;vec3 M=normalize(vec3(gr,.95));vec2 pr=p-M.xy*h*.75;float hd2=holes(pr-vb);vec3 u=bx(pr-vb,vec2(3.5,5.7),.35)<0.?vec3(.83,.80,.72):vec3(.42,.58,.50);u*=(sun*wn*.8+sky+.06);u=mix(u,vec3(.02,.01,.0),smoothstep(.02,-.02,hd2)*.85);vec3 ab=exp(-(h*2.3+.12)*vec3(.20,1.25,5.2));vec3 k=u*ab*1.05;
      float th=max(dot(M.xy,-L),0.);k+=vec3(1.,.40,.025)*(.16+1.15*pow(th,1.5)*(.30+wn))*(.12+h);/* light comes out on the far side */
      float f=pow(1.-M.z,3.);k+=vec3(.75,.80,.85)*f*.30;vec2 w=M.xy-L*.42;float wq=smoothstep(.17,.13,abs(w.x))*smoothstep(.17,.13,abs(w.y))*smoothstep(.010,.03,abs(w.x))*smoothstep(.010,.03,abs(w.y));k+=vec3(1.,.95,.86)*wq*1.5*(.35+wn);k+=vec3(1.,.9,.7)*pow(max(dot(M,normalize(vec3(L,.8)+vec3(0.,0.,1.))),0.),220.)*2.;
      c=mix(c,k,smoothstep(.02,-.03,d));ho*=smoothstep(-.05,.02,d);}
    return c;}
  void main(){
    vec2 s=vec2((v.x-.5)*V.w,v.y-.5);vec3 c=vec3(0.);float ho=0.;
    if(W.x>0.){vec2 p=vec2(V.x+s.x*V.z,V.y+s.y*V.z);c=wall(p,ho);
      if(W.y>0.&&ho>0.){float dd=-holes(p);vec3 k=hive(vec2(s.x,-s.y),H.w);k*=W.y*(.25+.75*smoothstep(0.,.22,dd));c=mix(c,k,ho*step(.5,p.y)*step(p.y,1.8)*step(abs(p.x),.4));}}
    else if(W.z<1.){c=hive(vec2(s.x,-s.y),H.w)*W.y;c*=1.-.45*dot(s/vec2(V.w,1.),s/vec2(V.w,1.))*2.;}
    if(W.z>0.){vec2 p=vec2(D.x+s.x*D.z,D.y-s.y*abs(D.z));vec2 u=vec2(p.x/1.7773,p.y);if(u.y>.99)u.y=.90+abs(mod(u.y-.99,.18)-.09);u.x=1.-abs(1.-abs(u.x));/* wind in the flowers */float wd=smoothstep(.36,.60,u.y);u.x+=wd*.0012*sin(u.y*60.+T*2.2+u.x*30.)*step(.30,abs(u.x-.02)+.0);vec3 k=lin(texture(field_,clamp(u,.002,.998)).rgb);k*=vec3(1.18,1.02,.84);k+=vec3(1.,.72,.35)*.10*smoothstep(.75,.0,length(u-vec2(.55,.12)));c=mix(c,k,W.z);}
    for(int i=0;i<6;i++){if(B[i].z<.001)continue;vec4 k=bee(vec2(s.x,-s.y),B[i],E[i]);c=mix(c,k.rgb,k.a);}
    c+=D.w*vec3(1.35,1.0,.55);c*=W.w;c=c/(1.+c*.20);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.30);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.014;vec2 y=v-.5;c*=1.-.45*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["hive", "field", "bee", "wing"], RP = {}, AL = { bee: 1, wing: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform4f(U.V, s.cx, s.cy, s.z, a); g.uniform4f(U.W, s.wall, s.hive, s.field, s.lum); g.uniform4f(U.H, s.hx, s.hy, s.hz, s.blur); g.uniform4f(U.D, s.dx, s.dy, s.dz, s.sun); g.uniform4fv(U["B[0]"], s.bees); g.uniform4fv(U["E[0]"], s.look); g.uniform1f(U.T, s.t); g.uniform1f(U.F, s.flow); g.uniform1f(U.X, h); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function at(t, wd) {
    var o = { t: t, wall: 0, hive: 0, field: 0, blur: 0, sun: 0, lum: ease(lin(t, 0, .8)) * 1.04, bees: [], look: [], cx: 0, cy: 0, z: 30, hx: .9, hy: .5, hz: .8, dx: .5, dy: .6, dz: 1 }, i, k, B = [], a = wd ? 1.78 : .462;
    o.flow = Math.pow(lin(t, 1.1, 8.6), 1.5) * 1.75;
    if (t < 8.6) { /* the wall, and then in through the little hole */
      o.wall = 1; k = ease(lin(t, 0, 6.2)); var y0 = wd ? -1.5 : -5.2, z0 = wd ? 21 : 29, z1 = wd ? 17 : 22.5, x0 = wd ? -6.4 : 0; o.cx = mx(x0, x0 * .82, k); o.cy = mx(y0, y0 - .4, k); o.z = mx(z0, z1, k);
      var q = lin(t, 6.2, 8.6); q = q * q * (3 - 2 * q); if (q > 0) { o.z = z1 * Math.pow(.20 / z1, q); var m = (z1 - o.z) / (z1 - .20); o.cx = mx(o.cx, 0, m); o.cy = mx(o.cy, 1.22, m); }
      o.hive = ease(lin(t, 6.9, 8.4)); if (t > 4.3 && t < 6.6) { k = lin(t, 4.3, 6.5); B.push([mx(a * .62, -a * .72, k), -.30 + .10 * Math.sin(k * 7) + (wd ? .05 : 0), wd ? .15 : .11, .12 * Math.cos(k * 7), 1, 2.2, .95]); }
    } else o.hive = 1;
    k = lin(t, 6.9, 12.4); o.hz = mx(wd ? .72 : .92, wd ? .56 : .80, ease(k)); o.hx = mx(wd ? .74 : .80, wd ? .80 : .88, k); o.hy = mx(.52, .47, k);
    if (t > 8.2 && t < 16.2) for (i = 0; i < 4; i++) { var T0 = [8.4, 9.3, 10.3, 11.2][i], u = lin(t, T0, T0 + 1.6), d = i % 2 ? 1 : -1; if (u > 0 && u < 1) B.push([d * mx(-a * .75, a * .75, u), [-.22, .08, -.32, -.05][i] + .08 * Math.sin(u * 6 + i), [.20, .30, .16, .24][i] * (wd ? 1.2 : 1), -.15 * Math.cos(u * 6 + i) * d, -d, [3.4, 4.4, 3, 3.6][i], .55]); }
    if (t > 12 && t < 17) { /* one of them comes to look at us */
      k = ease(lin(t, 12, 13.6)); u = lin(t, 15.4, 16.6); o.blur = 3.4 * ease(lin(t, 12, 13.2)); o.hz *= mx(1, 1.1, 0); var S = wd ? .80 : .43; B.push([mx(a * .5 + S * .7, wd ? .30 : .015, k) + .008 * Math.sin(t * 3.1) - u * u * (wd ? 1.7 : .8), (wd ? .02 : -.13) + .014 * Math.sin(t * 4.3) - u * u * .22, S * mx(.8, 1, k), .05 * Math.sin(t * 2.3) + .25 * u, 1, 0, mx(.75, 1.2, k)]); }
    var fl = Math.min(ease(lin(t, 15.7, 16.5)), 1 - ease(lin(t, 16.5, 17.7))); o.sun = fl * 1.6; o.field = t > 16.5 ? 1 : 0;
    if (t > 16.4) { k = ease(lin(t, 16.4, 23)); if (wd) { o.dz = mx(.96, .86, k); o.dx = mx(.8885, .77, k); o.dz = -o.dz; o.dy = mx(.49, .55, k); } else { o.dz = mx(1.04, .92, k); o.dx = mx(.52, .39, k); o.dy = mx(.70, .76, k); }
      /* they go home */ var hX = (.255 * 1.7773 * .92 - o.dx) / o.dz, hY = (.60 - o.dy) / Math.abs(o.dz); u = lin(t, 17.0, 20.4); if (u < 1) { var z = Math.pow(1 - u, 1.7); B.push([mx(hX, a * (wd ? -.25 : .30), z) + .03 * Math.sin(u * 9) * z, mx(hY, -.05, z) + .05 * Math.sin(u * 7) * z, mx(.012, wd ? .62 : .40, z), .10 * Math.sin(u * 8), wd ? -1 : 1, .6 + 3 * u, 1.15]); }
      for (i = 0; i < 5; i++) { var p = t * (.55 + i * .13) + i * 2.1, R = .06 + .035 * i; B.push([hX + Math.cos(p) * R * (1.2 + .3 * Math.sin(p * 1.7)), hY - .04 + Math.sin(p * 1.6 + i) * R * .55, .026 + .006 * (i % 3), .2 * Math.sin(p * 2), Math.sin(p) > 0 ? 1 : -1, 3.2, 1]); } }
    for (i = 0; i < 6; i++) { var b = B[i] || [0, 0, 0, 0, 1, 0, 1]; o.bees.push(b[0], b[1], b[2], b[3]); o.look.push(b[4], b[5], b[6], 0); }
    return o;
  }
  G.SebaHoney = { create: create, at: at, end: 24 };
})(window);
