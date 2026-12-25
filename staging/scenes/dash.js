/* scenes/dash.js: a real instrument cluster seen from the driver's seat, at night. A little orange light, a strip of tape on it, the needle that climbs, every light at once, silence. Then morning, and only one light left: the gas.
   One photo of one cluster, in units of 1800 x 1200; its needle is cut out so it can really move, the warning lights sit where the photo has them. The city outside is filmed.
   SebaDash.create({canvas, base}).start() then draw(SebaDash.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D dash_,icons_,needle_,tape_,city_,day_;
uniform vec2 C,k;uniform vec4 tp;uniform float L[9];uniform float px,tilt,T,R,day,pw,nd,st,go;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float no(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){return no(q)*.5+no(q*2.1+7.)*.27+no(q*4.3+3.)*.15+no(q*8.7)*.08;}
vec3 one(vec2 q,float f){q=clamp(q,vec2(.006,.008),vec2(.994,.992));return li(textureLod(city_,(vec2(mod(f,8.),floor(f/8.))+q)/8.,0.).rgb);}
/* the filmed city: 64 frames, back and forth */
vec3 town(vec2 q){float f=R*12.;float a=mod(f,126.),b=mod(f+1.,126.);a=a>63.?126.-a:a;b=b>63.?126.-b:b;return mix(one(q,floor(a)),one(q,floor(b)),fract(f));}
const vec3 OR=vec3(1.,.36,.03),RD=vec3(1.,.035,.02),GN=vec3(.07,.95,.22);
vec2 rot(vec2 q,float a){float c=cos(a),s=sin(a);return vec2(c*q.x-s*q.y,s*q.x+c*q.y);}
void main(){vec2 s=(v*2.-1.);float w=1.+tilt*s.y;vec2 p=C+vec2(s.x*k.x,-s.y*k.y)/w;vec3 c;
  float e=-34.+58.*pow((p.x-900.)/900.,2.);
  /* outside */
  vec2 q=vec2((p.x-900.-(C.x-900.)*.5)/1500.+.5,(p.y-C.y*.45+790.)/844.);q=.5+(q-.5)/(1.+.035*R);
  vec3 far=town(vec2(q.x,q.y+.02))*1.25;vec3 dy=li(textureLod(day_,clamp(vec2((p.x-900.-(C.x-900.)*.6)/2400.+.5,(p.y-C.y*.3+760.)/800.),.0,1.),0.).rgb)*1.5;far=mix(far,dy,day);
  far=mix(far,vec3(.50,.52,.55)*(.25+.9*dot(far,vec3(.33))+.12),st*smoothstep(.36,.75,fbm(vec2(p.x*.0042,p.y*.0042+T*.55)+fbm(p*.006+T*.1))*1.15-.15*smoothstep(0.,-700.,p.y-e)));
  if(p.y<e-2.){c=far*mix(1.,.86,smoothstep(-60.,0.,p.y-e));}
  else{
    vec2 u=p/vec2(1800.,1200.);u=1.-abs(1.-abs(u));float l=max(0.,log2(2.25/px*1.)-.3);
    vec3 a=li(textureLod(dash_,u,l).rgb);float lum=dot(a,vec3(.3,.58,.12));
    /* its own light */
    float mark=smoothstep(.12,.45,lum);vec3 lit=a*mix(.10,1.25,pw);
    /* street lights going over it */
    vec3 sw=vec3(0);for(int i=0;i<3;i++){float fi=float(i),x0=mod(R*(560.+fi*90.)+fi*1500.,4600.)-1400.;float g=exp(-pow((p.x+p.y*.55-x0-500.)/(230.+fi*70.),2.));sw+=g*(i==1?vec3(1.,.62,.30):i==2?vec3(.80,.90,.45):vec3(1.,.86,.66));}
    vec3 env=mix(sw*go*1.0+vec3(.10,.11,.12),vec3(1.9,1.65,1.35)*(.75+.5*smoothstep(1300.,100.,p.y)),day);
    c=lit+(a*2.2+.0075)*env;
    /* the glass has the city in it */
    vec3 gl=textureLod(city_,(vec2(3.,3.)+clamp(vec2(u.x*.6+.2,.75-u.y*.5),.05,.95))/8.,5.).rgb;c+=li(gl)*.03*(1.-day)*smoothstep(1100.,200.,p.y);
    float rim=exp(-max(0.,p.y-e)/9.);c+=rim*mix(vec3(.10,.09,.05),vec3(.55,.42,.32),day);
    c*=1.-smoothstep(1166.,1199.,p.y)*.985;
    /* the warning lights */
    vec2 iu=(p-vec2(600.,200.))/vec2(1180.,820.);vec4 m=vec4(0);if(iu.x>0.&&iu.x<1.&&iu.y>0.&&iu.y<1.)m=textureLod(icons_,iu,max(0.,log2(2./px)-.3));
    float ch=(p.y>343.&&p.y<492.&&abs(p.x-893.)<101.)?1.:0.;c+=m.r*ch*.010*(1.+3.*day);
    vec2 P[9];P[0]=vec2(900.,419.);P[1]=vec2(729.,419.);P[2]=vec2(1053.,419.);P[3]=vec2(893.,541.);P[4]=vec2(896.,744.);P[5]=vec2(893.,950.);P[6]=vec2(893.,284.);P[7]=vec2(655.5,927.);P[8]=vec2(1702.,590.);
    for(int i=0;i<9;i++){if(L[i]<.003)continue;vec2 d=p-P[i];float r=length(d);vec3 K=(i==0||i==7)?OR:(i==5||i==6||i==8)?RD:GN;
      vec2 B=i==1?vec2(58.,64.):i==2?vec2(57.,64.):i==0?vec2(96.,60.):i==3?vec2(78.,46.):i==4?vec2(78.,50.):i==5?vec2(62.,60.):i==6?vec2(70.,58.):vec2(44.);float in_=step(abs(d.x),B.x)*step(abs(d.y),B.y);
      c=mix(c,K*1.15+vec3(.10,.05,.02),m.r*in_*L[i]);c+=K*L[i]*(m.g*.16*smoothstep(150.,20.,r)+.055*exp(-r*r/9000.)+.012*exp(-r/190.));}
    /* the temperature needle */
    vec2 H=vec2(1477.,823.);for(int j=0;j<2;j++){vec2 z=p-H-(j==0?vec2(7.,13.):vec2(0));if(length(p-H)<117.)break;z=H+rot(z,-nd);vec2 nu=(z-vec2(1050.,770.))/vec2(325.,110.);if(nu.x>0.&&nu.x<1.&&nu.y>0.&&nu.y<1.){vec4 t=textureLod(needle_,nu,max(0.,log2(2.25/px)-.3));if(j==0)c*=1.-.6*t.a;else c=mix(c,li(t.rgb)*(mix(.16,1.35,pw)+env*.7),t.a);}}
    /* the tape */
    if(tp.w>.01){float up=tp.w-1.;vec2 z=rot(p-tp.xy,-tp.z)/(1.+max(0.,up));vec2 tu=z/vec2(272.,82.6)+.5;vec2 su=(rot(p-tp.xy-vec2(3.,6.)-max(0.,up)*vec2(30.,90.),-tp.z))/vec2(272.,82.6)+.5;
      if(su.x>0.&&su.x<1.&&su.y>0.&&su.y<1.)c*=1.-.62*textureLod(tape_,su,2.5).a*min(1.,1./(1.+up*4.));
      if(tu.x>0.&&tu.x<1.&&tu.y>0.&&tu.y<1.){vec4 t=textureLod(tape_,tu,max(0.,log2(5.1/px)-.3));vec3 y=li(t.rgb);float ink=smoothstep(.10,.30,y.g);float under=exp(-dot((p-P[0])/vec2(62.,30.),(p-P[0])/vec2(62.,30.)));
        y=y*(env*.55+.075+vec3(.05,.03,.015)*pw)+OR*L[0]*(m.g*ch*.55+under*.30)*mix(.18,1.,ink)*min(1.,exp(-up*6.));c=mix(c,y,t.a);}}
  }
  c*=1.12;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;c*=1.-mix(.62,.3,day)*dot(g,g);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.016;O=vec4(c,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); }
    var N = ["dash", "icons", "needle", "tape", "city", "day"], AL = { needle: 1, tape: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx = s.k, ky = kx / a;
      g.uniform2f(U.C, s.C[0], s.C[1]); g.uniform2f(U.k, kx, ky); g.uniform1f(U.px, o.canvas.width / (2 * kx)); g.uniform1fv(U["L[0]"], s.L); g.uniform4f(U.tp, s.tp[0], s.tp[1], s.tp[2], s.tp[3]);
      ["tilt", "T", "R", "day", "pw", "nd", "st", "go"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function on(t, a, b) { return t >= a && t < (b || 1e9) ? 1 : 0; }
  function at(t, wd) {
    var dq = .04, Tm = [2.1, 3.7, 5.9, 7.1, 9.7, 10.7, 13.0, 15.0];
    /* the light, the tape, the hot needle, everybody, the gas */
    function way(a, b, c, d, e, f) { return key(t, [[0, a], [Tm[0], a + (f || 0)], [Tm[1], b], [Tm[2], b + (f || 0) * dq], [Tm[3], c], [Tm[4], c + (f || 0) * dq], [Tm[5], d], [Tm[6], d], [Tm[7], e], [18, e]]); }
    var hot = key(t, [[6.7, 59.6], [9.3, 113], [12.3, 113], [13.1, 0], [14.2, 0], [15.6, 59.6]]), fl = t > 7.4 && t < 12.3 ? Math.sin(t * 23) * .5 * Math.min(1, t - 7.4) : 0, all = on(t, 10.9, 12.45), bl = Math.sin(t * 9.5) > -.1 ? 1 : 0;
    var chk = t < 1.5 ? 0 : t < 1.58 ? .6 : t < 1.66 ? .1 : t < 12.45 ? 1 : 0, j = on(t, 12.45, 12.75) * Math.sin(t * 70) * 5 * (12.75 - t) / .3 + on(t, 4.36, 4.55) * -7 * (4.55 - t) / .19;
    var fall = Math.max(0, t - 10.15), tp = t < 4.2 ? [0, 0, 0, 0] : [900 + fall * 46, 421 + fall * fall * 760, -.045 + key(t, [[9.75, 0], [10.15, .34]]) + fall * 1.5, 1 + key(t, [[4.2, .9], [4.36, 0], [9.75, 0], [10.15, .05]]) + fall * .5];
    var R = t < 11.6 ? t : 11.6 + (1 - Math.exp(-(t - 11.6) * 1.6)) / 1.6, dy = key(t, [[13.2, 0], [15.4, 1]]);
    return { t: t, T: t, R: R, go: t < 11.6 ? 1 : Math.max(0, 1 - (t - 11.6) / .8), C: [way(893, wd ? 745 : 893, wd ? 1180 : 1350, wd ? 830 : 893, wd ? 900 : 560), way(wd ? 20 : -90, wd ? 440 : 500, wd ? 650 : 770, wd ? 685 : 690, wd ? 750 : 730, wd ? 210 : 360) + j], k: way(wd ? 850 : 340, wd ? 440 : 205, wd ? 610 : 385, wd ? 800 : 350, wd ? 800 : 390, wd ? -60 : -24),
      tilt: way(.05, .10, .07, .02, .05), day: dy, pw: t < 12.45 ? 1 - .5 * on(t, 12.2, 12.26) : key(t, [[14.3, 0], [14.7, 1]]) * .9, nd: (hot + fl) * Math.PI / 180, st: key(t, [[8.4, 0], [11, .8], [13.2, 1], [14.6, 0]]),
      tp: tp, L: [chk, all * bl, all * bl, all, all, all, t > 8.7 && t < 12.45 ? (all ? 1 : bl) : 0, t < 12.45 ? all : key(t, [[14.9, 0], [15.0, 1]]), t > 9.1 && t < 12.45 ? 1 : 0] };
  }
  W.SebaDash = { create: create, at: at, end: 17.2 };
})(window);
