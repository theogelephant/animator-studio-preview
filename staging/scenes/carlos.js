/* scenes/carlos.js: an empty parking lot and an orange cone. His name is Carlos and he watches the wet paint. A small blue car comes from far away, not very straight, stops on the line, moves a little more, and Carlos falls. The car goes back and one wheel leaves the paint all over the lot. Carlos gets up.
   The lot, the car and the cone are photos. The car gets bigger the way the ground says; the ground near us continues the photo toward its own horizon.
   SebaCarlos.create({canvas, base}).start() then draw(SebaCarlos.at(t, wide)). Units: the lot photo is 1500 x 1000, y down, the horizon is at 505 */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,R,K;uniform sampler2D lot_,car_,cone_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec4 ta(sampler2D s,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(s,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-2.)/252.,0.,1.));}
  vec3 lot(vec2 p,float px){vec2 q=p;float k=1.;vec2 V=vec2(790.,505.);
    if(p.y>940.){float t=log((p.y-505.)/435.),per=.26;float f=mod(t,2.*per);f=f<per?f:2.*per-f;k=exp(-t-0.)*exp(-(-f));k=exp(-t+(-f));q=V+(p-V)*k;}
    else if(p.y<10.)q.y=10.*exp((p.y-10.)/90.);
    q.x=q.x<330.?330.-330.*(1.-exp(-(330.-q.x)/430.)):q.x>1250.?1250.+250.*(1.-exp(-(q.x-1250.)/250.)):q.x;
    float l=max(0.,log2(px*1.8*k));vec3 c=lin(textureLod(lot_,q/vec2(1500.,1000.),l).rgb);c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,.86);
    if(p.y>900.){float D=450./(p.y-505.);vec2 g=vec2((p.x-790.)*D,1500.*D);float n=ns(g*vec2(.55,.8))*.5+ns(g*vec2(1.3,1.9))*.5;float e=smoothstep(900.,1050.,p.y);c*=1.+(n-.5)*.55*e;float br=fb(g*.02);c*=mix(1.,.86+.28*br,e);}
    return c;}
  void main(){vec2 s=vec2((v.x-.5)*A,.5-v.y);vec2 p=C.xy+s*C.z;float px=C.z/1000.;vec3 c=lot(p,px);
    /* the paint is still wet: the lines on this side are very white, and the wheel that stood on one of them takes it along when it goes back */
    if(p.y>590.){float S=(p.y-505.)/450.,z=1./S,wl=smoothstep(.30,.50,dot(c,vec3(.33)));c*=1.+.55*wl*smoothstep(590.,680.,p.y);
      float q=clamp((z-.957)/2.143,0.,1.);if(T>15.3&&T<90.&&S>R.y*1.0&&z>.957&&z<3.1){float cx=mix(735.,890.,q*q*(3.-2.*q))+sin(q*11.)*(1.-q)*150.*S,d=(p.x-(cx-.392*640.*S))/S;float g=ns(vec2(d*.30,z*150.)),g2=ns(vec2(d*1.1,z*520.));float w=smoothstep(33.,29.,abs(d)),gr=smoothstep(2.4,4.2,abs(abs(d)-11.))*mix(1.,smoothstep(.10,.24,abs(fract(z*24.+abs(d)*.012)-.5)),.55*smoothstep(8.,14.,abs(d)));
        float am=exp(-(z-.957)*.50)*(.84+.16*cos((z-.957)*7.5));c=mix(c,vec3(.80,.81,.79)*(.86+.2*g2),w*gr*smoothstep(1.-am*1.05,1.18-am*.9,.55*g+.45*g2+.12)*.93);}}
    /* the car: its size says where it touches the ground */
    {float S=R.y,gy=505.+450.*S,w=640.*S;vec2 q=p-vec2(R.x,gy);
      /* its shadow */vec2 e=(q-vec2(26.*S,-4.*S))/vec2(330.*S,46.*S);float sh=exp(-pow(dot(e,e),1.4)*.9);vec2 e2=(q-vec2(0.,-10.*S))/vec2(300.*S,22.*S);sh=max(sh*.80,.92*exp(-pow(dot(e2,e2),2.)));if(q.y>-60.*S)c*=1.-sh;
      /* body leans, wheels stay */float up=smoothstep(-60.,-230.,q.y/S);vec2 r=q;r.y+=up*(R.z*26.*S);r.x+=up*R.w*70.*S*(-q.y/S/500.);r.y+=up*R.w*30.*(q.x/300.);r.y/=1.-R.z*.03*up;vec2 u=vec2(r.x/w+.5,1.+(r.y-6.*S)/(w*.8222));float l=max(0.,log2(px*1836./w));vec4 k=ta(car_,u,l);
      vec3 b=k.rgb*1.22;/* the sky on the paint and the glass moves */float gl=smoothstep(.52,.70,ns(vec2(u.x*5.+R.x*.01,u.y*7.-S*6.)));b+=vec3(.35,.60,.95)*gl*.10*smoothstep(.72,.3,u.y)*k.a;
      c=mix(c,b,k.a*smoothstep(.02,.05,S));
      /* the lights */vec2 bl=u-vec2(.948,.7255);float o=K.z;c+=vec3(1.,.42,.04)*o*(1.6*exp(-dot(bl/vec2(.028,.015),bl/vec2(.028,.015)))+.35*exp(-length(bl/vec2(1.,.82))*22.))*step(.05,S);
      for(int i=0;i<2;i++){vec2 h=u-(i==0?vec2(.157,.546):vec2(.844,.543));h.y*=.82;float d=length(h);c+=vec3(1.,.93,.75)*K.w*(1.5*exp(-d*d*900.)+.30*exp(-d*13.));}}
    /* Carlos */{float H=345.;float ph=H/1040.;vec2 base=vec2(K.x,1040.);float a=K.y;/* he turns on the corner of his foot */vec2 pv=base+vec2(102.,0.);vec2 q=rt(-a)*(p-pv)+pv-base;q=(rt(a)*(p-pv));q+=vec2(102.,0.);
      float f=clamp(a/1.7,0.,1.);/* shadow */vec2 e=(p-mix(base+vec2(22.,-4.),base+vec2(265.,-2.),f))/mix(vec2(120.,17.),vec2(205.,20.),f);float sh=exp(-pow(dot(e,e),1.3));c*=1.-.80*sh;
      vec2 sd=vec2((p.x-base.x-(-(p.y-base.y))*-1.)*1.,0.);/* long soft shadow to the right */vec2 g=p-base;float along=(g.x-g.y*0.)/300.;float wd=mix(60.,8.,clamp(along,0.,1.))*.34;float ls=smoothstep(wd+7.,wd-7.,abs(g.y+18.+g.x*.10))*smoothstep(0.,40.,g.x)*smoothstep(310.,280.,g.x)*(1.-f);c*=1.-.55*ls;
      vec2 u=vec2((q.x+(289.)*ph)/(580.*ph),1.+(q.y-9.)/(1040.*ph));float l=max(0.,log2(px*1560./H));vec4 k=ta(cone_,u,l);vec3 b=k.rgb*1.45;b*=.86+.30*smoothstep(.75,.35,u.x);c=mix(c,b,k.a);}
    c*=C.w;c=c*(1.+c*.12)/(1.+c*.30)*1.10;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.18);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.012;vec2 y=v-.5;c*=1.-.30*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["lot", "car", "cone"], RP = {}, AL = { car: 1, cone: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform1f(U.A, a); g.uniform4f(U.C, s.x, s.y, s.z, s.lum); g.uniform4f(U.R, s.cx, s.cs, s.dip, s.roll); g.uniform4f(U.K, s.kx, s.ka, s.bl, s.hi); g.uniform1f(U.T, s.t); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function fall(t) { /* he thinks about it, he falls, he bounces twice */ var k = t / .68; if (k <= 0) return 0; if (k < 1) return 1.78 * k * k * (.35 + .65 * k); var q = t - .68; return 1.78 - Math.abs(Math.sin(q * 9.5)) * .16 * Math.exp(-q * 5.5); }
  function at(t, wd) {
    var o = { t: t, lum: ease(lin(t, 0, .7)), dip: 0, roll: 0, kx: 640, ka: 0, bl: 0, hi: 0 }, k = lin(t, 2.6, 10.9), b, q;
    /* it comes, not very straight */
    b = 1 / mx(18, 1, 1 - Math.pow(1 - k, 1.28)); o.cs = b; o.cx = mx(860, 735, k) + Math.sin(t * 1.9) * 210 * b * (1 - ease(lin(t, 8.8, 10.7))); o.roll = Math.cos(t * 1.9) * .16 * (1 - ease(lin(t, 8.8, 10.7))) * lin(t, 2.6, 4);
    /* it stops; a little more; it goes back and parks */
    if (t > 10.55) o.dip = .9 * Math.exp(-(t - 10.55) * 1.5) * Math.sin((t - 10.55) * 6.4); if (t > 12.4) o.cs = mx(1, 1.045, ease(lin(t, 12.4, 13.0))); if (t > 13) o.dip += .5 * Math.exp(-(t - 13) * 3) * Math.sin((t - 13) * 11);
    o.hi = (t > 10.9 && t < 11.05 || t > 11.2 && t < 11.35 ? 1 : 0) * .9; q = ease(lin(t, 15.3, 18.9)); if (q > 0) { o.cs = 1 / mx(1 / 1.045, 3.1, q); o.cx = mx(735, 890, q * q * (3 - 2 * q)) + Math.sin(q * 11) * (1 - q) * 150 * o.cs; o.roll = -.10 * Math.sin(q * 6.283); o.dip = -.35 * Math.exp(-Math.abs(t - 18.8) * 3) * Math.sin((t - 18.8) * 8); }
    o.bl = ((t > 3.4 && t < 10.9) || (t > 15.2 && t < 20.6)) && (t * 1.6) % 1 < .5 ? 1 : 0;
    o.ka = t < 17.3 ? fall(t - 12.92) : 1.78 * (1 - ease(lin(t, 17.3, 18.5))) + (t > 18.4 ? .10 * Math.exp(-(t - 18.4) * 2.6) * Math.sin((t - 18.4) * 11) : 0); if (t > 5 && t < 12.9) o.ka = .012 * Math.sin(t * 31) * lin(t, 8, 10.6);
    var a = ease(lin(t, 3.9, 6.8)), e = ease(lin(t, 18.6, 22.8)); o.z = mx(wd ? 640 : 960, wd ? 980 : 1540, a) * (1 - (wd ? .20 : .26) * e) * (1 - .015 * Math.min(4, t) / 4); o.x = mx(wd ? 470 : 660, wd ? 420 : 725, a) + (wd ? 60 : 5) * e; o.y = mx(wd ? 860 : 960, wd ? 690 : 800, a) + (wd ? 60 : 110) * e;
    if (t > 12.92 && t < 14.4) { q = Math.exp(-(t - 12.92) * 4) * 3; o.x += Math.sin(t * 41) * q; o.y += Math.cos(t * 37) * q; }
    return o;
  }
  G.SebaCarlos = { create: create, at: at, end: 24 };
})(window);
