/* scenes/lock.js: you only took the trash out, the door closed, and the keys are inside with the cat. The camera goes to the keyhole; she looks at you. Then the door opens.
   The door, its keyhole and the cat are real; the camera really goes up to the hole of the photo.
   SebaLock.create({canvas, base}).start() then draw(SebaLock.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D door_,plate_,room_,cat_,keys_;
uniform vec3 C;uniform vec2 k,o;uniform float T,px,an,see,keyIn;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float no(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){return no(q)*.5+no(q*2.1+7.)*.27+no(q*4.3+3.)*.15+no(q*8.7)*.08;}
/* photo pixels / 1000, zero at the keyhole */
vec2 pq(vec2 p){return vec2(p.x*1000.-174.+348.,1060.-p.y*1000.-900.);}
float hole(vec2 p){vec2 q=vec2(p.x*1000.+174.,160.-p.y*1000.)/vec2(300.,400.);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return -99.;return (textureLod(plate_,q,0.).a*255.-128.)/4000.;}
vec3 wood(vec2 p,float pp){float x=p.x;if(x<-1.60){float m=mod(-1.60-x,1.3);x=-1.60+.65-abs(m-.65);}vec2 u=vec2((x*1000.+1674.)/4500.,(1060.-p.y*1000.)/3000.);if(u.y<0.)u.y=.12-abs(mod(-u.y,.24)-.12);if(u.y>1.)u.y=1.-(.12-abs(mod(u.y-1.,.24)-.12));u.x=1.-abs(1.-u.x);
  vec3 c=textureLod(door_,u,max(0.,log2(667./pp))).rgb;vec2 q=vec2(p.x*1000.+174.,160.-p.y*1000.)/vec2(300.,400.);float e=min(min(q.x,1.-q.x),min(q.y,1.-q.y));
  if(e>0.){vec4 t=textureLod(plate_,q,max(0.,log2(4000./pp)));c=mix(c,t.rgb,smoothstep(0.,.10,e)*smoothstep(500.,900.,pp));}
  float d=smoothstep(900.,5000.,pp);c*=1.+(fbm(p*900.)-.5)*.34*d+(no(p*3600.)-.5)*.16*d;return li(c);}
vec3 room(vec2 P,float pp){vec2 q=vec2(867.+P.x*576.,537.-(P.y-.08)*576.);float br=1.+.006*sin(T*1.7)*smoothstep(700.,300.,q.y);q.y=640.+(q.y-640.)*br;
  float ld=max(0.,log2(576./pp));vec3 c=textureLod(room_,clamp((q+vec2(0.,500.))/vec2(1734.,2280.),.002,.998),ld).rgb;
  vec2 a=(q-vec2(533.,240.))/vec2(668.,508.);float e=min(min(a.x,1.-a.x),min(a.y,1.-a.y));if(e>0.){float f=T*5.2;f=mod(f,22.);f=f>11.?22.-f:f;float i=floor(f),w=smoothstep(.2,.8,f-i),j=min(11.,i+1.);vec2 z=clamp(a,.004,.996);
    vec3 A=textureLod(cat_,(vec2(mod(i,3.),floor(i/3.))+z)/vec2(3.,4.),min(ld,2.)).rgb,B=textureLod(cat_,(vec2(mod(j,3.),floor(j/3.))+z)/vec2(3.,4.),min(ld,2.)).rgb;c=mix(c,mix(A,B,w),smoothstep(0.,.05,e));}
  c=li(c);
  /* the keys on the couch */
  vec2 m=P-vec2(.03,-.66);float s=.0;vec2 g=m/vec2(.50,.449)+.5;g.y=1.-g.y;vec2 gs=(m+vec2(-.02,.035))/vec2(.50,.449)+.5;gs.y=1.-gs.y;
  if(gs.x>0.&&gs.x<1.&&gs.y>0.&&gs.y<1.)s=textureLod(keys_,gs,4.2).a;c*=1.-.62*s;if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){vec4 t=textureLod(keys_,g,max(0.,log2(1246./pp)));c=mix(c,li(t.rgb)*vec3(.92,.86,.86),t.a);}
  return c*1.05;}
