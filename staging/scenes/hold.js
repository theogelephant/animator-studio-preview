/* scenes/hold.js: a dumbbell holds a door. Days go by on the floor, the dust comes down. Then somebody picks it up: only its shape is left in the dust, and nobody holds the door. It comes back with friends.
   Everything is worked out here in 3D. The floor is a photo.
   SebaHold.create({canvas, base}).start() then draw(SebaHold.at(t, wide)). Units: 1 is 10 cm; x to the right, y up, z towards you */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec3 ro,ta,S;uniform vec4 V,L,D,E;uniform float T;uniform sampler2D floor_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  float bx(vec3 p,vec3 b,float r){vec3 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.)-r;}
  const vec3 HG=vec3(-5.2,0.,-6.);
  /* one dumbbell, lying on a flat side. s: size */
  vec3 loc(vec3 p,vec3 c,float a){p-=c;p.xz=rt(a)*p.xz;return p;}
  vec2 bell(vec3 p,float s){p/=s;p.y-=.60;float ax=abs(p.x);vec2 q=abs(p.yz);
    float hx=max(q.x,dot(q,vec2(.5,.8660)))-.60;float tp=smoothstep(1.05,1.52,ax);hx+=tp*tp*.14;float e=abs(ax-1.12)-.42;vec2 w=vec2(hx+.07,e+.07);float hd=length(max(w,0.))+min(max(w.x,w.y),0.)-.07;
    /* the round step on the face */float r=length(p.yz);hd=max(hd,-max(r-.30,1.505-ax));
    float gr=.150+.022*exp(-p.x*p.x*9.);float hn=max(r-gr,ax-.75);vec2 o=vec2(hd,1.);if(hn<o.x)o=vec2(hn,2.);o.x*=s;return o;}
  vec2 map(vec3 p){vec2 r=vec2(p.y,0.);
    /* the wall with its opening */
    float w=abs(p.z+6.)-.55;vec2 c=vec2(abs(p.x+1.1)-4.15,p.y-20.6);float op=max(c.x,c.y);float d=max(w,-op);if(d<r.x)r=vec2(d,3.);
    float tr=max(abs(p.z+5.42)-.10,max(-op,max(abs(p.x+1.1)-5.05,p.y-21.5)));if(tr<r.x)r=vec2(tr,4.);
    float bb=max(max(abs(p.z+5.42)-.08,p.y-1.15),-(abs(p.x+1.1)-5.05));if(bb<r.x)r=vec2(bb,4.);
    /* the door */
    vec3 q=p-HG;q.xz=rt(D.x)*q.xz;q-=vec3(4.02,10.3,0.);float dd=bx(q,vec3(4.0,10.2,.21),.03);if(dd<.25){vec2 g=vec2(abs(q.x)-1.75,q.y+6.6);vec2 pa=abs(g)-vec2(1.05,2.35);float pn=max(pa.x,pa.y);dd+=.055*smoothstep(.0,-.10,pn)*(1.-smoothstep(-.22,-.42,pn)*.8);}if(dd<r.x)r=vec2(dd*.95,5.);
    if(D.z>.5){vec3 z=loc(p-vec3(0.,E.y,0.),vec3(-2.33,0.,.75),.34);vec2 b=bell(z,1.);if(b.x<r.x)r=vec2(b.x,10.+b.y);}
    if(D.w>.01){vec3 z=loc(p-vec3(0.,(1.-D.w)*9.,0.),vec3(1.35,0.,-.9),.95);vec2 b=bell(z,1.28);if(b.x<r.x)r=vec2(b.x,20.+b.y);z=loc(p-vec3(0.,(1.-D.w)*14.,0.),vec3(.55,0.,3.0),-.42);b=bell(z,.80);if(b.x<r.x)r=vec2(b.x,20.+b.y);}
    return r;}
  vec3 nor(vec3 p,float e){vec2 h=vec2(1.,-1.)*e;return normalize(h.xyy*map(p+h.xyy).x+h.yyx*map(p+h.yyx).x+h.yxy*map(p+h.yxy).x+h.xxx*map(p+h.xxx).x);}
  /* the window at the end of the hall, seen from p in direction d */
  float window(vec3 p,vec3 d,float s){if(d.z>-.02)return 0.;float k=(-19.-p.z)/d.z;vec2 w=(p+d*k).xy-vec2(1.6+0.*L.x,12.);float a=smoothstep(4.2+s,4.2-s,abs(w.x))*smoothstep(6.2+s,6.2-s,abs(w.y));vec2 b=abs(vec2(w.x,abs(w.y)-3.));a*=smoothstep(.22-s*.5,.22+s,b.x)*smoothstep(.22-s*.5,.22+s,min(b.y,abs(w.y)));return a;}
  vec3 fl(vec2 p,out float dust){vec2 u=vec2(p.x,p.y)/vec2(24.5,17.4)+vec2(.37,.41);u=abs(fract(u*.5)*2.-1.);u=mix(vec2(.02),vec2(.98),u);vec3 c=pow(texture(floor_,u).rgb,vec3(2.2));
    dust=D.y*(.30+.55*fb(p*1.6)+.25*ns(p*26.));
    /* where it was, the floor is clean */
    float m=0.;{vec2 q=rt(.34)*(p-vec2(-2.33,.75));float a=max(abs(abs(q.x)-1.12)-.40,abs(q.y)-.38);float e=.03*(fb(p*9.)-.5);m=max(m,smoothstep(.10,-.06,min(a,max(abs(q.x)-.8,abs(q.y)-.10))+e));}
    dust*=1.-m;dust*=1.-E.w;return c;}
  void main(){
    vec2 q=(v-vec2(V.z,1.-V.w))*V.xy;vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f),rd=normalize(f+q.x*r+q.y*u);
    float t=.5;vec2 m;vec3 p;bool hit=false;for(int i=0;i<110;i++){p=ro+rd*t;m=map(p);if(m.x<.0012*t){hit=true;break;}t+=m.x;if(p.z<-19.||t>60.)break;}
    vec3 l=normalize(vec3(L.x,L.y,-1.));vec3 sun=S,sky=mix(vec3(.10,.14,.24),vec3(.52,.66,.92),L.z);vec3 c;
    if(!hit){/* the end of the hall */float k=(-19.-ro.z)/rd.z;p=ro+rd*k;vec3 wl=vec3(.55,.50,.44)*(sky*.16+vec3(.10,.075,.05));vec2 w=p.xy-vec2(1.6,12.);float in_=window(ro,rd,.06);wl*=.7+.6*exp(-dot(w,w)*.012);float fr=smoothstep(5.0,4.9,abs(w.x))*smoothstep(7.,6.9,abs(w.y));wl=mix(wl,vec3(.42,.42,.40)*sky*.55,fr);vec3 out_=mix(sky*1.7,sun*1.6,.35);out_=mix(out_,mix(vec3(.16,.22,.10),vec3(.5),.35)*(sky+sun*.7)*2.6,smoothstep(-.4,-2.2,w.y+fb(w*.9)*3.-1.6));c=mix(wl,out_,in_);if(p.y<0.)c=vec3(.05);c*=1.-.9*E.x;}
    else{vec3 n=m.y<.5?vec3(0.,1.,0.):nor(p,.0012+.0006*t);vec3 a=vec3(.5);float gl=0.,ro_=30.,du=0.;vec3 em=vec3(0.);bool in_=p.z<-6.4;
      if(m.y<.5){a=fl(p.xz,du);a*=.92;gl=.10;}
      else if(m.y<3.5){a=vec3(.40,.43,.42)*(.96+.06*fb(p.xy*3.));}
      else if(m.y<4.5){a=vec3(.70,.69,.66);gl=.03;du=D.y*.7*step(.8,n.y);}
      else if(m.y<5.5){a=vec3(.70,.69,.655)*(.97+.05*ns(vec2(p.y*40.,p.x*2.)));gl=.035;a=mix(a,vec3(.35,.31,.26),.35*smoothstep(1.3,.1,p.y)*fb(p.xy*4.+p.zz)*1.3);}
      else{bool old=m.y<15.;float k=old?m.y-10.:m.y-20.;vec3 z=old?loc(p-vec3(0.,E.y,0.),vec3(-2.33,0.,.75),.34):p;
        if(k<1.5){a=vec3(.013,.0135,.0145);float sp=h1(floor(p.xy*90.)+floor(p.z*90.));a+=vec3(.05)*step(.986,sp);n=normalize(n+(vec3(ns(p.xy*70.),ns(p.yz*70.),ns(p.zx*70.))-.5)*.055);gl=.055;}
        else{a=vec3(.30,.30,.31);vec2 kn=old?vec2(z.x,atan(z.z,z.y-.6)*.15):vec2(p.x+p.z,p.y);float x=abs(fract((kn.x+kn.y)*17.)-.5)+abs(fract((kn.x-kn.y)*17.)-.5);a*=.35+.75*x;gl=.55;n=normalize(n+vec3(x-.5,0.,.5-x)*.25);}
        if(old)du=D.y*(1.-E.w)*smoothstep(.1,.85,n.y)*(.75+.5*fb(p.xz*7.));}
      a=mix(a,vec3(.43,.40,.36),clamp(du*.86,0.,.82));gl*=1.-clamp(du*1.1,0.,.95);
      /* sun through the window and the door */
      float s=window(p,l,.10+.045*(p.z+19.)*.5);if(s>.003&&dot(n,l)>0.){float d=.06,x=1.;for(int i=0;i<34;i++){float h=map(p+n*.015+l*d).x;x=min(x,7.*h/d);d+=clamp(h,.05,1.2);if(x<.01||d>19.||(p+l*d).z<-7.)break;}s*=smoothstep(0.,1.,clamp(x,0.,1.));}
      float ao=1.;for(int i=1;i<5;i++){float e=.13*float(i)*float(i)*.6;ao-=(e-map(p+n*e).x)*.62/float(i)/max(.3,e*1.8);}ao=clamp(ao,.10,1.);
      /* light that comes in through the door, and the room behind you */
      vec3 to=vec3(-1.1,7.,-7.)-p;float dl=length(to);to/=dl;float open=clamp(cos(D.x)*-1.+1.02,.0,1.);float hall=clamp(dot(n,to)*.6+.4,0.,1.)*open*60./(30.+dl*dl);if(in_)hall=.8;
      vec3 li=sky*hall*ao*.62+vec3(.20,.165,.13)*(.55+.45*n.y)*ao*(.20+.55*L.z)+vec3(.9,.6,.35)*sun*.055*ao*open*(.6+.4*n.y);
      li+=sun*3.1*max(0.,dot(n,l))*s;
      /* somebody stands in front of the light */
      float wh=E.x;if(wh>0.){vec2 z=(p.xz-vec2(-1.2,3.9-wh*3.4))*vec2(.55,.32);li*=1.-.97*wh*smoothstep(1.7,.5,length(z)+(1.-wh)*.8)-0.*wh;li*=mix(1.,.03,smoothstep(.75,1.,wh));}
      c=a*li;
      vec3 rf=reflect(rd,n);float fr=pow(1.-clamp(-dot(rd,n),0.,1.),5.);float w=window(p,rf,.9);vec3 ev=sky*(.10+.10*rf.y)*open+(sky*1.5+sun)*w*1.1;if(m.y<.5&&gl>0.){float d=.1,b=1.;for(int i=0;i<16;i++){float h=map(p+rf*d).x;if(h<.02){b=0.;break;}d+=h;if(d>14.)break;}ev*=.12+.88*b;}
      c+=ev*(gl+(1.-gl)*fr*(gl>.0?.5:0.))*ao*(1.-.95*E.x);
      if(m.y>9.)c+=sun*s*pow(clamp(dot(rf,l),0.,1.),m.y>11.5&&m.y<15.||m.y>21.5?40.:14.)*(1.-du)*(m.y>11.5&&m.y<15.||m.y>21.5?1.6:.07);
    }
    /* dust in the sun */
    float hz=0.;{float d=min(t,16.);for(int i=0;i<6;i++){vec3 g=ro+rd*(d*(float(i)+h1(gl_FragCoord.xy+T))/6.);if(g.y>0.&&g.z>-6.)hz+=window(g,l,.7);}hz*=d/6.;}c+=sun*hz*.006*(1.-E.x);
    for(int i=0;i<16;i++){float k=float(i);vec3 g=vec3(-4.+6.*h1(vec2(k,1.))+.5*sin(T*.21+k),.4+4.*h1(vec2(k,2.))+.4*sin(T*.17+k*2.),-3.+6.*h1(vec2(k,3.)));vec3 z=g-ro;float zz=dot(z,f);vec2 sc=vec2(dot(z,r),dot(z,u))/zz;float d=length(sc-q);if(zz<t)c+=sun*.55*smoothstep(.0022,.0006,d)*window(g,l,.6)*(1.-E.x);}
    c*=L.w;c=c/(1.+c*.28);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018;vec2 y=v-.5;c*=1.-.42*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["floor"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform3f(U.ro, s.ro[0], s.ro[1], s.ro[2]); g.uniform3f(U.ta, s.ta[0], s.ta[1], s.ta[2]); g.uniform4f(U.V, s.f, s.f / a, s.vx, s.vy); g.uniform4f(U.L, s.sx, s.sy, s.day, s.lum);
      g.uniform4f(U.D, s.door, s.dust, s.here, s.pals); g.uniform4f(U.E, s.who, s.hop || 0, s.mark || 0, s.wipe || 0); g.uniform3f(U.S, s.sc[0], s.sc[1], s.sc[2]); g.uniform1f(U.T, s.T); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function m3(a, b, k) { return [mx(a[0], b[0], k), mx(a[1], b[1], k), mx(a[2], b[2], k)]; }
  /* somebody's shadow: comes and goes */
  function pass(t, a, b, c, d) { return t < b ? ease(lin(t, a, b)) : 1 - ease(lin(t, c, d)); }
  function at(t, wd) {
    var o = { t: t, T: t, lum: ease(lin(t, 0, .8)) * 1.25 }, i;
    /* days: the sun crosses the floor, faster and faster, and then one of them stays */
    var n = 0, u; if (t < 3.4) { u = .30 + .02 * t; } else { n = 7 * Math.pow(lin(t, 3.4, 9.0), 1.25); u = t < 9.0 ? (.368 + n) % 1 : .368; if (t < 9.0 && n > 6.95) u = .32 + .048 * lin(n, 6.95, 7); }
    var d = Math.sin(Math.PI * Math.min(1, Math.max(0, (u - .04) / .92))); if (t < 3.4 || t >= 9) d = Math.max(d, .85);
    o.sx = mx(.95, -.75, u); o.sy = .30 + .34 * d; o.day = Math.pow(d, .6); var low = 1 - d; o.sc = [1.0 * Math.pow(d, .35), (.80 - .28 * low) * Math.pow(d, .5), (.56 - .42 * low) * Math.pow(d, .8)];
    o.dust = .95 * lin(t, 3.6, 9.0);
    o.here = t < 12.75 ? 1 : t < 17.4 ? 0 : 1; o.wipe = t < 17.4 ? 0 : 1; o.pals = t > 19.0 ? 1 : 0;
    o.who = Math.max(pass(t, 11.7, 12.7, 12.85, 13.5), pass(t, 16.5, 17.3, 17.45, 17.95), pass(t, 18.5, 18.98, 19.05, 19.6));
    /* the door */
    var A = 1.40; o.door = A; if (t > 14.2) o.door = mx(A, .42, ease(lin(t, 14.2, 16.9))) + .012 * Math.sin(t * 13) * Math.exp(-Math.pow((t - 15.2) * 1.4, 2)); if (t > 17.35) o.door = A;
    var k = ease(lin(t, 0, 4)), c = ease(lin(t, 9.4, 11.4)) * (1 - ease(lin(t, 12.7, 13.4))), g = ease(lin(t, 13.6, 16)) * (1 - ease(lin(t, 17.2, 17.5))), e = ease(lin(t, 19.0, 23)), ro, ta;
    if (wd) { ro = m3([2.6, 3.9, 9.6], [2.1, 3.6, 9.0], k); ta = [-3.9, 1.5, 0]; ro = m3(ro, [.9, 2.0, 6.0], c); ta = m3(ta, [-3.5, .9, .4], c); ro = m3(ro, [2.4, 4.6, 9.4], g); ro = m3(ro, [2.2, 4.4, 11.6], e); ta = m3(ta, [-1.9, .9, .6], e); o.f = .92; o.vx = .58; o.vy = .50; }
    else { ro = m3([1.6, 4.6, 11.2], [1.2, 4.2, 10.4], k); ta = [-2.3, 1.2, .2]; ro = m3(ro, [-1.0, 3.0, 8.2], c); ta = m3(ta, [-2.3, .6, .7], c); ro = m3(ro, [1.2, 5.6, 10.6], g); ro = m3(ro, [1.3, 4.0, 11.6], e); ta = m3(ta, [-1.05, .9, .9], e); o.f = .50; o.vx = .5; o.vy = .36; }
    o.ro = ro; o.ta = ta; return o;
  }
  G.SebaHold = { create: create, at: at, end: 24 };
})(window);
