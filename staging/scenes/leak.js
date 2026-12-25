/* scenes/leak.js: one real kitchen in one real photo, at three in the morning, with a leak. The photo is laid back on the shape of the room (walls, cabinets, island),
   so the camera can go down to the floor and water can stand at any height and mirror the real room.
   SebaLeak.create({canvas, base}).start() then draw({p: [x, y, z] camera in meters from where the photo was taken, r: [look left/right, look up/down], k: field of view, h: water in meters,
   e: how far the water has spread 0..1, a: [under the cabinets, lamps, everything] 0..1, d: daylight 0..1, w: wave strength, q: water clock in seconds, o: [first drop height, its size, focus distance, blur], g: shine left on the floor}) */
(function (W) {
  "use strict";
  var FS = "#version 300 es\nprecision highp float;in vec2 v;out vec4 O;uniform sampler2D lt,dk,zn;uniform vec3 p,a;uniform vec2 r,k;uniform vec4 o;uniform float hh,e,d,w,q,g,rq;" +
    "const float F=-1.274;float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}" +
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}" +
    /* a point in the room -> its place in the photo; what lies outside the photo is folded back in */
    "vec2 pj(vec3 c){float z=max(c.z,.25);vec2 u=vec2((870.+880.*c.x/z)/1800.,(595.-880.*c.y/z)/1200.);return 1.-abs(1.-abs(u));}" +
    "vec3 li(vec3 c){return pow(c,vec3(2.2));}" +
    /* the sides and the underside of the counter were never in the photo: they borrow the wood next to them */
    "vec3 sh(vec3 c,float l){if(c.y<-.43&&c.y>F+.003&&c.z>2.86&&c.z<4.42&&abs(c.x)<1.22){if(abs(c.x)>1.14&&c.z>2.89)c=vec3(sign(c.x)*1.08,c.y,2.875);c.y=min(c.y,-.462*c.z/2.83);}vec2 u=pj(c);vec3 L=li(textureLod(lt,u,l).rgb),D=li(textureLod(dk,u,max(0.,l-.6)).rgb),z=textureLod(zn,u,max(0.,l-1.6)).rgb;float s=clamp(z.r*a.x+z.g*a.y+a.z,0.,1.);L*=mix(vec3(.98,.87,.73),vec3(1.),d);D*=1.38;return mix(D,L,s);}" +
    "float bx(vec3 s,vec3 i,vec3 A,vec3 B){vec3 m=(A-s)*i,M=(B-s)*i,x=min(m,M),y=max(m,M);float N=max(max(x.x,x.y),x.z),X=min(min(y.x,y.y),y.z);return N<X&&N>.0005?N:1e4;}" +
    /* the room: floor, ceiling, back wall, cabinets left and right, the wall with the opening, and the island in four pieces */
    "float tr(vec3 s,vec3 D){vec3 i=1./(D+(1.-step(vec3(1e-4),abs(D)))*2e-4);float t=(5.6-s.z)*i.z;if(t<0.)t=1e4;if(i.y<0.)t=min(t,(F-s.y)*i.y);if(i.y>0.)t=min(t,(1.88-s.y)*i.y);float X=i.x>0.?2.62:-2.62;t=min(t,(X-s.x)*i.x);" +
    "float f=(2.5-s.z)*i.z;if(f>0.){vec3 c=s+D*f;if(abs(c.x)>2.31||c.y>1.31)t=min(t,f);}f=((i.x>0.?2.31:-2.31)-s.x)*i.x;vec3 c=s+D*f;if(f>0.&&c.z>2.5&&c.z<2.81)t=min(t,f);" +
    "t=min(t,bx(s,i,vec3(-1.153,F,2.875),vec3(-.93,-.41,4.4)));t=min(t,bx(s,i,vec3(.93,F,2.875),vec3(1.163,-.41,4.4)));t=min(t,bx(s,i,vec3(-1.,F,3.32),vec3(1.,-.41,4.4)));return min(t,bx(s,i,vec3(-1.19,-.437,2.83),vec3(1.21,-.355,4.4)));}" +
    /* drops along the edge of the counter: x, seconds between two, start */
    "vec3 dr(int i){return i==0?vec3(.02,1.15,0.):i==1?vec3(-.52,.83,.31):i==2?vec3(.47,.97,.62):i==3?vec3(-.83,1.31,.8):vec3(.86,1.07,.17);}" +
    "const float FT=.402;" +
    "vec2 wv(vec2 c){vec2 G=vec2(0.);for(int i=0;i<5;i++){vec3 b=dr(i);vec2 m=c-vec2(b.x,2.81);float R=length(m)+1e-4;for(int j=0;j<2;j++){float T=q-b.z-FT,n0=floor(T/b.y)-float(j),A=T-n0*b.y;if(n0<0.||(i>0&&q<2.4))continue;float x=R-A*.62;G+=m/R*cos(x*52.)*exp(-x*x*70.)*exp(-A*.8)*min(1.,.22/R+.3)*5.;}}" +
    "vec2 y=c*2.6;float T=q*.35;G+=.9*(vec2(n(y+vec2(T,0.)+.05)-n(y+vec2(T,0.)-.05),n(y*1.1-vec2(0.,T)+.05)-n(y*1.1-vec2(0.,T)-.05)))*1.2;y=c*7.;G+=.28*vec2(n(c*17.+vec2(T*3.,.4)+.08)-n(c*17.+vec2(T*3.,.4)-.08),n(c*18.-vec2(.2,T*3.)+.08)-n(c*18.-vec2(.2,T*3.)-.08));G+=1.7*(vec2(n(y+vec2(T*2.,.3)+.06)-n(y+vec2(T*2.,.3)-.06),n(y-vec2(.2,T*2.)+.06)-n(y-vec2(.2,T*2.)-.06)))*.5;return G*w;}" +
    "vec3 air(vec3 s,vec3 D,float bl){float t=tr(s,D);vec3 c=s+D*t;return sh(c,bl);}" +
    /* everything seen along one line, water included */
    "vec3 see(vec3 s,vec3 D,float bl){float t=tr(s,D),f0=o.z,co=o.w;vec3 c=s+D*t;float l=clamp(log2(1.+co*abs(1./f0-1./max(t,.05))*60.),0.,7.);vec3 C=sh(c,l+bl);float lv=F+hh,tw=(lv-s.y)/D.y;" +
    "if(c.y<F+.004&&g>.001){vec3 R=reflect(D,vec3(0,1,0));float fr=.03+.97*pow(1.-abs(D.y),5.);C=mix(C,air(c+vec3(0,.002,0),R,3.2),fr*g*.75);}" +
    "if(D.y<0.&&tw>0.&&tw<t){vec3 P=s+D*tw;float far=length((P.xz-vec2(0.,2.95))*vec2(.62,1.)),ed=(n(P.xz*2.1)-.5)*.75+(n(P.xz*6.3)-.5)*.22,cv=e*4.6-far-ed*min(1.,e*3.);float m=smoothstep(0.,.03,cv);" +
    "if(m>0.){vec2 G=wv(P.xz)*(.35+.65*smoothstep(.0,.08,hh+.03));G*=1./(1.+tw*.35);float rim=(1.-smoothstep(0.,.10,cv))*step(hh,.05);vec3 N=normalize(vec3(-G.x*.17,1.,-G.y*.17));if(rim>0.){vec2 E=vec2(n(P.xz*6.3+vec2(.05,0.))-n(P.xz*6.3-vec2(.05,0.)),n(P.xz*6.3+vec2(0.,.05))-n(P.xz*6.3-vec2(0.,.05)));N=normalize(N+vec3(E.x,0.,E.y-.25)*rim*.9);}" +
    "vec3 R=reflect(D,N);R.y=abs(R.y)+.001;float fr=.05+.95*pow(1.-clamp(dot(-D,N),0.,1.),3.1);vec3 up=air(P+vec3(0.,.001,0.),R,clamp(l*.6,0.,3.)+.5);up+=(1.-a.z)*vec3(.17,.26,.36)*pow(clamp(R.y,0.,1.),1.2)*1.7;vec3 T=refract(D,N,.75);float tb=tr(P-vec3(0.,.0005,0.),T);vec3 B=P+T*tb;" +
    "vec3 bed=sh(B,l+.6);vec2 cu=B.xz*11.+G*1.6+(vec2(n(B.xz*5.+q*.4),n(B.xz*5.+9.-q*.4))-.5)*2.4;float ca=pow(1.-abs(n(cu+vec2(q*.6,0.))*2.-1.),5.)+pow(1.-abs(n(cu*1.37-vec2(0.,q*.5))*2.-1.),5.);bed*=.92+ca*min(1.,hh*7.)*(.06+.22*a.z);bed*=.84*exp(-vec3(.95,.50,.44)*min(tb,1.6)*smoothstep(0.,.12,hh)*1.5);" +
    "vec3 wt=mix(bed,up*1.04,fr);C=mix(C,wt,m);}}return C;}" +
    "void main(){vec2 u=(v*2.-1.)*k;vec3 D=normalize(vec3(u.x,u.y,1.));float cy=cos(r.y),sy=sin(r.y);D=vec3(D.x,D.y*cy+D.z*sy,D.z*cy-D.y*sy);cy=cos(r.x);sy=sin(r.x);D=vec3(D.x*cy+D.z*sy,D.y,D.z*cy-D.x*sy);" +
    "vec3 C=see(p,D,0.);float bt=1e3;vec3 bn=vec3(0.),bc=bn;" +
    "for(int i=0;i<5;i++){vec3 b=dr(i);float rr=i==0?o.y:.0085,y,sq=1.;if(i==0&&q<FT){y=o.x;sq=q<=0.?1.22:1.+.16*cos(q*38.)*exp(-q*4.);}else{if(i>0&&q<2.4||a.y>.3)continue;float T=q-b.z,A=mod(T,b.y);if(T<0.)continue;y=-.465-4.9*A*A;sq=1.+min(.5,A*1.1);if(y<F+hh)continue;}" +
    "if(rr<.0005)continue;vec3 ce=vec3(b.x,y,2.81),S=vec3(1.,1./sq,1.),m=(p-ce)*S,z=D*S;float A=dot(z,z),B=dot(m,z),Q=B*B-A*(dot(m,m)-rr*rr);if(Q>0.){float t=(-B-sqrt(Q))/A;if(t>0.&&t<bt){vec3 c=p+D*t;if(c.y>F+hh){bt=t;bc=c;bn=normalize((c-ce)*S*S);}}}}" +
    /* a drop is a lens: the kitchen stands on its head inside it */
    "if(bt<1e2){vec3 T=refract(D,bn,.75),N2=normalize(bn-2.*dot(bn,T)*T);vec3 X=refract(T,-normalize(reflect(-bn,T)),1.33);if(dot(X,X)<.1)X=T;vec3 T2=normalize(vec3(D.xy-bn.xy*1.55,D.z*.55+.25));vec3 inn=air(bc+T2*.03,T2,2.4)*2.3+vec3(.012,.018,.026);vec3 R=reflect(D,bn);vec3 oo=air(bc+R*.03,R,2.);float ct=clamp(dot(-D,bn),0.,1.),fr=.03+.97*pow(1.-ct,4.);vec3 wc=mix(inn*mix(.55,1.,smoothstep(.0,.55,ct)),oo,fr);vec3 L1=normalize(vec3(-.38,.75,-.35)),L2=normalize(vec3(.42,.55,.3));wc+=vec3(.75,.88,1.)*(pow(max(dot(R,L1),0.),130.)*1.3+pow(max(dot(R,L2),0.),60.)*.5);C=wc;}" +
    "C=C/(1.+max(0.,max(C.r,max(C.g,C.b))-.92));C=pow(max(C,0.),vec3(1./2.2));C+=(h1(gl_FragCoord.xy+fract(q)*7.)-.5)*.008;O=vec4(C,1.);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2"); var P = g.createProgram();
    [["#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}", 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); });
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); var at = g.getAttribLocation(P, "a"); g.enableVertexAttribArray(at); g.vertexAttribPointer(at, 2, 5126, false, 0, 0);
    var u = {}, w = 1, h = 1, low = 1; ["lt", "dk", "zn", "p", "a", "r", "k", "o", "hh", "e", "d", "w", "q", "g"].forEach(function (n) { u[n] = g.getUniformLocation(P, n); });
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function tex(i, s) { return pic(s, 1).catch(function () { return pic(s); }).then(function (im) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, 6407, 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, 33071); g.texParameteri(3553, 10243, 33071); }); }
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1500 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1.5) { kx = 1.0227; ky = kx / a; } else { ky = .6818; kx = ky * a; } kx *= s.k; ky *= s.k;
      g.uniform3f(u.p, s.p[0], s.p[1], s.p[2]); g.uniform3f(u.a, s.a[0], s.a[1], s.a[2]); g.uniform2f(u.r, s.r[0], s.r[1]); g.uniform2f(u.k, kx, ky); g.uniform4f(u.o, s.o[0], s.o[1], s.o[2], s.o[3]);
      g.uniform1f(u.hh, s.h); g.uniform1f(u.e, s.e); g.uniform1f(u.d, s.d); g.uniform1f(u.w, s.w); g.uniform1f(u.q, s.q); g.uniform1f(u.g, s.g); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); ["lt", "dk", "zn"].forEach(function (n, i) { g.uniform1i(u[n], i); }); return Promise.all(["lit.webp", "dark.webp", "z.png"].map(function (n, i) { return tex(i, o.base + n); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  /* the film as one line of time, seconds in, everything the room needs out */
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function at(t) {
    /* the first drop hangs, lets go, and falls four times slower than real */
    var fall = Math.max(0, t - 1.7) * .27, dy = -.472 - 4.9 * fall * fall, q = t < 1.7 ? 0 : fall < .4 ? fall : .4 + (t - 1.7 - .4 / .27) * key(t, [[3.1, .45], [6, 1]]), y0 = dy < -1.26 ? -1.26 : dy, on = t < 3.1;
    var cy = key(t, [[1.7, -.462], [3.15, -1.10], [4.6, -1.0], [8.8, -.62], [11, -.60], [14.4, 0]]); if (t > 1.7 && t < 3.15) cy = Math.max(-1.10, -.462 + (dy + .472) * .95);
    return { p: [key(t, [[0, .06], [3, .03], [6, -.10], [9, .10], [14.6, 0]]), cy, key(t, [[0, 2.50], [1.7, 2.47], [3.1, 2.24], [6, 1.45], [9.2, 1.05], [11.2, .7], [14.6, 0]])], r: [key(t, [[0, -.10], [3, 0]]), key(t, [[0, .05], [1.7, .02], [3.1, -.10], [4.6, -.09], [6.4, 0], [9, 0], [14.4, 0]])],
      k: key(t, [[0, .62], [3, .78], [6, .95], [9, 1.02], [14.6, 1]]), h: Math.max(.002, key(t, [[3.2, .002], [5.4, .012], [9.2, .40], [10.9, .40], [13.6, .002]])), e: key(t, [[2.9, 0], [3.3, .06], [6.6, 1.35], [12.9, 1.35], [14.1, 0]]),
      a: [key(t, [[9.3, 0], [9.6, 1], [11, 1]]), key(t, [[9.9, 0], [10.2, 1]]), key(t, [[9.9, 0], [10.9, .8], [13.6, 1]])], d: key(t, [[11.6, 0], [14.4, 1]]), w: key(t, [[3, 1], [9.2, 1], [10.4, .35], [11.2, .5], [13, .8]]), q: q,
      o: [y0, on ? .0165 * key(t, [[-.6, .15], [1.6, 1]]) : .0085, key(t, [[0, .28], [1.7, .31], [3, .54], [4.4, 1.6], [6, 3]]), key(t, [[0, .085], [3, .13], [5, .12], [7, 0]])], g: key(t, [[5, 0], [6, 1], [13, 1], [14.8, 0]]) };
  }
  W.SebaLeak = { create: create, at: at, end: 14.8 };
})(window);
