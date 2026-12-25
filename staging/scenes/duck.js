/* scenes/duck.js: a pink bathroom from 1987 and the yellow duck that lives on the edge of the tub. One tile falls. Do not touch it. Somebody touches it: all of them come down. Then new green ones go up, one by one, and the duck stays.
   Real photos: 36 pink tiles taken one by one from one wall, the cement, the duck on its tub. How they fall, how they go up, the shine and the shadows are worked out here.
   SebaDuck.create({canvas, base}).start() then draw(SebaDuck.at(t, wide)). Units: one tile is 1; (0,0) is the middle of the duck's head */
(function (W) {
  "use strict";
  var QV = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  var LIB = `precision highp float;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}`;
  var BF = `#version 300 es
  ${LIB}in vec2 v;out vec4 O;uniform vec4 F;uniform sampler2D wall_;
  void main(){vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;vec3 c=texture(wall_,p*.19).rgb;c=c*vec3(.86,.83,.79)*.92;vec2 i=floor(p),f=fract(p)-.5;float r=h1(i);
    /* the marks of the trowel, a different hand in every square */
    float an=r*3.1;vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*f;float rg=sin(q.x*46.+sin(q.y*3.+r*9.)*2.2);float on=smoothstep(.47,.40,max(abs(f.x),abs(f.y))+ns(p*9.)*.05);c*=1.+rg*.085*on*(.4+ns(p*2.3));c*=mix(1.09,.95+.08*r,on);
    float g=smoothstep(.030,.012,.5-max(abs(f.x),abs(f.y))+ (ns(p*14.)-.5)*.02);c=mix(c,vec3(.80,.74,.68),g*.55);
    O=vec4(c,1.);}`;
  var TV = `#version 300 es
  in vec2 a;in vec4 p,r,m;uniform vec4 F;uniform vec2 K;uniform float mode;out vec2 u;out vec3 n;out vec4 M;out vec2 w;out float z;
  void main(){vec2 c=(a-.5)*(mode>.5?1.9:1.);u=a;M=m;z=p.z;vec3 s=sin(r.xyz),o=cos(r.xyz);
    mat3 X=mat3(1,0,0,0,o.x,s.x,0,-s.x,o.x),Y=mat3(o.y,0,-s.y,0,1,0,s.y,0,o.y),Z=mat3(o.z,s.z,0,-s.z,o.z,0,0,0,1);mat3 R=Z*Y*X;
    vec3 q=vec3(p.xy,p.z)+R*vec3(c,0.);n=R*vec3(0,0,1);
    if(mode>.5){float k=.55+p.z*.55;q=vec3(p.xy+vec2(.05,.075)+vec2(.16,.24)*p.z,0.)+mat3(Z)*vec3(c*mix(.80,1.05,min(p.z*.5,1.)),0.)*vec3(max(abs(o.y),.25),max(abs(o.x),.25),1.);}
    vec2 e=K+(q.xy-K)*9./(9.-min(q.z,7.));w=e;vec2 y=(e-F.xy)/F.zw;gl_Position=vec4(y.x*2.-1.,1.-y.y*2.,0,1);}`;
  var TF = `#version 300 es
  ${LIB}in vec2 u;in vec3 n;in vec4 M;in vec2 w;in float z;out vec4 O;uniform float mode,T;uniform vec2 K;uniform sampler2D tiles_;
  void main(){
    if(mode>.5){vec2 d=abs(u-.5)*1.9;float k=min(z,2.);float s=.05+k*.16;float a=smoothstep(.5+s,.5-s,d.x)*smoothstep(.5+s,.5-s,d.y);O=vec4(vec3(.05,.03,.03)*0.,a*mix(.62,.16,min(k*.6,1.))*M.w);return;}
    vec2 f=u-.5;float id=floor(M.x+.5);float e=max(abs(f.x),abs(f.y));vec2 q=abs(f)-.445;float rd=length(max(q,0.))+min(max(q.x,q.y),0.)-.024;float wob=(ns(u*7.+id*3.)-.5)*.008;rd+=wob;float px=fwidth(u.x)*1.2;
    float in1=smoothstep(px,-px,rd);if(M.z<.5&&in1<.01)discard;
    vec2 at=vec2(mod(id,6.),floor(id/6.));vec2 uv=(at+clamp(u,.012,.988))/6.;vec3 c=textureLod(tiles_,uv,max(0.,log2(fwidth(u.x)*320.)-.2)).rgb;
    vec3 nn=n;if(gl_FrontFacing){c=vec3(.66,.42,.31)*(.8+.3*ns(u*22.))*(1.-.16*step(.5,fract(u.x*7.)));nn=-n;}
    float g=M.y;if(g>.5){float l=dot(c,vec3(.4,.4,.2));l=smoothstep(.36,.84,l);float s2=h1(vec2(id,id*7.3));if(!gl_FrontFacing)c=mix(vec3(.010,.105,.085),vec3(.085,.375,.285),l*.75+s2*.25)*(.9+.2*ns(u*5.+id));}
    /* the shine: the glaze is never flat, so every tile catches the window in its own way */
    vec2 rr=vec2(h1(vec2(id+floor(w.x)*step(.5,M.z),3.)),h1(vec2(id,5.+floor(w.y)*step(.5,M.z))))-.5;vec2 b=vec2(ns(vec2(u.x*1.5,u.y*3.4)+id*5.1)-.5,ns(u*vec2(2.,2.8)+id*7.7+9.)-.5);
    vec2 rf=nn.xy*2.2+(w-K)*vec2(.12,.16)+f*vec2(.30,.42)+b*vec2(.34,.20)+rr*.55-vec2(-.42,-.62);vec2 wd=abs(rf);
    float win=smoothstep(.17,.06,wd.x)*smoothstep(.30,.12,wd.y)*(.55+.45*ns(vec2(u.x*9.,u.y*3.)+id));float soft=exp(-dot(rf,rf)*4.);
    if(!(gl_FrontFacing)){c+=vec3(1.,.97,.92)*(win*(g>.5?.40:.30)+soft*(g>.5?.12:.10));}
    float up=dot(normalize(vec3(-.35,-.6,.75)),nn);c*=mix(.52,1.08,smoothstep(-.1,.78,up));
    float ed=smoothstep(-.045,-.004,rd);vec2 ds=normalize(f+1e-4);c+=ed*(max(0.,dot(ds,vec2(-.4,-.9)))*.24-max(0.,dot(ds,vec2(.4,.9)))*.20);
    if(M.z>.5){vec3 gr=g>.5?vec3(.80,.80,.76):vec3(.80,.66,.57);gr*=.86+.2*ns(w*16.);gr*=.80+.2*smoothstep(0.,.02,rd);c=mix(gr,c,in1);O=vec4(c,1.);}else O=vec4(c,in1);}`;
  var DF = `#version 300 es
  ${LIB}in vec2 v;out vec4 O;uniform vec4 F;uniform vec4 G;uniform float T;uniform sampler2D duck_;
  void main(){vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;
    /* dust */
    vec4 o=vec4(0.);if(G.x>0.){float d=ns(p*.7+vec2(T*.25,-T*.18))*.6+ns(p*1.7+vec2(-T*.3,-T*.35))*.4;d=smoothstep(.25,.85,d)*G.x*smoothstep(-6.5,1.5,p.y);o=vec4(vec3(.86,.80,.74)*d,d);float sp=step(.9965,h1(floor(p*26.+vec2(0.,-T*3.))));o+=vec4(vec3(.95,.9,.85),1.)*sp*.35*G.x;}
    vec2 q=p;q-=vec2(0.,.75);float an=G.y;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q+vec2(0.,.75);bool dk=length((p-vec2(0.,.1))*vec2(.9,1.))<1.12&&p.y<.86;if(!dk)q=p;
    vec2 u=vec2(1370./3000.,900./1623.)+q/vec2(6.55,6.55*1623./3000.);if(u.x<.10)u.x=.10-(.10-u.x)*.24;u.x=clamp(u.x,.001,.999);vec2 fw=fwidth(p)*3000./6.55;float lo=max(0.,log2(max(fw.x,1e-4))-.35);
    vec4 c;if(u.y<.992)c=u.y<0.?vec4(0.):textureLod(duck_,u,lo);else c=textureLod(duck_,vec2(u.x,.965),6.);
    if(u.y>.90){vec4 s=textureLod(duck_,vec2(.86,.985),5.);float k=smoothstep(.93,1.02,u.y);c.rgb=mix(c.rgb,s.rgb*(1.02-.16*smoothstep(1.,2.6,u.y))*(1.+(ns(p*vec2(.6,3.))-.5)*.02),k);c.a=max(c.a,k);}
    c.rgb*=mix(vec3(1.),G.z>.5?vec3(.97,1.,.985):vec3(1.,.985,.975),smoothstep(.3,1.,u.y)*.8);
    o=vec4(c.rgb*c.a,c.a)+o*(1.-c.a);if(G.x>0.)o.rgb=mix(o.rgb,vec3(.88,.83,.77)*o.a,G.x*.16*c.a);O=o;}`;
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: true, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    function prog(vs, fs) { var P = g.createProgram(), U = {}, i; [[vs, 35633], [fs, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.bindAttribLocation(P, 0, "a"); g.bindAttribLocation(P, 1, "p"); g.bindAttribLocation(P, 2, "r"); g.bindAttribLocation(P, 3, "m"); g.linkProgram(P); for (i = 0; i < g.getProgramParameter(P, 35718); i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); } return { P: P, U: U }; }
    var B = prog(QV, BF), T = prog(TV, TF), D = prog(QV, DF), w = 1, h = 1, low = 1, N = ["tiles", "wall", "duck"];
    var VA = g.createVertexArray(); g.bindVertexArray(VA); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, 5126, false, 0, 0);
    var VT = g.createVertexArray(), IB = g.createBuffer(); g.bindVertexArray(VT); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, 5126, false, 0, 0); g.bindBuffer(34962, IB); [1, 2, 3].forEach(function (l) { g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 4, 5126, false, 48, (l - 1) * 16); g.vertexAttribDivisor(l, 1); });
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im) { var al = N[i] === "duck", rp = N[i] === "wall" ? 10497 : 33071; g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, rp); g.texParameteri(3553, 10243, rp); [B, T, D].forEach(function (p) { var u = p.U[N[i] + "_"]; if (u) { g.useProgram(p.P); g.uniform1i(u, i); } }); }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var vw = s.w, vh = vw * h / w, fx = s.x - vw * s.ax, fy = s.y - vh * s.ay, S = tiles(s.t, s.wd), n = S.length / 12;
      g.disable(3042); g.bindVertexArray(VA); g.useProgram(B.P); g.uniform4f(B.U.F, fx, fy, vw, vh); g.drawArrays(5, 0, 4);
      g.enable(3042); g.blendFuncSeparate(770, 771, 1, 771); g.bindVertexArray(VT); g.bindBuffer(34962, IB); g.bufferData(34962, S, 35048); g.useProgram(T.P); g.uniform4f(T.U.F, fx, fy, vw, vh); g.uniform2f(T.U.K, s.x, s.y - 1); if (T.U.T) g.uniform1f(T.U.T, s.t);
      g.uniform1f(T.U.mode, 1); g.drawArraysInstanced(5, 0, 4, n); g.uniform1f(T.U.mode, 0); g.drawArraysInstanced(5, 0, 4, n);
      g.blendFunc(1, 771); g.bindVertexArray(VA); g.useProgram(D.P); g.uniform4f(D.U.F, fx, fy, vw, vh); g.uniform4f(D.U.G, s.dust, s.rock, s.neu, 0); if (D.U.T) g.uniform1f(D.U.T, s.t); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function rn(i, j, k) { var x = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return x - Math.floor(x); }
  var X0 = -9, X1 = 6, Y0 = -8, Y1 = 1, ALL = 9.2, NEW = 13.1;
  /* when every tile lets go: one, then another one, then the rest, from the place somebody touched */
  function lets(i, j) { if (i === 0 && j === -3) return 3.75; if (i === -1 && j === -2) return 6.75; var dx = i, dy = j + 3; return ALL + Math.sqrt(dx * dx + dy * dy) * .17 + rn(i, j, 1) * .34 + (dy < 0 ? .06 * -dy : 0); }
  function tiles(t, wd) {
    var rest = [], fly = [], i, j;
    for (j = Y0; j <= Y1; j++) for (i = X0; i <= X1; i++) {
      var id = Math.floor(rn(i, j, 9) * 36), f = lets(i, j), s = t - f, cx = i + .5, cy = j + .5;
      if (s < 0) { var wg = s > -.55 ? Math.sin(s * 46) * .035 * (1 + s / .55) : 0, tip = (f < 9) && s > -.55 ? sm(1 + s / .55) * .10 : 0; rest.push([cx, cy + tip * .3, tip ? .03 : 0, 1, -tip, 0, wg + tip * .5, 0, id, 0, tip || wg ? 0 : 1, 1]); }
      else if (s < 2.2) { var y = cy + .03 + .5 * 15 * s * s, zz = .05 + .75 * s * (.5 + rn(i, j, 2)); if (y < 3) fly.push([cx + (rn(i, j, 3) - .5) * 1.1 * s, y, zz, 1, -.10 - s * (1.2 + 3.2 * rn(i, j, 4)), (rn(i, j, 5) - .5) * 4.2 * s, .05 + (rn(i, j, 6) - .5) * 3.6 * s, 0, id, 0, 0, 1]); }
      var up = NEW + (Y1 - j) * .27 + Math.abs(i - (wd ? -1 : 0)) * .085 + rn(i, j, 7) * .10, q = (t - up) / .42;
      if (q >= 1) rest.push([cx, cy, 0, 1, 0, 0, 0, 0, id, 1, 1, 1]);
      else if (q > 0) { var k = 1 - Math.pow(q, 1.8); fly.push([cx + (rn(i, j, 3) - .5) * .5 * k, cy + .35 * k, .03 + 3.1 * k, 1, .5 * k, (rn(i, j, 5) - .5) * .9 * k, (rn(i, j, 6) - .5) * .5 * k, 0, id, 1, 0, Math.min(1, q * 5)]); }
    }
    fly.sort(function (a, b) { return a[2] - b[2]; }); return new Float32Array([].concat.apply([], rest.concat(fly)));
  }
  function at(t, wd) {
    var o = { t: t, wd: wd }, k = lin(t, 0, 9), p = ease(lin(t, 9.0, 11.2)), e = ease(lin(t, 12.6, 17.6)), a = wd ? 7.6 : 3.75, b = wd ? 7.0 : 3.35, c = wd ? 9.0 : 4.7, d = wd ? 8.2 : 4.05;
    o.w = mx(mx(mx(a, b, k), c, p), d, e); o.x = wd ? 0 : .05; o.y = .66; o.ax = wd ? .66 : .5; o.ay = wd ? .70 : .575;
    var sh = t > ALL && t < 12 ? .022 * Math.sin((t - ALL) / 2.8 * Math.PI) : 0; o.x += Math.sin(t * 61) * sh + osc(t, 4.02, .012, 50, 9) + osc(t, 7.0, .012, 50, 9); o.y += Math.sin(t * 47 + 1) * sh;
    o.dust = sm(lin(t, 9.7, 11.3)) * (1 - sm(lin(t, 12.4, 15.2))) * .62; o.rock = osc(t, 4.0, .035, 13, 3) + osc(t, 7.0, .045, 13, 3) + osc(t, 9.9, .07, 11, 1.1) + osc(t, 16.6, .03, 12, 3); o.neu = t > 14 ? 1 : 0; return o;
  }
  W.SebaDuck = { create: create, at: at, end: 20 };
})(window);
