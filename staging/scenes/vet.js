/* scenes/vet.js: a gray cat who was fine, until he saw the carrier. We go into his eye, ride down the street behind the little door, and then the vet scratches his chin.
   The cat is one real photo that breathes, blinks, turns his ears and opens his pupils. The carrier, its door and what shines in his eye are worked out here. The street and the clinic are photos.
   SebaVet.create({canvas, base}).start() then draw(SebaVet.at(t, wide)). Units: screen heights, y down */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,E,H,P,D;uniform vec3 L;uniform vec2 G;uniform sampler2D cat_,eye_,street_,clinic_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  float rb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  const vec2 ER=vec2(.6262,.4825),EL_=vec2(.3622,.4828);
  /* what shines in his eye: the window, the floor, and the carrier */
  vec3 seen(vec2 q,float k){float r=length(q);q*=1.+.22*r*r;vec3 c=mix(vec3(.10,.13,.16),vec3(.05,.045,.04),smoothstep(.1,.5,q.y));
    vec2 w=q-vec2(-.62,-.38);float wi=smoothstep(.03,-.02,rb(w,vec2(.24,.34),.03))*smoothstep(.012,.03,abs(w.x))*smoothstep(.012,.03,abs(w.y+.02));c+=wi*vec3(.75,.90,1.05)*.9;c+=vec3(.30,.32,.30)*exp(-dot((q-vec2(-.35,.72))*vec2(1.5,4.),(q-vec2(-.35,.72))*vec2(1.5,4.)));
    vec2 p=(q-vec2(.10,.16))/k;p.x*=1.+.12*clamp(-p.y,-1.,1.);float e=.03;float b=rb(p,vec2(.62,.46),.16);vec3 pl=mix(vec3(.80,.72,.58),vec3(.36,.30,.24),smoothstep(-.45,.45,p.y));pl*=.75+.35*smoothstep(.3,-.6,p.x);pl*=1.-.45*smoothstep(.03,.0,abs(p.y+.02));/* where the two halves meet */
    for(int i=0;i<2;i++){vec2 z=vec2(abs(p.x)-.52,p.y+.22-.13*float(i));pl*=1.-.8*smoothstep(.02,-.01,rb(z,vec2(.045,.025),.02));}
    float ha=max(abs(rb(p-vec2(0.,-.47),vec2(.22,.13),.10))-.032,p.y+.44);c=mix(c,vec3(.30,.26,.22),smoothstep(e,-e,ha));c*=1.-.6*smoothstep(.16,-.05,rb(p-vec2(0.,.47),vec2(.66,.03),.03));c=mix(c,pl,smoothstep(e,-e,b));
    float d=rb(p-vec2(0.,.02),vec2(.37,.36),.12);c=mix(c,vec3(.20,.17,.14),smoothstep(e,-e,d-.04));vec3 in_=vec3(.006);float g=smoothstep(.020,.008,abs(fract(p.x/.105+.5)-.5)*.105);g=max(g,smoothstep(.022,.010,abs(fract((p.y-.02)/.24+.5)-.5)*.24));in_=mix(in_,vec3(.72,.76,.78),g);c=mix(c,in_,smoothstep(e,-e,d));return c;}
  /* the cat: one photo, everything that moves in him moves here */
  vec4 kat(vec2 u,float lod){
    float hd=smoothstep(.98,.62,u.y);vec2 pv=vec2(.5,.90);vec2 w=u-pv;u=mix(u,pv+rt(H.w)*w,hd);
    /* ears */vec2 b1=vec2(.275,.27),b2=vec2(.725,.27);float m1=smoothstep(.27,.12,u.y)*smoothstep(.46,.36,u.x),m2=smoothstep(.27,.12,u.y)*smoothstep(.54,.64,u.x);u=mix(u,b1+rt(E.x)*(u-b1)*vec2(1.+abs(E.x)*.5,1.),m1);u=mix(u,b2+rt(-E.y)*(u-b2)*vec2(1.+abs(E.y)*.5,1.),m2);
    /* the head turns: the nose is nearer */vec2 c=(u-vec2(.5,.60));float nr=exp(-dot(c,c)*22.),wd=exp(-dot(c,c)*4.5);u.x-=H.x*(.034*nr+.034*wd);u.y-=H.y*(.030*nr+.026*wd);
    /* breath */u.y+=.0035*sin(T*1.7)*smoothstep(.62,1.,u.y);u.x+=(u.x-.5)*.006*sin(T*1.7)*smoothstep(.62,1.,u.y);
    vec2 uu=u;if(uu.y>.995)uu.y=.995-.13*(1.-exp(-(uu.y-.995)/.13));uu.x=clamp(uu.x,.002,.998);
    vec4 t=textureLod(cat_,uu,lod);t.a=(t.a*255.-1.)/254.;vec3 k=lin(t.rgb);
    vec2 e=(u-vec2(.50,.40))/vec2(.24,.16);if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){vec2 z=min(e,1.-e);float f=smoothstep(0.,.12,min(z.x,z.y));k=mix(k,lin(textureLod(eye_,e,max(0.,lod-.75)).rgb),f);}
    if(u.y<.0)t.a=0.;t.a*=smoothstep(.0,.10,u.x+.03*(ns(u*vec2(4.,30.))-.5))*smoothstep(1.,.93,u.x);
    for(int i=0;i<2;i++){vec2 c0=i==0?ER:EL_;vec2 q=u-c0;float sx=i==0?1.:-1.;vec2 y=q;y.x*=sx;y=rt(.16)*y;float in_=smoothstep(1.06,.94,length((y-vec2(.0015,.002))/vec2(.0475,.0335)));
      vec2 g=G*.010;vec2 z=q-g;float rr=length(z);
      /* the iris gets fibers when we are close */float an=atan(z.y,z.x);float fi=ns(vec2(an*22.,rr*70.))*.6+ns(vec2(an*60.,rr*190.+9.))*.4;float ir=in_*smoothstep(.036,.030,rr);k*=1.+ir*(fi-.5)*.75;k+=ir*vec3(.030,.052,.026)*(.5+fi)*(.6+.9*smoothstep(.034,.012,rr));
      /* the pupil */vec2 pr=mix(vec2(.0042,.0185),vec2(.0285,.0300),E.z);float ed=length(z/pr);float pu=smoothstep(1.+.10/(1.+E.z*3.),.93-.04*fi,ed)*in_;k=mix(k,vec3(.0015,.002,.003),pu);
      /* what he sees */if(E.w>.001){vec2 r=z/.0290;float w=smoothstep(1.04,.90,length(r))*in_;k+=seen(r,mix(.35,1.,E.w))*w*min(1.,E.w*4.)*.55*(.25+.75*pu);}
      else k+=in_*pu*vec3(.10,.13,.16)*smoothstep(.004,.002,length((z-vec2(-.010,-.012))*vec2(1.,1.3)));
      k+=in_*vec3(.55,.62,.66)*.55*smoothstep(.0042,.0028,length((q-vec2(.013,-.014))*vec2(1.,1.4)))*step(.02,E.z);
      /* the lids */if(H.z>.004){vec2 n=y/vec2(.056,.043);float sh=smoothstep(1.12,.96,length(n));float arc=.16*(1.-n.x*n.x)-.34*n.x*H.z;float top=mix(-1.25,.20+arc,H.z),bot=mix(1.25,.24+arc,H.z*H.z);float up=smoothstep(top+.05,top-.05,n.y),dn=smoothstep(bot-.05,bot+.05,n.y);vec3 f1=lin(textureLod(cat_,uu+vec2(0.,-.052-.012*n.y),lod).rgb)*.92,f2=lin(textureLod(cat_,uu+vec2(0.,.046),lod).rgb)*.95;f1*=mix(1.,.62,smoothstep(.55,.0,top-n.y));k=mix(k,f1,sh*up);k=mix(k,f2,sh*dn);float ln=min(abs(n.y-top),n.y>bot-.1?abs(n.y-bot):9.);k*=1.-.88*smoothstep(.13,.02,ln)*sh*smoothstep(1.1,.8,abs(n.x));}}
    return vec4(k,clamp(t.a,0.,1.));}
  vec3 room(vec2 s,float b){vec3 c=vec3(0.);float n=0.;float j=h1(gl_FragCoord.xy)*6.28;for(int i=0;i<14;i++){float a=float(i)*2.4+j,r=sqrt((float(i)+.5)/14.)*b;vec2 u=vec2(.60,.42)+(s+vec2(cos(a),sin(a))*r)*vec2(1./1.5,1.)*.62;c+=lin(textureLod(clinic_,clamp(u,.01,.99),log2(1.+b*190.)).rgb);n+=1.;}return c/n;}
  /* what goes by outside the little door */
  vec3 outs(vec2 s){vec3 c=vec3(0.);for(int i=0;i<6;i++){float f=(float(i)+h1(gl_FragCoord.xy+fract(T)))/6.-.5;vec2 u=vec2(P.y+f*L.z,.52+P.z)+s*vec2(1./1.5,1.)*.78;u.x=1.-abs(1.-mod(u.x,2.));c+=lin(textureLod(street_,clamp(u,.004,.996),1.2).rgb);}return c/6.;}
  vec3 pov(vec2 s0){vec2 s=rt(P.w)*(s0-vec2(0.,-.10))+vec2(0.,P.z*.25);s/=D.w;vec2 o=vec2(min(A*.455,.56),A>1.?.40:.345);
    vec3 far=mix(outs(s*1.05+vec2(0.,.02))*1.25,room(s*1.1,.012)*1.0,D.y)*D.z;vec3 gl=mix(vec3(.62,.70,.62),vec3(.80,.80,.76),D.y)*D.z;vec3 c=far;
    /* the wire door, on its hinge */float th=D.x,R=1.15;float r=R*(s.x+o.x)/(R*cos(th)-s.x*sin(th));float y=s.y*(R+r*sin(th))/R;float w=2.*o.x;if(r>0.&&r<w&&abs(y)<o.y&&R*cos(th)-s.x*sin(th)>0.){float sp=.056,x=r/sp;float dx=(fract(x)-.5)*sp,dy=(fract(y/.23+.5)-.5)*.23;float rx=.0072,ry=.0085;float px=1.6/900.;float mb=1.;vec3 n=vec3(0.,0.,1.);float a=0.;
        float k=abs(dy)/ry;if(k<1.2){a=smoothstep(1.+px/ry,1.-px/ry,k);n=vec3(0.,dy/ry,sqrt(max(0.,1.-k*k)));}float k2=abs(dx)/rx;if(k2<1.2){float a2=smoothstep(1.+px/rx,1.-px/rx,k2);if(a2>.01){a=max(a,a2);n=mix(n,vec3(dx/rx,0.,sqrt(max(0.,1.-min(1.,k2*k2)))),a2);}}
        float fr=min(min(r,w-r),o.y-abs(y));if(fr<.016){a=1.;float z=(fr-.008)/.008;n=vec3(z,z,sqrt(max(0.,1.-z*z)));}
        /* light comes from outside, so the wires are dark in the middle with bright sides */float ri=pow(1.-n.z,1.6);vec3 m=vec3(.020,.020,.022)+gl*(.10+1.0*ri)*(.75+.35*-n.y);/* the latch */float la=rb(vec2(r-w+.050,y-.02),vec2(.030,.055),.012);if(la<0.){a=1.;m=vec3(.05,.045,.04)+gl*.35*smoothstep(-.012,0.,la);}c=mix(c,m,a);}
    /* the plastic walls */float d=rb(s,o,.075);if(d>-.004){float an=atan(s.y,s.x);float side=smoothstep(.02,.06,abs(s.x)-o.x);float fall=exp(-max(d,0.)*3.4);vec3 p=vec3(.50,.42,.32)*(gl*.62*fall+.010);p*=.86+.14*ns(s*vec2(260.,240.));p*=1.-.35*smoothstep(.010,.0,abs(fract(d*9.)-.5)*.11);
      float q=abs(s.x)-o.x-.10;for(int i=0;i<3;i++){float f=float(i);float h=rb(vec2(q-f*.115,(abs(s.y+.05)-.09)/(1.+f*.18)-.0),vec2(.030,.055),.026);vec3 li=gl*vec3(1.05,1.05,.92)*.85;p=mix(p,li,smoothstep(.004,-.003,h)*step(1.,A));p+=gl*.05*exp(-max(h,0.)*30.)*step(1.,A);}
      p*=smoothstep(-.004,.012,d)*.6+.4;p+=gl*.20*smoothstep(.012,.0,abs(d-.004));c=mix(c,p,smoothstep(-.003,.001,d));}
    return c;}
  void main(){vec2 s=vec2((v.x-.5)*A,.5-v.y);vec3 c;
    if(P.x>.5)c=pov(s);
    else{vec2 u=(s-C.xy)/C.z+vec2(.5);float lod=max(0.,log2(2048./(C.z*float(textureSize(cat_,0).x)*0.+C.z*L.y*0.+C.z*1900.)));vec4 k=kat(u,lod);
      vec3 b1=mix(vec3(.050,.085,.105),vec3(.024,.040,.054),smoothstep(-.5,.5,s.y+s.x*.25));b1*=1.+.35*(ns(s*3.+2.)-.5);vec3 b2=room(s-C.xy*.3,.085)*vec3(.86,.90,.88)*.85;vec3 b=mix(b1,b2,C.w);
      vec3 f=k.rgb;f=mix(f*1.10,f*vec3(1.42,1.26,1.08)+.004,C.w);c=mix(b,f,k.a);c*=1.-.90*smoothstep(1.0,1.36,u.y);}
    c*=L.x;c+=max(0.,L.y)*vec3(1.,.98,.94);c=c*(1.+c*.10)/(1.+c*.30);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.30);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;vec2 y=v-.5;c*=1.-.45*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["cat", "eye", "street", "clinic"], RP = {}, AL = { cat: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform1f(U.A, a); g.uniform4f(U.C, s.x, s.y, s.z, s.k); g.uniform4f(U.E, s.el, s.er, s.pu, s.refl); g.uniform4f(U.H, s.turn, s.nod, s.lid, s.tilt); g.uniform4f(U.P, s.pov, s.pan, s.bob, s.sw); g.uniform4f(U.D, s.door, s.room, s.out, s.push); g.uniform3f(U.L, s.lum, s.flash, s.px); g.uniform2f(U.G, s.gx, s.gy); g.uniform1f(U.T, s.t); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function bump(t, a, b, c, d) { return Math.min(ease(lin(t, a, b)), 1 - ease(lin(t, c, d))); }
  function at(t, wd) {
    var o = { t: t, el: 0, er: 0, turn: 0, nod: 0, lid: 0, tilt: 0, pu: 0, refl: 0, k: 0, pov: 0, pan: .3, bob: 0, sw: 0, door: 0, room: 0, out: 1, push: 1, px: 0, flash: 0, gx: 0, gy: 0, lum: ease(lin(t, 0, .9)) }, i, B = [1.5, 3.3, 24.6, 28.4, 32.9];
    for (i = 0; i < B.length; i++) o.lid = Math.max(o.lid, bump(t, B[i], B[i] + .10, B[i] + .14, B[i] + .34));
    var z = wd ? .98 : .50, x = wd ? .36 : 0, y = wd ? .03 : -.135;
    if (t < 8.1) { /* he was fine */
      o.er = .16 * bump(t, 2.2, 2.3, 2.38, 2.55); var hr = ease(lin(t, 3.9, 4.15)); o.el = .20 * hr; o.er += .20 * hr; o.pu = .10 * ease(lin(t, 3.9, 4.1)) + .90 * ease(lin(t, 4.3, 5.3)); o.refl = ease(lin(t, 4.5, 6.6));
      o.turn = .25 * Math.sin(t * .6) * (1 - hr); o.nod = -.5 * hr; o.gx = -.3 * bump(t, .7, .8, 2.1, 2.2);
      var a = ease(lin(t, 0, 4)) * .05, q = lin(t, 4.7, 8.1); q = q * q * (3 - 2 * q); var zz = z * (1 + a) * Math.exp(q * q * 4.6 + q * .25), k = 1 - Math.pow(1 - lin(q, 0, .72), 2.2);
      /* the door in his eye ends in the middle */var ex = (.6262 + .0029 - .5) * zz, ey = (.4825 + .0050 - .5) * zz + .0; o.x = mx(x, (wd ? .0 : 0) - ex, k); o.y = mx(y, (wd ? 0 : -.10) - ey, k); if (k <= 0) { o.x = x; o.y = y; } o.z = zz; o.turn *= 1 - k; o.nod *= 1 - k; o.lum *= 1 - ease(lin(t, 7.75, 8.08)); return o;
    }
    if (t < 15.9) { /* the ride */
      o.pov = 1; o.x = 0; o.y = 0; o.z = 1; var g = t - 8.1, st = bump(t, 8.3, 9.0, 12.6, 13.2), wk = g * 5.4; o.pan = .30 + .105 * g; o.bob = .016 * Math.abs(Math.sin(wk)) * st + .02 * st; o.sw = .050 * Math.sin(wk * .5) * st + .012 * Math.sin(t * 1.3) * (1 - st); o.px = .008 * st;
      o.room = t > 13.3 ? 1 : 0; o.out = t < 13.3 ? ease(lin(t, 8.15, 8.9)) * (1 - ease(lin(t, 12.8, 13.25))) : ease(lin(t, 13.4, 14.1)); o.door = 1.75 * ease(lin(t, 14.3, 15.4)); o.push = 1 + 1.9 * Math.pow(lin(t, 14.7, 15.9), 2.2); o.flash = Math.pow(lin(t, 15.3, 15.9), 2) * 1.6; o.lum = 1; return o;
    }
    /* she scratched his chin */
    o.lum = 1; o.k = 1; o.flash = 1.6 * Math.pow(1 - lin(t, 15.9, 16.7), 2); var hp = bump(t, 17.9, 19.0, 21.45, 21.62), no = ease(lin(t, 21.6, 21.8)), w = 1 - ease(lin(t, 17.4, 18.4));
    o.pu = .55 * w + .28 * (1 - w) * (1 - no); o.gx = -1 * bump(t, 16.5, 16.62, 16.95, 17.05) + 1 * bump(t, 17.0, 17.1, 17.5, 17.65); o.turn = -.5 * bump(t, 16.4, 16.8, 16.95, 17.3) + .5 * bump(t, 17.0, 17.3, 17.5, 17.9) + .35 * Math.sin(t * 2.6) * hp; o.lid = Math.max(o.lid, hp * (.95 + .05 * Math.sin(t * 2.2)));
    o.tilt = hp * (.075 + .035 * Math.sin(t * 2.6)); o.nod = -.9 * hp + .25 * no; o.el = .10 * w + .12 * hp; o.er = .10 * w + .12 * hp + .16 * bump(t, 26.2, 26.3, 26.4, 26.6);
    o.z = z * (1.10 - .06 * ease(lin(t, 15.9, 21)) + .10 * ease(lin(t, 21.6, 24))); o.x = x + hp * .0012 * Math.sin(t * 150); o.y = y - (wd ? 0 : .0); return o;
  }
  G.SebaVet = { create: create, at: at, end: 24 };
})(window);
