/* scenes/treat.js: a black dog, a yellow wall and one cookie. He was told to wait. His eyes go where the cookie goes; we get so close that the cookie is in his eyes; he says nothing. Okay. One bite. He wants another one.
   Real photos: the dog, the hand, the cookie. How he looks, blinks, tilts his head and chews is worked out here on the photo itself.
   SebaTreat.create({canvas, base}).start() then draw(SebaTreat.at(t, wide)). Units: the photo of the dog is 1 wide and .718 high, y goes down */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,C,L,H,D,E;uniform vec3 B;uniform float T;uniform sampler2D dog_,hand_;
  const vec2 EL=vec2(.2907,.2414),ER=vec2(.5486,.2536),NO=vec2(.396,.430),NK=vec2(.45,.62);const float ER_=.0345,HT=.71795;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  vec4 hnd(vec2 q,float lod){vec2 e=rt(H.z)*q/H.w;vec2 u=(e+vec2(625.,235.))/vec2(880.,1100.);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 k=textureLod(hand_,u,lod);k.rgb=lin(k.rgb);k.a=clamp((k.a-.02)*1.03,0.,1.);k.rgb*=mix(.12,1.,smoothstep(.0,.42,u.x+(1.-u.y)*.12));k.a*=smoothstep(.0,.03,u.x);return k;}
  vec4 dt(vec2 q){float x=q.x;if(q.y>HT){x=.55+(x-.55)/(1.+(q.y-HT)*.75);}vec2 u=vec2(x,min(q.y,HT-.002)/HT);if(u.x<.002||u.x>.998||u.y<.002)return vec4(0.);vec4 k=texture(dog_,u);k.rgb=lin(k.rgb);if(q.y>HT-.05)k.rgb*=mix(1.,.0,smoothstep(HT-.05,HT+.06,q.y));return k;}
  /* one eye: it turns inside its place, and the lid comes down */
  void eye(inout vec4 k,vec2 q,vec2 c,float sg){vec2 e=(q-c)/ER_;float r=length(e*vec2(1.,1.04));if(r>1.45)return;
    if(r<1.){vec2 f=e-L.xy*vec2(.86,.56)*(1.-r*r*r);vec4 z=dt(c+f*ER_);float in_=smoothstep(1.,.90,r);k=mix(k,z,in_);
      k.rgb*=1.+.22*in_;
      if(E.z>0.){/* the cookie, small, in the eye */vec2 g=(e-vec2(.10+.05*sin(T*1.3),.10))*vec2(1.+.25*e.x*e.x,1.+.25*e.y*e.y);vec4 h=vec4(0.);vec2 z2=rt(-.62)*g*vec2(590.);vec2 u=(z2+vec2(625.,235.))/vec2(880.,1100.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)h=textureLod(hand_,u,2.6);h.a=smoothstep(.3,.8,h.a)*smoothstep(330.,250.,length(z2));k.rgb=mix(k.rgb,lin(h.rgb)*.95,h.a*E.z*smoothstep(.95,.55,r)*.72);k.rgb+=B*.10*E.z*smoothstep(.98,.7,r)*smoothstep(.2,-.9,e.y);}
      k.rgb*=1.-.45*smoothstep(.72,1.,r);}
    float bl=C.w;if(bl>0.){float ly=mix(-1.25,1.05,bl)-.30*(1.-e.x*e.x*.8)*(1.-bl)+.12*e.x*e.x;float m=smoothstep(1.40,1.08,r)*smoothstep(.06,-.06,e.y-ly);vec2 s=vec2(e.x*1.04,-1.42-(ly-e.y)*.42);vec4 f=dt(c+s*ER_);f.rgb*=.95+.35*smoothstep(.5,.0,abs(e.y-ly+.35));f.rgb*=1.-.75*smoothstep(.16,.0,abs(e.y-ly));k=mix(k,vec4(f.rgb,1.),m);k.rgb*=1.-.5*smoothstep(.30,.0,e.y-ly)*step(ly,e.y)*step(r,1.1);}}
  vec4 dog(vec2 p,out vec2 q){float w=1.-smoothstep(.46,.72,p.y+.10*abs(p.x-.42));q=NK+rt(-C.z*w)*(p-NK);
    q.y+=.0035*sin(T*1.9)*(1.-w)*smoothstep(.5,.9,p.y);
    /* the nose is closer to you than the ears */
    vec2 a=q-NO,b=q-vec2(.42,.29);float d=1.05*exp(-dot(a,a)*62.)+.55*exp(-dot(b,b)*20.);q-=D.xy*d*w;
    /* chewing */
    float j=exp(-pow((q.y-.545)*13.,2.))*exp(-pow((q.x-.405)*7.,2.));q.y-=L.w*j*.020;q.x-=L.w*j*.006;
    /* the ears hear something */
    float er=E.w*(smoothstep(.22,.05,q.x)+smoothstep(.66,.80,q.x))*smoothstep(.55,.25,q.y);q.y+=er*.035;
    vec4 k=dt(q);eye(k,q,EL,1.);eye(k,q,ER,-1.);
    /* crumbs */
    if(D.w>0.){for(int i=0;i<22;i++){float f=float(i);vec2 c=vec2(.285+.24*h1(vec2(f,2.)),.455+.10*h1(vec2(f,7.)));c.y+=.03*pow(abs(c.x-.405)*8.,2.)*.2;if(abs(c.x-.396)<.05&&c.y<.49)c.y+=.045;float s=.0010+.0046*pow(h1(vec2(f,4.)),2.5);vec2 g=q-c;g*=rt(f);g*=vec2(1.,.75+.8*h1(vec2(f,8.)));g+=.0026*(vec2(ns(q*520.+f),ns(q*520.+f+9.))-.5);float r=length(g*vec2(1.,1.2));k.rgb*=1.-.55*D.w*smoothstep(s*1.7,s*.7,length(g-vec2(.0012,.0018)));vec3 cc=vec3(.52,.29,.10)*(.75+.7*h1(floor(q*1600.)))*(1.15-.5*clamp(dot(g/s,vec2(.5,.7)),-1.,1.));k.rgb=mix(k.rgb,cc,D.w*smoothstep(s,s*.75,r));}}
    return k;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=C.xy+(y-V.zw)*V.xy;vec3 c;
    c=B*(1.06-.30*length((p-vec2(.1,.05))*vec2(.55,.7)))*(.97+.06*fb(p*vec2(70.,60.)));
    vec2 pd=(p-NO)/D.z+NO;
    /* his shadow on the wall */
    vec2 sq=pd-vec2(.055,.045);float sh=0.;if(sq.y>-.1){vec2 su=vec2(sq.x,min(sq.y,HT-.01)/HT);if(su.x>0.&&su.x<1.&&su.y>0.)sh=textureLod(dog_,su,6.).a;}c*=1.-.30*sh;
    vec2 qq;vec4 k=dog(pd,qq);
    /* light from the wall on the edge of the hair */
    float ed=k.a*(1.-textureLod(dog_,clamp(vec2(qq.x,min(qq.y,HT)/HT),0.,1.),4.5).a);k.rgb=k.rgb*1.28+B*.09*ed;
    c=mix(c,k.rgb,k.a);
    /* what waiting does */
    if(E.x>0.){vec2 a=vec2(.485,.540);float l=E.x,x=pd.x-a.x-.004*sin(pd.y*30.+T*2.)*(pd.y-a.y)*6.,yy=pd.y-a.y;float wd=mix(.0042,.0012,smoothstep(0.,.7,yy/l));if(yy>-.004&&yy<l&&abs(x)<wd){float n=x/wd;c=mix(c,c*1.2+vec3(.07,.08,.10),.7);c+=vec3(.9)*smoothstep(.35,.0,abs(n+.45));c+=vec3(.25)*smoothstep(.3,.0,abs(n-.7));}}
    if(E.x>0.||E.y>0.){vec2 z=vec2(pd.x-.4855,pd.y-.540-E.x-E.y);float s=.0085;z.y*=z.y<0.?.62:1.;float r=length(z)/s;if(r<1.){vec3 n=vec3(z/s,sqrt(1.-r*r));c=c*.8+vec3(.05,.06,.075);c+=vec3(1.)*pow(clamp(dot(n,normalize(vec3(-.5,-.6,.6))),0.,1.),30.)+vec3(.35)*pow(clamp(dot(n,normalize(vec3(.4,.7,.4))),0.,1.),6.);}}
    /* the table, with its cloth */
    float te=.690+.010*pow(abs(p.x-.45)*1.2,2.);if(D.z<1.02&&p.y>te){float z=.30/(p.y-te+.115);vec2 g=vec2((p.x-.45)*z*2.0,z*2.3);g+=.012*vec2(fb(p*4.),fb(p*4.+7.));vec2 fw=fwidth(g*2.);vec2 st=smoothstep(.25-fw,.25+fw,abs(fract(g*2.)-.5));float th=ns(vec2(p.x*z*620.,z*620.));vec3 bl=vec3(.030,.110,.300);vec3 t=mix(vec3(.80,.77,.70),bl,(st.x+st.y)*.5);t*=.90+.12*th;t*=.86+.26*fb(vec2(p.x*z*5.,z*7.));
      t*=mix(.45,1.,smoothstep(0.,.10,p.y-te));t+=B*.05*smoothstep(.25,.0,p.y-te);t+=.22*vec3(1.,.95,.85)*exp(-pow((p.y-te-.004)*240.,2.));
      vec2 sq2=(p-vec2(.46,te))*vec2(1.6,5.5);t*=1.-.55*exp(-dot(sq2,sq2));
      if(H.y<4.){t*=1.-.55*hnd(p-H.xy-vec2(.07,.13),6.).a;}
      c=mix(c,t,smoothstep(te,te+.0025,p.y));}
    /* the hand with the cookie, close to you */
    if(H.y<4.){float s=hnd(p-H.xy-vec2(.035,.045),5.).a;c*=1.-.42*s;vec4 h=hnd(p-H.xy,0.);vec3 hc=h.rgb*vec3(1.42,1.30,1.12)+B*.012;c=mix(c,hc,h.a);}
    c*=L.z;c=c/(1.+c*.10);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.18);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;vec2 vq=y-.5;c*=1.-.30*dot(vq,vq);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["dog", "hand"], RP = {}, AL = { dog: 1, hand: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, q = s.bg || [.80, .42, .002];
      g.uniform4f(U.V, s.wid, s.wid / a, s.vx, s.vy); g.uniform4f(U.C, s.cx, s.cy, s.tilt || 0, s.blink || 0); g.uniform4f(U.L, s.lx || 0, s.ly || 0, s.lum === undefined ? 1 : s.lum, s.chew || 0);
      g.uniform4f(U.H, s.hx || 0, s.hy === undefined ? 9 : s.hy, s.hr || 0, s.hs || .0009); g.uniform4f(U.D, s.ux || 0, s.uy || 0, s.big || 1, s.crumb || 0); g.uniform4f(U.E, s.drool || 0, s.drop || 0, s.refl || 0, s.ear || 0); g.uniform3f(U.B, q[0], q[1], q[2]);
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
  /* quick eyes: they jump and stay */
  function jump(t, K) { var v = K[0][1]; for (var i = 1; i < K.length; i++) v = mx(v, K[i][1], sm(lin(t, K[i][0], K[i][0] + .13))); return v; }
  function blink(t, L) { var b = 0; L.forEach(function (x) { if (t > x && t < x + .30) b = Math.max(b, Math.sin((t - x) / .30 * Math.PI)); }); return b; }
  function at(t, wd) {
    var o = { t: t, T: t, lum: 1 };
    /* the cookie */
    var x0 = wd ? .06 : .40, X = key(t, [[0, x0], [3.4, x0], [4.4, wd ? -.12 : .20], [5.0, wd ? -.12 : .20], [6.2, wd ? .86 : .68], [6.7, wd ? .86 : .68], [7.6, wd ? .30 : .42], [99, wd ? .30 : .42]]), yb = wd ? .80 : .90;
    var Y = key(t, [[0, 2.2], [1.1, 2.2], [2.4, yb], [3.4, yb], [4.4, yb - .05], [6.2, yb - .06], [7.6, yb], [12.45, yb], [12.8, 2.4], [99, 2.4]]);
    o.hx = X + .006 * Math.sin(t * 5.1) * (t > 10 ? 1.6 : .6); o.hy = Y + .005 * Math.sin(t * 4.3 + 1); o.hr = -.62 + (X - .4) * -.45; o.hs = wd ? .00078 : .00108; if (t > 12.8) o.hy = 9;
    /* where he looks */
    var fol = sm(lin(t, 1.9, 2.1)) * (1 - sm(lin(t, 10.6, 10.75))), lg = .10, kx = key(t - lg, [[0, x0], [3.4, x0], [4.4, wd ? -.12 : .20], [5.0, wd ? -.12 : .20], [6.2, wd ? .86 : .68], [6.7, wd ? .86 : .68], [7.6, .42], [99, .42]]);
    o.lx = fol * Math.max(-.85, Math.min(.85, (kx - .42) * 3.2)); o.ly = fol * .72;
    if (t > 7.0) o.ly *= 1 - .55 * ease(lin(t, 7.0, 8.0));
    if (t > 13.6) { o.lx = jump(t, [[13.6, 0], [15.4, -.6], [15.9, .55], [16.5, 0]]); o.ly = jump(t, [[13.6, .3], [15.4, .45], [16.5, 0]]); }
    o.ux = .052 * o.lx; o.uy = .022 * o.ly;
    o.ear = .5 * sm(lin(t, 1.6, 1.8)) * (1 - sm(lin(t, 2.6, 3.4))) + .8 * sm(lin(t, 11.6, 11.75)) * (1 - sm(lin(t, 13, 13.4))) + .6 * sm(lin(t, 16.6, 16.8)); o.ear *= -1;
    o.blink = Math.max(blink(t, [.7, 3.1, 6.6, 9.4, 14.6, 18.6]), .30 * sm(lin(t, 10.8, 11.0)) * (1 - sm(lin(t, 11.55, 11.65))));
    o.tilt = -.05 * ease(lin(t, 4.9, 6.1)) * (1 - ease(lin(t, 6.8, 7.6))) + .15 * sm(lin(t, 16.6, 17.05)) - .012 * Math.sin(t * .9);
    o.drool = t < 11.1 ? .16 * Math.pow(lin(t, 8.8, 11.1), 1.8) : t < 12.4 ? .16 * Math.exp(-(t - 11.1) * 9) * .3 : 0; if (o.drool < .004) o.drool = 0; o.drop = t > 11.1 && t < 11.75 ? .16 + 3.2 * (t - 11.1) * (t - 11.1) - o.drool : 0;
    o.refl = ease(lin(t, 7.2, 8.0)) * (1 - ease(lin(t, 10.1, 10.8)));
    /* one bite */
    var b = t < 12.95 ? Math.pow(lin(t, 12.2, 12.62), 2.2) : 0; o.big = 1 + 5.5 * b; if (t >= 12.3 && t < 13.35) o.lum = t < 12.62 ? 1 - .9 * Math.pow(lin(t, 12.42, 12.62), 2) : 0; if (t >= 13.35) o.lum = ease(lin(t, 13.35, 13.75));
    if (t > 12.9) o.crumb = 1; o.chew = t > 13.3 ? Math.max(0, Math.sin((t - 13.3) * 11)) * (1 - ease(lin(t, 15.0, 15.6))) : 0;
    var z = ease(lin(t, 6.9, 8.3)) * (1 - ease(lin(t, 9.9, 10.9))), A = wd ? 2.0 : .84, Z = wd ? .98 : .43, f = ease(lin(t, 16.5, 20)) * .10;
    o.wid = mx(A, Z, z) * (1 - f); o.vx = wd ? .67 : .5; o.vy = wd ? mx(.44, .42, z) : mx(.29, .33, z);
    o.cx = mx(wd ? .44 : .445, .42, z); o.cy = mx(wd ? .36 : .30, .255, z);
    if (t < 12.95 && b > 0) { o.cy += b * .1; }
    return o;
  }
  W.SebaTreat = { create: create, at: at, end: 21 };
})(window);
