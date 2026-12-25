/* scenes/chair.js: two barber mirrors facing each other. The camera goes into the mirror, and behind every glass there is the same shop with the same red chair, years earlier:
   today, dad's Saturday (his jacket on the hook), grandpa's (his hat on the chair, black and white), and in the last one the morning sun and nobody in the chair.
   One long corridor of rooms built in meters; the walls, the floor, the chair and the clothes are real photos. The business name is painted in gold on the glass.
   SebaChair.create({canvas, base, name, font}).start() then draw({z: along the corridor, y: eye height, x: sideways, k: field of view, u: look up/down, ox: the mirror's place across the picture, s: sun 0..1}) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D wa,fl,ch,wo,nm;uniform vec3 p;uniform vec2 k;uniform float u,ox,px,sun;
const float L=4.2,CZ=2.75,H=2.9,B=2.3;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float bx(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)*smoothstep(b+s,b-s,x);}
float lod(float t,float m){return max(0.,log2(m*t/px));}
/* the morning sun through the shop window on the left */
float pane(vec3 P){vec3 S=vec3(.80,-.62,.42);float d=(P.x+B)/S.x;vec3 q=P-S*d;float s=.015+.02*d;return bx(q.y,.95,1.62,s)*(bx(q.z,.55,1.25,s)+bx(q.z,1.32,2.02,s)+bx(q.z,2.09,2.79,s))+bx(q.y,1.69,2.36,s)*(bx(q.z,.55,1.25,s)+bx(q.z,1.32,2.02,s)+bx(q.z,2.09,2.79,s));}
vec3 grade(vec3 c,int n){float l=dot(c,vec3(.2126,.7152,.0722));
  if(n==0)return c*vec3(1.10,1.0,.88)*1.02;
  if(n==1){c=mix(vec3(l),c,.80)*vec3(1.26,1.02,.66);return c*1.02+vec3(.014,.009,.004);}
  if(n==2){l=pow(l*1.25,1.08);return vec3(l)*vec3(1.05,1.0,.91)+.005;}
  return mix(vec3(l),c,1.08)*vec3(1.08,1.02,.94)*1.10;}
vec4 pre(vec4 c){return vec4(li(c.rgb/max(c.a,.004))*c.a,c.a);}
/* the chair is a photo standing in the room, with the hat on it when it is grandpa's Saturday */
vec4 chair(vec2 q,int n,float l){vec4 r=vec4(0);vec2 a=vec2(q.x/.86+.497,1.-q.y/1.366);
  if(a.x>0.&&a.x<1.&&a.y>0.&&a.y<1.){r=pre(textureLod(ch,a,l));r.rgb*=mix(.62,1.12,smoothstep(.0,1.1,q.y));}
  if(n==2){vec2 g=q-vec2(.015,1.235);float c=cos(.16),s=sin(.16);g=vec2(c*g.x+s*g.y,c*g.y-s*g.x);vec2 e=vec2(g.x/.40+.5,.5-g.y/.422);float sh=smoothstep(.27,.10,length(g-vec2(.02,-.045)));r.rgb*=1.-.55*sh;
    if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec4 h=pre(textureLod(wo,vec2((590.+e.x*560.)/1160.,(20.+e.y*591.)/1217.),l));h.rgb*=1.5;r=h+r*(1.-h.a);}}
  return r;}
