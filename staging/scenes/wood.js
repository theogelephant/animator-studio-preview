/* scenes/wood.js: one oak floor in one real room. Thirty years are written on it: the heels of a dance, the little car, the couch nobody lifted. Then it is sanded strip by strip, gets its finish, and the window shines in it again.
   The room is a real photo laid back on its own measures (meters), so the camera can really go down to the floor; the floor is that photo's own floor, flat. Shoes and car are real photos.
   SebaWood.create({canvas, base}).start() then draw(SebaWood.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D room,floor_,marks,heels,car,lamp;
uniform vec3 C,he,ca;uniform vec2 k,o,on;uniform float ph,T,px,gone,sand,oil,day,sun;
const float HY=2.74,ZB=4.13,XR=1.64,XL=-1.51,ZS=2.15,XC=-1.78;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float no(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float bx(float x,float a,float b,float s){return smoothstep(a-s,a+s,x)*smoothstep(b+s,b-s,x);}
vec2 uvr(vec3 P){return vec2(950.+900.*P.x/P.z,600.-900.*(P.y-1.365)/P.z)/vec2(1900.,1266.8);}
/* the room: which wall a look ends on */
float box(vec3 p,vec3 d,out vec3 n){float t=1e5,a;n=vec3(0);
  if(d.z>0.){a=(ZB-p.z)/d.z;t=a;n=vec3(0,0,-1);}
  if(d.y>0.){a=(HY-p.y)/d.y;if(a<t){t=a;n=vec3(0,-1,0);}}
  if(d.y<0.){a=-p.y/d.y;if(a<t){t=a;n=vec3(0,1,0);}}
  if(d.x>0.){a=(XR-p.x)/d.x;if(a<t){t=a;n=vec3(-1,0,0);}}
  if(d.x<0.){a=(XL-p.x)/d.x;if(a<t&&p.z+d.z*a>ZS){t=a;n=vec3(1,0,0);}else{a=(XC-p.x)/d.x;if(a<t&&p.z+d.z*a<ZS){t=a;n=vec3(1,0,0);}}
    if(d.z>0.){a=(ZS-p.z)/d.z;if(a>0.&&a<t&&p.x+d.x*a<XL){t=a;n=vec3(0,0,-1);}}}
  return t;}
