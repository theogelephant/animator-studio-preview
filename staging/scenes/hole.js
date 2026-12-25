/* scenes/hole.js: a window screen very close, evening behind it. One hole. She finds it. Three in the morning. Then a new screen, and all of them outside, looking.
   The yard and the mosquito are real photos; the mesh is worked out here thread by thread, so it can tear, slide away and unroll.
   SebaHole.create({canvas, base}).start() then draw(SebaHole.at(t, wide)). Units: one cell of the mesh; the hole is at 0, 0 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,L,M,P[6],Q[6];uniform float T,A;uniform sampler2D yard_,fly_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,-s*p.x+c*p.y);}
  /* one mosquito: q is where and how big, k is blur, light, in front of the mesh, wings */
  vec4 fly(vec2 p,vec4 q,vec4 k){
    vec2 d=rot(p-q.xy,q.w)/(q.z*1.75);vec4 o=vec4(0.);
    if(k.w>0.){for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 e=rot(d-vec2(s*.05,-.075),s*(.42+.10*sin(T*31.)));float r=length((e-vec2(s*.20,0.))/vec2(.20,.062));float f=smoothstep(1.,.35,r)*(.30+.22*sin(e.y*160.+T*47.)*sin(e.y*61.));o=max(o,vec4(vec3(.62,.60,.56)*f,f)*k.w);}}
    vec2 z=(d+vec2(.05,0.))*vec2(1.,960./1373.)+vec2(.5,.53);
    if(z.x>0.&&z.y>0.&&z.x<1.&&z.y<1.){vec4 c=textureLod(fly_,z,k.x);if(k.x>1.){float b=exp2(k.x)/960.*.9;for(int i=0;i<6;i++){float a=float(i)*1.047;c+=textureLod(fly_,z+vec2(cos(a),sin(a)*.7)*b,k.x);}c/=7.;}float al=smoothstep(.012,1.,c.a);o=o*(1.-al)+vec4(c.rgb*al,al);}
    return o*vec4(vec3(k.y),1.);}
  /* the mesh: x is how much of it there is, y its shade */
  vec2 mesh(vec2 m,float tear,float px){
    float r=length(m*vec2(1.,1.12));float nr=exp(-max(0.,r-2.6)/1.7)*tear;
    m+=(vec2(ns(m*.62+3.),ns(m*.62+19.))-.5)*1.7*nr;m+=(vec2(ns(m*.21),ns(m*.21+9.))-.5)*.16;
    vec2 n=floor(m+.5),e=m-n;vec2 hf=vec2(.145);vec2 c=smoothstep(hf+px*.8,hf-px*.8,abs(e));
    if(tear>0.){float Rr=3.5;if(abs(n.x)<Rr){float l=sqrt(Rr*Rr-n.x*n.x)*(.55+.62*h1(vec2(n.x,m.y>0.?3.:8.)));c.x*=smoothstep(-px,px,abs(m.y)-l);}if(abs(n.y)<Rr){float l=sqrt(Rr*Rr-n.y*n.y)*(.55+.62*h1(vec2(n.y,m.x>0.?5.:2.)));c.y*=smoothstep(-px,px,abs(m.x)-l);}}
    vec2 u=clamp(e/hf,-1.,1.);vec2 sh=sqrt(1.-u*u*.92);float ov=cos(3.14159*(n.x+n.y));
    float sx=(.40+.60*sh.x)*(1.+.22*ov*cos(e.y*3.14159))-.20*u.x,sy=(.40+.60*sh.y)*(1.-.22*ov*cos(e.x*3.14159))-.30*u.y;
    float top=ov>0.?1.:0.;float s=c.x>0.&&c.y>0.?mix(sy,sx,top):c.x>c.y?sx:sy;return vec2(1.-(1.-c.x)*(1.-c.y),s);}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=F.xy+y*F.zw;vec2 c=F.xy+F.zw*.5;
    vec2 b=y-.5;float pa=.6667;b*=A<pa?vec2(A/pa,1.):vec2(1.,pa/A);b*=.90*(.75+.25*F.z/40.);b+=vec2(.5,A<1.?.43:.56)+c*.0032;b=clamp(b,vec2(.004),vec2(.996));
    vec3 g=texture(yard_,b).rgb;float lu=dot(g,vec3(.33));
    /* evening, night, and an orange evening again */
    vec3 ev=1.-exp(-(g*vec3(1.30,1.36,1.46)*1.25+vec3(.055,.085,.125)*(1.3-.5*y.y)));ev=mix(ev,g,smoothstep(.75,.95,g.r)*.7);
    vec3 nt=mix(vec3(lu),g,.35)*vec3(.34,.48,.86);nt=nt*.95+vec3(.030,.052,.100)*(1.5-y.y);nt=min(nt,vec3(.44,.52,.72));
    vec3 su=g*vec3(1.16,.98,.84)+vec3(.34,.165,.07)*(1.2-y.y)*(1.-lu*.5);
    vec3 col=mix(mix(ev,nt,L.x),su,L.z);col*=1.-.55*L.y;
    float px=F.z*fwidth(v.x);
    for(int i=0;i<6;i++)if(Q[i].y>=0.&&Q[i].z<.5&&P[i].z>0.){vec4 f=fly(p,P[i],Q[i]);col=col*(1.-f.a)+f.rgb;}
    /* the old one, with the hole */
    vec3 lit=vec3(1.,.86,.66);vec3 amb=mix(mix(vec3(.075,.08,.09),vec3(.022,.03,.05),L.x),vec3(.15,.105,.08),L.z);
    float lamp=L.y*(1.15-.55*length(y-vec2(.62,.18)));
    if(M.x<90.){vec2 m=p-vec2(M.x*.10*sin(p.y*.12+M.x*.2),M.x);if(m.y>-60.){vec2 k=mesh(m,1.,px);float top=smoothstep(-59.,-58.,m.y);vec3 t=(amb+lit*.42*max(0.,lamp))*(.45+.95*k.y)+col*.10;col=mix(col,t,k.x*top);}}
    /* the new one comes down off its roll */
    if(M.y>-90.){float e=M.y-p.y;if(e>0.){vec2 k=mesh(p+vec2(.37,.2),0.,px);vec3 t=amb*(.45+.95*k.y)+col*.08;col=mix(col,t,k.x);col*=1.-.35*exp(-e*.55);}
      float q=(p.y-M.y)/2.3;if(abs(q)<1.){float a=asin(q)*2.3;vec2 k=mesh(vec2(p.x+.37,a*1.6-M.y*1.6),0.,px);float s=sqrt(1.-q*q);vec3 t=vec3(.085,.08,.082)*(.35+1.1*s)+vec3(.30,.20,.13)*pow(max(0.,1.-abs(q+.55)*1.9),2.);t*=.55+.62*k.x*k.y;col=mix(col,t,smoothstep(1.,1.-px/1.2,abs(q)));}}
    for(int i=0;i<6;i++)if(Q[i].y>=0.&&Q[i].z>.5&&P[i].z>0.){
      if(L.y>.02){vec4 f=fly(p-vec2(.7,1.1),P[i],vec4(4.,0.,1.,0.));col*=1.-.45*f.a*L.y;}
      vec4 f=fly(p,P[i],Q[i]);col=col*(1.-f.a)+f.rgb;}
    col+=lit*.05*max(0.,lamp);col*=1.-.32*pow(length((y-.5)*vec2(.9,1.)),2.)*1.4;
    col+=(h1(p*3.1+T)-.5)*.016;O=vec4(clamp(col,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["yard", "fly"], RP = {}, AL = { fly: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a, x = s.x - kw * s.ax, y = s.y - kh * s.ay;
      g.uniform4f(U.F, x, y, kw, kh); g.uniform1f(U.T, s.T); g.uniform1f(U.A, a); g.uniform4fv(U.L, s.L); g.uniform4fv(U.M, s.M);
      var P = new Float32Array(24), Q = new Float32Array(24); s.fl.forEach(function (f, i) { P.set(f.slice(0, 4), i * 4); Q.set(f.slice(4, 8), i * 4); }); g.uniform4fv(U["P[0]"], P); g.uniform4fv(U["Q[0]"], Q); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function sit(s) { return s ? 1 : 0; }
  var LAND = 3.1, WALK = 5.0, IN = 6.6, DARK = 8.9, LAMP = 12.7, OFF = 15.0, OUT = 15.0, ROLL = 15.7, SHUT = 17.1;
  function buzz(t, a, k) { return [a * (Math.sin(t * 3.1 + k) * .6 + Math.sin(t * 7.3 + k * 2) * .3 + Math.sin(t * 17 + k) * .07), a * (Math.sin(t * 2.7 + k * 3) * .5 + Math.sin(t * 8.9 + k) * .3 + Math.sin(t * 19 + k) * .07)]; }
  function at(t, wd) {
    var fl = [], b, k, night = sm(lin(t, DARK, DARK + .8)) * (1 - sm(lin(t, OFF, OFF + 1.1))), lamp = t > LAMP ? (t < LAMP + .09 ? .55 : t < LAMP + .16 ? .2 : 1) * (1 - sm(lin(t, OFF, OFF + .35))) : 0, sun = sm(lin(t, OFF, OFF + 1.3));
    var dim = mx(1, .10, night);
    if (t < LAND) { k = sm(lin(t, 0, LAND)); b = buzz(t, 5 * (1 - k * k), 0); fl.push([mx(8, -7.5, k) + b[0], mx(-15, -8.6, k) + b[1], mx(5.2, 11, k), .25 * Math.sin(t * 2.3) * (1 - k), 2.6 * (1 - k), .42, 0, 1]); }
    else if (t < IN) { /* she walks, stops, walks, and there it is */
      var w1 = sm(lin(t, 3.7, 4.35)), w2 = sm(lin(t, 4.8, 5.4)), w3 = sm(lin(t, 5.9, IN)), q = w1 * .3 + w2 * .3 + w3 * .4, mv = Math.sin(t * 34) * .10 * (w1 * (1 - w1) + w2 * (1 - w2) + w3 * (1 - w3)) * 4;
      fl.push([mx(-7.5, 0, q) + mv, mx(-8.6, -.6, q), 11 - 2.4 * w3, mx(0, -.62, Math.min(1, w1 * .6 + w2 * .4)) * (1 - w3 * .8), 0, .42 + .38 * w3, 0, Math.max(0, 1 - (t - LAND) * 5)]); }
    else if (t < DARK + .1) { k = lin(t, IN, IN + 1.9); var e = k * k; b = buzz(t, 1.6 * k, 1); fl.push([mx(0, wd ? 13 : 5, sm(k)) + b[0], mx(-.6, wd ? -5 : -7, sm(k)) + b[1] - 60 * Math.pow(lin(t, DARK - .75, DARK + .1), 2), mx(8.6, wd ? 26 : 17, e), -.12 * (1 - k) + .16 * Math.sin(t * 3) * k, 2.2 * e, mx(.8, .95, k), sit(k > .08), sm(k * 5)]); }
    else if (t > DARK + .7 && t < LAMP) { k = lin(t, DARK + .7, LAMP); b = buzz(t * 1.05, 5, 2); fl.push([(wd ? 14 : 1) + Math.sin(t * 1.9) * (wd ? 13 : 11) + b[0], -6 + Math.cos(t * 2.6) * 4 + b[1], 22 + 7 * Math.sin(t * 1.3), .3 * Math.sin(t * 1.9), 2.9, .07, 1, .4]); }
    else if (t >= LAMP && t < OUT + .5) fl.push([wd ? 15 : 6.5, (wd ? -10 : -13) - 90 * Math.pow(lin(t, OUT - .15, OUT + .5), 2), 9.5, 2.5 + (t > 14.1 && t < 14.3 ? .10 * Math.sin((t - 14.1) * 31) : 0), 0, .95, 1, sit(t > OUT - .15)]);
    /* all of them, outside */
    if (t > SHUT - .5) [[-7.5, -11, 11, .1, 0], [7.5, -6.5, 12, -.25, .5], [-3.5, 0, 9.5, .5, .95], [8.5, -17, 8, .3, 1.3], [wd ? 17 : -11.5, wd ? 2 : 4.5, 10, -.4, 1.6], [wd ? 26 : 5.5, wd ? -13 : 4, 9, .15, 1.9]].forEach(function (p, i) {
      var s = t - SHUT + .5 - p[4] * .8; if (s < 0) return; var a = 1 - Math.pow(1 - Math.min(1, s / 1.1), 3), hit = s > 1.1 ? Math.abs(Math.sin((s - 1.1) * (1.1 + i * .17))) : 1, r = 1 - Math.pow(hit, .35) , f = buzz(t, 1.6 * r + 6 * (1 - a), i * 2), off = i % 2 ? 1 : .18;
      fl.push([p[0] + f[0] * off + 14 * (1 - a) * (i % 2 ? 1 : -1) + (wd ? 8 : 0), p[1] + f[1] * off, p[2] * (.45 + .55 * a) * (1 - .10 * r * off), p[3] + .1 * f[0] * off, 2.4 * (1 - a) + 1.3 * r * off, .30, 0, Math.max(1 - a, off > .5 ? Math.min(1, r * 3) : 0)]); });
    var z = sm(lin(t, 2.4, 6)), n = sm(lin(t, 6.8, 9)), e2 = sm(lin(t, OFF, 19.6)), V = wd ? { w: 84 - 20 * z + 10 * n + 4 * e2, x: 0, ax: .66 - .02 * e2, y: -4, ay: .46 } : { w: 38 - 9 * z + 8 * n + 1 * e2, x: -3 * (1 - z) - .8, ax: .5, y: -6 + 1.5 * z - 1.5 * n, ay: .33 };
    var o = lin(t, OUT, OUT + .75), ol = lin(t, ROLL, SHUT + .25);
    return { t: t, T: t % 9, L: [night, lamp, sun, 0], M: [t > OUT + .8 ? 99 : 80 * o * o, t < ROLL ? -99 : mx(-42, 62, sm(ol) * .35 + ol * .65), 0, 0], fl: fl.slice(0, 6), w: V.w, x: V.x, ax: V.ax, y: V.y, ay: V.ay };
  }
  W.SebaHole = { create: create, at: at, end: 20 };
})(window);