vec3 side(vec3 P,float t,float sg){float z=P.z;vec2 q=vec2(1.27+.96*abs(fract(z/2.4)*2.-1.)*1.0,P.y);vec3 c=li(textureLod(wa,vec2(q.x/4.6+.5,1.-q.y/H),lod(t,557.)+.6).rgb);return c;}
void main(){
  vec2 s=vec2((v.x*2.-1.),(v.y*2.-1.));vec3 C=p,D=vec3((s.x-ox)*k.x,s.y*k.y+u,1.);float A=1.;vec3 col=vec3(0),tr=vec3(1);int n0=int(floor(C.z/L));
  for(int i=0;i<7;i++){int n=n0+i;float z0=float(n)*L;vec3 c;
    float tw=z0+L-C.z,tf=D.y<0.?-C.y/D.y:1e5,tc=D.y>0.?(H-C.y)/D.y:1e5,ts=abs(D.x)>1e-5?((D.x>0.?B:-B)-C.x)/D.x:1e5,tb=min(tf,min(tc,ts));
    float S=n>=3?sun:0.,am=n>=3?mix(1.,.72,sun):1.;float zc=z0+CZ-C.z;
    if(zc>.12&&zc<min(tw,tb+.2)){vec3 P=C+D*zc;vec4 r=chair(P.xy,n,lod(zc,1349.));if(r.a>.003){float pn=S*pane(vec3(P.xy,CZ-.25));vec3 q=r.rgb*(am*1.15+pn*vec3(3.6,2.6,1.6));col+=tr*A*grade(q/max(r.a,1e-3),n)*r.a;A*=1.-r.a;if(A<.01)break;}}
    if(tb<tw){vec3 P=C+D*tb;float zz=P.z-z0;
      if(tb==tf){vec2 q=P.xz;c=li(textureLod(fl,vec2(P.x+.12,zz)/2.4,lod(tb,640.)+.5*log2(1./max(.12,-D.y/length(D)))).rgb);
        float e=length(vec2(P.x-.02,(zz-CZ-.04)*1.25));float so=.92*smoothstep(.52,.24,e)+.30*smoothstep(1.0,.35,e);c*=1.-min(.95,so);
        /* the wax gives back a little of the chair and of the wall */
        vec3 R=vec3(D.x,-D.y,1.);float tz=z0+CZ-P.z;float fr=mix(.06,.5,pow(1.-min(1.,-D.y/length(D)),3.));if(tz>0.){vec4 r=chair((P+R*tz).xy,n,3.2+lod(tb,1349.));c=mix(c,c*(1.-r.a*.6)+r.rgb*fr*1.4,.8);}
        float tq=z0+L-P.z;vec3 Q=P+R*tq;if(abs(Q.x)<2.2&&Q.y<H){vec4 w=textureLod(wa,vec2(Q.x/4.6+.5,1.-Q.y/H),4.);c+=pre(w).rgb*fr*.35;}
        c*=.55+.75*exp(-dot(vec2(P.x,zz-2.6),vec2(P.x,zz-2.6))/3.2);c*=1.-.5*exp(-(L-zz)/.18);c*=1.-.4*exp(-(B-abs(P.x))/.2);
      }else if(tb==tc){c=vec3(.30,.275,.225)*(.35+.75*exp(-dot(vec2(P.x,zz-2.5),vec2(P.x,zz-2.5))/2.6));c*=1.-.45*exp(-(L-zz)/.16);c*=1.-.4*exp(-(B-abs(P.x))/.2);}
      else{c=side(vec3(P.xy,zz),tb,D.x)*(.55+.4*exp(-pow(zz-2.4,2.)/3.));c*=1.-.45*exp(-(L-zz)/.16);
        if(D.x<0.){/* the window, only light */float w=bx(P.y,.95,2.36,.01)*bx(zz,.55,2.79,.01),b=max(bx(P.y,1.62,1.69,.004),max(bx(zz,1.25,1.32,.004),bx(zz,2.02,2.09,.004))),f=bx(P.y,.87,2.44,.01)*bx(zz,.47,2.87,.01);vec3 g=mix(vec3(.55,.62,.66),vec3(1.9,1.65,1.25),S)*(n==2?1.1:1.)*(.8+.2*P.y/2.4);c=mix(c,vec3(.30,.27,.21)*(1.-.3*S),f);c=mix(c,g,w*(1.-b));}}
      c*=am;if(tb==tf||D.x>0.)c+=c*S*pane(vec3(P.xy,zz))*vec3(7.5,5.4,3.0);
      col+=tr*A*grade(c,n);A=0.;break;}
    vec3 P=C+D*tw;
    if(n==1&&abs(P.x+1.03)<.30){float ty=(P.y-1.20)/1.0;vec2 e=vec2((P.x+1.03)/.46+.5,1.-ty);vec2 e2=e+vec2(-.05,-.03);
      vec4 j=vec4(0);if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.)j=pre(textureLod(wo,vec2(e.x*560./1160.,e.y),lod(tw,1217.)));
      float sh=0.;if(e2.x>0.&&e2.x<1.&&e2.y>0.&&e2.y<1.)sh=textureLod(wo,vec2(e2.x*560./1160.,e2.y),4.5).a;
      col+=tr*A*grade(j.rgb/max(j.a,1e-3)*1.25,n)*j.a;A*=1.-j.a;tr*=1.-.55*sh*(1.-j.a);}
    vec4 w=textureLod(wa,vec2(P.x/4.6+.5,1.-P.y/H),lod(tw,557.));c=pre(w).rgb/max(w.a,.004)*1.25;
    /* the chair keeps some light from the wall behind it */
    c*=1.-.22*smoothstep(.75,.1,length((P.xy-vec2(.1,.55))*vec2(1.,.8)));
    c*=am;c+=c*S*pane(vec3(P.xy,L))*vec3(7.5,5.4,3.0);
    col+=tr*A*grade(c,n)*w.a;A*=1.-w.a;if(A<.01)break;
    /* the glass: a little green, a soft shine, and the name in gold */
    vec2 m=vec2((P.x+.64)/1.28,(P.y-1.22)/1.40);float ed=min(min(m.x,1.-m.x)*1.28,min(m.y,1.-m.y)*1.40);
    float near=smoothstep(.05,.7,tw);
    vec2 g=vec2((P.x+.56)/1.12,1.-(P.y-2.13)/.42);if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){float a=textureLod(nm,g,lod(tw,914.)).r,sd=textureLod(nm,g+vec2(-.006,-.016),lod(tw,914.)+1.).r;float ot=textureLod(nm,g,lod(tw,914.)+2.3).r;float og=textureLod(nm,g,lod(tw,914.)).g;vec3 t0=tr;tr*=1.-near*min(.9,.35*sd+.35*ot+.82*og);vec3 go=mix(vec3(.74,.45,.12),vec3(1.2,.88,.42),.5+.5*sin(P.x*3.+P.y*9.+C.z*1.2));col+=t0*A*grade(go*1.0,n)*a*near;A*=1.-a*near;}
    float st=smoothstep(.10,.0,abs(fract((P.x+P.y*.55)*.55+.18)-.5)-.10);col+=tr*A*grade(vec3(.016,.018,.016)*(.35+st)*exp(-tw*.12),n)*near;
    tr*=vec3(.90,.945,.915)*mix(.72,1.,smoothstep(0.,.035,ed));
  }
  col+=tr*A*vec3(.012,.02,.016);
  col*=1.02;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);col=pow(clamp(col,0.,1.),vec3(1./2.2));vec2 vg=v-.5;col*=1.-.42*dot(vg,vg);
  col+=(h1(gl_FragCoord.xy*.013+fract(p.z*7.))-.5)*.016;O=vec4(col,1.);}`;

  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al, rep) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.pixelStorei(37441, !!al); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, rep ? 10497 : 33071); g.texParameteri(3553, 10243, rep ? 10497 : 33071); var x = g.getExtension("EXT_texture_filter_anisotropic"); if (x) g.texParameterf(3553, 34046, 8); }
    var N = ["wall.webp", "chair.webp", "worn.webp", "floor.webp"], K = ["wa", "ch", "wo", "fl", "nm"];
    /* the name as it is painted on the glass of an old shop: capitals, one or two lines */
    function sign() {
      var c = document.createElement("canvas"), x = c.getContext("2d"), t = String(o.name || "").trim().toUpperCase(), ws = t.split(/\s+/), best = null, L; c.width = 1024; c.height = 384; x.fillStyle = "#000"; x.fillRect(0, 0, 1024, 384); x.fillStyle = "#ff0000"; x.strokeStyle = "#00ff00"; x.lineJoin = "round"; x.globalCompositeOperation = "lighter"; x.textAlign = "center"; x.textBaseline = "alphabetic"; if ("letterSpacing" in x) x.letterSpacing = "6px";
      function f(s) { x.font = "700 " + s + "px " + (o.font || "Georgia, serif"); }
      function tryl(l) { f(100); var m = Math.max.apply(0, l.map(function (q) { return x.measureText(q).width; })), s = Math.min(150, 100 * 960 / m, 330 / l.length); if (!best || s > best.s * 1.08) best = { s: s, l: l }; }
      if (!t) return c; tryl([t]); for (L = 1; L < ws.length; L++) tryl([ws.slice(0, L).join(" "), ws.slice(L).join(" ")]);
      f(best.s); var y0 = 192 - (best.l.length - 1) * best.s * .53 + best.s * .35; x.lineWidth = best.s * .15; best.l.forEach(function (q, i) { x.strokeText(q, 515, y0 + i * best.s * 1.06); x.fillText(q, 515, y0 + i * best.s * 1.06); }); return c;
    }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 2100 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx = s.k, ky = kx / a; if (ky > .84) { ky = .84; kx = ky * a; } g.uniform3f(U.p, s.x, s.y, s.z); g.uniform2f(U.k, kx, ky); g.uniform1f(U.u, s.u); g.uniform1f(U.ox, s.ox); g.uniform1f(U.sun, s.s); g.uniform1f(U.px, o.canvas.height / (2 * ky)); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { return pic(o.base + f, 1).catch(function () { return pic(o.base + f); }).then(function (im) { put(i, im, i < 3, i === 3); }); })).then(function () { return document.fonts && document.fonts.load ? document.fonts.load("700 80px " + (o.font || "serif")).catch(function () { }) : 0; }).then(function () { put(4, sign()); K.forEach(function (k, i) { g.uniform1i(U[k], i); }); }); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  /* the film as one line of time: it rests in front of every chair and never stops completely */
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  var L = 4.2;
  function at(t, wd) {
    var a = wd ? .55 : .55, z = key(t, [[1.6, a], [5.2, L + a - .15], [6.0, L + a - .15], [9.4, 2 * L + a - .15], [10.2, 2 * L + a - .15], [14.6, 3 * L + (wd ? .55 : .75)]]) + .05 * Math.min(t, 14), f = ((z / L) % 1 + 1) % 1, near = Math.exp(-Math.pow((f > .5 ? f - 1 : f) / .16, 2));
    var last = key(t, [[12.2, 0], [15.4, 1]]);
    return { z: z, x: 0, y: key(t, [[0, 1.5], [3, 1.62], [12.6, 1.62], [15.6, 1.38]]) + near * .17 * (1 - last), k: wd ? .80 : .40, ox: wd ? .30 : 0, u: (wd ? -.06 : -.20) * (1 - near * .85) - (wd ? .13 : .02) * last, s: key(t, [[9.5, .2], [15, 1]]) };
  }
  W.SebaChair = { create: create, at: at, end: 15.6 };
})(window);