/* a grey afternoon first, a clear one at the end */
vec3 grade(vec3 c){float m=dot(c,vec3(.3,.58,.12));vec3 d=mix(vec3(m),c,.62)*vec3(.40,.44,.50)*.92;return mix(d,c*vec3(1.06,1.0,.93)*1.02,day);}
vec3 wall(vec3 P,float l){vec2 u=uvr(P);u=clamp(u,vec2(.002),vec2(.998));return grade(li(textureLod(room,u,l).rgb));}
vec4 pre(vec4 c){return vec4(li(c.rgb)*c.a,c.a);}
/* the sun on the boards: two rows of panes, they move with the hours */
float suns(vec2 q){float x=q.x-sun,z=q.y;float s=0.;z+=x*.62;s+=bx(x,-.62,-.18,.012)*(bx(z,2.02,2.30,.012)+bx(z,2.34,2.62,.012)+bx(z,2.66,2.94,.012)+bx(z,3.1,3.38,.012)+bx(z,3.42,3.7,.012));s+=bx(x,.0,.44,.012)*(bx(z,2.30,2.58,.012)+bx(z,2.62,2.90,.012)+bx(z,2.94,3.22,.012)+bx(z,3.36,3.64,.012)+bx(z,3.68,3.96,.012));return s;}
float stand(vec2 p,vec2 c,vec2 r){vec2 d=(p-c)/r;return exp(-dot(d,d)*2.2);}
void main(){vec2 s=(v*2.-1.)*k+o;vec3 F=vec3(0,sin(ph),cos(ph)),U=vec3(0,cos(ph),-sin(ph)),D=F+s.x*vec3(1,0,0)+s.y*U,n;float t=box(C,D,n);vec3 P=C+D*t,c;
  if(n.y>.5){ /* the floor */
    vec2 u=vec2((P.x+1.532)/3.185,(4.121-P.z)/2.261);if(u.y>1.)u.y=2.-u.y;u=clamp(u,vec2(.001),vec2(.999));vec2 px2=vec2(2816./3.185*t/px);float foot=t/px*2816./3.185;float slope=max(.12,-D.y/length(D));float l=max(0.,log2(foot)+.35*log2(1./slope)-.5);
    vec3 a=li(textureLod(floor_,u,l).rgb);vec3 m=textureLod(marks,u,l).rgb;float wear=m.b;
    float col=floor((P.x+1.6)/.30),fs=4.3-sand*3.9+col*.17*step(.001,sand)-.0,fo=4.3-oil*3.9;float sw=no(vec2(P.x*30.,P.z*9.))*.02;
    float raw=smoothstep(-.012,.012,P.z-fs-sw),fin=smoothstep(-.03,.03,P.z-fo-.03*sin(P.x*7.)-sw*2.);
    float g=dot(a,vec3(.34,.56,.10));
    /* old: grey, dry, walked on */
    vec3 od=mix(vec3(g),a,.60)*vec3(.70,.66,.62);od*=mix(1.0,.70,smoothstep(.30,.62,wear)*smoothstep(1.,.70,wear)*.8);vec3 bare=mix(vec3(g),a,.40)*vec3(1.05,1.02,1.0)*1.12;od=mix(od,bare,smoothstep(.50,.90,wear)*.72);
    od=mix(od,vec3(.44,.37,.28),m.r*.62);od*=1.-m.g*.86;
    /* sanded: pale and matt, with the line of the paper */
    vec3 rw=mix(vec3(g),a,.52)*vec3(1.62,1.54,1.42)*(1.+.05*(no(vec2(P.x*420.,P.z*7.))-.5)*exp2(-l));rw=mix(rw,vec3(.52,.42,.30),.18);
    /* finished: deep and warm */
    vec3 fn=mix(vec3(g),a,.90);fn=pow(fn,vec3(1.12,1.12,1.10))*vec3(1.08,1.06,1.02);
    vec3 al=mix(mix(od,rw,raw),fn,fin);
    /* light */
    float am=mix(.66,.92,day)*(.74+.34*smoothstep(1.2,4.,P.z))*(1.-.30*exp(-(XR-P.x)/.10))*(1.-.38*exp(-(4.13-P.z)/.09))*(1.-.30*exp(-max(0.,P.x+1.53)/.10));vec3 L=mix(vec3(.90,.98,1.10),vec3(1.0,.98,.95),day)*am;
    float su=suns(P.xz)*day;
    float sh=1.-on.x*(.62*stand(P.xz,he.xz+vec2(-.052,.0),vec2(.016,.014))+.62*stand(P.xz,he.xz+vec2(.060,.004),vec2(.016,.014))+.46*stand(P.xz,he.xz+vec2(.02,.12),vec2(.15,.075)));sh*=1.-on.y*(.86*stand(P.xz,ca.xz+vec2(0,.012),vec2(.066,.034))+.3*stand(P.xz,ca.xz+vec2(-.02,.03),vec2(.11,.07)));
    if(on.x>0.&&day>.5){vec2 q=P.xz-he.xz-vec2(-.13,.06);su*=1.-.8*on.x*smoothstep(1.1,.7,length(q/vec2(.17,.09)));}
    c=al*(L+su*vec3(1.45,1.30,1.02))*sh;
    /* what shines in it */
    vec3 R=reflect(normalize(D),vec3(0,1,0)),rn;float gl=mix(mix(.10,.0,raw),1.,fin);if(gl>.001){R.x+=(no(P.xz*vec2(70.,5.))-.5)*.022;float tr=box(P+vec3(0,.001,0),R,rn);vec3 Q=P+R*tr;float rough=mix(.30,.028,fin),lo=log2(max(1.,rough*tr*900./max(Q.z,.8)*3000./1900.));vec3 w=wall(Q,lo);float fr=.10+.66*pow(1.-max(0.,-normalize(D).y),3.2);w=w*w*.6+w*.75;
      for(int i=0;i<2;i++){vec3 b=i==0?he:ca;if((i==0?on.x:on.y)<.01||R.z<.01)continue;float tb=(b.z-P.z)/R.z;if(tb<0.)continue;vec3 q=P+R*tb;vec2 e=i==0?vec2((q.x-b.x)/.236+.5,1.-(q.y+.0)/.2):vec2((q.x-b.x)/.105+.5,1.-(q.y)/.084);if(e.x<0.||e.x>1.||e.y<0.||e.y>1.)continue;vec4 z=i==0?textureLod(heels,e,2.5+tb*14.):textureLod(car,e,2.5+tb*14.);w=mix(w,li(z.rgb)*.7,z.a*(i==0?on.x:on.y));}
      c+=w*fr*gl*mix(vec3(1),al*1.6+.3,.3);}
    /* the dust in front of the paper, and the wet edge of the finish */
    float e=P.z-fs-sw;float ds=step(.001,sand)*smoothstep(-.055,-.0,e)*smoothstep(.012,.0,e)*(.55+.6*no(P.xz*vec2(60.,90.)));c=mix(c,vec3(.62,.47,.30)*L*1.1*(.8+.4*no(P.xz*220.)),clamp(ds,0.,1.)*(1.-fin));
    e=P.z-fo-.03*sin(P.x*7.)-sw*2.;c+=step(.001,oil)*exp(-abs(e)/.014)*vec3(.10,.095,.085)*day;
  }else{c=wall(P,0.);if(P.y<.12&&n.y<.5)c*=1.-.25*exp(-P.y/.03);}
  /* the lamp hangs in the room */
  float tz=(2.57-C.z)/D.z;vec3 q=C+D*tz;vec2 e=vec2((q.x*900./2.57+950.-855.)/223.,(600.-(q.y-1.365)*900./2.57-98.)/432.);if(tz>0.&&e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec4 z=pre(textureLod(lamp,e,max(0.,log2(469./.637*tz/px))));z.rgb=grade(z.rgb/max(z.a,.01))*z.a;c=c*(1.-z.a)+z.rgb;}
  /* what stands on the floor */
  for(int i=1;i>=0;i--){vec3 b=i==0?he:ca;float a=i==0?on.x:on.y;if(a<.01)continue;vec3 r=b-C;float z=dot(r,F);if(z<.1)continue;vec2 at=vec2(r.x,dot(r,U))/z;vec2 d=(s-at)*z;vec2 w=i==0?vec2(.236,.2302):vec2(.105,.0844);vec2 q2=i==0?vec2(d.x/w.x+.5,1.-(d.y+.004)/w.y):vec2(d.x/w.x+.5,1.-(d.y+.004)/w.y);if(q2.x<0.||q2.x>1.||q2.y<0.||q2.y>1.)continue;
    float l=max(0.,log2(900./w.x*z/px)-.2);vec4 y=pre(i==0?textureLod(heels,q2,l):textureLod(car,q2,l));vec3 g=i==0?mix(vec3(.44,.50,.58),vec3(1.0,.96,.90)*1.05,day):vec3(.66,.68,.74);y.rgb*=g*a;y.a*=a;c=c*(1.-y.a)+y.rgb;}
  c*=mix(1.18,1.05,day);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;c*=1.-mix(.42,.22,day)*dot(g,g);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.014;O=vec4(c,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); }
    var N = ["room", "floor", "marks", "heels", "car", "lamp"], AL = { heels: 1, car: 1, lamp: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform3f(U.he, s.he[0], 0, s.he[1]); g.uniform3f(U.ca, s.ca[0], 0, s.ca[1]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform2f(U.on, s.on[0], s.on[1]); g.uniform1f(U.px, o.canvas.height / (2 * ky));
      ["ph", "T", "sand", "oil", "day", "sun"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f === "floor" ? "floor_" : f], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function at(t, wd) {
    var H = [-.36, 2.78], A = [.45, 2.44];
    /* where the camera is: room, shoes, car, couch, room */
    var Tm = [2.4, 4.0, 5.6, 7.0, 8.6, 9.9, 11.0, 13.0, 16.6];
    function way(a, b, c, d, e, f) { return key(t, [[0, a], [Tm[0], a + (f || 0)], [Tm[1], b], [Tm[2], b], [Tm[3], c], [Tm[4], c], [Tm[5], d], [Tm[6], d], [Tm[7], e], [Tm[8], e]]); }
    var dr = .045 * t;
    return { t: t, T: t, he: H, ca: A, on: [t < 6.4 ? 1 : key(t, [[15.0, 0], [15.8, 1]]), t < 9.6 ? 1 : 0], sand: key(t, [[10.6, 0], [14.0, 1]]) * 1.55, oil: key(t, [[12.6, 0], [15.6, 1]]), day: key(t, [[12.4, 0], [15.6, 1]]), sun: key(t, [[12, .9], [17.5, wd ? .28 : .16]]),
      C: [way(wd ? .1 : 0, H[0] + .02, A[0] - .02, .30, wd ? .1 : 0), way(1.32, .66, .22, .84, 1.12), way(.12, wd ? 1.98 : 1.86, wd ? 2.04 : 1.98, wd ? 2.15 : 2.02, wd ? .5 : .46, .16) + (t > 2.4 && t < 11 ? .03 * Math.sin((t - 2.4) * .7) : 0)],
      ph: way(-.13, -.66, -.30, -.72, -.24), k: wd ? .40 : .30, ox: wd ? way(-.22, -.38, -.40, -.30, -.26) : 0, oy: wd ? way(0, .02, .04, 0, 0) : way(-.10, -.20, -.20, -.14, -.16) };
  }
  W.SebaWood = { create: create, at: at, end: 17.8 };
})(window);
