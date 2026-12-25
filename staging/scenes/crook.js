/* scenes/crook.js: a painting of Aunt Carmen is a little crooked. He fixes it, and fixes it, until she is straight and the house is not. Then one screw.
   The room is two real photos of the same wall put together (measured in thousandths of a photo pixel), the sofa and the painting are cut out, so the room can really tilt and the sofa can really slide.
   SebaCrook.create({canvas, base}).start() then draw(SebaCrook.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D wall_,sofa_,frame_;
uniform vec3 C;uniform vec2 k,o;uniform float T,px,roll,fa,fy,sl,wink;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
/* zero is the middle of the painting; 1 is a thousand pixels of the photo */
vec3 wall(vec2 p,float pp){vec2 u=vec2((p.x+1.784+1.36)/6.18,(1.567-p.y+1.5)/7.11);u.x=1.-abs(1.-abs(u.x));u=clamp(u,.0,.999);u.y=max(u.y,.002);return li(textureLod(wall_,u,max(0.,log2(600./pp))).rgb);}
const float ZS=.95;
void main(){vec2 s=(v*2.-1.);vec2 d=s*k+o;float cr=cos(roll),sr=sin(roll);d=vec2(cr*d.x+sr*d.y,-sr*d.x+cr*d.y);vec3 D=vec3(d,-1.);
  vec2 P=C.xy+D.xy*C.z;float pp=px/C.z;vec3 c=wall(P,pp);
  /* light from the top left; the painting's shadow */
  float ca=cos(fa),sa=sin(fa);vec2 N=vec2(0.,1.16);vec2 FS=vec2(2.36,2.707);
  vec2 q=P-N-vec2(0.,-fy);q=vec2(ca*q.x-sa*q.y,sa*q.x+ca*q.y)+N;
  vec2 sq=P-vec2(.10,-.15)-N-vec2(0.,-fy);sq=vec2(ca*sq.x-sa*sq.y,sa*sq.x+ca*sq.y)+N;vec2 e=abs(sq)-FS*.5+.06;float sh=length(max(e,0.))+min(max(e.x,e.y),0.);c*=1.-.78*smoothstep(.17,-.12,sh);
  vec3 lp=vec3(P,0.)-vec3(-.5,.4,2.6);float L=2.9*exp(-dot(P-vec2(-.1,.1),P-vec2(-.1,.1))*.050)+.25;c*=L*1.05;
  vec2 u=vec2(q.x,-q.y)/FS+.5;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float l=max(0.,log2(1789./FS.x/pp));vec4 t=textureLod(frame_,u,l);
    vec2 E=vec2(.4975,.3735);vec2 w=(u-E)/vec2(.0125,.0065);if(wink>.01&&dot(w,w)<2.6){vec3 sk=textureLod(frame_,vec2(u.x,E.y+.017+(u.y-E.y)*.3),l).rgb;float cl=smoothstep(1.,.75,dot(w,w)*.8)*smoothstep(-.1,.1,wink*2.4-1.2-w.y*1.0);t.rgb=mix(t.rgb,sk*(1.-.55*smoothstep(.35,.0,abs(w.y-.75+.4*w.x*w.x))),cl);}
    vec3 f=li(t.rgb);float gl=pow(max(0.,1.-abs(u.x*1.3+u.y-.75-1.6*fa)*4.),2.);bool in_=length((u-vec2(.488,.484))/vec2(.283,.306))<.93;f*=in_?1.30:(1.+gl*.55);f*=.86*(L*.36+.05);if(in_)f+=vec3(.05,.045,.04)*smoothstep(.10,.0,abs(u.x+u.y*.5-.72-fa*2.))*.6;c=mix(c,f,t.a);}
  /* the sofa, closer to us; it slides when the floor does */
  float z=C.z-ZS,sc=1.-ZS/4.6;vec2 S=(C.xy+D.xy*z);vec2 sp=S/sc;float dx=sl;
  vec2 fl=vec2(sp.x-dx,sp.y);
  /* its shadow on the wall and on the floor */
  float sw=smoothstep(2.6,1.7,abs(P.x-dx*.86-.1))*smoothstep(-1.3,-2.3,P.y);c*=1.-.62*sw;
  vec2 su=vec2((fl.x+1.784+.36)/4.44,(1.567-3.12-fl.y)/2.26);if(su.x>0.&&su.x<1.&&su.y>0.&&su.y<1.){float ps=px/z*sc;vec4 t=textureLod(sofa_,su,max(0.,log2(600./ps)));vec3 f=li(t.rgb)*3.1*(.72+.5*smoothstep(1.,.0,su.y));c=mix(c,f,t.a);}
  c*=1.18;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;c*=1.-.42*dot(g,g);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.014;O=vec4(c,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["wall", "sofa", "frame"], RP = {}, AL = { sofa: 1, frame: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform1f(U.px, o.canvas.height / (2 * ky));
      ["T", "roll", "fa", "fy", "sl", "wink"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function at(t, wd) {
    var R = key(t, [[0, 0], [7.9, 0], [9.5, -.27], [11.1, -.27], [12.0, .016], [12.4, -.006], [12.8, 0]]);
    /* his hands: each push goes a little too far */
    var a = key(t, [[0, .085], [3.0, .085], [3.35, -.095], [4.0, -.09], [4.3, .06], [4.8, .06], [5.05, .13], [5.55, .13], [5.8, -.27], [7.9, -.27], [9.5, -.27], [11.1, -.27], [12.0, 0]]) + osc(t, 3.35, -.02, 14, 4) + osc(t, 4.3, .02, 14, 4) + osc(t, 5.8, -.10, 9, 1.8) + osc(t, 9.5, .012, 7, 1.5) + osc(t, 12.0, .012, 16, 5);
    var sl = t < 8.55 ? 0 : t < 11.1 ? Math.min(2.55, 1.5 * Math.pow(t - 8.55, 2)) - osc(t, 9.86, .10, 13, 4.5) : 2.55 * (1 - sm((t - 11.1) / .85));
    return { t: t, T: t, roll: R, fa: a, fy: key(t, [[5.55, 0], [5.72, .16], [5.8, .14], [11.1, .14], [12.0, 0]]), sl: sl, wink: key(t, [[14.0, 0], [14.12, 1], [14.32, 1], [14.5, 0]]),
      C: [key(t, [[0, wd ? .1 : -.05], [6, wd ? .1 : .05], [16, .0]]), key(t, [[0, -.05], [16, 0]]), key(t, wd ? [[0, 5.0], [7.9, 4.7], [9.6, 5.1], [11.2, 5.1], [15.6, 4.1]] : [[0, 4.5], [7.9, 4.1], [9.6, 4.6], [11.2, 4.6], [15.6, 3.7]])],
      k: wd ? .44 : .33, ox: wd ? -.40 : 0, oy: wd ? -.10 : -.32 };
  }
  W.SebaCrook = { create: create, at: at, end: 15.6 };
})(window);
