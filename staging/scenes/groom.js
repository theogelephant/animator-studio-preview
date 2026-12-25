/* scenes/groom.js: what a dog sees: only his own hair. Four snips and it falls, lock by lock; behind it there is a mirror, and in it a very good looking dog.
   The dog and the hair are real photos; the locks hang, sway and are cut one by one, the dog in the mirror tilts his head and blinks.
   SebaGroom.create({canvas, base}).start() then draw(SebaGroom.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D dog_,hair_;
uniform vec3 C;uniform vec2 k,o;uniform float T,px,foc,tilt,lid,asp;
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float no(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float h2(float n){return fract(sin(n*91.7)*4375.85);}
const vec2 N=vec2(.51,.36);
/* photo coordinates: x 0..1, y 0..1.516 down */
vec3 tx(vec2 q,float l){float e=0.;vec2 z=q;if(q.x<.012||q.x>.985){float b=q.x<.5?.012-q.x:q.x-.985;e=clamp(b*8.,0.,1.);z.x=q.x<.5?.012+min(b*.25,.05):.985-min(b*.25,.05);}z.y=clamp(z.y,.004,1.51);
  vec3 c=textureLod(dog_,z/vec2(1.,1.516),min(l+e*6.,max(l,5.5))).rgb;return li(c)*(q.x<.012?exp(-(.012-q.x)*.35):1.);}
float el(vec2 q,vec2 c,vec2 r,float a){q-=c;float s=sin(a),d=cos(a);q=vec2(d*q.x+s*q.y,d*q.y-s*q.x)/r;return length(q);}
vec3 dog(vec2 q,float l){
  /* the head tilts around the neck, the chest breathes */
  vec2 n=q-vec2(.48,.86);float w=smoothstep(.98,.62,q.y)*smoothstep(.62,.36,length(q-vec2(.47,.62)));float a=tilt*w;q=vec2(.48,.86)+mat2(cos(a),sin(a),-sin(a),cos(a))*n;
  float br=sin(T*1.9)*.004*smoothstep(.95,1.15,q.y);q.x=.45+(q.x-.45)*(1.-br);
  for(int i=0;i<2;i++){vec2 c=i==0?vec2(.3895,.640):vec2(.632,.5975),r=i==0?vec2(.046,.0405):vec2(.0385,.0395);float d=el(q,c,r,0.);if(lid>.001&&d<1.35){float top=c.y-r.y,ln=top+lid*r.y*1.80-.35*r.y*pow((q.x-c.x)/r.x,2.)*lid;float f=smoothstep(1.32,1.05,d);if(q.y<ln){vec2 z=q;z.y=top-.012-(ln-q.y)*.55-.004;vec3 s=tx(z,l);s*=1.-.62*smoothstep(.010,.0,ln-q.y);return mix(tx(q,l),s,f);}}}
  return tx(q,l);}
