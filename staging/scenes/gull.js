/* scenes/gull.js: a silver taco trailer by the sea and a seagull on the roof. Then one taco on a wood counter; the seagull comes in from the side, he is just looking, he does not blink; the taco is gone in half a second. We always make two.
   The trailer, the sea, the wood, the seagull, the taco and the lime are photos. His beak opens, his pupil gets small, he blinks.
   SebaGull.create({canvas, base}).start() then draw(SebaGull.at(t, wide)). Units: the screen is 1000 high, x = 0 in the middle, y down */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,B,K,M,E,X;uniform sampler2D truck_,sea_,wood_,gull_,taco_,lime_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec4 ta(sampler2D s,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(s,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-2.)/252.,0.,1.));}
  void over(inout vec3 c,vec4 k){c=mix(c,k.rgb,k.a);}
  vec4 taco(vec2 p,vec2 at,float w,float r,float px,float sq){vec2 q=rt(-r)*(p-at)/w;q.y/=sq;vec2 u=q/vec2(1.,.8217)+.5;return ta(taco_,u,max(0.,log2(px*1223./w)));}
  /* the line where his beak closes, in his own photo */
  float ml(float x){return x<350.?mix(858.,780.,clamp((x-272.)/78.,0.,1.)):x<520.?mix(780.,745.,(x-350.)/170.):x<640.?mix(745.,705.,(x-520.)/120.):x<740.?mix(705.,655.,(x-640.)/100.):mix(655.,634.,clamp((x-740.)/105.,0.,1.));}
  vec2 st(vec2 q){if(q.y>1400.)q.y=1400.+600.*(1.-exp(-(q.y-1400.)/600.));if(q.x>1200.&&q.y>1000.){float k=smoothstep(1000.,1300.,q.y);float x2=1200.+400.*(1.-exp(-(q.x-1200.)/400.));q.x=mix(q.x,x2,k);}return q;}
  vec4 gs(vec2 q,float l){return ta(gull_,st(q)/vec2(1638.,2048.),l);}
  vec4 gull(vec2 q,float px,float up){float l=max(0.,log2(px/B.w));vec2 H=vec2(760.,662.);
    /* upper half only */if(up>.5){vec4 k=gs(q,l);k.a*=smoothstep(3.,-3.,q.y-ml(q.x))*smoothstep(720.,690.,q.x);return k;}
    float o=K.x*(1.-smoothstep(690.,840.,q.x));vec2 r=H+rt(o)*(q-H);vec4 k=gs(q,l);bool top=q.y<ml(q.x);
    if(q.x<840.&&K.x>.002){vec4 d=gs(r,l);if(!top){if(r.y>ml(r.x)+1.&&r.x<840.)k=d;else{/* inside his mouth */float dp=smoothstep(330.,700.,q.x);k=vec4(mix(vec3(.55,.13,.05),vec3(.16,.02,.02),dp),smoothstep(300.,360.,q.x)*step(ml(q.x),q.y)*step(r.y,ml(r.x)+1.));if(q.x<640.)k.a*=smoothstep(520.,700.,q.x);}}}
    /* the eye */vec2 e=q-vec2(914.,468.);float d=length(e);if(d<42.){float f=d/36.;vec2 q2=vec2(914.,468.)+e*mix(1.,mix(1./K.y,1.,smoothstep(.30,.95,f)),1.);k=gs(q2,l);float g=exp(-dot(e-vec2(-9.,-11.),e-vec2(-9.,-11.))/14.);k.rgb+=g*1.1;}
    vec2 le=e/vec2(50.,38.);if(dot(le,le)<1.&&K.z>.01){float yl=mix(-38.,40.,K.z);vec3 sk=vec3(.50,.52,.54)*(.86+.2*ns(e*.4))*(1.-.25*smoothstep(12.,0.,yl-e.y));k.rgb=mix(k.rgb,sk,smoothstep(2.,-2.,e.y-yl)*smoothstep(1.,.86,dot(le,le)));}
    k.rgb*=1.12;return k;}
  void main(){vec2 s=vec2((v.x-.5)*A*1000.,(1.-v.y)*1000.);float ip=1000./(float(textureSize(sea_,0).x)*0.+1000.);vec3 c=vec3(0.);float bp=1.;bp=1.;
    if(X.x<.999){/* the trailer */vec2 u=vec2(X.y,X.z)+(s-vec2(0.,500.))/X.w;float l=max(0.,log2(1./X.w));vec2 w=u;w.y-=0.;vec3 a=lin(textureLod(truck_,clamp(w,0.,2047.)/vec2(2048.,2050.),l).rgb);
      float sky=smoothstep(620.,300.,u.y)*smoothstep(.0,.12,a.b-a.r*.6);a*=vec3(1.22,1.08,.98)*1.12;a=mix(a,min(a,1.)*min(a,1.)*(3.-2.*min(a,1.)),.75);
      /* a little sun walks over the metal */float g=exp(-pow((u.x*.8+u.y*.5-(700.+T*170.))/150.,2.));a+=vec3(1.,.93,.78)*g*.16*smoothstep(.12,.5,dot(a,vec3(.33)))*smoothstep(560.,800.,u.y);a=mix(vec3(dot(a,vec3(.3,.6,.1))),a,1.12);a*=vec3(1.05,1.,.93);a=pow(a,vec3(1.18));c=a;}
    if(X.x>.001){vec2 p=vec2(C.x,C.y)+(s-vec2(0.,500.))*C.z;float px=C.z;vec3 a;float hz=330.,ed=470.;
      /* sky and sea, out of focus */{vec2 q=vec2(p.x*.62+750.+T*1.2,p.y*1.30+283.);if(q.y>712.)q.x+=sin(q.y*.16+T*1.7)*2.2+sin(q.y*.07-T*1.1)*2.5;q.x=q.x<0.?-q.x:q.x;a=lin(textureLod(sea_,vec2(q.x,clamp(q.y,2.,1078.))/vec2(1500.,1080.),1.2).rgb);a*=vec3(1.06,1.04,.98)*1.10;float gl=step(712.,q.y)*smoothstep(.62,1.15,ns(vec2(q.x*.055+T*.3,q.y*.13-T*.4))*.6+ns(vec2(q.x*.14-T*.2,q.y*.33+T*.3))*.6)*smoothstep(1000.,760.,q.y);a+=vec3(1.,.96,.85)*gl*.14;}
      /* the counter */if(p.y>ed-2.){float D=1./(p.y-hz+40.);vec2 g=vec2(p.x*D*260.,D*52000.);vec2 u=vec2(g.x*2.2+930.,g.y*3.2+120.);vec2 uv=u/vec2(1400.,2100.);uv.x=abs(mod(uv.x+1.,2.)-1.);float l=clamp(log2(px*D*260.*2.2*1.4),0.,7.);vec3 w=lin(textureLod(wood_,uv,l).rgb);w*=vec3(1.18,1.05,.92)*1.12;w*=.72+.34*smoothstep(ed,720.,p.y);
        a=mix(a,w,smoothstep(ed-1.5,ed+1.5,p.y));a=mix(a,vec3(.95,.86,.70),.55*smoothstep(4.,0.,abs(p.y-ed-3.))*step(ed,p.y));}
      /* shadows on the wood */float sh=0.;{vec2 q=(p-vec2(M.x+M.z*.05,M.y+M.z*.31))/vec2(M.z*.56,M.z*.13);sh=max(sh,.80*exp(-pow(dot(q,q),1.6))*(1.-K.w));q=(p-vec2(M.x+M.z*.13,M.y+M.z*.24))/vec2(M.z*.62,M.z*.20);sh=max(sh,.50*exp(-pow(dot(q,q),1.4))*(1.-K.w));
        q=(p-vec2(E.x+4.,E.y+26.))/vec2(46.,13.);sh=max(sh,.75*exp(-pow(dot(q,q),1.5)));
        /* his own shadow comes first */q=(p-vec2(B.x+330.*B.w,610.))/vec2(560.*B.w,120.);sh=max(sh,.52*exp(-pow(dot(q,q),1.3)));}
      a*=mix(vec3(1.),vec3(.20,.17,.19),sh*smoothstep(ed,ed+20.,p.y));
      /* crumbs */if(E.w>.001)for(int i=0;i<15;i++){float f=float(i);vec2 h=vec2(h1(vec2(f,1.3)),h1(vec2(f,7.7)));float tm=E.w;vec2 v0=vec2((h.x-.55)*210.,-(130.+h.y*230.));float land=.16+h.y*.55;float t1=min(tm*1.6,land*1.9);vec2 m0=vec2(E.x-M.z*.68,E.y-M.z*.2);vec2 q=m0+vec2(0.,18.)+vec2(v0.x*t1*1.1,v0.y*t1+300.*t1*t1);q.y=min(q.y,m0.y+ (h.y-.35)*95.+22.);float r=(5.+7.*h1(vec2(f,3.1)))*(M.z/300.);vec2 d=(p-q);vec2 dd=rt(h.x*6.)*d/vec2(r*1.7,r*.8);float w=1.+.25*(ns(d*.4+f)-.5);vec2 su=vec2(.28+h.x*.45,.42+h.y*.38)+d/vec2(1223.,1005.)*2.6;vec3 cc=lin(textureLod(taco_,su,1.).rgb)*1.1;vec2 e=(d-vec2(2.,r*.6))/vec2(r*2.,r*.7);a*=1.-.6*exp(-dot(e,e));a=mix(a,cc*(1.15-.4*dd.y),smoothstep(w,w*.8,length(dd)));}
      /* the lime */{vec2 q=rt(-E.z)*(p-E.xy)/92.;vec4 k=ta(lime_,q+.5,max(0.,log2(px*617./92.)));k.rgb*=1.15;over(a,k);}
      /* the taco, he, and the taco in his beak */float sq=.80;if(K.w<.5){vec4 k=taco(p,M.xy,M.z,M.w,px,sq);k.rgb*=1.16*(1.-.25*smoothstep(M.y,M.y+M.z*.36,p.y));k.rgb*=1.-.45*sh*0.;over(a,k);}
      if(B.x<1500.){vec2 q=vec2(268.,858.)+rt(-B.z)*(p-B.xy)/B.w;over(a,gull(q,px,0.));if(K.w>.5){vec4 k=taco(p,M.xy,M.z,M.w,px,sq);k.rgb*=1.10;over(a,k);over(a,gull(q,px,1.));}}
      c=mix(c,a,X.x);}
    c*=C.w;c=c*(1.+c*.10)/(1.+c*.26)*1.08;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.20);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.012;vec2 y=v-.5;c*=1.-.28*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["truck", "sea", "wood", "gull", "taco", "lime"], RP = { wood: 1 }, AL = { gull: 1, taco: 1, lime: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      g.uniform1f(U.A, w / h); g.uniform1f(U.T, s.t); [["C", s.x, s.y, s.z, s.lum], ["B", s.bx, s.by, s.br, s.bs], ["K", s.open, s.pup, s.lid, s.carry], ["M", s.tx, s.ty, s.tw, s.tr], ["E", s.lx, s.ly, s.lr, s.crumb], ["X", s.mix, s.sx, s.sy, s.sz]].forEach(function (q) { g.uniform4f(U[q[0]], q[1], q[2], q[3], q[4]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function E(t, a, b) { return ease(lin(t, a, b)); }
  function at(t, wd) {
    var bs = wd ? .54 : .36, X = wd ? 250 : -52, Y = wd ? 392 : 408, TX = wd ? 130 : -92, TY = wd ? 640 : 588, TW = wd ? 340 : 262, OFF = wd ? 760 : 420, k, q;
    var o = { t: t, lum: E(t, 0, .7), x: 0, y: 500, z: 1, bx: OFF, by: Y + 20, br: 0, bs: bs, open: 0, pup: 1, lid: 0, carry: 0, tx: TX, ty: TY, tw: TW, tr: 0, lx: TX + TW * .60, ly: TY + TW * .20, lr: 0, crumb: 0 };
    /* the trailer, then one step closer */
    k = E(t, 4.0, 4.9); o.mix = E(t, 4.35, 4.85); q = lin(t, 0, 4.4); o.sz = (wd ? .80 : .545) * (1 + .10 * q) * (1 + 1.1 * k * k); o.sx = mx(wd ? 1024 : 1030, 900, k); o.sy = mx(wd ? 900 : 950, 1180, k) - 26 * q * (wd ? 1 : 0); if (!wd) o.sy = Math.max(500 / o.sz, Math.min(2050 - 500 / o.sz, o.sy));
    /* one taco */
    k = E(t, 4.3, 6.4); o.z = mx(.80, 1, k); o.x = mx(TX * .7, 0, k); o.y = mx(TY - 90, 500, k);
    /* he comes in, a little at a time */
    k = .46 * E(t, 7.5, 8.2) + .30 * E(t, 8.9, 9.4) + .24 * E(t, 10.5, 11.0); o.bx = mx(OFF, X, k); o.br = -.02 + .03 * Math.sin(t * .9) - .10 * E(t, 10.5, 11) + .12 * (E(t, 9.7, 9.9) - E(t, 10.2, 10.4)); o.by = Y + 20 * (1 - k) + 3 * Math.sin(t * 1.7);
    function lid(a) { var u = (t - a) / .24; if (u > 0 && u < 1) o.lid = Math.sin(u * 3.1416); } lid(8.45); lid(9.55); lid(20.9); lid(22.3);
    /* closer: only the eye */
    k = E(t, 11.7, 13.0) - E(t, 13.75, 14.1); if (k > 0) { o.z = mx(1, wd ? .30 : .26, k); o.x = mx(0, X + 650 * bs - (wd ? 60 : 0), k); o.y = mx(500, Y - 390 * bs + (wd ? 30 : 42), k); } o.pup = 1 + .55 * E(t, 12.0, 12.9) - .95 * E(t, 13.05, 13.2) + .4 * E(t, 14, 14.4);
    /* gone */
    if (t > 14.35) { var a = E(t, 14.35, 14.62), b = E(t, 14.86, 15.55), gx = TX + TW * .34, gy = TY - TW * .06; o.open = .42 * E(t, 14.42, 14.56) - .20 * E(t, 14.64, 14.74); o.bx = mx(mx(o.bx, X + 46, E(t, 14.25, 14.4)), gx, a); o.by = mx(o.by, gy, a); o.br = mx(o.br, -.42, a);
      if (t > 14.68) { o.carry = 1; o.crumb = Math.max(.001, t - 14.68); }
      o.bx = mx(o.bx, OFF + (wd ? 330 : 260), b); o.by = mx(o.by, Y - 190, b); o.br = mx(o.br, .16, b);
      if (t > 14.68 && t < 17.6) { q = o.br + .42; o.tx = o.bx - TW * .34 * Math.cos(q) - 0; o.ty = o.by + TW * .06 + TW * .34 * Math.sin(-q) * -1 * 1; o.tr = q * 1.2 - .25 * E(t, 14.68, 14.95); }
      o.lr = 5.2 * (1 - Math.exp(-Math.max(0, t - 14.66) * 2.2)); o.lx += 34 * (1 - Math.exp(-Math.max(0, t - 14.66) * 2.2)); if (t < 15.5) { q = Math.exp(-(t - 14.6) * 5) * 7 * (t > 14.6 ? 1 : 0); o.x += Math.sin(t * 53) * q; o.y += Math.cos(t * 47) * q; }
      if (t > 15.6) { o.bx = 2000; } }
    /* we always make two */
    if (t > 17.6) { k = 1 - Math.pow(1 - lin(t, 17.6, 18.9), 3); o.carry = 0; o.open = .16 * (E(t, 22.7, 22.9) - E(t, 23.2, 23.45)); o.tr = .05 * Math.sin(k * 3.1416); o.tx = mx(-(wd ? 1100 : 480), TX, k); o.ty = TY; k = .52 * E(t, 20.0, 20.7) + .10 * E(t, 21.5, 21.9); o.bx = t > 19.9 ? mx(OFF, X, k) : 2000; o.by = Y + 14 + 3 * Math.sin(t * 1.7); o.br = -.02 + .03 * Math.sin(t * .9); }
    return o;
  }
  G.SebaGull = { create: create, at: at, end: 24 };
})(window);