void main(){vec2 s=(v*2.-1.)*k+o;vec3 D=vec3(s,-1.),c;
  float tr=(C.z+3.)/1.;vec3 R=C+D*tr;c=room(R.xy,px/tr);
  /* daylight comes in with the door */
  float lit=smoothstep(.05,.6,an);c*=mix(1.,1.12,lit);
  if(C.z>0.){
    vec2 F=C.xy+D.xy*C.z;float pp=px/C.z;
    if(F.x>.285){vec3 f=wood(F,pp);c=f;c*=mix(1.,.86,smoothstep(.0,1.,lit)*smoothstep(.44,.285,F.x));}
    else{
      vec3 H=vec3(-6.3,0.,0.),e=vec3(cos(an),0.,-sin(an)),n=vec3(sin(an),0.,cos(an));float t=-dot(C-H,n)/dot(D,n);vec3 P=C+D*t;float X=dot(P-H,e)-6.3;float pd=px/max(t,.001);
      if(t>0.&&X<.285){float hv=hole(vec2(X,P.y));float aa=.75/pd;float in_=smoothstep(-aa,aa,hv);
        vec3 w=wood(vec2(X,P.y),pd)*mix(1.,.50,smoothstep(0.,1.1,an));w*=1.-.5*smoothstep(.0,-.0016,hv)*smoothstep(-.0055,-.0016,hv)*smoothstep(1500.,4000.,pd);
        if(in_>0.){ /* through the lock: a short iron wall, then the room */
          float t2=t+.075;vec2 Q=C.xy+D.xy*t2;float h2=hole(Q);float a2=.75/(px/t2);float o2=smoothstep(-a2,a2*2.,h2);vec3 ir=vec3(.050,.036,.027)*(.55+.9*fbm(Q*1500.))*(.35+2.4*smoothstep(.010,.0,hv))*mix(.3,1.,see);
          vec3 rm=c*see*(.35+.65*smoothstep(0.,.010,h2));vec3 ins=mix(ir,rm,o2);w=mix(w,ins,in_);}
        c=w;}
      else if(t>0.){ /* the edge of the door */
        float te=(.285+6.3-dot(C-H,e))/dot(D,e);vec3 E=C+D*te;float z=dot(E-H,n);if(te>0.&&z<0.&&z>-.34){c=li(vec3(.80,.78,.70))*(.42+.25*no(vec2(E.y*22.,z*8.)))*mix(1.,.7,smoothstep(0.,1.,an));c*=1.-.8*(smoothstep(-.12,-.13,z)*smoothstep(-.22,-.21,z))*smoothstep(.16,.15,abs(E.y+.02));}
        else c*=1.-.45*smoothstep(.55,.285,F.x)*(1.-lit);}
    }}
  c*=1.12;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;c*=1.-.34*dot(g,g);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.014;O=vec4(c,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["door", "plate", "room", "cat", "keys"], RP = {}, AL = { plate: 1, keys: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform1f(U.px, o.canvas.height / (2 * ky));
      ["T", "an", "see", "keyIn"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function at(t, wd) {
    var z0 = wd ? 3.6 : 3.98;
    function z(t) { var a = key(t, [[0, Math.log(z0 * 1.0)], [2.8, Math.log(z0 * .94)], [7.0, Math.log(.215)], [9.4, Math.log(.200)], [11.2, Math.log(.168)], [13.2, Math.log(2.6)], [13.9, Math.log(2.7)]]); return Math.exp(a); }
    var c = z(t); if (t > 13.9) c = key(t, [[13.9, 2.7], [17.2, wd ? .55 : -.10]]);
    return { t: t, T: t, an: key(t, [[13.7, 0], [14.0, .035], [14.15, .03], [16.4, 1.42]]), see: key(t, [[6.0, 0], [7.4, 1], [11.6, 1], [12.6, 0], [13.7, 0], [14.3, 1]]), keyIn: 0,
      C: [key(t, [[0, 0], [18, 0]]), key(t, [[0, 0], [3, 0], [6.6, .010], [9.6, .008], [11.2, .012], [13.2, 0], [17.2, .10]]), c],
      k: wd ? .37 : .1735, ox: wd ? key(t, [[0, -.36], [14.6, -.36], [17.2, -.47]]) : key(t, [[0, -.24], [2.8, -.24], [6.2, 0], [18, 0]]), oy: wd ? key(t, [[0, -.18], [3, -.18], [6.5, -.05], [18, -.02]]) : key(t, [[0, -.30], [18, -.30]]) };
  }
  W.SebaLock = { create: create, at: at, end: 17.4 };
})(window);
