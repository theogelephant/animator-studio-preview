/* scenes/higher.js: a family hangs the TV. A little higher. More. The TV climbs the wall until it hits the ceiling, with its cables hanging. Then it comes down to where the eyes are, and the cables go into the wall.
   Real photos: the wall with the wooden bench, the TV, the soap opera. The light that the TV throws on the wall, the ceiling and the cables are worked out here.
   SebaHigher.create({canvas, base}).start() then draw(SebaHigher.at(t, wide)). Units: the width of the photo is 1, y goes down, the ceiling is at y -.95 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,C,L;uniform float T;uniform sampler2D wall_,tv_,face_;
  const float CE=-.95;const vec2 HS=vec2(.2605,.1520);
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  /* the soap opera: u from 0 to 1 on the screen */
  vec2 fu(vec2 u){vec2 c=mix(vec2(.335,.468),vec2(.425,.40),smoothstep(.26,.62,L.x))+vec2(.012*sin(T*.5),.008*sin(T*.37));return c+(u-vec2(.42,.50))*vec2(1.,.72)*L.x;}
  vec3 wallc(vec2 p){float y=p.y;vec2 u=vec2(p.x,y*1.5);u.x=1.-abs(1.-abs(u.x));vec3 c;if(u.y>.045)c=texture(wall_,u).rgb;else{/* the wall goes on up */vec3 a=textureLod(wall_,vec2(clamp(u.x,.02,.98),.05),4.5).rgb;c=a;float n=fb(p*vec2(300.,300.))-.5;c+=n*.022;c=mix(c,texture(wall_,vec2(u.x,max(u.y,.002))).rgb,smoothstep(.0,.045,u.y));}if(y>.652){/* the tiles go on toward us */vec2 f=vec2((p.x-.4767)/(y-.3267),1./(y-.3267));vec3 b=textureLod(wall_,vec2(.60,.96),5.).rgb*.93;b*=.93+.14*fb(f*vec2(9.,5.)+3.)+.05*(fb(f*vec2(60.,40.))-.5);float gx=abs(fract((f.x-.313)/.659+.5)-.5)*.659*(y-.3267),gy=abs(fract((f.y-2.87)/.55+.5)-.5)*.55*(y-.3267)*(y-.3267);b=mix(b,vec3(.72),.75*smoothstep(.0014,.0004,min(gx,gy)));b*=1.-.25*smoothstep(.67,1.1,y);c=mix(c,b,smoothstep(.652,.662,y));}
    return lin(c);}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=C.xy+(y-V.zw)*V.xy;float tl=L.w;
    vec2 tc=vec2(.4873,C.z),q=p-tc;q=mat2(cos(tl),-sin(tl),sin(tl),cos(tl))*q;
    vec3 c;float ceil_=0.;vec2 w=p;
    if(p.y<CE){/* the ceiling, seen from below */float d=(CE-p.y);ceil_=1.;w=vec2(.5+(p.x-.5)/(1.+d*1.3),CE);c=vec3(.80,.80,.79)*(.90+.05*fb(vec2(w.x*70.,d*40.)));c*=.80-.25*d;}
    else c=wallc(p);
    /* evening in the room, a warm lamp somewhere on the right */
    float am=L.y;vec3 day=vec3(1.);vec3 ev=vec3(.075,.095,.150)*(.8+.5*smoothstep(1.2,0.,p.x))+vec3(.36,.21,.095)*.62*exp(-dot(p-vec2(1.12,.30),p-vec2(1.12,.30))*1.7);
    /* the light of the TV on the wall takes the colors of what is on */
    vec2 e=max(abs(q)-HS,0.);float ds=length(e);vec2 nu=clamp(q/HS*.5+.5,0.,1.);
    vec3 g1=lin(textureLod(face_,fu(clamp(nu,.08,.92)),6.5).rgb),g2=lin(textureLod(face_,fu(vec2(.5)),8.).rgb);float fl=.95+.05*sin(T*3.1)+.03*sin(T*7.3);
    vec3 gl=(g1*1.9*exp(-ds*15.)+g2*1.35*exp(-ds*4.2)+g2*.30*exp(-ds*1.3))*fl;
    if(ceil_>.5){float dz=(CE-p.y)*2.2;float up=length(vec2(max(abs(w.x-tc.x)-HS.x,0.),max(tc.y-HS.y-CE,0.)+dz*.6));gl=g2*1.6*exp(-up*5.)*fl;}
    /* what is on the bench gets it from above */
    c*=mix(day*.92,ev,am)+gl*mix(.25,1.35,am);
    /* the line where the wall meets the ceiling */
    c*=1.-.45*exp(-abs(p.y-CE)*160.)-.22*exp(-abs(p.y-CE)*18.);
    /* the shadow of the TV */
    vec2 sq=max(abs(q-vec2(-.010,.016))-HS+.004,0.);c*=1.-.62*exp(-dot(sq,sq)*3800.);
    /* three cables from the back of the TV to the bench */
    float y0=C.z+HS.y-.01,y1=.462;if(C.w<1.&&p.y>y0-.01&&p.y<y1&&p.y>CE){float s=clamp((p.y-y0)/(y1-y0),0.,1.);float sl=clamp((y1-y0)*1.2,.05,.9);
      for(int i=0;i<3;i++){float f=float(i);float xa=.455+f*.030,xb=.535-f*.052;float am2=(.030+.022*f)*(1.2-sl);float X=mix(xa,xb,s*s*(3.-2.*s))+sin(s*3.1416*(1.5+f*.5)+f*2.)*am2+sin(s*9.+f*3.+T*.7)*.004*sl;
        float h=.0015;float s2=s+h/(y1-y0);float X2=mix(xa,xb,s2*s2*(3.-2.*s2))+sin(s2*3.1416*(1.5+f*.5)+f*2.)*am2+sin(s2*9.+f*3.+T*.7)*.004*sl;float sp=1./sqrt(1.+pow((X2-X)/h,2.));
        float cut=mix(1.15,-.05,C.w);float on=smoothstep(cut,cut-.01,s)*smoothstep(.05,.13,y1-y0);float r=.0030-.0005*f,d=(p.x-X)*sp;float sd=(p.x-X-.009)*sp;c*=1.-.42*on*exp(-sd*sd*22000.);
        float aa=fwidth(p.x)*.9;float in_=smoothstep(r+aa,r-aa,abs(d))*on;vec3 cc=(f==2.?vec3(.55):vec3(.018))*(.25+.75*sqrt(max(0.,1.-d*d/(r*r))))*(mix(day,ev*3.,am)+gl);cc+=.05*smoothstep(.0012,.0,abs(d+.0010))*(gl+.2);c=mix(c,cc,in_);}}
    /* the TV */
    vec2 a=abs(q)-HS;float bx=max(a.x,a.y),fw=fwidth(p.x)*.8;float in_=smoothstep(fw,-fw,bx);
    if(in_>0.){vec2 u=q/HS*.5+.5;vec3 t=lin(texture(tv_,u).rgb)*(mix(1.,.5,am));vec2 s=(u-vec2(.0055,.008))/vec2(.989,.972);vec2 ed=smoothstep(vec2(0.),vec2(.0012),s)*smoothstep(vec2(1.),vec2(.9988),s);
      vec3 f=lin(texture(face_,fu(s)).rgb);f=f*1.75+f*f*.8;f*=vec3(1.03,1.,.95);f*=1.-.25*dot(s-.5,s-.5);t+=f*ed.x*ed.y*fl;t+=vec3(.05,.06,.08)*(1.-ed.x*ed.y);c=mix(c,t,in_);}
    c*=L.z;c=c/(1.+c*.22);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.25);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.020;vec2 vq=y-.5;c*=1.-.40*dot(vq,vq);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["wall", "tv", "face"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h;
      g.uniform4f(U.V, s.wid, s.wid / a, s.vx, s.vy); g.uniform4f(U.C, s.cx, s.cy, s.ty, s.cab); g.uniform4f(U.L, s.zoom, s.amb, s.lum, s.tilt);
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
  /* the height of the TV: time, y */
  var H = [[0, .272], [2.4, .272], [3.5, .150], [4.3, .150], [5.3, -.07], [6.3, -.07], [8.3, -.796], [11.3, -.796], [13.3, .190], [99, .190]];
  function high(t) { for (var i = 1; i < H.length; i++) if (t < H[i][0]) { var a = H[i - 1], b = H[i]; return mx(a[1], b[1], i === 6 ? Math.pow(lin(t, a[0], b[0]), 1.7) : ease(lin(t, a[0], b[0]))); } return .19; }
  function at(t, wd) {
    var o = { t: t, T: t, lum: 1.12 }, b = t > 8.3 ? Math.exp(-(t - 8.3) * 7) * Math.sin((t - 8.3) * 46) : 0;
    o.ty = high(t) + (b > 0 ? b * .012 : 0); o.tilt = t < 2.4 ? 0 : t < 13.3 ? .012 * Math.sin(t * 2.3) * ease(lin(t, 2.4, 3)) * (1 - ease(lin(t, 12.4, 13.3))) + b * .012 : 0;
    o.cab = ease(lin(t, 14.9, 16.4)); o.amb = mx(.78, 1, ease(lin(t, 0, 4)));
    /* the zoom of every soap opera */
    o.zoom = t < 13.5 ? .97 - .010 * t : mx(.80, .74, lin(t, 13.5, 16.8)); if (t > 17.3) o.zoom = .55; if (t > 17.9) o.zoom = .38; if (t > 18.5) o.zoom = .27 - .02 * lin(t, 18.5, 21);
    /* the camera looks at the TV a moment later than it moves */
    var f = 0, i; for (i = 0; i < 8; i++) f += high(Math.max(0, t - i * .07)) / 8;
    var up = ease(lin(-f, .05, .75)); o.wid = wd ? mx(.98, .92, up) : mx(.70, .66, up); o.cx = wd ? .495 : .487; o.cy = f + mx(wd ? .09 : .10, wd ? .07 : .02, up); if (wd && f > .1) o.cy = Math.max(o.cy, .325);
    o.wid -= (wd ? .10 : .05) * ease(lin(t, 16.6, 21)); o.vx = .5; o.vy = wd ? .5 : .42; o.cy += b * .006;
    return o;
  }
  W.SebaHigher = { create: create, at: at, end: 21 };
})(window);
