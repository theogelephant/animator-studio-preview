/* scenes/dads.js: Dad's old armchair, and he gets home at five. A strap, one pull, and it is gone; under it there was the remote. The clock says five o'clock.
   The chair, the clock, the remote and the coins are cut out of real photos; the wall and the floor are real photos too. The room, the sun that moves with the clock, the hands and the shadows are worked out here (metres).
   SebaDads.create({canvas, base}).start() then draw(SebaDads.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec3 C;uniform vec2 k,o;uniform float px,T,mins,cx,cy,rot,strap,sun,dust;uniform sampler2D wall_,floor_,chair_,clock_,under_;
  const vec2 CS=vec2(1.15,.856);const float CZ=.70;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.14+ns(p*9.)*.08;}
  vec2 loc(vec2 p){p-=vec2(cx,cy);float c=cos(rot),s=sin(rot);vec2 q=p-vec2(.30,0.);q=mat2(c,s,-s,c)*q;return q+vec2(.30,0.);}
  vec2 cuv(vec2 q){return vec2(q.x/CS.x+.5,.945-q.y/CS.y);}
  float inb(vec2 u){return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
  vec3 S(){return vec3(1.,mix(.44,.27,sun),mix(.46,.66,sun));}
  /* the window, somewhere on the right: how much sun gets to this spot */
  float light(vec3 P){vec3 s=S();float l=2.7-P.x;if(l<0.)return 0.;vec2 q=vec2(P.z+l*s.z,P.y+l*s.y);float b=.010+.012*l;vec2 a=vec2(.55,.95),z=vec2(2.05,2.45);
    vec2 e=smoothstep(a-b,a+b,q)*(1.-smoothstep(z-b,z+b,q));vec2 g=(q-a)/(z-a);float m=smoothstep(.018,.018+b*1.1,abs(q.x-(a.x+z.x)*.5))*smoothstep(.012,.012+b*1.1,abs(fract(g.y*3.+.5)-.5)*(z.y-a.y)/3.);if(g.y<.1||g.y>.9)m=smoothstep(.018,.018+b*1.1,abs(q.x-(a.x+z.x)*.5));
    float L=e.x*e.y*m;float c=(CZ-P.z)/s.z;if(c>0.){vec2 u=cuv(loc(P.xy+s.xy*c));L*=1.-inb(u)*textureLod(chair_,u,2.5+c*3.).a;}return L;}
  float seg(vec2 p,vec2 a,vec2 b,out float h){vec2 d=b-a;h=clamp(dot(p-a,d)/dot(d,d),0.,1.);return length(p-a-d*h);}
  void main(){vec2 r=(v*2.-1.)*k-o;float e1=C.z/px;vec3 c,P;bool fl=r.y<0.&&C.y/(-r.y)<C.z;
    vec3 warm=mix(vec3(1.10,1.0,.84),vec3(1.24,.96,.66),sun);
    if(!fl){P=vec3(C.xy+r*C.z,0.);vec3 t=texture(wall_,1.-abs(1.-mod(P.xy*.44+vec2(.33,.12),2.))).rgb;float g=dot(t,vec3(.333))/.80;c=vec3(.475,.575,.515)*mix(1.,g,1.25);
      float amb=.80-.10*smoothstep(1.2,2.6,P.y)+.05*P.x;c*=amb;
      if(P.y<.125){float y=P.y;c=vec3(.80,.79,.75)*(.74+.05*P.x);c*=1.-.30*smoothstep(.100,.108,y)*(1.-smoothstep(.108,.114,y));c*=mix(.70,1.,smoothstep(0.,.02,y));c+=.10*smoothstep(.116,.122,y);}
      else c*=1.-.16*(1.-smoothstep(.125,.15,P.y));
      /* behind the chair the wall kept its colour */
      vec2 cq=P.xy-vec2(0.,1.72);vec2 sq=cq+vec2(.030,.034);c*=1.-.42*(1.-smoothstep(.190,.250,length(sq)));
      {float l=light(P);c*=mix(vec3(1.),warm*1.58,l);c+=l*vec3(.13,.075,.015);}
      float R=.21,rr=length(cq);if(rr<R*1.04){vec2 u=cq/R*.4902*vec2(1,-1)+.5;vec4 t=texture(clock_,u);vec3 k1=t.rgb*(.86+.06*P.x);
        float am=mins/60.*6.28318,ah=(4.+mins/60.)/12.*6.28318,as=floor(T)*.10472*1.+.10472*smoothstep(.0,.12,fract(T));vec2 dm=vec2(sin(am),cos(am)),dh=vec2(sin(ah),cos(ah)),ds=vec2(sin(as),cos(as));float hh;
        vec2 q1=cq+vec2(.006,.007);float s1=min(seg(q1,-dh*.025,dh*.098,hh)-.0062,seg(q1,-dm*.03,dm*.150,hh)-.0045);k1*=1.-.40*(1.-smoothstep(-.003,.008,s1));
        float d=min(seg(cq,-dh*.025,dh*.098,hh)-.0062,seg(cq,-dm*.03,dm*.150,hh)-.0045);k1=mix(k1,vec3(.10,.10,.11),1.-smoothstep(-e1*.6,e1*.6,d));
        d=seg(cq,-ds*.04,ds*.160,hh)-.0015;k1=mix(k1,vec3(.80,.13,.09),1.-smoothstep(-e1*.6,e1*.6,d));k1=mix(k1,vec3(.80,.13,.09),1.-smoothstep(-e1*.6,e1*.6,rr-.0085));
        c=mix(c,k1*mix(vec3(1.),warm*1.15,.5*light(P)),smoothstep(.3,.7,t.a));}
    } else {float t=C.y/(-r.y);P=vec3(C.x+r.x*t,0.,C.z-t);vec3 w=texture(floor_,1.-abs(1.-mod(vec2(P.x*.42+.47,P.z*.44+.03),2.))).rgb;c=pow(w,vec3(1.15))*vec3(.80,.74,.70);
      float fres=pow(clamp(1.-C.y/length(vec3(P.x-C.x,C.y,C.z-P.z)),0.,1.),3.);c+=vec3(.42,.49,.44)*(.05+.40*fres)*(.6+.4*w.r);
      c*=.84+.05*P.x;c*=1.-.30*exp(-P.z*9.);
      /* the place where it stood */
      vec2 q=vec2(P.x,P.z-.52),aq=abs(q)-vec2(.46,.235);float n=fb(q*13.),bd=max(aq.x,aq.y)+(n-.5)*.030+(fb(q*60.)-.5)*.012;float in_=1.-smoothstep(-.006,.012,bd);float rim=exp(-pow((bd+.008)/.014,2.))*smoothstep(.36,.62,fb(q*52.+3.));
      c=mix(c,c*vec3(1.17,1.13,1.08),in_*dust);c=mix(c,vec3(.60,.57,.53)*(.75+.35*n),dust*(in_*(.06+.20*n)+rim*.55));
      c*=mix(vec3(1.),warm*1.80,light(P));
      vec2 u=vec2((P.x+.55)/1.1,(P.z-.12)/.8);if(inb(u)>.5){vec2 dx=vec2(length(vec2(dFdx(P.x),dFdx(P.z))),length(vec2(dFdy(P.x),dFdy(P.z))));vec4 t=textureLod(under_,u,log2(max(1.,min(dx.x,dx.y)*2000.*1.2)));c=mix(c,t.rgb*mix(vec3(.95),warm*1.25,light(P)),t.a*dust);}
      /* under the chair no light comes in */
      vec2 a=P.xz-vec2(cx,0.);float lift=clamp(cy*6.+abs(rot)*1.6,0.,1.);float hx,D1=1e3;vec2 A=vec2(-.45,.70),B=vec2(.15,.735),D=vec2(.47,.40),E=vec2(-.12,.36);
      vec2 pc=a;float sd;{vec2 V[4]=vec2[4](A,B,D,E);sd=dot(pc-V[0],pc-V[0]);float s=1.;for(int i=0,j=3;i<4;j=i,i++){vec2 e=V[j]-V[i],w2=pc-V[i];vec2 b=w2-e*clamp(dot(w2,e)/dot(e,e),0.,1.);sd=min(sd,dot(b,b));bvec3 cc=bvec3(pc.y>=V[i].y,pc.y<V[j].y,e.x*w2.y>e.y*w2.x);if(all(cc)||all(not(cc)))s=-s;}sd=s*sqrt(sd);}
      c*=1.-mix(.86,.5,lift)*(1.-smoothstep(-.05,.05+.05*lift,sd));c*=1.-.36*exp(-max(sd,0.)*7.);}
    /* the chair */
    float cd=C.z-CZ;vec2 w=C.xy+r*cd,q=loc(w),u=cuv(q);float e2=cd/px;
    if(inb(u)>.5){float L=log2(max(1.,1600./CS.x*e2));vec4 t=textureLod(chair_,u,L-.4);float al=smoothstep(.25,.8,t.a);vec3 k1=pow(t.rgb,vec3(.94))*mix(vec3(1.),warm,.55)*.98;c=mix(c,k1,al);}
    /* the strap: round the chair and out of the picture */
    if(strap>0.){float h;float y=q.x<.125?mix(.250,.205,(q.x+.47)/.595):mix(.205,.300,(q.x-.125)/.345);float d,on;vec2 ap=u;float A1=inb(u)*textureLod(chair_,u,2.).a;
      vec2 ed=vec2(.452,.292);{vec2 z=vec2(.30,0.)-ed;}float cr=cos(-rot),sr=sin(-rot);vec2 ew=mat2(cr,sr,-sr,cr)*(ed-vec2(.30,0.))+vec2(.30,0.)+vec2(cx,cy);
      float xr=mix(1.9,-.60,strap);float th=.021,x=0.;
      if(q.x<.452&&A1>.4){d=abs(q.y-y);on=1.;x=q.x;}else{float s=(w.x-ew.x)/2.6;float sag=.10*(1.-smoothstep(.9,1.,strap))*sin(clamp(s,0.,1.)*3.14);d=s>=0.?abs(w.y-(ew.y+s*.62-sag)):1e3;x=w.x-ew.x+.452;}
      if(x>xr){float m=1.-smoothstep(th-e2*.7,th+e2*.7,d);c*=1.-.40*(1.-smoothstep(th,th+.022,d))*(1.-m)*step(.4,A1);float wv=.86+.14*sin(x*1500.)*min(1.,.0012/e2)+.10*sin(d/th*7.);vec3 sc=vec3(.95,.47,.07)*wv;sc=mix(sc,vec3(.16,.13,.12),smoothstep(.60,.66,d/th)*(1.-smoothstep(.78,.84,d/th)));sc*=(q.x<.125&&A1>.4)?.72:1.06;c=mix(c,sc,m);}}
    c=c*c*(3.-2.*c)*.30+c*.70;c*=mix(vec3(1.),vec3(1.04,1.,.93),sun);vec2 z=v-.5;c*=1.-.40*dot(z,z);O=vec4(c,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["wall", "floor", "chair", "clock", "under"], RP = { wall: 1, floor: 1 }, AL = { chair: 1, clock: 1, under: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform1f(U.px, o.canvas.height / (2 * ky));
      ["T", "mins", "cx", "cy", "rot", "strap", "sun", "dust"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function at(t, wd) {
    var hop = function (a, l, h) { var x = (t - a) / l; return x < 0 || x > 1 ? 0 : h * Math.sin(x * Math.PI); };
    var go = t < 7.75 ? 0 : Math.min(3.6, 2.9 * Math.pow(t - 7.75, 1.7)), rot = hop(6.75, .32, -.028) + hop(7.2, .38, -.062) + (t > 7.7 ? -.05 * sm((t - 7.7) / .15) + .022 * Math.sin((t - 7.75) * 21) : 0);
    var z = key(t, wd ? [[0, 3.75], [2.7, 3.55], [3.7, 1.55], [5.3, 1.48], [6.2, 3.65], [8.9, 3.55], [10.0, 1.95], [11.9, 1.88], [13.2, 3.65], [16, 3.45]] : [[0, 3.25], [2.7, 3.05], [3.7, 1.32], [5.3, 1.25], [6.2, 3.2], [8.9, 3.1], [10.0, 1.75], [11.9, 1.68], [13.2, 3.0], [16, 2.8]]);
    return { t: t, T: t, mins: key(t, [[0, 41], [5.4, 42.2], [8.8, 52], [12.2, 58.6], [13.6, 60], [99, 60]]), cx: go + hop(6.75, .32, .012) + hop(7.2, .38, .03), cy: hop(7.2, .38, .012) + (go > 0 ? .012 * Math.abs(Math.sin((t - 7.75) * 12)) : 0), rot: rot,
      strap: key(t, [[5.75, 0], [6.55, 1]]), sun: key(t, [[0, 0], [5.6, .12], [9, .5], [14, 1]]), dust: 1,
      C: [key(t, [[0, .03], [6.2, .03], [8.9, .10], [10.0, .04], [13.2, .17]]), key(t, [[0, .86], [2.7, .86], [3.7, 1.52], [5.3, 1.52], [6.2, .86], [8.9, .92], [10.0, 1.16], [11.9, 1.16], [13.2, 1.0]]), z],
      k: wd ? .36 : .31, ox: wd ? .40 : 0, oy: key(t, wd ? [[0, .12], [2.7, .12], [3.7, -.16], [5.3, -.16], [6.2, .12], [8.9, .16], [10.0, 2.45], [11.9, 2.55], [13.2, .17]] : [[0, .26], [2.7, .26], [3.7, .20], [5.3, .20], [6.2, .26], [8.9, .30], [10.0, 1.72], [11.9, 1.80], [13.2, .22]]) };
  }
  W.SebaDads = { create: create, at: at, end: 15.6 };
})(window);