float ce(vec2 z,float X,float yc,float f){float x=z.x-X;return yc+.07*x+.075*(no(vec2(x*15.,f))-.5)+.085*(no(vec2(x*48.,f+3.))-.5)+.05*(no(vec2(x*150.,f+5.))-.5);}
vec4 over(vec4 a,vec3 c,float al){return vec4(mix(a.rgb,c,al),1.-(1.-a.a)*(1.-al));}
void main(){vec2 s=v*2.-1.;vec2 p=vec2(s.x*asp,s.y);
  vec2 q=vec2(.5,.758)+vec2(s.x*k.x,-s.y*k.y)+o*vec2(1.,-1.);
  float pp=1./px;float R=foc*.055;vec3 c=vec3(0.);
  if(R<.0006)c=dog(q,max(0.,log2(2600.*pp)-0.35));else{float l=max(0.,log2(2600.*R*.42));for(int i=0;i<18;i++){float f=float(i)+.5,r=sqrt(f/18.)*R,a=f*2.39996+h1(gl_FragCoord.xy*.01)*.5;c+=dog(q+r*vec2(cos(a),sin(a)),l);}c/=18.;}
  c*=1.10;
  /* the hair in front of his eyes */
  float sh=0.;vec4 hr=vec4(0.);float cov=0.;
  for(int i=0;i<17;i++){float f=float(i);bool fr=i>=8;float n=fr?f-8.:f,m=fr?8.:7.;float X=(n/m*2.-1.)*asp*1.02+(h2(f)-.5)*.10*asp,wd=(asp>1.?.78:.50)*(.85+.3*h2(f+6.));bool last=i==12;if(last){X=asp*(asp>1.?.30:.30);wd=asp>1.?.46:.34;}
    float tc=last?10.45:(X/asp>.35?3.35:X/asp>-.12?6.45:X/asp>-.62?4.95:7.75)+h2(f+3.)*.16+(fr?0.:.05);if(asp>1.&&!last&&X/asp<-.12)tc=X/asp>-.62?4.95+h2(f)*.1:7.75;
    float len=last?2.15:2.9+h2(f+9.)*.3,top=1.42,yc=.90+.07*h2(f+5.),d=T-tc;
    float sw=(sin(T*.9+f*1.7)*.018+sin(T*2.1+f)*.006)*(1.+asp*.4);float kick=d>-.4&&d<0.?sin((d+.4)*30.)*.008*(d+.4)*2.5:0.;
    for(int g=0;g<2;g++){vec2 z=p;float cut=1.;if(g==0){if(d>0.){cut=smoothstep(-.030,.030,z.y-ce(z,X,yc,f));}}
      else{if(d<=0.||d>1.1)break;float fall=2.2*d*d+.25*d;z.y+=fall;z.x-=(h2(f+2.)-.5)*.35*d;vec2 pc=vec2(X,yc-.7);float an=(h2(f+7.)-.5)*1.3*d;z=pc+mat2(cos(an),sin(an),-sin(an),cos(an))*(z-pc);cut=smoothstep(.030,-.030,z.y-ce(z,X,yc,f));}
      float dn=(top-z.y)/len;z.x+=(h2(f+8.)-.5)*(last?.05:.22)*(z.y-.2);float hx=(z.x-X-(sw+kick)*dn*dn*2.2)/wd+.5;if(h2(f+1.)>.5)hx=1.-hx;if(hx<0.||hx>1.||dn<0.||dn>1.)continue;
      float lb=max(0.,log2(640./(wd*px*k.y)));float cl=(mod(f,3.)+.004+hx*.992)/3.;vec4 t=vec4(0.);float ws=0.;for(int j=-3;j<=3;j++){float w=exp(-float(j*j)*.16);float xx=clamp(hx+float(j)*(fr?.008:.018),.002,.998);t+=w*textureLod(hair_,vec2((mod(f,3.)+.004+xx*.992)/3.,dn),lb+(fr?1.1:2.));ws+=w;}t/=ws;vec4 fi=textureLod(hair_,vec2(cl,dn),lb+(fr?.15:1.));
      float al=smoothstep(.03,.80,mix(t.a,fi.a,.5))*cut;vec3 hc=li(mix(t.rgb,fi.rgb,fr?.62:.3));hc=mix(vec3(dot(hc,vec3(.3,.6,.1))),hc,.80)*vec3(1.13,1.03,.93)*(fr?1.42:.74)*(.78+.40*h2(f+4.));hc*=.70+.42*smoothstep(-1.2,1.,z.y);hc*=.70+.38*sin(3.14*clamp(hx*1.1-.05,0.,1.));
      hc+=vec3(.34,.24,.14)*(1.-al)*step(.01,al);
      c=mix(c,hc,al*(last?.96:1.));cov=1.-(1.-cov)*(1.-al);}
  }
  /* scissors, very close, out of focus */
  float SC[5];SC[0]=3.40;SC[1]=5.0;SC[2]=6.5;SC[3]=7.8;SC[4]=10.5;
  for(int i=0;i<5;i++){float d=T-SC[i];if(d<-.55||d>.45)continue;float sx=i==0?.62:i==1?-.35:i==2?.12:i==3?-.75:.30;float in_=d<0.?smoothstep(-.55,-.2,d):1.-smoothstep(.08,.45,d);float op=d<0.?smoothstep(0.,-.22,d)*.20:.0;op+=.015;
    vec2 pv=vec2(sx*asp+.42+(1.-in_)*(asp+1.2),.92);for(int g=0;g<2;g++){float a=(g==0?1.:-1.)*op+.10;vec2 z=p-pv;z=mat2(cos(a),sin(a),-sin(a),cos(a))*z;z.y=-z.y*(g==0?1.:-1.);float L=-z.x/.86,wd=.052*(1.-.72*clamp(L,0.,1.));float al=smoothstep(.014,-.010,abs(z.y-.022)-wd)*smoothstep(1.03,.97,L)*smoothstep(-1.9,-1.7,L);float e=(z.y-.022)/wd;vec3 st=mix(vec3(.10,.11,.12),vec3(.62,.66,.70),smoothstep(-.9,.5,e))+vec3(.9)*exp(-pow((e-.35)*4.,2.))*.7;st*=.7+.3*sin(L*3.+1.);c=mix(c,st,al*.97);}}
  c*=1.05;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;c*=1.-.30*dot(g,g);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.014;O=vec4(c,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["dog", "hair"], RP = {}, AL = { hair: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform1f(U.px, o.canvas.height / (2 * ky));
      s.asp = a; ["T", "foc", "tilt", "lid", "asp"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function at(t, wd) {
    return { t: t, T: t, asp: 1, foc: key(t, [[0, 1], [5.0, 1], [7.4, .55], [9.2, .0], [16, 0]]), tilt: key(t, [[7.9, 0], [8.6, .085], [9.9, .085], [10.9, 0], [11.7, -.075], [15, -.06]]),
      lid: Math.max(key(t, [[9.3, 0], [9.38, 1], [9.44, 1], [9.62, 0]]), key(t, [[12.5, 0], [12.58, 1], [12.64, 1], [12.84, 0]])), C: [0, 0, 1],
      k: key(t, wd ? [[0, .62], [8, .62], [14.6, .50]] : [[0, .285], [8, .285], [14.6, .245]]), ox: wd ? key(t, [[0, -.46], [8, -.46], [14.6, -.40]]) : key(t, [[0, -.035], [14, -.035]]), oy: wd ? key(t, [[0, .03], [8, .03], [14.6, .10]]) : key(t, [[0, -.06], [8, -.06], [14.6, -.07]]) };
  }
  W.SebaGroom = { create: create, at: at, end: 14.6 };
})(window);
