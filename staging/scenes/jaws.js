/* scenes/jaws.js: a hippo who has an appointment at ten. First only his lip is out of the water, then he opens (too much), the lamp and the little mirror come, somebody asks if he flosses, and he goes back under water very slowly.
   The hippo, the water and the splash are one photo. He goes up and down behind the water line; the mirror shows the teeth of the photo from the other side.
   SebaJaws.create({canvas, base}).start() then draw(SebaJaws.at(t, wide)). Units: the photo is 1500 x 1000, y down, the water line is at 868 */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,H,K;uniform sampler2D hippo_,water_,foam_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec4 hip(vec2 p,float l){
    /* the jaw: what is above the middle of the mouth comes down a little */float j=H.y;vec2 q=p;float top=smoothstep(700.,330.,q.y);q.y-=j*70.*top;q.x+=j*6.*sin(q.y*.02);
    /* he swallows, and he breathes */vec2 d=(q-vec2(748.,790.))/vec2(60.,70.);q.y+=(8.*sin(T*1.7)+j*16.*sin(T*9.))*exp(-dot(d,d));q.x+=(q.x-770.)*.006*sin(T*1.1)*smoothstep(300.,700.,q.y);
    vec2 u=(q-vec2(440.,40.))/vec2(720.,860.);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(hippo_,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-2.)/252.,0.,1.));}
  /* the water of the photo; near us the same waves are bigger */
  vec3 wat(vec2 p,float px,vec2 push){float n=max(p.y-650.,0.);float y=min(p.y,650.)+96.*(1.-exp(-n/430.));float g=1./(1.+n*.0019);float dep=smoothstep(200.,1300.,p.y);
    vec2 w=vec2(ns(vec2(p.x*.010*g+T*.22,y*.085-T*.55)),ns(vec2(p.x*.014*g-T*.17,y*.11+T*.5)))-.5;vec2 q=vec2(770.+(p.x-770.)*g,y)+w*vec2(26.,7.+9.*dep)+push;
    q.y=q.y<-400.?-800.-q.y:q.y;float x=q.x/1500.;x=1.-abs(1.-mod(x+2.,2.));vec3 c=lin(textureLod(water_,vec2(x,clamp((q.y+400.)/1200.,.002,.955)),max(0.,log2(px*g))).rgb);
    /* near us: small slow waves on a real plane, sky on the flat side, green on the steep side */float k=smoothstep(610.,735.,p.y);if(k>0.){float D=1118./(p.y+250.);vec2 a=vec2((p.x-770.)*D,4472.*D)+push*3.;vec2 h=vec2(0.);float am=1.;vec2 b=a/vec2(210.,120.);for(int i=0;i<4;i++){float f=float(i);vec2 o=b+vec2(T*(.10+.05*f),-T*(.22+.10*f));float n0=ns(o);h+=am*vec2(ns(o+vec2(0.,.22))-n0,ns(o+vec2(.22,0.))-n0);b=mat2(1.9,.35,-.35,1.9)*b+5.;am*=.60*smoothstep(3.,.4,px*D*.0);am*=.78;}
      float s=h.x*2.4;vec3 sky=mix(vec3(.40,.46,.51),vec3(.56,.60,.62),smoothstep(-.3,.5,h.y*2.));vec3 deep=vec3(.115,.122,.058);vec3 z=mix(sky,deep,clamp(.30+s*1.15+.16*smoothstep(800.,1500.,p.y),0.,.94));z+=vec3(.20)*pow(smoothstep(.16,.62,-s),3.);z*=mix(1.,.62,smoothstep(850.,1500.,p.y));c=mix(c,z,k);}return c;}
  float wl(float x){return 868.+3.*sin(x*.021+T*1.6)+2.*sin(x*.053-T*2.3)+9.*exp(-pow((x-745.)/150.,2.))*(1.-smoothstep(0.,120.,H.x));}
  void main(){vec2 s=vec2((v.x-.5)*A,.5-v.y);vec2 p=C.xy+s*C.z;float px=C.z/1000.;float W=wl(p.x);float l=max(0.,log2(px*2.5*.8));
    /* rings around him and around the bubbles */vec2 e=(p-vec2(770.,872.))/vec2(1.,.20);float er=length(e);float rg=sin(er*.055-T*4.2)*exp(-er*.0026)*smoothstep(180.,330.,er);float amp=.35+.9*H.w;
    vec3 c=wat(p,px,vec2(0.,rg*5.*amp));c*=1.+rg*.13*amp;
    /* his reflection */if(p.y>W-2.){float dd=p.y-W;vec2 r=vec2(p.x+(ns(vec2(p.x*.02,p.y*.10-T*1.4))-.5)*(16.+dd*.12),W-dd*1.15-(ns(vec2(p.x*.012+4.,p.y*.07+T))-.5)*22.);float b=0.;vec3 rc=vec3(0.);vec4 q=hip(vec2(r.x,r.y-H.x),l+2.);float k=q.a*.62*smoothstep(520.,40.,dd)*smoothstep(-2.,6.,dd);k*=.55+.7*ns(vec2(p.x*.013+T*.2,p.y*.12-T*1.1));c=mix(c,q.rgb*.55+vec3(.02,.025,.012),clamp(k,0.,.85));}
    /* him */vec2 hp=vec2(p.x,p.y-H.x);if(p.y<W+3.){vec2 off=vec2(0.);float st=0.;if(H.z>.01){float a=ns(vec2(p.x*.11+3.,hp.y*.012-T*4.5))*ns(vec2(p.x*.29,hp.y*.02-T*7.));st=smoothstep(.30,.62,a)*H.z;off.x=(a-.3)*9.*H.z;}
      vec4 h=hip(hp+off,l);float wet=smoothstep(60.,0.,W-p.y);vec3 k=h.rgb*(1.-.45*wet);k+=st*vec3(.55,.60,.62)*(.25+k*1.6);
      /* the lamp */float la=K.z;vec2 ld=(p-vec2(745.,650.))/vec2(330.,330.);float li=exp(-dot(ld,ld)*1.1);k=mix(k,k*(.42+2.3*li)*vec3(1.05,1.,.90),la);
      c=mix(c*mix(1.,.36,la),k,h.a*smoothstep(3.,-3.,p.y-W));}
    else c*=mix(1.,.36,K.z);
    /* water falls from the lip */if(H.z>.01&&p.y<W){float dr=0.;for(int i=0;i<2;i++){float f=float(i);vec2 g=vec2(p.x/(5.+3.*f),(p.y-H.x)/190.-T*(3.2+f));float id=h1(vec2(floor(g.x),f+floor(g.y+h1(vec2(floor(g.x),2.+f)))));float o=fract(g.y+h1(vec2(floor(g.x),2.+f)));dr+=step(.84,id)*smoothstep(.5,.12,abs(fract(g.x)-.5))*smoothstep(0.,.1,o)*smoothstep(.34,.12,o);}float in_=smoothstep(230.,170.,abs(p.x-800.))*smoothstep(150.,230.,p.y-H.x);c+=vec3(.55,.60,.62)*dr*.26*H.z*in_;}
    /* foam at the water line */if(H.w>.01){vec2 q=p;float n=ns(p*.045+vec2(T*1.2,-T*1.8))-.5,n2=ns(p*.05+vec2(-T,T*1.5)+9.)-.5;q+=vec2(n*14.,n2*9.)*(.6+H.w);q.y=868.+(q.y-868.)/(.70+.42*H.w);q.x=770.+(q.x-770.)/(.80+.22*H.w);vec2 u=(q-vec2(150.,770.))/vec2(1050.,200.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 f=textureLod(foam_,u,max(0.,log2(px*2.)));float a=clamp((f.a*255.-2.)/252.,0.,1.)*clamp(H.w,0.,1.);vec3 fc=lin(f.rgb);c=mix(c,fc*mix(1.,.40,K.z),a);}}
    /* bubbles */if(K.w>.01){for(int i=0;i<16;i++){float f=float(i);float t=T*.55+f*.37;float id=floor(t);t=fract(t);vec2 o=vec2(690.+160.*h1(vec2(f,id)),886.+46.*h1(vec2(id,f+3.)));float r=(3.+9.*h1(vec2(f+7.,id)))*smoothstep(0.,.25,t);vec2 d=(p-o)/vec2(1.,.72);float D=length(d);float on=step(t,.80)*K.w;float rim=smoothstep(r+px*1.5,r,D)*smoothstep(r*.62,r,D);float a=smoothstep(r+px,r,D);c=mix(c,c*1.18+.03,a*on*.7);c+=vec3(.75,.80,.85)*(rim*.30+smoothstep(r*.32,0.,length(d-vec2(-r*.35,-r*.4)))*.9)*on;float q=(t-.80)/.20;if(q>0.){float R=r*(1.+q*3.);c+=vec3(.5)*smoothstep(2.5,0.,abs(D-R))*(1.-q)*.35*K.w;}}}
    /* the little mirror */vec2 m=p-K.xy;vec2 ax=normalize(vec2(.62,.78));vec2 me=vec2(dot(m,vec2(ax.y,-ax.x)),dot(m,ax));float R=54.;vec2 q=me/vec2(1.,.86);float D=length(q);/* its shadow */
    {vec2 ms=me-vec2(-10.,-26.);float hs=smoothstep(26.,0.,length(ms/vec2(1.,.86))-R)*.42;float hh=smoothstep(16.,2.,abs(ms.x))*step(0.,ms.y)*.35;c*=1.-max(hs,hh)*K.z;}
    if(me.y>30.){float hw=6.+3.*smoothstep(150.,190.,me.y);float x=me.x/hw;if(abs(x)<1.&&D>R-2.){float z=sqrt(1.-x*x);vec3 st=vec3(.10,.11,.12)+vec3(.95,.97,1.)*(pow(max(0.,1.-abs(x+.35)*2.2),2.)*.9+.25*smoothstep(.5,.9,x));float kn=me.y>190.&&me.y<420.?.75+.35*sin(me.y*.9):1.;st*=kn;c=mix(c,st*(.4+.6*z),smoothstep(1.,1.-px*1.6/hw,abs(x)));}}
    if(D<R+2.){float ed=D/R;vec3 k;if(ed<.90){vec2 z=q/R;/* what it sees: the tooth behind */vec2 r=vec2(766.-z.x*30.+z.x*dot(z,z)*4.,226.+z.y*30.);vec4 t=textureLod(hippo_,(r-vec2(440.,40.))/vec2(720.,860.),0.);k=lin(t.rgb)*vec3(2.1,2.05,1.95);k+=.10*smoothstep(.25,.0,abs(z.x*.7+z.y+.55))+.02;k*=1.-.35*smoothstep(.6,.9,ed);}else{float a=atan(q.y,q.x);k=vec3(.16,.17,.18)+vec3(.9)*pow(max(0.,sin(a*2.+.8)),4.)*.9+vec3(.3)*smoothstep(.90,.97,ed);}
      c=mix(c,k,smoothstep(R+1.,R-1.,D));}
    c*=C.w;c=c*(1.+c*.10)/(1.+c*.26)*1.06;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.20);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.014;vec2 y=v-.5;c*=1.-.34*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["hippo", "water", "foam"], RP = {}, AL = { hippo: 1, foam: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform1f(U.A, a); g.uniform4f(U.C, s.x, s.y, s.z, s.lum); g.uniform4f(U.H, s.dy, s.jaw, s.drip, s.foam); g.uniform4f(U.K, s.mx, s.my, s.lamp, s.bub); g.uniform1f(U.T, s.t); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function at(t, wd) {
    var o = { t: t, lum: ease(lin(t, 0, .7)), jaw: 0, drip: 0, lamp: 0 }, up, k;
    /* only the lip is out; up; down again, slowly */
    up = lin(t, 4.1, 6.5); up = 1 - Math.pow(1 - up, 2.6); up = up * up * (3 - 2 * up) * .5 + up * .5;
    o.dy = 706 * (1 - up) + 4 * Math.sin(t * 1.2) * (1 - up); var dn = ease(lin(t, 17.9, 22.6)); o.dy = mx(o.dy, 470 + 5 * Math.sin(t * 1.1), dn) + 2.5 * Math.sin(t * 1.3) * up * (1 - dn);
    o.drip = lin(t, 4.3, 4.8) * (1 - .92 * ease(lin(t, 6.4, 9.2))) * (1 - lin(t, 9.2, 11)); o.bub = (1 - lin(t, 4.0, 4.5)) + ease(lin(t, 20.5, 22.5));
    o.foam = .10 + 1.05 * lin(t, 4.1, 4.9) * (1 - .55 * ease(lin(t, 7, 11))) - .42 * ease(lin(t, 19, 23));
    /* a little less */ o.jaw = ease(lin(t, 9.4, 10.3)) * (1 - .75 * ease(lin(t, 11.0, 12.2))) + .9 * ease(lin(t, 14.6, 15.0)) * (1 - ease(lin(t, 15.5, 16.2)));
    /* the lamp and the mirror */ o.lamp = lin(t, 12.3, 12.42) * (1 - ease(lin(t, 16.8, 17.7))); k = ease(lin(t, 12.6, 13.9)) - ease(lin(t, 16.2, 17.0)); o.mx = mx(1240, 806, k) + 3 * Math.sin(t * 1.9); o.my = mx(1460, 690, k) + 3 * Math.sin(t * 2.3);
    var z0 = wd ? 1080 : 1560, z1 = wd ? 560 : 780, q = ease(lin(t, 11.2, 13.4)) * (1 - ease(lin(t, 16.6, 18.6))), e = ease(lin(t, 19.4, 23));
    o.z = mx(z0 * (1 - .03 * Math.min(1, t / 11)), z1, q) * (1 - (wd ? .16 : .18) * e); o.x = mx(wd ? 420 : 775, wd ? 590 : 745, q) + (wd ? 40 : 0) * e; o.y = mx(wd ? 545 : 660, wd ? 690 : 800, q) + (wd ? 130 : 130) * e;
    if (up > 0 && up < 1) { o.x += Math.sin(t * 34) * 2.2 * (1 - up); o.y += Math.cos(t * 29) * 2.2 * (1 - up); }
    return o;
  }
  G.SebaJaws = { create: create, at: at, end: 24 };
})(window);
