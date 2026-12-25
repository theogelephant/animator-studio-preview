/* scenes/jan.js: one house with the Christmas lights up. They come down tomorrow. The days go by, it is February, it is July, it is December again. Then somebody who does come back.
   One real photo of a house; night, seasons, fireworks and every bulb are worked out here.
   SebaJan.create({canvas, base}).start() then draw(SebaJan.at(t, wide)). Units: the photo is 1880 by 1253 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,B[68],W[3];uniform vec3 H[68];uniform float T,day,fall,cold,rain;uniform sampler2D house_,mask_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  vec2 uv(vec2 p){vec2 u=p/vec2(1880.,1253.);u=1.-abs(1.-abs(u));return clamp(u,.001,.999);}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=F.xy+y*F.zw;float px=fwidth(p.x),LO=max(0.,log2(px*2.)-.3);vec2 u=uv(p);vec3 a=pow(textureLod(house_,u,LO).rgb,vec3(2.2)),m=texture(mask_,u).rgb;float sk=m.r;
    /* the seasons: the leaves turn, the grass sleeps */
    float gr=clamp((a.g-max(a.r,a.b))/max(a.g,.01)*3.2,0.,1.);float l=dot(a,vec3(.3,.6,.1));vec2 fp=p*.02;
    a=mix(a,l*mix(vec3(2.1,.85,.16),vec3(1.7,1.15,.22),ns(fp*3.)),gr*fall*(p.y<820.?1.:.45));a=mix(a,l*vec3(1.15,1.02,.72),gr*cold*.62);
    /* the day: the photo as it was. The night: dark and blue */
    float cl=.86+.28*ns(vec2(T*.9,2.));vec3 dl=mix(vec3(1.),vec3(.80,.86,.95),cold)*mix(1.,.62,rain)*cl;vec3 nl=vec3(.012,.018,.042);
    vec3 am=mix(nl,dl,day);float gl=exp(-pow((day-.35)/.22,2.));am+=vec3(.20,.08,.03)*gl;
    vec3 c=a*am;
    float hy=clamp((p.y+250.)/700.,0.,1.);vec3 ns_=mix(vec3(.006,.010,.032),vec3(.030,.034,.070),hy);vec2 sg=floor(p/7.);float st=step(.985,h1(sg))*smoothstep(1.7,.2,length(fract(p/7.)*7.-3.5));ns_+=st*vec3(.5,.55,.7)*h1(sg+3.);
    vec3 ds=mix(mix(a*1.0,vec3(.52,.56,.62),max(rain,cold*.6)),a,.25);c=mix(c,mix(ns_,ds,day)+vec3(.35,.13,.05)*gl*hy,sk);
    /* somebody is home at night */
    float nt=1.-day;vec3 wl=vec3(1.,.52,.17)*(.20+1.3*pow(l,.6))*(.8+.2*sin(p.y*.05));c+=wl*m.b*nt*(p.x>930.&&p.x<1040.?.40:1.05)*(1.-.25*step(1390.,p.x));
    /* light of the windows on the grass and the bushes */
    {vec2 q=(p-vec2(1395.,985.))/vec2(300.,120.);c+=a*vec3(1.,.6,.28)*.16*nt*exp(-dot(q,q));}
    /* fireworks, behind the house */
    float beh=1.-m.g;vec3 fl=vec3(0.);
    for(int i=0;i<3;i++){vec4 f=W[i];if(f.z<=0.||f.z>=1.)continue;vec3 k=i==0?vec3(1.,.28,.22):i==1?vec3(1.,.82,.42):vec3(.36,.60,1.);vec2 q=p-f.xy;float z=f.z,R=f.w*(1.-exp(-z*3.6));q.y-=z*z*46.;float r=length(q),an=atan(q.y,q.x);float fa=pow(1.-z,1.4);
      for(int j=0;j<2;j++){float n=j==0?44.:27.;float id=floor(an/6.2832*n+.5+float(j)*.5);float jj=h1(vec2(id,f.w+float(j)));float ac=(id-float(j)*.5)/n*6.2832;float rr=R*(j==0?.86+.16*jj:.50+.18*jj);float dl2=abs(sin(an-ac))*r;float al=r-rr;float tr=al>0.?exp(-al*al/7.):exp(al/(10.+34.*z))*(.35+.65*step(.45,fract(al*.16+jj*3.)))+exp(-al*al/5.);float s=exp(-dl2*dl2/(1.1+px*px*.6))*tr;s*=.6+.4*step(.3,h1(vec2(id,floor(T*22.))));c+=k*s*fa*3.4*beh*nt;}
      c+=k*exp(-r*r/9000.)*fa*.12*beh*nt;c+=a*k*fa*nt*.34*exp(-pow(length((p-f.xy)/vec2(760.,900.)),2.));}
    /* every bulb: what it puts on the wall, the glow and the glass */
    vec3 sp=vec3(0.),gw=vec3(0.),bb=vec3(0.);float bA=0.;
    for(int i=0;i<68;i++){vec4 b=B[i];if(b.w<=0.)continue;vec2 q=p-b.xy;float d2=dot(q,q);if(d2>52000.)continue;float ed=1.-d2/52000.;ed*=ed;vec3 k=H[i];float on=b.z;vec2 w=q-vec2(0.,16.);sp+=k*on*ed*(exp(-dot(w,w)/900.)*.62+exp(-d2/11000.)*.085);
      gw+=k*on*(exp(-d2/60.)*.75+exp(-d2/480.)*.15);float r=b.w;vec2 e=q/vec2(r,r*1.45);float d=length(e);float s=smoothstep(1.+px/r,1.-px/r,d);vec3 g=mix(k*.10+.02,mix(k*1.5,vec3(1.25,1.15,1.),smoothstep(.75,.0,d)*.8),on)*(mix(.35,1.,on)+.25*day);g+=vec3(.5)*smoothstep(.35,.0,length(e-vec2(-.3,-.4)))*(day*.6+.05);bb=mix(bb,g,s);bA=max(bA,s);
      /* the little socket */
      vec2 so=(q+vec2(0.,r*1.7))/vec2(r*.55,r*.55);float sa=smoothstep(1.2,.8,max(abs(so.x),abs(so.y)));bb=mix(bb,vec3(.012,.03,.018)+vec3(.08,.12,.09)*day,sa*(1.-s));bA=max(bA,sa);}
    c+=a*sp*mix(1.15,.06,day)*(1.-sk);c=mix(c,bb,bA);c+=gw*mix(1.,.22,day);
    /* the cable between the bulbs */
    /* rain and mist, a little */
    c*=1.-.36*pow(length((y-.5)*vec2(.95,1.05)),2.)*1.5;c=1.-exp(-c*1.5);c=pow(c,vec3(1./2.2));c+=(h1(p*3.1+T)-.5)*.022;O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["house", "mask"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, vw = s.w, vh = vw / a;
      g.uniform4f(U.F, s.x - vw * s.ax, s.y - vh * s.ay, vw, vh); ["T", "day", "fall", "cold", "rain"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.uniform4fv(U["B[0]"], s.B); g.uniform3fv(U["H[0]"], s.H); g.uniform4fv(U["W[0]"], s.W); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function rnd(i, s) { var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
  /* the edges of the roof, left to right */
  var L = [[504, 481, 878, 483, 17], [892, 487, 1056, 485, 8], [1066, 470, 1094, 414, 2], [1102, 404, 1396, 232, 16], [1410, 234, 1698, 407, 16]], P = [];
  L.forEach(function (l, q) { for (var i = 0; i < l[4]; i++) { var k = (i + .5) / l[4]; P.push([mx(l[0], l[2], k), mx(l[1], l[3], k), q, k]); } });
  var N = 68, COL = [[1, .16, .10], [.20, .95, .30], [1, .62, .10], [.20, .42, 1], [1, .30, .62]], WARM = [1, .66, .30];
  /* day and night: k = how much day there is. Quiet moments between the days that fly by */
  function cyc(t, a, b, n) { return .5 - .5 * Math.cos(lin(t, a, b) * 6.28318 * n); }
  function at(t, wd) {
    var d = 0, fall = 0, cold = 0, rain = 0;
    if (t < 3) { d = 0; cold = .5; }
    else if (t < 4.3) { d = .5 - .5 * Math.cos(lin(t, 3, 4.3) * 6.28318 * 2.5); cold = 1; }
    else if (t < 6.3) { d = 1; cold = 1; rain = .7 * sm(lin(t, 4.4, 5)); }
    else if (t < 8.2) { d = .5 + .5 * Math.cos(lin(t, 6.3, 8.2) * 6.28318 * 3.5); cold = 1 - sm(lin(t, 6.3, 7.4)); }
    else if (t < 10.8) { d = 0; }
    else if (t < 12.6) { d = cyc(t, 10.8, 12.6, 3); fall = sm(lin(t, 10.9, 11.7)); cold = sm(lin(t, 11.9, 12.6)) * .5; }
    else { d = 0; cold = .5; fall = 1 - sm(lin(t, 12.6, 13)); }
    var old = t < 14.7, B = new Float32Array(N * 4), H = new Float32Array(N * 3), age = lin(t, 3, 12.6);
    for (var i = 0; i < P.length; i++) {
      var b = P[i], x = b[0], y = b[1] + 5, on = 1, c = COL[i % 5], r = 4.8;
      if (old) {
        if (rnd(i, 3) < age * .62) on = 0; else if (rnd(i, 4) < age * .3) on = Math.sin(t * 31 + i * 9) > .2 ? 1 : .12;
        x += (rnd(i, 1) - .5) * 5; y += rnd(i, 2) * 6 + Math.abs(Math.sin(b[3] * 9.4)) * 3;
        /* one end lets go in the spring, and hangs from the middle of the roof */
        if (b[2] === 4) { var h = sm(lin(t, 6.6, 7.3)), j = i - (P.length - 16); if (j > 5) { var sw = Math.sin(t * 1.7) * 7 + Math.exp(-Math.max(0, t - 7.0) * 1.6) * 60 * Math.cos((t - 7.0) * 5) * h, u = (j - 5) * 20.5, hx = 1512 + sw * Math.pow((j - 5) / 10, 1.3), hy = 306 + u; x = mx(x, hx, h); y = mx(y, hy, h); } }
        if (b[2] === 0) y += Math.sin(b[3] * 3.14159) * 26 * sm(lin(t, 11, 11.5));
        if (t > 14.3) on *= rnd(i, 7) > lin(t, 14.3, 14.62) ? 1 : 0;
      } else { var k = i / P.length, s = 15.05 + k * .95; on = t < s ? 0 : t < s + .05 ? 1.6 : 1; c = WARM; r = t < s - .25 ? 0 : 4.2; }
      B.set([x, y, on, r], i * 4); H.set(c, i * 3);
    }
    /* July */
    var W3 = new Float32Array(12), F = [[1250, 60, 8.45, 175], [1585, 40, 9.05, 150], [1395, -20, 9.6, 210], [1180, 100, 10.0, 140]], n = 0;
    F.forEach(function (f, i) { var z = (t - f[2]) / 1.35; if (z > 0 && z < 1 && n < 3) { W3.set([f[0] - (wd ? 60 : 0), f[1] + (wd ? 90 : 0), z, f[3]], (i % 3) * 4); n++; } });
    var z = sm(lin(t, 0, 20));
    return { t: t, T: t % 20, day: d, fall: fall, cold: cold, rain: rain, B: B, H: H, W: W3, w: wd ? mx(1840, 1700, z) : mx(745, 690, z), x: wd ? mx(945, 1000, z) : 1398, ax: .5, y: wd ? 590 : 420, ay: wd ? .5 : .345 };
  }
  W.SebaJan = { create: create, at: at, end: 20 };
})(window);
