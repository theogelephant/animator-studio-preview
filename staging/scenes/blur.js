/* scenes/blur.js: a street without your glasses. Somebody small and red sits there every morning. The glasses come down and it is a fire hydrant. The real dog was next to you the whole time.
   Real photos: the street, the dog. The blur is what a lens really does (every bright point is a circle); the glasses are drawn here.
   SebaBlur.create({canvas, base}).start() then draw(SebaBlur.at(t, wide)). The photo is 1.5 wide and 1 high, y goes down */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,B,G,D,E;uniform float T;uniform sampler2D s_,b1_,b2_,b3_,b4_,dog_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  /* the street, 0 sharp to 4 no glasses */
  vec3 st(vec2 p,float b){vec2 u=abs(vec2(p.x/1.5,p.y));u=1.-abs(1.-u);u=clamp(u,.002,.998);vec3 a,c;float f=clamp(b,0.,4.);
    vec3 S=lin(textureLod(s_,u,max(0.,log2(3000./1.5/V.z*0.+1.))).rgb),x1=lin(textureLod(b1_,u,0.).rgb),x2=lin(textureLod(b2_,u,0.).rgb),x3=lin(textureLod(b3_,u,0.).rgb),x4=lin(textureLod(b4_,u,0.).rgb);
    if(f<1.)return mix(lin(texture(s_,u).rgb),x1,f);if(f<2.)return mix(x1,x2,f-1.);if(f<3.)return mix(x2,x3,f-2.);return mix(x3,x4,f-3.);}
  const vec2 EL=vec2(.385,.303),ER=vec2(.660,.300),NK=vec2(.52,.60);const float HT=1.5793;
  vec4 dt(vec2 q,float l){if(q.x<.003||q.x>.997||q.y<.003)return vec4(0.);vec4 k=textureLod(dog_,vec2(q.x,min(q.y,HT-.004)/HT),l);k.rgb=lin(k.rgb);return k;}
  void eye(inout vec4 k,vec2 q,vec2 c,float l){vec2 e=(q-c)/vec2(.050,.036);float r=length(e);if(r<.86){vec2 f=e-vec2(E.z*.55,0.)*(1.-r*r/.74);k=mix(k,dt(c+f*vec2(.050,.036),l),smoothstep(.86,.7,r));}
    if(E.x>0.&&r<1.7){float ly=mix(-1.15,.85,E.x)+.18*e.x*e.x;float m=smoothstep(1.7,1.15,r)*smoothstep(.10,-.10,e.y-ly);vec4 f=dt(c+vec2(e.x,-1.75-(ly-e.y)*.42)*vec2(.050,.036),l);f.rgb*=1.-.62*smoothstep(.26,.0,abs(e.y-ly));k=mix(k,vec4(f.rgb,1.),m*step(.02,E.x));}}
  vec4 dog(vec2 p){float w=1.-smoothstep(.44,.80,p.y);vec2 q=NK+rt(-D.w*w)*(p-NK);q.x-=E.z*.012*w;q.y+=.0035*sin(T*2.1)*(1.-w);q.x=.52+(q.x-.52)*(1.-.006*sin(T*2.1)*(1.-w));
    vec2 a=q-vec2(.36,.13),b=q-vec2(.70,.12);if(q.x<.32&&q.y<.36){float k=smoothstep(.33,.17,q.x);q.y+=E.y*k*.045;q.x-=E.y*k*.012;}if(q.x>.74&&q.y<.34){float k=smoothstep(.73,.88,q.x);q.y+=E.y*k*.040;q.x+=E.y*k*.012;}
    vec4 k=dt(q,E.w);eye(k,q,EL,E.w);eye(k,q,ER,E.w);return k;}
  /* the frame: two round lenses, a bridge, two arms that come to you. x of a lens .56 */
  float ln(vec2 g){vec2 q=vec2(abs(g.x)-.58,g.y);q.x+=.05*q.y*0.;vec2 r=q/vec2(.47,.42);float e=pow(pow(abs(r.x),2.35)+pow(abs(r.y),2.35),1./2.35);e+=.045*r.y*(q.x>0.?-1.:1.)*r.x*-1.;return (e-1.)*.44;}
  float fr(vec2 g){float l=ln(g);float d=abs(l-.045)-.050;
    /* bridge */vec2 b=vec2(g.x,g.y+.13+.10*g.x*g.x*4.);d=min(d,max(abs(b.y)-.045,abs(b.x)-.16));
    /* corners */vec2 c=vec2(abs(g.x)-1.10,g.y+.20);d=min(d,length(max(abs(c)-vec2(.055,.045),0.))-.025);return d;}
  vec3 shell(vec2 g){float n=fb(g*5.+3.),m=fb(g*13.+n*3.);vec3 c=mix(vec3(.018,.007,.003),vec3(.42,.135,.018),smoothstep(.42,.66,n*.65+m*.35));return c;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),e=(y-.5)*vec2(V.w,1.),p=V.xy+e*V.z;
    float bo=B.x;vec3 c;
    vec2 g=rt(-G.w)*(e-G.xy)/G.z;float l=ln(g),px=1.5/(G.z*900.);
    if(B.y>0.&&l<.0){/* through the glass everything is sharp and a little smaller */
      vec2 gc=vec2(sign(g.x)*.58,0.);vec2 o=(g-gc)*G.z;float sh=B.y;vec2 q=p+o*V.z*.16*sh*(1.+.5*dot(g-gc,g-gc));
      float ed=smoothstep(-.10,-.0,l);vec3 a;a.r=st(q+o*V.z*.012*ed,B.z).r;vec3 a2=st(q,B.z);a.gb=a2.gb;c=a*.97;
      /* a little of the sky on the glass */
      c+=vec3(.55,.62,.70)*.05*B.y*smoothstep(.05,.0,abs(g.x-gc.x+g.y*.55+.13)-.055)*(1.-G.z*.4)*step(G.z,2.);c*=1.-.35*smoothstep(-.05,.0,l);
    }else c=st(p,bo);
    /* the frame */
    if(B.y>0.){vec2 z=vec2(.012,.02);float sdw=smoothstep(.09,-.05,fr(g-vec2(.02,.05)));if(l>0.)c*=1.-.30*sdw;
      /* arms */
      vec2 ag=vec2(abs(g.x)-1.13,g.y+.20);float aw=.034+ag.x*.10;float ad=max(abs(ag.y+ag.x*.16)-aw,-ag.x);
      float d=min(fr(g),ad),sf=.010+px;float A=smoothstep(sf,-sf,d);if(A>0.){vec2 h=vec2(.004,0.);vec2 n=vec2(min(fr(g+h.xy),0.)-min(fr(g-h.xy),0.),min(fr(g+h.yx),0.)-min(fr(g-h.yx),0.))/.008;float ii=clamp(-d/.045,0.,1.);if(ad<fr(g)){n=vec2(0.,sign(ag.y+ag.x*.16))*.9;ii=clamp(-d/.03,0.,1.);}
        vec3 N=normalize(vec3(n*(1.-ii*ii)*1.15,.55+ii));vec3 k=shell(g+vec2(0.,ii*.03));vec3 L=normalize(vec3(.45,-.75,.55));float df=clamp(dot(N,L),0.,1.);k*=.28+1.15*df;
        /* light goes through it */k+=vec3(.50,.14,.02)*.30*smoothstep(.45,.62,fb(g*5.+3.))*(1.-ii);
        k+=vec3(1.,.86,.62)*(pow(clamp(dot(reflect(-L,N),vec3(0.,0.,1.)),0.,1.),22.)*.85);k+=vec3(.40,.42,.45)*.10*smoothstep(.2,.9,-N.y);
        c=mix(c,k,A);}}
    /* the dog, next to you */
    if(D.y<4.){vec2 q=(e-D.xy)/D.z+vec2(.52,.33);vec4 k=dog(q);float s=dt(q-vec2(-.05,.03),5.5).a;c*=1.-.28*s;
      vec3 a=k.rgb*vec3(1.22,1.10,.92);a*=mix(1.,.55,smoothstep(.9,1.55,q.y));float rim=k.a*(1.-dt(q+vec2(.022,-.012),4.).a);a+=vec3(1.,.72,.30)*.32*rim;c=mix(c,a,smoothstep(.12,.9,k.a));}
    c*=B.w;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.12);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018;vec2 vq=y-.5;c*=1.-.34*dot(vq,vq);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["s", "b1", "b2", "b3", "b4", "dog"], RP = {}, AL = { dog: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; s.z = Math.min(s.z, 1.47 / a); s.cx = Math.max(s.z * a / 2 + .01, Math.min(1.49 - s.z * a / 2, s.cx)); s.cy = Math.max(s.z / 2 + .003, Math.min(.997 - s.z / 2, s.cy));
      g.uniform4f(U.V, s.cx, s.cy, s.z, a); g.uniform4f(U.B, s.blur, s.lens, s.foc || 0, s.lum === undefined ? 1 : s.lum); g.uniform4f(U.G, s.gx, s.gy, s.gs, s.gr || 0);
      g.uniform4f(U.D, s.dx || 0, s.dy === undefined ? 9 : s.dy, s.ds || 1, s.tilt || 0); g.uniform4f(U.E, s.blink || 0, s.ear || 0, s.lx || 0, s.db || 0);
      if (U.T) g.uniform1f(U.T, s.T); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function blink(t, L) { var b = 0; L.forEach(function (x) { if (t > x && t < x + .32) b = Math.max(b, Math.sin((t - x) / .32 * Math.PI)); }); return b; }
  function at(t, wd) {
    var o = { t: t, T: t, lum: 1 };
    /* you walk to him, like every morning */
    var k = ease(lin(t, .2, 6.4)), n = ease(lin(t, 10.6, 13.4)), d = ease(lin(t, 14.2, 16.2));
    o.z = mx(wd ? .70 : .96, wd ? .60 : .80, k); o.z = mx(o.z, wd ? .50 : .62, n); o.z = mx(o.z, wd ? .62 : .84, d);
    o.cx = mx(wd ? .63 : .72, wd ? .55 : .735, k); o.cx = mx(o.cx, wd ? .53 : .715, n); o.cx = mx(o.cx, wd ? .60 : .80, d);
    o.cy = mx(wd ? .46 : .52, wd ? .43 : .56, k); o.cy = mx(o.cy, wd ? .40 : .47, n); o.cy = mx(o.cy, wd ? .46 : .56, d);
    var st = (1 - lin(t, 9.4, 10.4) * .7); o.cx += .004 * Math.sin(t * 1.25) * st; o.cy += .005 * Math.abs(Math.sin(t * 2.5)) * (1 - k) * st + .003 * Math.sin(t * .8);
    /* no glasses: the eyes try, and give up */
    o.blur = 3.75 - .75 * Math.sin(Math.PI * ease(lin(t, 3.6, 5.2))) + .12 * Math.sin(t * 1.7);
    /* the glasses */
    var a = ease(lin(t, 6.3, 7.8)), b = ease(lin(t, 9.3, 10.5)), b2 = Math.pow(lin(t, 9.3, 10.5), 2.2), S = wd ? .36 : .19;
    o.lens = t > 6.2 && t < 10.55 ? mx(1, .02, b) : 0; o.gs = mx(S, wd ? 4.2 : 2.6, b2);
    var hx = wd ? .27 : 0, hy = wd ? -.04 : -.12, wob = 1 - b; o.gx = hx + .008 * Math.sin(t * 1.9) * wob; o.gy = mx(-.95, hy, a) + .007 * Math.sin(t * 2.7 + 1) * wob; o.gr = .10 * (1 - a) + .018 * Math.sin(t * 1.4);
    /* and you look through one of them */
    o.gx = mx(o.gx, -.58 * o.gs, b); o.gy = mx(o.gy, 0, b); o.foc = .9 * (1 - ease(lin(t, 7.2, 8.1)));
    if (t > 10.4) o.blur = 0; else if (t > 9.6) o.blur = mx(o.blur, .2, ease(lin(t, 9.6, 10.4)));
    /* who is this */
    if (t > 14.0) { var u = ease(lin(t, 14.3, 15.7)), over = .035 * Math.sin(Math.PI * lin(t, 15.3, 16.1)); o.ds = wd ? .80 : .56; o.dx = wd ? .36 : .0; o.dy = mx(1.0, wd ? -.12 : -.17, u) - over; o.blur = 2.1 * ease(lin(t, 14.7, 15.8)); }
    o.ear = 1.0 * sm(lin(t, 16.9, 17.05)) * (1 - sm(lin(t, 17.5, 17.8))) + .7 * sm(lin(t, 19.4, 19.6)); o.blink = blink(t, [16.3, 18.5, 18.95, 22]); o.tilt = .16 * sm(lin(t, 19.4, 19.95)) - .010 * Math.sin(t * .8); o.lx = -.8 * sm(lin(t, 17.4, 17.55)) * (1 - sm(lin(t, 18.4, 18.55)));
    return o;
  }
  W.SebaBlur = { create: create, at: at, end: 23 };
})(window);
