/* scenes/rocky.js: the kitchen camera at two in the morning, a whole pie and nobody. The picture skips and there is less pie. Then the camera in the yard: two eyes, and the dog with it all over his face. In the morning he says it was Dad.
   Two real photos; the bites, the bottom of the tin, the night picture and the clock are worked out here.
   SebaRocky.create({canvas, base}).start() then draw(SebaRocky.at(t, wide)). Units: kitchen, the photo is 3984 by 2656; yard, 4160 by 6240 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,X;uniform vec3 B[14];uniform float C[14],T,cam,ir,eyes,col,gl;uniform sampler2D pie_,tin_,dog_,type_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  /* how far inside a bite: over 0, eaten */
  float eat(vec2 p){float d=-1e4;float n=(ns(p*.021)-.5)*44.+(ns(p*.06)-.5)*20.+(ns(p*.17)-.5)*8.;for(int i=0;i<14;i++){if(B[i].z<=0.)continue;d=max(d,B[i].z-length(p-B[i].xy));}return d+n;}
  vec3 kitchen(vec2 p){
    vec2 q=p;if(q.y>2656.)q.y=2656.-(q.y-2656.)*.42;vec2 s=vec2(3984.,2656.);vec2 u=q/s;u=1.-abs(1.-abs(u));u=clamp(u,.001,.999);float lo=max(0.,log2(fwidth(p.x)*.753)-.3);vec3 c=textureLod(pie_,u,lo).rgb;
    vec2 k=q-vec2(2072.,1300.);float rp=length(k/vec2(1.,.985));float tin=smoothstep(806.,794.,rp);if(tin<=0.)return c;
    float d=eat(q);if(d<=-2.)return c;
    /* the bottom of the tin, with what is left on it */
    vec3 t=texture(tin_,q/520.).rgb;t=t*.62+.02;float sm=ns(q*.012+4.)*.6+ns(q*.04)*.4;t=mix(t,vec3(.13,.035,.10),smoothstep(.50,.72,sm)*.75);float cr=smoothstep(.80,.86,ns(q*.075+9.))*smoothstep(.45,.6,ns(q*.02+2.));t=mix(t,vec3(.62,.40,.18)*(.7+.5*ns(q*.2)),cr);
    t*=.55+.45*smoothstep(0.,150.,d);t*=1.-.45*smoothstep(700.,800.,rp);
    /* the cut side of the pie, on the edges that look down */
    float e2=eat(q+vec2(-26.,-62.));float side=smoothstep(3.,-3.,e2)*smoothstep(-2.,2.,d);float dep=clamp(d/70.,0.,1.);vec3 w=mix(vec3(.78,.56,.28),vec3(.16,.04,.12),smoothstep(.10,.24,dep+.08*(ns(q*.09)-.5)));w=mix(w,vec3(.60,.40,.20),smoothstep(.78,.90,dep));w*=.75+.5*ns(q*.07);
    t=mix(t,w*.85,side);float m=smoothstep(-2.,2.,d)*tin;c*=1.-.35*smoothstep(-26.,0.,d)*(1.-m);return mix(c,t,m);}
  vec3 gr(vec2 q,float lo){if(q.y>6240.)q.y=6240.-(q.y-6240.)*.5;q=clamp(abs(q)/vec2(4160.,6240.),.001,.999);return textureLod(dog_,q,lo).rgb;}
  /* past the left side the grass goes on: other grass of the same photo, joined along the leaves */
  vec3 yard(vec2 p){float lo=max(0.,log2(fwidth(p.x)*.529)-.3);if(p.x>4160.)p.x=8320.-p.x;vec3 c=gr(p,lo);float n=(ns(p*.011)-.5)*260.+(ns(p*.04)-.5)*120.;
    if(p.x<380.){vec3 d=gr(vec2(p.x+3790.,p.y+700.),lo);c=mix(d,c,smoothstep(-22.,22.,p.x-200.+n*.5));}
    if(p.x<-250.){vec3 d=gr(vec2(p.x+1190.,p.y+1500.),lo);c=mix(d,c,smoothstep(-22.,22.,p.x+410.+n*.2));}
    if(p.x<-950.){vec3 d=gr(vec2(p.x+5150.,p.y-500.),lo);c=mix(d,c,smoothstep(-22.,22.,p.x+1110.+n*.2));}return c;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y);vec2 y0=y;
    /* the picture jumps */
    float band=floor(y.y*22.);float gx=(h1(vec2(band,floor(T*30.)))-.5)*gl*step(.45,h1(vec2(band,7.+floor(T*24.))));y.x+=gx*.35;y.y+=gl*.03*sin(T*90.);
    vec2 ce=(y-.5);y=.5+ce*(1.-.030*dot(ce,ce)*2.);
    vec2 p=F.xy+y*F.zw;float yd=step(.5,cam);vec3 a=yd>.5?yard(p):kitchen(p);
    /* night picture: no colour, bright in the middle, noise */
    float l=dot(a,yd>.5?vec3(.62,.34,.04):vec3(.55,.40,.05));l=pow(l,.92);float asp=F.w/F.z;vec2 sp=(y-vec2(.5,yd>.5?.40:.38))*vec2(1.,asp);float lamp=exp(-dot(sp,sp)*(yd>.5?1.5:1.0));
    vec2 gp=floor(y0*X.xy/2.2);float gn=h1(gp+floor(T*24.)*vec2(17.3,9.1))-.5;
    vec3 n=vec3(.90,1.0,.97)*(l*(.16+1.22*lamp*ir)*mix(.10,1.,ir)+.018);
    /* eyes in the dark */
    if(yd>.5){vec2 e1=p-vec2(1690.,2570.),e2=p-vec2(2474.,2436.);float g=0.;for(int i=0;i<2;i++){vec2 e=i==0?e1:e2;float r2=dot(e,e);g+=exp(-r2/2600.)*1.6+exp(-r2/26000.)*.35;}n+=vec3(.92,1.,.96)*g*eyes;}
    n+=gn*(.10+.05*(1.-ir));n*=.955+.045*sin(y0.y*X.y*1.4);n+=gl*.10*step(.8,h1(vec2(band,floor(T*30.)+3.)));
    vec3 c=mix(n,a*1.04+gn*.02,col);
    c*=1.-.42*pow(length((y0-.5)*vec2(.95,1.05)),2.)*1.5;
    /* the clock of the camera, top left */
    {vec2 z=(y0-X.zw)*X.xy;float ch=X.x>X.y?X.x*.0125:X.x*.036;vec2 q=z/vec2(ch,ch*2.);float row=floor(q.y);if(q.x>0.&&q.x<9.&&q.y>=0.&&q.y<1.){int i=int(q.x);float k=C[i];if(k>=0.){float t=textureLod(type_,vec2((k+fract(q.x))/16.,fract(q.y)),clamp(log2(48./ch),0.,3.)).r;c=mix(c,vec3(.95,.98,.96),t*.92);}}
      if(q.y>=1.12&&q.y<2.12&&q.x>0.&&q.x<5.){int i=int(q.x)+9;float k=C[i];if(k>=0.){float t=textureLod(type_,vec2((k+fract(q.x))/16.,q.y-1.12),clamp(log2(48./ch),0.,3.)).r;c=mix(c,vec3(.95,.98,.96),t*.92);}}
      vec2 rd=(z-vec2(ch*9.9,ch*1.0))/(ch*.42);c=mix(c,vec3(1.,.20,.16),smoothstep(1.1,.85,length(rd))*step(.5,fract(T*.9)));}
    O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["pie", "tin", "dog", "type"], RP = { tin: 1 }, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, vw = s.w, vh = vw / a;
      g.uniform4f(U.F, s.x - vw * s.ax, s.y - vh * s.ay, vw, vh); g.uniform4f(U.X, w, h, s.wd ? .034 : .052, s.wd ? .128 : .098); ["T", "cam", "ir", "eyes", "col", "gl"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.uniform3fv(U["B[0]"], s.B); g.uniform1fv(U["C[0]"], s.C); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  /* when the picture skips, what the clock says after it, and the bites that were not there before */
  var CUT = [[0, 2, 13, 7], [3.2, 2, 31, 40], [6.0, 2, 48, 12], [7.9, 2, 55, 3], [9.5, 3, 4, 51], [10.9, 3, 6, 18], [15.2, 7, 40, 2]];
  var BITE = [[2790, 1010, 300, 3.2], [2620, 700, 290, 6], [2840, 1420, 310, 6], [2330, 900, 300, 6], [2300, 1420, 330, 7.9], [2640, 1800, 330, 7.9], [2050, 560, 300, 7.9], [1880, 1080, 330, 9.5], [2160, 1900, 330, 9.5], [1600, 760, 300, 9.5], [1700, 1500, 250, 9.5], [1380, 1050, 200, 9.5]];
  function at(t, wd) {
    var c = CUT[0], gl = 0; CUT.forEach(function (q) { if (t >= q[0]) c = q; if (q[0] && Math.abs(t - q[0]) < .16) gl = 1 - Math.abs(t - q[0]) / .16; });
    var s = c[3] + Math.floor(t - c[0]), m = c[2] + Math.floor(s / 60); s %= 60; var yard = t >= 10.9, B = new Float32Array(42);
    BITE.forEach(function (b, i) { B.set([b[0], b[1], t >= b[3] ? b[2] : 0], i * 3); });
    var d = function (n) { return [Math.floor(n / 10), n % 10]; }, C = [].concat(d(c[1]), 10, d(m), 10, d(s), 14, [11, 12, 13, 14, yard ? 2 : 1]);
    var z = yard ? sm(lin(t, 10.9, 20)) : lin(t, 0, 10.9), o = { t: t, T: t % 20, cam: yard ? 1 : 0, ir: yard ? t < 12.05 ? 0 : t < 12.12 ? 1.6 : 1 : 1, eyes: yard ? sm(lin(t, 11.15, 11.3)) * (t > 11.62 && t < 11.74 ? 0 : 1) * (t < 12.05 ? 1 : .5) * (t < 15.2 ? 1 : 0) : 0, col: t >= 15.2 ? 1 : 0, gl: gl, B: B, C: new Float32Array(C), wd: wd };
    if (!yard) { o.w = wd ? mx(3700, 3300, z) : mx(1860, 1660, z); o.x = 2075; o.y = 1310; o.ax = wd ? .67 : .5; o.ay = wd ? .5 : .355; }
    else { o.w = wd ? mx(5600, 4700, z) : mx(3250, 2560, z); o.x = mx(2070, 2100, z); o.y = mx(2950, 3000, z); o.ax = wd ? .68 : .5; o.ay = wd ? .5 : mx(.37, .375, z); }
    return o;
  }
  W.SebaRocky = { create: create, at: at, end: 20 };
})(window);
