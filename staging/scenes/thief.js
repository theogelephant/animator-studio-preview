/* scenes/thief.js: a trash can at night. The lid goes up, two eyes, and somebody has dinner here every night. Then the can gets washed, and he comes back to complain.
   The can, the lid, the light and the water are worked out here in 3D. The raccoon is one real photo that breathes, blinks and turns his head. The house behind is a photo.
   SebaThief.create({canvas, base}).start() then draw(SebaThief.at(t, wide)). Units: centimeters; y up, z towards you */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec3 ro,ta;uniform vec4 V,R,L,Q;uniform vec2 S;uniform float T;uniform sampler2D house_,rac_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
  float tor(vec3 p,float r,float a){return length(vec2(length(p.xz)-r,p.y))-a;}
  /* the lid, on its own axes: y=0 is where it sits */
  vec3 lidp(vec3 p){p-=vec3(L.x,L.y,0.);p.xy=rt(-L.z)*p.xy;return p;}
  float lid(vec3 p){float r=length(p.xz);float y=p.y-(1.6+3.2*(1.-smoothstep(3.,24.,r))+.35*smoothstep(.6,0.,abs(r-17.)));float d=max(abs(y)-.22,r-25.6)*.8;d=min(d,max(abs(r-25.6)-.25,abs(p.y-.4)-1.5));d=min(d,tor(p-vec3(0.,-1.,0.),25.7,.42));
    /* the handle */vec3 q=p-vec3(0.,5.4,0.);float a=length(vec2(length(q.xy*vec2(1.,1.35))-4.6,q.z))-.55;d=min(d,max(a,-q.y-1.));return d;}
  float can(vec3 p){float r=length(p.xz),R0=20.6+.056*p.y;float an=atan(p.z,p.x);float rib=smoothstep(7.,10.,p.y)*smoothstep(56.,53.,p.y);float R1=R0+rib*.55*sin(an*30.)+.5*smoothstep(1.2,0.,abs(p.y-6.))+.5*smoothstep(1.2,0.,abs(p.y-57.));
    /* knocks */R1-=.28*exp(-dot(vec2(an-1.15,(p.y-24.)*.055),vec2(an-1.15,(p.y-24.)*.055))*7.)+.2*exp(-dot(vec2(an-1.95,(p.y-42.)*.06),vec2(an-1.95,(p.y-42.)*.06))*9.);
    float d=max(abs(r-R1)-.28,max(-p.y,p.y-62.))*.72;d=min(d,max(r-R0,abs(p.y-1.)-1.));d=min(d,tor(p-vec3(0.,62.,0.),24.1,.62));
    vec3 q=p;q.x=abs(q.x);q-=vec3(24.6,47.,0.);float a=length(vec2(length(q.yz*vec2(1.,.8))-4.2,q.x-1.4*smoothstep(3.,-4.,q.y)))-.42;d=min(d,a);return d;}
  vec2 map(vec3 p){vec2 r=vec2(p.y,0.);float d=can(p);if(d<r.x)r=vec2(d,1.);vec3 q=lidp(p);d=lid(q);if(d<r.x)r=vec2(d,2.);return r;}
  vec3 nor(vec3 p,float e){vec2 h=vec2(1.,-1.)*e;return normalize(h.xyy*map(p+h.xyy).x+h.yyx*map(p+h.yyx).x+h.yxy*map(p+h.yxy).x+h.xxx*map(p+h.xxx).x);}
  vec3 bg(vec3 o,vec3 d,float l){float k=(-420.-o.z)/min(d.z,-.05);vec2 q=(o+d*k).xy;vec2 u=vec2(q.x/640.+.44,1.-(q.y+60.)/426.);u.x=1.-abs(1.-abs(u.x));vec3 c=lin(textureLod(house_,clamp(u,.004,.996),l).rgb);vec3 sk=vec3(.010,.020,.045);c=mix(c,sk,smoothstep(.10,.0,u.y));return d.z<-.02?c*1.15:mix(sk,vec3(.05,.035,.02),.3);}
  /* the raccoon: a photo on a plane inside the can. Returns color and how solid */
  const vec2 CZ=vec2(45.,39.4);
  vec4 rac(vec2 p,float lod){vec2 d=vec2(p.x-S.y,p.y-(R.x-39.4))/CZ;vec2 u=vec2(.5+d.x,1.-d.y);if(u.x<.0||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);
    /* the head turns: what is near moves more */vec2 c=vec2(.50,.46);vec2 e=(u-c)*vec2(1.,.875);float r=length(e);float nr=exp(-dot(u-vec2(.43,.49),u-vec2(.43,.49))*26.),hd=smoothstep(.80,.30,u.y)*.35;u.x-=R.y*(.050*nr+.055*hd+.02);u.y-=R.z*(.040*nr+.03*hd);
    /* he smells something */float no=exp(-dot(u-vec2(.433,.50),u-vec2(.433,.50))*90.);u+=no*S.x*vec2(.006*sin(T*23.),.012*sin(T*17.));
    u.y+=.004*sin(T*1.9)*smoothstep(.4,1.,u.y);
    vec4 t=textureLod(rac_,u,lod);vec3 k=lin(t.rgb);
    /* he blinks */for(int i=0;i<2;i++){vec2 q=u-(i==0?vec2(.355,.383):vec2(.592,.375));vec2 z=q*vec2(1.,.875)/vec2(.046,.034);float in_=smoothstep(1.25,.9,length(z));float y=mix(-1.3,1.3,R.w);float sh=in_*smoothstep(y+.15,y-.15,z.y);vec3 f=lin(textureLod(rac_,u+vec2(i==0?-.012:.030,.075),lod).rgb)*1.25+.004;k=mix(k,f,sh);k*=1.-.7*in_*smoothstep(.22,.0,abs(z.y-y))*step(.02,R.w);
      /* light in the eyes when it is dark in there */k+=vec3(.95,.90,.50)*L.w*(1.-R.w)*(1.5*smoothstep(.50,.12,length(z-vec2(.0,.0)))+.10*exp(-dot(z,z)*.35));}
    return vec4(k,smoothstep(.10,.96,t.a));}
  void main(){
    vec2 q=(v-vec2(V.z,1.-V.w))*V.xy;vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f),rd=normalize(f+q.x*r+q.y*u);
    vec3 lp=vec3(-95.,150.,110.),lc=vec3(1.,.62,.30)*2.5e4;/* the lamp */
    vec3 md=normalize(vec3(.75,.55,-.42)),mc=vec3(.20,.34,.62)*1.0;/* the moon, from behind */
    float t=20.;vec2 m;vec3 p;bool hit=false;for(int i=0;i<110;i++){p=ro+rd*t;m=map(p);if(m.x<.0007*t){hit=true;break;}t+=m.x*.95;if(t>420.)break;}
    vec3 c;if(!hit)c=bg(ro,rd,0.);
    else{vec3 n=m.y<.5?vec3(0.,1.,0.):nor(p,.0009*t);vec3 a;float ro_=.3,F0=.04,wet=0.;
      if(m.y<.5){float g=fb(p.xz*.05),g2=fb(p.xz*.6);a=vec3(.20,.19,.18)*(.6+.5*g+.35*g2);a*=.55+.45*smoothstep(0.,.10,abs(fb(p.xz*.022+3.)-.47));/* cracks */wet=clamp(Q.z*smoothstep(.62,.36,fb(p.xz*.035+9.)+.0012*length(p.xz)-.10),0.,1.);a*=1.-.55*wet;ro_=mix(.7,.06,wet);F0=mix(.03,.05,wet);float e=(.10*(1.-wet)+.012*wet)*exp(-max(t-120.,0.)*.006);n=normalize(vec3((ns(p.xz*2.7)-.5)*e+(ns(p.xz*.9+T*.0)-.5)*e,1.,(ns(p.xz*2.7+40.)-.5)*e));}
      else{vec3 l=m.y>1.5?lidp(p):p;float an=atan(l.z,l.x);vec2 uv=m.y>1.5?l.xz*.35:vec2(an*8.,l.y*.35);/* zinc has crystals */vec2 id=floor(uv*1.4),fr_=fract(uv*1.4);float b=9.,h=0.;for(int k=0;k<9;k++){vec2 o=vec2(k%3-1,k/3-1);vec2 e=o+vec2(h1(id+o),h1(id+o+7.))-fr_;float d=dot(e,e);if(d<b){b=d;h=h1(id+o+3.);}}
        a=vec3(.40,.42,.44)*(.82+.30*h);F0=.72;ro_=.22+.14*h;n=normalize(n+.035*(vec3(h,h1(vec2(h,2.)),h1(vec2(h,5.)))-.5));
        float st=fb(vec2(uv.x*2.6,uv.y*.35+2.)),gr=fb(uv*vec2(1.,1.)+20.);float D=Q.x*clamp(smoothstep(.40,.66,st)*.9+smoothstep(.45,.75,gr)*.6+smoothstep(16.,0.,l.y)*(m.y<1.5?.6:.0),0.,1.);a=mix(a,mix(vec3(.13,.085,.045),vec3(.10,.115,.05),gr),D*.88);F0=mix(F0,.03,D);ro_=mix(ro_,.75,D);
        /* drops after the wash */if(Q.z>.01){vec2 g=vec2(an*24.,l.y*.9);if(m.y>1.5)g=l.xz*1.1;vec2 i2=floor(g);vec2 e=fract(g)-.5-.5*(vec2(h1(i2+1.),h1(i2+4.))-.5);float rd2=.10+.22*h1(i2+8.);float w=smoothstep(rd2,rd2*.6,length(e*vec2(1.,.8)))*step(.45,h1(i2+12.))*Q.z;n=normalize(n+w*vec3(e.x,e.y,0.)*1.6);ro_=mix(ro_,.05,w);}}
      vec3 ld=lp-p;float ds=length(ld);ld/=ds;float s=1.,d=.6;for(int i=0;i<34;i++){float h=map(p+n*.15+ld*d).x;s=min(s,11.*h/d);d+=clamp(h,.5,9.);if(s<.01||d>ds)break;}
      /* he makes a shadow too */if(m.y<1.5){float k=(3.5-p.z)/ld.z;if(k>0.&&ld.z>.0){vec3 o=p+ld*k;if(o.y<L.y+2.)s*=1.-rac(o.xy,4.).a;}}s=clamp(s,0.,1.);s=s*s*(3.-2.*s);
      float ms=1.;d=.6;for(int i=0;i<14;i++){float h=map(p+n*.2+md*d).x;ms=min(ms,7.*h/d);d+=clamp(h,1.,12.);if(ms<.01||d>120.)break;}ms=clamp(ms,0.,1.);
      float ao=1.;for(int i=1;i<5;i++){float e=2.1*float(i);ao-=(e-map(p+n*e).x)*.06/float(i);}ao=clamp(ao,.08,1.);if(m.y>.5&&m.y<1.5&&length(p.xz)<20.3+.056*p.y)ao*=.25;
      vec3 li=lc/(ds*ds),vv=-rd;vec3 amb=mix(vec3(.030,.022,.016),vec3(.030,.045,.080),.5+.5*n.y)*1.1;c=a*(li*max(dot(n,ld),0.)*s*(1.-F0*.7)+mc*max(dot(n,md),0.)*ms*.5+amb*ao);
      for(int k=0;k<2;k++){vec3 l=k==0?ld:md;vec3 h=normalize(l+vv);float nh=max(dot(n,h),0.),al=max(ro_*ro_,.004),dd=nh*nh*(al*al-1.)+1.;float D=al*al/(3.14*dd*dd);float fr=F0+(1.-F0)*pow(1.-max(dot(vv,h),0.),5.);c+=(k==0?li*s:mc*ms)*D*fr*max(dot(n,l),0.)*.22/max(.25,dot(n,vv));}
      vec3 rf=reflect(rd,n);float fr=F0+(1.-F0)*pow(1.-clamp(dot(n,vv),0.,1.),5.)*(1.-ro_*.8);vec3 ev;if(rf.y<0.&&m.y>.5)ev=vec3(.05,.036,.025)*1.2;else{vec3 g=rf;ev=g.z<0.?bg(p,g,3.+ro_*5.):vec3(.012,.018,.032)+vec3(1.,.66,.36)*1.1*pow(max(dot(g,normalize(lp)),0.),7.)+vec3(.10,.16,.28)*smoothstep(.2,.9,g.x);}
      if(m.y<.5&&wet>.01){float e=1.,b=1.;for(int i=0;i<26;i++){vec2 h=map(p+rf*e);if(h.x<.06){b=0.;break;}e+=h.x;if(e>200.)break;}if(b<.5){vec3 z=p+rf*e;ev=vec3(.20,.15,.11)*(.4+.6*smoothstep(10.,-25.,z.x));}}
      c+=ev*fr*mix(.4,1.,ao);if(m.y<.5)c=mix(c,bg(ro,rd,0.),smoothstep(-90.,-330.,p.z));}
    /* the one who lives here */
    float tk=(4.-ro.z)/rd.z;if(R.x>1.&&tk>0.&&tk<(hit?t:1e9)){vec3 o=ro+rd*tk;if(o.y>1.){float lod=max(0.,log2(tk*1500./(45.*V.x)/max(1.,float(textureSize(house_,0).x)*0.+1080.)*1.));vec4 k=rac(o.xy,lod);if(k.a>.004){
        float ll=smoothstep(26.,-22.,o.x),up=o.y-62.;vec3 li=vec3(1.,.70,.42)*(.55+1.75*ll)*smoothstep(-3.,7.,up)+vec3(.10,.13,.20);/* the lid keeps the lamp away */vec3 lq=lidp(vec3(o.x,o.y,14.));float un=smoothstep(-.5,-9.,lq.y);li*=mix(.16,1.,mix(1.,un,step(L.y,90.)));li*=1.-.92*L.w;
        vec3 z=k.rgb;vec3 e=z;c=mix(c,z*li*1.75+vec3(.05,.09,.18)*z*2.*smoothstep(.2,1.,o.x/22.),k.a);if(L.w>.01){vec4 g=k;c+=max(vec3(0.),g.rgb-.25)*L.w*.9*k.a;}}}}
    /* the water that washes everything */
    if(Q.y>.001){vec2 s=(v-.5)*vec2(V.x/V.y,1.);vec2 e=s-vec2(1.05,-.25);float an=atan(e.y,-e.x),rr=length(e);/* it comes from the right, like a fan */float w=fb(vec2(rr*3.+T*7.,an*7.)),w2=fb(vec2(rr*5.+T*13.,an*26.)),w3=fb(vec2(rr*14.+T*24.,an*60.));float k=clamp(Q.y*2.5-.95+(w-.5)*1.6+(w2-.5)*1.1,0.,1.);c=mix(c,vec3(.60,.65,.72)*(.42+.75*w2+.35*w3*w),k*.96);
      for(int i=0;i<3;i++){float fi=float(i);vec2 g=vec2(an*(26.+fi*17.),rr*(9.+fi*6.)+T*(26.+fi*9.));vec2 id=floor(g);vec2 z=fract(g)-.5-.6*(vec2(h1(id+fi),h1(id+fi+6.))-.5);float a=smoothstep(.20,.05,length(z*vec2(1.6,.55)))*step(.62,h1(id+fi*3.+2.));c+=a*smoothstep(0.,.4,Q.y)*vec3(.55,.60,.68)*.55;}}
    c*=Q.w;c=c/(1.+c*.32);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.25);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018;vec2 y=v-.5;c*=1.-.7*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["house", "rac"], RP = {}, AL = { rac: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform3f(U.ro, s.ro[0], s.ro[1], s.ro[2]); g.uniform3f(U.ta, s.ta[0], s.ta[1], s.ta[2]); g.uniform4f(U.V, s.f, s.f / a, s.vx, s.vy); g.uniform4f(U.R, s.up, s.turn, s.nod, s.blink); g.uniform4f(U.L, s.lx, s.ly, s.la, s.eye); g.uniform4f(U.Q, s.dirt, s.wash, s.wet, s.lum); g.uniform2f(U.S, s.sniff, s.sway); g.uniform1f(U.T, s.t); g.drawArrays(5, 0, 4);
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
  function bump(t, a, b, c, d) { return Math.min(ease(lin(t, a, b)), 1 - ease(lin(t, c, d))); }
  function at(t, wd) {
    var o = { t: t, turn: 0, nod: 0, blink: 0, sniff: 0, sway: 0, wash: 0, wet: 0, eye: 0, dirt: 1, lum: ease(lin(t, 0, .9)) * 1.05 }, i, B = t < 11.6 ? [2.65, 5.0, 7.7, 9.9] : [18.4, 21.6, 21.95, 25.4, 29.6], a = t < 12;
    for (i = 0; i < B.length; i++) o.blink = Math.max(o.blink, bump(t, B[i], B[i] + .09, B[i] + .13, B[i] + .30));
    /* how high he is: 62 is the edge of the can */
    var pk = a ? bump(t, 1.35, 2.0, 99, 100) : ease(lin(t, 16.6, 17.5)), ri = a ? ease(lin(t, 3.2, 4.5)) : ease(lin(t, 17.7, 19.2));
    o.up = 40 + 39 * pk + 11 * ri; if (a && t < .2) o.up = 40; if (t > 11.9 && t < 16.4) o.up = 0;
    var sh = a ? bump(t, .9, 1.0, 1.25, 1.35) : bump(t, 16.0, 16.1, 16.4, 16.5);
    /* the lid is on his head */
    var tp = o.up - 4.6 - 4.5 * pk * (1 - ri), lift = Math.max(0, tp - 62); o.ly = 62 + lift; o.lx = 1.5 * ri; o.la = -.10 * pk * (1 - ri) - .12 * ri + .012 * Math.sin(t * 1.9) * ri + sh * .02 * Math.sin(t * 60); o.eye = pk * (1 - ease(lin(ri, .15, .6)));
    o.turn = a ? bump(t, 5.3, 5.9, 6.5, 7.0) * -.75 + bump(t, 8.1, 8.6, 9.2, 9.8) * .9 : .25 * Math.sin(t * .7) * ease(lin(t, 22, 23)); o.nod = a ? .3 * Math.sin(t * .8) * ri : -.5 * bump(t, 19.3, 19.7, 20.4, 20.9); o.sniff = a ? bump(t, 7.1, 7.4, 7.9, 8.2) : bump(t, 19.4, 19.7, 21.0, 21.4) + .25 * ease(lin(t, 22, 23)); o.sway = .4 * Math.sin(t * .9) * ri; o.la += o.turn * .02;
    if (t > 11.0) { o.wash = bump(t, 11.0, 11.8, 12.3, 13.4); o.dirt = t > 11.85 ? 0 : 1; o.wet = t > 11.85 ? 1 : 0; }
    if (t > 10.3 && a) { var dn = ease(lin(t, 10.9, 11.3)); o.up -= dn * 34; o.ly = 62 + Math.max(0, o.up - 4.6 - 62); if (dn) o.eye = 0; }
    var b = ease(lin(t, 0, 4.6)), c = ease(lin(t, 6.6, 9.4)), d = t > 11.9 ? 1 : 0, e = ease(lin(t, 12, 16.5)), f = ease(lin(t, 18.6, 23.2)), ro, tt;
    if (wd) { ro = m3([-12, 60, 205], [-4, 74, 172], b); tt = m3([-34, 50, 0], [-30, 56, 0], b); ro = m3(ro, [10, 82, 118], c); tt = m3(tt, [-21, 66, 0], c); if (d) { ro = m3([16, 58, 170], [4, 66, 176], e); tt = m3([-29, 44, 0], [-30, 52, 0], e); ro = m3(ro, [-4, 80, 104], f); tt = m3(tt, [-19, 71, 0], f); } o.f = 1.15; o.vx = .5; o.vy = .5; }
    else { ro = m3([-14, 62, 250], [-6, 76, 205], b); tt = m3([0, 47, 0], [0, 53, 0], b); ro = m3(ro, [8, 86, 142], c); tt = m3(tt, [0, 65, 0], c); if (d) { ro = m3([18, 60, 205], [6, 70, 212], e); tt = m3([0, 38, 0], [0, 48, 0], e); ro = m3(ro, [-4, 84, 124], f); tt = m3(tt, [0, 70, 0], f); } o.f = .56; o.vx = .5; o.vy = .37; }
    o.ro = ro; o.ta = tt; return o;
  }
  G.SebaThief = { create: create, at: at, end: 24 };
})(window);
