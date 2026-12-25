/* scenes/pour.js: three in the afternoon and the world is gray. One big cup of Cuban coffee, six small ones. With every cup that fills, some of the color comes back. Then the cups start to shake.
   Worked out here in 3D: the cups, the pour, the light. Photos: the street behind and the top of the coffee.
   SebaPour.create({canvas, base}).start() then draw(SebaPour.at(t, wide)). Units: centimeters; y up, z towards you */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec3 ro,ta;uniform vec4 V,P,Q,C[6];uniform float K,T;uniform sampler2D street_,crema_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  /* a paper cup: r at the bottom, r at the top, height, wall */
  float cup(vec3 p,float a,float b,float h,float w){float r=length(p.xz);float k=(b-a)/h,R=a+k*p.y;float c=1./sqrt(1.+k*k);float o=max((r-R)*c,max(-p.y,p.y-h));float in_=max((r-R+w)*c,w-p.y);float d=max(o,-in_);vec2 e=vec2(r-b+w*.2,p.y-h);return min(d,length(e)-w*.95);}
  int near(vec3 p){int n=0;float b=1e9;for(int i=0;i<6;i++){vec2 e=p.xz-C[i].xy;float d=dot(e,e);if(d<b){b=d;n=i;}}return n;}
  float tk(){return .0;}
  /* 0 counter, 1 small cup, 2 coffee, 3 big cup, 4 the stream */
  vec2 map(vec3 p){vec2 r=vec2(p.y,0.);int n=near(p);vec4 c=C[n];vec3 q=p-vec3(c.x,max(0.,c.w),c.y);float d=cup(q,1.62,2.42,4.0,.085);if(d<r.x)r=vec2(d,1.);
    if(c.z>.02){float y=.12+c.z*3.05;float R=1.62+.2*y-.10;float rr=length(q.xz);float hh=y+.05*smoothstep(R-.35,R,rr);if(n==int(Q.z)&&Q.x>.5)hh+=.035*sin(rr*9.-T*22.)*exp(-rr*1.1);float s=max(rr-R,abs(q.y-hh+.2)-.2);if(s<r.x)r=vec2(s*.8,2.);}
    vec3 b=p-P.xyz;b.xy=rt(P.w)*b.xy;b.x-=4.05;b.y+=9.4;float bd=cup(b,3.0,4.05,9.4,.17);if(bd<r.x)r=vec2(bd,3.);
    if(b.y>.3&&b.y<9.6){/* what is left inside */vec3 w=p-P.xyz;float s=max(length(b.xz)-(3.0+.1117*b.y-.2),max(w.y+.12,.2-b.y));if(s<r.x)r=vec2(s,2.5);}
    if(Q.x>.01){float f=(P.y-p.y);float R=mix(.30,.17,smoothstep(0.,2.5,f))+.025*sin(p.y*5.+T*30.);vec2 e=p.xz-P.xz+vec2(.10+.34*(1.-exp(-max(f,0.)*1.1)),0.);float s=max(length(e)-R*Q.x,max(p.y-P.y-.06,Q.y-p.y));if(s<r.x)r=vec2(s*.8,4.);}
    return r;}
  vec3 nor(vec3 p,float e){vec2 h=vec2(1.,-1.)*e;return normalize(h.xyy*map(p+h.xyy).x+h.yyx*map(p+h.yyx).x+h.yxy*map(p+h.yxy).x+h.xxx*map(p+h.xxx).x);}
  vec3 street(vec3 o,vec3 d,float l){if(d.z>-.03){return mix(vec3(.55,.50,.46),vec3(.85,.78,.70),clamp(d.y,0.,1.))*.75;}float k=(-70.-o.z)/d.z;vec2 q=(o+d*k).xy;vec2 u=vec2(q.x/120.+.47,1.-(q.y+30.)/80.);u=1.-abs(1.-abs(u));return lin(textureLod(street_,clamp(u,.004,.996),l).rgb)*vec3(1.25,1.2,1.15)*1.25;}
  void main(){
    vec2 q=(v-vec2(V.z,1.-V.w))*V.xy;vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f),rd=normalize(f+q.x*r+q.y*u);
    vec3 l=normalize(vec3(-.52,.74,-.58)),sun=vec3(1.,.86,.64)*3.0;
    float t=1.;vec2 m;vec3 p;bool hit=false;for(int i=0;i<100;i++){p=ro+rd*t;m=map(p);if(m.x<.0009*t){hit=true;break;}t+=m.x*.93;if(t>110.)break;}
    vec3 c;bool edge=hit&&m.y<.5&&p.z<-15.;
    if(!hit||edge){c=street(ro,rd,0.);}
    else{vec3 n=m.y<.5?vec3(0.,1.,0.):nor(p,.0012*t);vec3 a;float gl=.04,ss=0.;vec3 tr=vec3(0.);int ni=near(p);vec4 cc=C[ni];vec3 lc=p-vec3(cc.x,max(0.,cc.w),cc.y);
      if(m.y<.5){/* terrazzo */a=vec3(.62,.40,.35);vec2 g=p.xz*.72;for(int k=0;k<3;k++){vec2 id=floor(g);for(int o=0;o<4;o++){vec2 b=id+vec2(o&1,o>>1);vec2 e=g-b-.5*vec2(h1(b+float(k)),h1(b+7.+float(k)));e=rt(h1(b+3.)*6.)*e;float s=.10+.17*h1(b+11.);float d=max(abs(e.x)*1.2+abs(e.y)*.5,abs(e.y)*1.1)-s;float z=h1(b+17.+float(k)*3.);vec3 k2=z<.3?vec3(.93,.90,.84):z<.52?vec3(.20,.42,.42):z<.72?vec3(.52,.16,.12):z<.86?vec3(.90,.62,.20):vec3(.25,.22,.22);a=mix(a,mix(k2,vec3(.72,.60,.54),.35),smoothstep(.02,-.01,d)*step(.35,h1(b+23.)));}g=g*1.7+5.3;}gl=.06;
        a*=.94+.1*fb(p.xz*.6);}
      else if(m.y<1.5){a=vec3(.86,.85,.83);ss=1.;gl=.07;float lv=.12+cc.z*3.05;bool out_=dot(n.xz,lc.xz)>0.;if(cc.z>.02&&lc.y<3.95){float w=smoothstep(lv+.22,lv-.45,lc.y);a=mix(a,out_?vec3(.50,.30,.18):vec3(.35,.17,.08),w*(out_?.62:.9));}
        /* the little lines of the plastic */a*=.965+.035*smoothstep(.2,.5,abs(fract(lc.y*2.2)-.5));}
      else if(m.y<2.2){float sp=T*.10+(ni==int(Q.z)?Q.w*0.:0.)+float(ni)*1.7;vec2 g=lc.xz;float rr=length(g);g=rt(sp+.6*exp(-rr))*g;float R=1.62+.2*(.12+cc.z*3.05)-.10;a=lin(texture(crema_,.5+g/R*.468).rgb)*vec3(.80,.68,.60);a=mix(a,vec3(.33,.16,.065),.32);a*=mix(1.,.55,smoothstep(R-.3,R,rr));float b=texture(crema_,.5+g/R*.468).r;n=normalize(n+vec3(dFdx(b),0.,dFdy(b))*0.+vec3(ns(g*14.)-.5,0.,ns(g*14.+9.)-.5)*.10);gl=.05;}
      else if(m.y<2.8){a=vec3(.045,.018,.007);gl=.05;}
      else if(m.y<3.5){vec3 b=p-P.xyz;b.xy=rt(P.w)*b.xy;b.x-=4.05;b.y+=9.4;float an=atan(b.z,b.x);vec2 g=vec2(an*9.,b.y*2.6);float d1=9.;vec2 id=floor(g);for(int o=0;o<9;o++){vec2 k=id+vec2(o%3-1,o/3-1);vec2 e=g-k-.5-.7*(vec2(h1(k),h1(k+5.))-.5);d1=min(d1,dot(e,e));}a=vec3(.90,.895,.88)*(.93+.10*smoothstep(.0,.35,d1));gl=.03;ss=.35;}
      else{a=vec3(.10,.038,.012);gl=.08;tr=vec3(.30,.10,.02)*sun*.12;}
      float nl=dot(n,l),s=1.,d=.12;for(int i=0;i<30;i++){float h=map(p+n*.03+l*d).x;s=min(s,9.*h/d);d+=clamp(h,.10,1.6);if(s<.01||d>26.)break;}s=clamp(s,0.,1.);s=s*s*(3.-2.*s);
      float ao=1.;for(int i=1;i<5;i++){float e=.28*float(i);ao-=(e-map(p+n*e).x)*.42/float(i)/e*.5;}ao=clamp(ao,.12,1.);
      vec3 sky=vec3(.58,.62,.68),bn=vec3(.55,.34,.26);
      vec3 li=sun*max(nl,0.)*s+sky*(.45+.45*n.y)*ao*.80+bn*(.5-.5*n.y)*ao*.75+vec3(.62,.50,.40)*max(0.,n.z)*ao*.32;
      if(ss>0.)li+=sun*vec3(1.,.85,.66)*ss*(.16*smoothstep(-.9,.3,nl)*mix(.5,1.,s)+.10*max(0.,-nl));
      if(m.y<.5){/* light that goes through the cups */vec2 e=p.xz-cc.xy;vec2 dr=normalize(-l.xz);float al=dot(e,dr),ac=abs(dot(e,vec2(-dr.y,dr.x)));li+=vec3(1.,.72,.45)*.22*smoothstep(4.6,1.,al)*smoothstep(0.,1.6,al)*smoothstep(2.2,.6,ac)*(1.-s);}
      c=a*li+tr;vec3 rf=reflect(rd,n);float fr=pow(1.-clamp(-dot(rd,n),0.,1.),5.);vec3 ev;if(m.y<.5){float e=.3,b=1.;for(int i=0;i<18;i++){float h=map(p+rf*e).x;if(h<.03){b=0.;break;}e+=h;if(e>24.)break;}ev=mix(vec3(.55,.50,.46)*.6,street(p,rf,2.5),b);}else{ev=street(p,rf,3.);if(m.y<1.5||(m.y>2.9&&m.y<3.5))ev=mix(vec3(dot(ev,vec3(.33))),ev,.35)*.7;}
      ev=mix(vec3(dot(ev,vec3(.35,.45,.2))),ev,.45);c+=ev*(gl+(1.-gl)*fr*.75)*mix(.35,1.,ao);float hl=pow(clamp(dot(rf,l),0.,1.),m.y>1.5&&m.y<2.9||m.y>3.5?120.:36.);c+=sun*hl*s*(m.y>1.5&&m.y<2.9?.22:m.y>3.5?1.1:.16);
      /* far things are soft */
      if(m.y<.5)c=mix(c,street(ro,rd,0.),smoothstep(-13.,-15.,p.z));}
    /* no coffee: no color */
    float gy=dot(c,vec3(.30,.56,.14));vec3 dead=gy*vec3(.86,.93,1.)*.62;vec2 y=v-.5;float k=smoothstep(0.,1.,K);c=mix(dead,mix(vec3(gy),c,1.+.12*k),k);
    c*=Q.w;c=c/(1.+c*.24);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.20);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;c*=1.-mix(.75,.30,k)*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["street", "crema"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform3f(U.ro, s.ro[0], s.ro[1], s.ro[2]); g.uniform3f(U.ta, s.ta[0], s.ta[1], s.ta[2]); g.uniform4f(U.V, s.f, s.f / a, s.vx, s.vy); g.uniform4f(U.P, s.tip[0], s.tip[1], s.tip[2], s.tilt); g.uniform4f(U.Q, s.on, s.end, s.into, s.lum);
      g.uniform4fv(U["C[0]"] || U.C, s.cups); g.uniform1f(U.K, s.col); g.uniform1f(U.T, s.T); g.drawArrays(5, 0, 4);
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
  /* when each cup gets its coffee: slow at first, then faster */
  var ST = [6.0, 7.75, 9.1, 10.2, 11.1, 11.85], DU = [1.25, 1.0, .8, .65, .52, .45];
  function at(t, wd) {
    var o = { t: t, T: t, cups: [], lum: ease(lin(t, 0, .9)) * 1.06 }, i, X = [], col = 0, sh = ease(lin(t, 15.2, 17.5));
    /* the cups: two rows on a phone, three across on a wide screen */
    for (i = 0; i < 6; i++) X.push(wd ? [[-6.4, -3.6], [.1, -4.3], [6.5, -3.5], [6.0, 3.0], [-.3, 2.5], [-6.7, 3.2]][i] : [[-3.4, -7.2], [3.3, -6.4], [3.5, .2], [-3.2, -.5], [-3.5, 6.3], [3.2, 6.9]][i]);
    for (i = 0; i < 6; i++) { var l = lin(t, ST[i] + .12, ST[i] + DU[i]), a = sh * .055, w = 31 + i * 3.1; col += ease(lin(t, ST[i] + .3, ST[i] + DU[i] + .9)) / 6;
      var hop = sh * .55 * Math.pow(Math.max(0, Math.sin(t * (7.2 + i * .37) + i * 1.9)), 6); o.cups.push(X[i][0] + a * Math.sin(t * w), X[i][1] + a * Math.cos(t * w * 1.13 + i), l, hop); }
    o.col = Math.min(1, col);
    /* the big cup goes from one to the next */
    var n = 0; while (n < 5 && t > ST[n] + DU[n] + .02) n++; var p0 = n ? ST[n - 1] + DU[n - 1] + .02 : 4.3, k = ease(lin(t, p0, ST[n] - .06)), from = n ? X[n - 1] : [X[0][0] + 16, X[0][1] - 2], to = X[n], y0 = n ? 6.7 : 11, out = ease(lin(t, ST[5] + DU[5] + .05, ST[5] + DU[5] + 1.0));
    var on = t > ST[n] && t < ST[n] + DU[n]; o.tip = [mx(from[0], to[0], k) + .42 + out * 22, mx(y0, 6.7, k) + Math.sin(k * Math.PI) * (n ? .8 : 0) + out * 9, mx(from[1], to[1], k) - out * 3];
    var full = 1 - (n + (on ? lin(t, ST[n], ST[n] + DU[n]) : 0)) / 6; o.tilt = mx(mx(.1, 1.02, ease(lin(t, 4.9, 5.95))) + .42 * (1 - full), .15, out) - (on ? 0 : .16 * (n ? Math.sin(k * Math.PI) : 0));
    var fl = on ? 1 : 0; o.on = fl; o.into = n; var lv = .12 + lin(t, ST[n] + .12, ST[n] + DU[n]) * 3.05; o.end = on ? Math.max(lv, mx(6.7, lv, Math.min(1, lin(t, ST[n], ST[n] + .16)))) : 9; if (t > ST[5] + DU[5] + 1.1) { o.tip = [90, 60, -9]; }
    var a1 = ease(lin(t, 0, 5)), b = ease(lin(t, 5, 12.4)), c = ease(lin(t, 12.6, 14.6)), e = ease(lin(t, 14.8, 16.6)), ro, ta;
    if (wd) { ro = m3([-6, 12, 24], [-3, 12.5, 23], a1); ta = [-5.6, 1.5, -1]; ro = m3(ro, [4, 14, 22], b); ta = m3(ta, [-4.2, 1.6, -.5], b); ro = m3(ro, [2.6, 9.5, 10.5], c); ta = m3(ta, [-2.4, 2.6, 1.4], c); ro = m3(ro, [-1, 13.5, 24], e); ta = m3(ta, [-5.0, 1.6, -.6], e); o.f = .82; o.vx = .5; o.vy = .5; }
    else { ro = m3([2, 17, 33], [1.5, 17.5, 31], a1); ta = [0, 1.2, -.6]; ro = m3(ro, [-2, 19.5, 28.5], b); ta = m3(ta, [0, 1.4, 0], b); ro = m3(ro, [3.4, 13.5, 13.5], c); ta = m3(ta, [.4, 2.6, 1.2], c); ro = m3(ro, [1.5, 17.5, 32], e); ta = m3(ta, [0, 1.4, -.4], e); o.f = .52; o.vx = .5; o.vy = .46; }
    if (sh) { ro = ro.slice(); ro[0] += sh * .05 * Math.sin(t * 27); ro[1] += sh * .05 * Math.sin(t * 33); }
    o.ro = ro; o.ta = ta; return o;
  }
  G.SebaPour = { create: create, at: at, end: 22 };
})(window);
