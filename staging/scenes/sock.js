/* scenes/sock.js: a clothesline on Sunday. White, a little pink, pinker, and at the end the one who did it: a red sock. Then everything is white again, and his brother comes sliding down the line.
   One line all the way. Every piece is cut out of a real photo and hangs from it, sways and gets dyed here; the yard is one real photo, far away.
   SebaSock.create({canvas, base}).start() then draw(SebaSock.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec3 C;uniform vec2 k,o;uniform float px,T,gust,wash,x2,sw;uniform sampler2D yard_,onesie_,bloom_,tank_,towel_,sock_,sock2_,pin_;
  float ry(float x){return 1.9+.012*sin(x*1.3+.4)+.010*gust*sin(T*5.+x*1.5);}
  vec3 lin(vec3 c){return c*c;}
  /* one thing on the line: where it hangs, how big, how pink */
  void hang(sampler2D S,inout vec3 c,vec2 p,float x,vec2 z,float top,float ph,float pink,float lt){
    float y=ry(x)+top*z.y-p.y,d=clamp(y/z.y,0.,1.2);if(p.x<x-z.x*.5-.3||p.x>x+z.x*.5+.3||d>1.15||y<-.05)return;
    float g=1.+2.6*gust,sl=pow(d,1.35);
    float dx=sl*z.y*(.030*g*sin(T*1.55+ph-d*1.5)+.055*gust+.012*sin(T*3.1+ph*2.-d*4.)+(lt>.5?sw*.16:0.));
    float u=(p.x-x-dx)/z.x+.5;float rp=sin(u*8.+T*2.1*(1.+.5*gust)+ph-d*5.),r2=sin(u*15.-T*2.7+d*9.+ph*3.);
    u+=(.010*rp+.004*r2)*sl*g*.8;float v_=(y+.012*g*sl*z.y*sin(T*1.9+ph+u*4.))/z.y;if(u<0.||u>1.||v_<0.||v_>1.)return;
    float L=log2(max(1.,float(textureSize(S,0).y)/(z.y*px/C.z)));vec4 t=textureLod(S,vec2(u,v_),L-.3);float al=smoothstep(.3,.75,t.a);if(al<.004)return;
    vec3 m=t.rgb;float w=1.-smoothstep(-.12,.12,d*.9+.06*sin(u*9.)-(wash*1.4-.2));w*=step(.001,wash);float a=pink*(1.-w);
    vec3 dye=mix(vec3(1),vec3(1.,.60,.77),min(a*1.6,1.));dye=mix(dye,vec3(.99,.30,.58),smoothstep(.55,1.,a));m*=dye;
    m*=1.+(.085*rp+.03*r2)*sl*min(g,2.);m*=mix(vec3(.93,.95,1.),vec3(1.02,1.,.96),smoothstep(-.3,1.1,1.-d+.25*rp*sl));
    c=mix(c,m,al);}
  void clip(inout vec3 c,vec2 p,float x,float a){vec2 z=vec2(.0305,.092);float r=ry(x);p-=vec2(x,r);p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec2 q=vec2(p.x/z.x+.5,.52-p.y/z.y);
    if(q.x<-.4||q.x>1.4||q.y<0.||q.y>1.1)return;float L=log2(max(1.,410./(z.y*px/C.z)));
    if(q.x>0.&&q.x<1.&&q.y<1.){vec4 t=textureLod(pin_,q,L);c=mix(c,t.rgb*1.04,smoothstep(.3,.7,t.a));}}
  void sh(inout vec3 c,vec2 p,float x){vec2 q=(p-vec2(x+.008,ry(x)-.022))/vec2(.019,.030);c*=1.-.20*exp(-dot(q,q)*1.6);}
  void main(){vec2 r=(v*2.-1.)*k-o;vec2 b=C.xy+r*(C.z+6.);vec2 w=C.xy+r*C.z;
    vec2 q=vec2((b.x-1.55)/18.+.47,.545-(b.y-1.25)/12.);float sway=.0012*sin(T*1.4+q.x*22.)*smoothstep(.5,.1,q.y)*(1.+2.5*gust);
    vec3 c=texture(yard_,vec2(1.-abs(1.-abs(q.x+sway)),1.-abs(1.-abs(q.y)))).rgb;
    /* the rope */
    float y=ry(w.x),e=C.z/px,R=.0052,s=(w.y-y)/R;float tw=sin((w.x*520.)+s*2.2);vec3 rc=vec3(.93,.90,.83)*(.62+.38*sqrt(max(0.,1.-s*s*.9))+.10*tw*min(1.,.004/e));rc*=.82+.18*smoothstep(-1.,1.,s);
    c=mix(c,rc,1.-smoothstep(R-e*.7,R+e*.7,abs(w.y-y)));
    float far=1.;
    hang(onesie_,c,w,0.,vec2(.451,.66),.090,0.,0.,0.);hang(bloom_,c,w,.82,vec2(.702,.95),.052,1.9,.30,0.);hang(tank_,c,w,1.60,vec2(.472,.82),.050,3.6,.58,0.);hang(towel_,c,w,2.32,vec2(.627,.80),.040,5.1,1.,0.);hang(sock_,c,w,2.93,vec2(.158,.56),.060,.7,0.,0.);hang(sock2_,c,w,x2,vec2(.191,.56),.135,2.4,0.,1.);
    float P[12]=float[12](-.124,.099,.151,.645,1.076,1.448,1.81,2.107,2.342,2.590,2.924,0.);P[11]=x2-.008;
    for(int i=0;i<12;i++){if(abs(w.x-P[i])<.07){sh(c,w,P[i]);clip(c,w,P[i],.10*sin(float(i)*2.3)+.03*gust*sin(T*6.+float(i)));}}
    c=pow(c,vec3(1.04))*1.02;vec2 z=v-.5;c*=1.-.34*dot(z,z);O=vec4(c,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["yard", "onesie", "bloom", "tank", "towel", "sock", "sock2", "pin"], RP = {}, AL = { onesie: 1, bloom: 1, tank: 1, towel: 1, sock: 1, sock2: 1, pin: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform1f(U.px, o.canvas.height / (2 * ky));
      ["T", "gust", "wash", "x2", "sw"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function at(t, wd) {
    var gust = key(t, [[0, .05], [11.6, .05], [12.5, 1], [14.0, .85], [15.4, .12]]) + .10 * Math.max(0, Math.sin(t * .9));
    var x = key(t, [[0, -.03], [2.6, .02], [4.0, .80], [5.3, .84], [6.3, 1.60], [7.0, 1.64], [8.0, 2.30], [9.0, 2.34], [10.0, 2.90], [11.7, 2.94], [13.6, wd ? 2.64 : 2.72]]);
    var z = key(t, wd ? [[0, 1.46], [2.6, 1.26], [4.0, 1.78], [5.3, 1.70], [6.3, 1.62], [8.0, 1.58], [9.0, 1.54], [10.2, 1.12], [11.7, 1.02], [13.8, 1.95], [16.2, 1.85]] : [[0, 1.16], [2.6, .98], [4.0, 1.52], [5.3, 1.45], [6.3, 1.32], [8.0, 1.36], [9.0, 1.32], [10.2, .82], [11.7, .76], [13.8, 2.12], [16.2, 2.0]]);
    var k = wd ? .36 : .31, asp = 390 / 844, ky = wd ? k : k / asp, tp = wd ? .60 : key(t, [[0, .62], [11.7, .62], [13.8, .52]]);
    return { t: t, T: t, gust: gust, wash: key(t, [[12.0, 0], [14.4, 1]]), x2: key(t, [[13.0, 4.9], [14.5, 3.145], [14.7, 3.13]]), sw: t < 13 ? 0 : t < 14.4 ? -1.1 * sm((t - 13) / .5) : -1.1 * Math.exp(-(t - 14.4) * 1.9) * Math.cos((t - 14.4) * 6.5),
      C: [x, 1.9 - tp * ky * z, z], k: k, ox: wd ? .40 : 0, oy: 0 };
  }
  W.SebaSock = { create: create, at: at, end: 16.4 };
})(window);
