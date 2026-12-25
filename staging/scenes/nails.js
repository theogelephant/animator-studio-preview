/* scenes/nails.js: one hand that cannot decide. Red, pink, green, every color at once, and red again.
   The hand, the light and the shine are one real photo; only the color of the polish changes, painted from the cuticle to the tip, one finger after the other.
   SebaNails.create({canvas, base}).start() then draw(SebaNails.at(t, wide)). Units: pixels of the photo at 960 x 1200, the table goes on to 1760 x 1600 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F;uniform float T,px;uniform vec3 ca[6],cb[6];uniform float pr[6];uniform sampler2D hand_,nails_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  const vec4 AX[6]=vec4[6](vec4(372.,330.,602.,488.),vec4(208.,672.,428.,896.),vec4(84.,1036.,304.,1040.),vec4(616.,452.,770.,562.),vec4(686.,614.,892.,674.),vec4(576.,796.,800.,816.));
  const float WD[6]=float[6](62.,86.,66.,34.,62.,66.);
  void main(){vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;
    /* the hand breathes a little */
    float in_=smoothstep(1000.,300.,p.x+p.y*.25);p+=vec2(.9*sin(T*.9),1.5*sin(T*1.1+1.))*in_;
    vec2 u=p/vec2(1760.,1600.);vec3 c=texture(hand_,u).rgb;c=pow(c,vec3(2.2));vec3 k=texture(nails_,u).rgb;float a=k.r,d=pow(k.g,2.2);
    if(a>.004){int id=0;float bd=1e9,al=0.,ac=0.;for(int i=0;i<6;i++){vec2 A=AX[i].xy,B=AX[i].zw,D=B-A;float L=length(D);vec2 n=D/L;vec2 r=p-A;float x=dot(r,n),y=dot(r,vec2(-n.y,n.x));float q=length(p-A-n*clamp(x,0.,L))-WD[i];if(q<bd){bd=q;id=i;al=x/L;ac=y/WD[i];}}
      if(id==0&&p.x>606.){id=3;vec2 A=AX[3].xy,D=AX[3].zw-A;float L=length(D);vec2 n=D/L;al=dot(p-A,n)/L;ac=dot(p-A,vec2(-n.y,n.x))/WD[3];}
      /* three strokes: the middle, one side, the other */
      float s=0.,P=pr[id],e=0.;for(int j=0;j<3;j++){float fj=float(j);float yc=j==0?0.:j==1?-.62:.62;float t=clamp((P-fj*.27)/.46,0.,1.);float hr=(ns(vec2(ac*26.,fj*7.+float(id)))-.5)*.10+(ns(vec2(ac*9.,fj*3.))-.5)*.08;float x=al+hr*(1.-smoothstep(.9,1.,t))+abs(ac-yc)*.10;float f=smoothstep(t*1.5-.22,t*1.5-.26,x)*smoothstep(.60,.44,abs(ac-yc)+hr*.6+(ns(vec2(al*3.+fj*5.,float(id)))-.5)*.22);if(j==0)f*=1.;s=max(s,f);e=max(e,exp(-pow((x-(t*1.5-.27))/.05,2.))*smoothstep(.5,.3,abs(ac-yc))*step(.001,t)*step(t,.98));}
      s=mix(s,1.,smoothstep(.93,1.,P));
      vec3 nc=mix(ca[id],cb[id],s);float wet=e*(1.-smoothstep(.95,1.,P));
      /* a shine that runs over each nail when it is done */
      float gl=0.;if(P>.0&&P<1.){float g0=(P-.55)/.45*1.5-.2;gl=exp(-pow((al+ac*.25-g0)/.07,2.))*smoothstep(1.,.5,abs(ac))*smoothstep(.55,.65,P);}
      c+=a*d*(nc-vec3(1.,.04,.04));c+=a*(wet*.16+gl*.22)*(.25+d);}
    /* a cloud goes by outside, very slowly */
    vec2 w=p*.0016+vec2(T*.03,-T*.012);float sh=smoothstep(.25,.75,ns(w)*.65+ns(w*1.9+4.)*.35);c*=mix(vec3(1.05,1.035,1.01),vec3(.86,.83,.82),sh);
    vec2 z=v-.5;c*=1.-.22*dot(z,z);c=pow(max(c,0.),vec3(1./2.2));O=vec4(c+(h1(v*913.+T)-.5)*.010,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["hand", "nails"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; g.uniform4f(U.F, s.x, s.y, kw, kh); g.uniform1f(U.T, s.T); g.uniform1f(U.px, kw / o.canvas.width);
      g.uniform3fv(U["ca[0]"], s.a); g.uniform3fv(U["cb[0]"], s.b); g.uniform1fv(U["pr[0]"], s.p); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  var RED = [1, .04, .04], PINK = [1, .22, .36], GREEN = [.10, .40, .20], BLUE = [.05, .15, .62], BLACK = [.018, .014, .018], SUN = [1, .58, .04], LILAC = [.52, .33, .80], TEAL = [.02, .42, .46], ORANGE = [1, .24, .02], WHITE = [.93, .88, .84];
  var ALL = [SUN, LILAC, TEAL, ORANGE, BLUE, PINK];
  /* when, how long, the color, or one for each finger */
  var DO = [[2.9, 1.5, PINK], [6.0, 1.5, GREEN], [8.9, .8, BLUE], [10.0, .8, BLACK], [11.1, 1.1, ALL], [14.6, 1.7, RED]], OR = [0, 1, 5, 3, 2, 4], LAG = .13;
  function at(t, wd) {
    var a = [], b = [], p = [], i, j;
    for (i = 0; i < 6; i++) { var A = RED, B = RED, q = 1; for (j = 0; j < DO.length; j++) { var st = DO[j][0] + OR[i] * LAG * DO[j][1], c = DO[j][2] === ALL ? ALL[i] : DO[j][2]; if (t < st) break; A = B; B = c; q = lin(t, st, st + DO[j][1] * .62); } a.push.apply(a, A); b.push.apply(b, B); p.push(q < 1 ? q : 1); }
    var K = wd ? { w: [[0, 1560], [7, 1490], [14, 1420], [19, 1520]], x: [[0, 60], [7, 66], [19, 40]], y: [[0, 160], [7, 178], [14, 200], [19, 170]] } : { w: [[0, 738], [8, 690], [13.5, 700], [19, 738]], x: [[0, 176], [8, 212], [13.5, 206], [19, 176]], y: [[0, 1], [8, 78], [13.5, 60], [19, 1]] };
    return { t: t, T: t, a: a, b: b, p: p, w: key(t, K.w), x: key(t, K.x), y: key(t, K.y) };
  }
  W.SebaNails = { create: create, at: at, end: 19 };
})(window);
