/* scenes/nine.js: a piano that plays by itself. The nine notes everybody knows, the same nine again, and then nobody knows the rest. Then the whole keyboard moves like water: that is the rest.
   Everything is worked out here in 3D: the keys go down one by one, the black ones throw shadows, the lid behind them is a mirror. The wood is a photo.
   SebaNine.create({canvas, base}).start() then draw(SebaNine.at(t, wide)). Units: a white key is 1 wide; x along the keyboard (C4 is 14), z towards you */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec3 ro,ta;uniform vec4 V,L;uniform float T,W[36],K[36];uniform sampler2D oak_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float bx(vec3 p,vec3 b,float r){vec3 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.)-r;}
  float w_(float i){return i<0.||i>35.?0.:W[int(i)];}
  float k_(float i){return i<0.||i>35.?0.:K[int(i)];}
  float has(float i){float m=mod(i,7.);return m==2.||m==6.?0.:1.;}
  float off(float i){float m=mod(i,7.);return m<.5?-.09:m<1.5?.09:m<3.5?-.12:m<4.5?0.:.12;}
  float wk(vec3 p,float i){p.y+=w_(i)*.40*p.z/6.4;return bx(p-vec3(i+.5,-.55,3.22),vec3(.488,.55,3.2),.055);}
  float bk(vec3 p,float i){if(has(i)<.5)return 9.;p.y+=k_(i)*.34*p.z/4.1;float t=clamp(p.y/.52,0.,1.);vec3 q=p-vec3(i+1.+off(i),.16,2.05);float d=bx(q,vec3(.295-.055*t,.36,2.05-.14*t),.06);return d*.93;}
  /* x: distance, y: what it is (1 white, 2 black, 3 felt, 4 wood) */
  vec2 map(vec3 p){p.z=abs(p.z);float i=floor(p.x),s=fract(p.x)<.5?-1.:1.;float d=min(wk(p,i),wk(p,i+s));vec2 r=vec2(d,1.);
    float j=floor(p.x-.5);d=min(bk(p,j),min(bk(p,j+1.),bk(p,j-1.)));if(d<r.x)r=vec2(d,2.);
    d=bx(p-vec3(p.x,.02,.06),vec3(9.,.10,.10),.04);if(d<r.x)r=vec2(d,3.);
    d=bx(p-vec3(p.x,-1.05,7.6),vec3(9.,.55,1.05),.12);if(d<r.x)r=vec2(d,4.);return r;}
  vec3 nor(vec3 p,float e){vec2 h=vec2(1.,-1.)*e;return normalize(h.xyy*map(p+h.xyy).x+h.yyx*map(p+h.yyx).x+h.yxy*map(p+h.yxy).x+h.xxx*map(p+h.xxx).x);}
  /* the room: a lamp, a window far away */
  vec3 env(vec3 d){vec3 c=mix(vec3(.018,.014,.013),vec3(.09,.06,.045),clamp(d.y*.8+.1,0.,1.));vec3 l=normalize(vec3(L.x,.85,-.32));float a=clamp(dot(d,l),0.,1.);c+=vec3(1.,.74,.42)*(1.6*smoothstep(.955,.985,a)+.35*pow(a,14.))*mix(.7,1.2,L.y);
    vec2 w=vec2(d.x*1.2+.72,d.y-.58)/max(.2,.4+abs(d.z));float b=smoothstep(.26,.22,abs(w.x))*smoothstep(.34,.30,abs(w.y))*step(0.,d.z+.4);b*=1.-.8*smoothstep(.016,.010,min(abs(w.x),abs(w.y)));c+=vec3(.36,.46,.62)*b*.75;return c;}
  void main(){
    vec2 q=(v-vec2(V.z,1.-V.w))*V.xy;vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f),rd=normalize(f+q.x*r+q.y*u);
    float t=rd.y<0.?max(0.,(.62-ro.y)/rd.y):60.,h=9.;vec2 m;vec3 p;int i;for(i=0;i<70;i++){p=ro+rd*t;m=map(p);h=m.x;if(h<.0018*max(1.,t*.12)||t>70.)break;t+=h*.92;if(p.y<-1.3)break;}
    vec3 c=env(rd)*.22;float zc=-ro.z/rd.z;/* the lid */bool mir=zc>0.&&zc<t;
    if(h<.03&&p.y>-1.4&&t<70.){vec3 n=nor(p,.004+.0004*t);bool back=p.z<0.;vec3 g=p;g.z=abs(g.z);
      vec3 l=normalize(vec3(L.x,.85,-.32));if(back)l.z=-l.z;
      vec3 a;float gl,fr=pow(1.-clamp(-dot(rd,n),0.,1.),5.);
      if(m.y<1.5){float id=floor(p.x);a=vec3(.80,.755,.655)*(.95+.08*h1(vec2(id,3.)));a*=1.-.05*ns(vec2(p.x*60.,g.z*4.));a=mix(a,vec3(.42,.30,.17),smoothstep(-.05,-.22,p.y)*smoothstep(6.36,6.41,g.z)*.6);a=mix(a,vec3(.40,.29,.18),smoothstep(.30,.49,abs(fract(p.x)-.5))*smoothstep(-.03,-.12,p.y)*step(g.z,6.36));gl=.09+.7*fr;}
      else if(m.y<2.5){a=vec3(.0065,.006,.0062)*(1.+.5*ns(vec2(p.x*70.,g.z*3.)));gl=.09+.75*fr;}
      else if(m.y<3.5){a=vec3(.42,.012,.018)*(.55+.7*ns(p.xz*vec2(46.,70.)));gl=0.;}
      else{a=vec3(.010,.0075,.0065);gl=.035+.55*fr;}
      /* shadows of one key on the next */
      float s=1.,d=.05;for(int k=0;k<16;k++){float x=map(p+n*.012+l*d).x;s=min(s,5.5*x/d);d+=clamp(x,.05,.3);if(s<.01||d>3.)break;}s=clamp(s,0.,1.);s=s*s*(3.-2.*s);
      float ao=1.;for(int k=1;k<4;k++){float e=.09*float(k);ao-=(e-map(p+n*e).x)*1.35/float(k);}ao=clamp(ao,.12,1.);
      vec3 lp=vec3(L.w,0.,2.8)-vec3(p.x,0.,g.z);float pool=exp(-dot(lp,lp)*mix(.030,.0085,L.y));
      vec3 li=vec3(1.,.74,.45)*1.55*clamp(dot(n,l),0.,1.)*s*(.05+1.05*pool)+vec3(.10,.15,.25)*(.55+.45*n.y)*ao*.42+vec3(.32,.17,.08)*ao*(.04+.26*pool);
      c=a*li;vec3 rf=reflect(rd,n);if(back)rf.z=-rf.z;c+=env(rf)*gl*(.35+.65*s)*(.35+.9*pool);
      if(m.y<2.5&&m.y>1.5){float y0=smoothstep(.38,.5,p.y);c+=vec3(1.,.78,.5)*.55*pow(clamp(dot(rf,l),0.,1.),60.)*s*pool;}
      c*=exp(-max(0.,t-16.)*.022);
    }
    if(mir){vec3 mp=ro+rd*zc;float fr=.22+.50*pow(1.-abs(rd.z),3.);c=c*fr*vec3(1.,.86,.74)*exp(-max(0.,mp.y)*.16)+env(reflect(rd,vec3(0.,0.,1.)))*.10;c+=vec3(.010,.006,.005);c*=smoothstep(7.5,2.,mp.y);
      /* a gold line where the lid ends */float hl=mp.y-3.05;vec3 br=vec3(.62,.42,.16)*(.35+.9*exp(-pow((mp.x-L.w)*.16,2.)));c=mix(c,br*(.6+.4*ns(vec2(mp.x*3.,2.))),smoothstep(.05,.03,abs(hl))*.8);}
    c*=L.z*1.25;c=c/(1.+c*.32);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018;vec2 y=v-.5;c*=1.-.45*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["oak"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform3f(U.ro, s.ro[0], s.ro[1], s.ro[2]); g.uniform3f(U.ta, s.ta[0], s.ta[1], s.ta[2]); g.uniform4f(U.V, s.f, s.f / a, s.vx, s.vy); g.uniform4f(U.L, s.lx, s.warm, s.lum, s.px || 0);
      if (U["W[0]"]) g.uniform1fv(U["W[0]"], s.white); if (U["K[0]"]) g.uniform1fv(U["K[0]"], s.black); g.uniform1f(U.T, s.T); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  /* E D# E D# E B D C A. Black keys are written as the white one on their left plus .5 */
  var NINE = [23, 22.5, 23, 22.5, 23, 20, 22, 21, 19], PLAY = [];
  function put(t, n, d) { PLAY.push([t, n, d]); }
  NINE.forEach(function (n, i) { put(1.0 + i * .285, n, i === 8 ? .75 : .26); put(4.55 + i * .235, n, i === 8 ? .55 : .21); });
  [[7.5, 24, .20], [8.05, 24, .5], [8.05, 25, .5], [8.75, 21.5, .22], [9.05, 26, .16], [9.25, 17.5, .20], [9.62, 23, .8], [9.62, 24, .8], [9.62, 24.5, .8], [9.62, 22, .8]].forEach(function (x) { put(x[0], x[1], x[2]); });
  function press(t, x) { var a = t - x[0], b = t - x[0] - x[2]; return a < 0 ? 0 : b < 0 ? sm(a / .065) : Math.max(0, 1 - b / .11); }
  function at(t, wd) {
    var o = { t: t, T: t, white: [], black: [], px: 21 }, i, W = o.white, K = o.black; for (i = 0; i < 36; i++) { W[i] = 0; K[i] = 0; }
    function hit(n, v) { var b = n % 1 > .2, j = Math.floor(n); if (j < 0 || j > 35 || v <= 0) return; if (b) K[j] = Math.max(K[j], v); else W[j] = Math.max(W[j], v); }
    PLAY.forEach(function (x) { hit(x[1], press(t, x)); });
    /* the rest: runs that go up and come down, one hand over the other */
    if (t > 11.6) { var end = 20.6, u = Math.min(t, end) - 11.6, g = 1 - ease(lin(t, 19.6, end)) ; for (i = 0; i < 36; i++) { var a = 12 + 13 * Math.sin(u * 1.05 - 1.35), b = 23 + 10 * Math.sin(u * 1.45 + 1.9), v = 0; [a, a + 2, a + 4, b, b - 2].forEach(function (c, z) { var d = i - Math.round(c + .35 * Math.sin(u * 9 + z)); v = Math.max(v, Math.max(0, 1 - Math.abs(i - c) * .95)); }); W[i] = Math.max(W[i], sm(v * 1.5) * g * sm(u / .6)); var kb = Math.max(0, 1 - Math.abs(i + .5 - (a + 7)) * .8, 1 - Math.abs(i + .5 - (b + 3)) * .8); if (i % 7 !== 2 && i % 7 !== 6) K[i] = Math.max(K[i], sm(kb * 1.4) * g * sm(u / .6) * .95); }
      if (t > 20.5) [14, 16, 18, 21].forEach(function (n, z) { hit(n, sm((t - 20.7 - z * .05) / .16)); }); }
    var z = ease(lin(t, 10.4, 13.2)), y = ease(lin(t, 13, 22)), c = ease(lin(t, 6.9, 8.4)) * (1 - ease(lin(t, 10.0, 11.2)));
    if (wd) { o.ro = [mx(mx(19.5, 21.5, c), 35.5, z) - 5.5 * y, mx(mx(8.6, 6.6, c), 3.7, z) + .5 * y, mx(mx(12.8, 10.6, c), 8.6, z)]; o.ta = [mx(mx(19.5, 21.8, c), 20, z) - 3 * y, 0, mx(2.9, 2.2, z)]; o.f = mx(mx(1.18, 1.05, c), 1.32, z); o.vx = mx(.62, .60, z); o.vy = .47; }
    else { o.ro = [mx(mx(21.2, 21.9, c), 31.6, z) - 4.5 * y, mx(mx(13.6, 11, c), 6.6, z) + .4 * y, mx(mx(14.6, 12.4, c), 9.8, z)]; o.ta = [mx(mx(21.2, 22.2, c), 20.5, z) - 3.6 * y, 0, mx(3.0, 2.3, z)]; o.f = mx(mx(.50, .46, c), .72, z); o.vx = .5; o.vy = mx(.36, .37, z); }
    o.lx = mx(-.55, .25 * Math.sin(t * .35), z); o.warm = mx(.12, 1, z); o.px = mx(21.5, 18, z); o.lum = mx(1.12, 1.18, z) * mx(.55, 1, sm(t / .9));
    return o;
  }
  G.SebaNine = { create: create, at: at, end: 23 };
})(window);
