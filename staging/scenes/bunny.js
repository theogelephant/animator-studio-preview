/* scenes/bunny.js: a very clean living room, and something under the couch. In the dark one eye opens. A flashlight goes over the balls of dust and finds her: a gray rabbit called Pelusa. Then the floor is clean, nobody is there, and she is up on the couch.
   Real photos: the couch, the rabbit, the wood of the floor. The dust balls are drawn hair by hair; the space under the couch is worked out here.
   SebaBunny.create({canvas, base}).start() then draw(SebaBunny.at(t, wide)). Units: the couch photo is 3600 by 2373; under the couch, the space is 1.15 high */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,V,K,L;uniform float T,low,dirt,on,eye,pel,blk,ear;uniform sampler2D couch_,bunny_,tuft_,floor_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*9.1)*.08;}
  vec4 rab(vec2 u,float lo){if(u.x<=.002||u.y<=.002||u.x>=.998||u.y>=.998)return vec4(0.);
    /* the nose never stops, one ear moves, she breathes */
    vec2 n=(u-vec2(.812,.480))*vec2(1080.,1440.)/1080.;u.y+=exp(-dot(n,n)*190.)*.0045*sin(T*21.)*smoothstep(-.2,.5,sin(T*1.7));
    float e=smoothstep(.17,.02,u.y)*smoothstep(.62,.72,u.x);u.x+=e*ear*.045;u.y+=exp(-pow(length((u-vec2(.45,.62))*vec2(1.,1.3))*3.,2.))*.004*sin(T*2.6);
    return textureLod(bunny_,u,lo);}
  vec3 room(vec2 p){float lo=max(0.,log2(fwidth(p.x))-.3);vec2 q=p;if(q.y<0.)q.y=-q.y;q.y=min(q.y,2368.);if(q.x<0.)q.x=-q.x;if(q.x>3600.)q.x=7200.-q.x;vec3 c=textureLod(couch_,clamp(q/vec2(3600.,2373.),.001,.999),lo).rgb;c=pow(c,vec3(1.06))*vec3(1.01,1.,.985);
    /* nearer to us than the photo goes, the same kind of floor */
    {float yy=max(p.y,2150.)-900.;vec2 g=vec2((p.x-1700.)*1400./yy/980.+.31,4500.*1400./yy/505.);vec2 gx=dFdx(g),gy=dFdy(g);vec3 f=textureGrad(floor_,g,gx,gy).rgb;f=f*vec3(1.02,.98,.95)*mix(1.12,.80,smoothstep(2250.,2900.,p.y));c=mix(c,f,smoothstep(2215.,2300.,p.y+30.*sin(p.x*.011)));}
    if(on>0.){vec2 o=vec2(2170.,1690.),s=vec2(546.,728.);/* she sits on the cushion */
      vec2 r=(p-o-vec2(-30.,-34.))/vec2(270.,46.);c*=1.-.50*exp(-dot(r,r)*1.1)*on;r=(p-o-vec2(40.,-160.))/vec2(330.,260.);c*=1.-.16*exp(-dot(r,r)*1.3)*on;
      for(int i=0;i<3;i++){vec2 ft=i==0?vec2(.555,.965):i==1?vec2(.70,.94):vec2(.24,.825);r=(p-o-(ft-vec2(.45,.965))*s)/vec2(62.,17.);c*=1.-.55*exp(-dot(r,r))*on;}
      vec2 u=(p-o)/s+vec2(.45,.965);vec4 b=rab(u,lo+.98);vec3 k=b.rgb*vec3(1.03,.995,.965)*1.04;k*=mix(1.,.66,smoothstep(.70,.97,u.y));c=mix(c,k,b.a*on);
    }return c;}
  float beam(vec2 d,float z){vec2 q=d-L.xy;float r=length(q);return L.z*(smoothstep(.36,.12,r)*.92+exp(-r*r*9.)*.36+.05*exp(-r*2.))*(1.+.12*sin(r*60.)*smoothstep(.3,.15,r))*2.6/(.7+z*z*.32);}
  float sun(vec3 p){return L.w*(.26+1.5*exp(-max(p.z,0.)*.42));}
  vec4 T4[9];
  vec3 under(vec2 y){
    vec2 s=(y-V.zw)*V.xy;vec3 d=vec3(s.x,-s.y,1.);float cp=cos(K.w),sp=sin(K.w);vec3 r=vec3(d.x,d.y*cp+d.z*sp,d.z*cp-d.y*sp);vec3 o=K.xyz;vec3 c=vec3(0.);float zmax=4.3;vec2 fl=d.xy;
    float tf=r.y<0.?-o.y/r.y:1e5,tc=r.y>0.?(1.15-o.y)/r.y:1e5,tw=(zmax-o.z)/max(r.z,1e-3);
    vec3 warm=vec3(1.,.90,.74),dayc=vec3(1.,.97,.92);
    vec2 fpA=o.xz+r.xz*min(tf,40.);vec2 fuv=vec2(fpA.x*.52+.38,fpA.y*1.01+.1);vec2 gx=dFdx(fuv),gy=dFdy(fuv);
    vec2 wpA=vec2(o.x+r.x*tw,o.y+r.y*tw);
    if(tf<tw&&tf<tc){vec3 p=o+r*tf;vec3 w=textureGrad(floor_,fuv,gx,gy).rgb;w=pow(w,vec3(1.6))*1.5;
      /* the dust lies on the wood like felt; where a finger went it is gone */
      float n=fb(p.xz*3.),n2=ns(p.xz*vec2(90.,60.)),du=dirt*clamp(.42+.62*n,0.,.9);vec3 g=vec3(.40,.385,.37)*(.62+.6*n2*.6+.35*n);w=mix(w,g,du);w+=dirt*step(.985,h1(floor(p.xz*vec2(130.,90.))))*.22;
      /* shadows of what stands there */
      float sh=1.;for(int i=0;i<9;i++){vec4 a=T4[i];vec2 q=(p.xz-a.xy-vec2(0.,.05))/(a.z*vec2(.34,.30));sh*=1.-.72*dirt*exp(-dot(q,q)*1.2);}
      {vec2 q=(p.xz-vec2(-.02,2.42))/vec2(.36,.26);sh*=1.-.8*pel*exp(-dot(q,q)*1.2);}
      float li=beam(fl,p.z-o.z);c=w*warm*li*sh+w*dayc*sun(p)*1.15*sh;
      /* clean wood shines: the light of the room lies on it */
      float cl=1.-dirt;c+=cl*vec3(.95,.97,1.)*L.w*pow(clamp(1.+r.y/length(r),0.,1.),7.)*.30*(.75+.5*w.r)*exp(-max(p.z-2.,0.)*.5);
    }else if(tc<tw){vec3 p=o+r*tc;float n=.5;vec3 k=vec3(.055,.05,.047)*(.7+.5*n*smoothstep(4.,1.,p.z)+.4*fb(p.xz*2.));float fold=smoothstep(.03,.0,abs(fract(p.x*.7+.3)-.5));k*=1.-.4*fold;c=k*warm*beam(fl,p.z-o.z)*1.3+k*sun(p)*.42;}
    else{float yy=wpA.y;vec3 k=mix(vec3(.60,.585,.56),vec3(.66,.655,.64),smoothstep(.50,.515,yy));k*=1.-.45*smoothstep(.02,.0,abs(yy-.50))-.6*smoothstep(.05,0.,yy);k*=1.-.35*dirt*fb(wpA*2.);c=k*warm*beam(fl,zmax-o.z)*.55+k*L.w*.30;}
    /* what stands there, from the back to the front */
    for(int i=0;i<9;i++){
      if(i==4&&(pel>0.||eye>0.)){float z=2.42,t=(z-o.z)/r.z;if(r.z>0.){vec3 p=o+r*t;vec2 u=vec2((p.x+.42)/.81,1.-(p.y+.035)/1.08);float lo=max(0.,log2(fwidth(p.x)/.81*1080.)-.4);vec4 b=rab(u,lo);
          vec3 k=pow(b.rgb,vec3(1.7))*1.25;float li=beam(fl,z-o.z);k*=mix(1.,.45,smoothstep(.72,1.,u.y));vec3 e=k*warm*li;c=mix(c,e,b.a*pel);
          /* an eye in the dark gives the light back */
          vec2 q=(u-vec2(.627,.3505))*vec2(1080.,1440.);float lid=smoothstep(0.,3.,24.*blk-abs(q.y+q.x*.05));float ey=smoothstep(27.,20.,length(q/vec2(.86,1.22)))*lid;vec2 hq=(q-vec2(-5.,-10.));c+=eye*(ey*vec3(.62,.80,.72)*(.75+.5*exp(-dot(hq,hq)/70.))+vec3(.4,.6,.5)*.10*exp(-dot(q,q)/2600.)*blk);}}
      vec4 a=T4[i];float t=(a.y-o.z)/r.z;if(r.z<=0.||t<.15||dirt<=0.)continue;vec3 p=o+r*t;vec2 u=vec2((p.x-a.x)/a.z+.5,1.-(p.y+a.z*.115)/a.z);if(u.x<.01||u.x>.99||u.y<.01||u.y>.99)continue;float fr=step(4.5,a.w);u.x+=.006*sin(T*1.3+float(i)+u.y*5.)*(1.-u.y);float lo=max(0.,log2(fwidth(p.x)/a.z*768.)-.5);vec4 b=textureLod(tuft_,vec2((u.x+mod(a.w,2.))*.5,u.y),lo);
      float bl=smoothstep(.9,.4,t);b.a=min(b.a*1.15,1.)*dirt;vec3 k=pow(b.rgb,vec3(1.5))*1.25;k*=.35+.65*smoothstep(-.02,.22,p.y/a.z);float li=beam(fl,a.y-o.z);c=mix(c,k*warm*li+k*sun(p)*.6,b.a);}
    /* dust in the light */
    for(int i=0;i<3;i++){float fi=float(i);vec2 g=s*(16.+fi*9.)+vec2(T*(.12+.05*fi),-T*.07+fi*3.);vec2 id=floor(g),f=fract(g)-.5;float h=h1(id+fi*7.);vec2 o2=(vec2(h1(id+2.),h1(id+5.))-.5)*.7;c+=warm*step(.80,h)*smoothstep(.075,.0,length(f-o2))*beam(fl,1.6)*.16*dirt;}
    c+=warm*.018*beam(fl,1.3);
    c=c/(1.+c*.32);return pow(max(c,0.),vec3(1./1.75));}
  void main(){
    T4[0]=vec4(-1.15,3.6,.62,0.);T4[1]=vec4(1.05,3.5,.70,1.);T4[2]=vec4(.62,3.0,.55,0.);T4[3]=vec4(-.78,2.75,.66,1.);T4[4]=vec4(.50,2.32,.34,0.);T4[5]=vec4(-.40,2.12,.36,1.);T4[6]=vec4(.98,2.0,.60,0.);T4[7]=vec4(-1.02,1.75,.52,1.);T4[8]=vec4(.20,1.62,.17,0.);
    vec2 y=vec2(v.x,1.-v.y);vec3 c;
    vec2 p=F.xy+y*F.zw;vec3 a=room(p);vec3 b=low>0.?under(y):a;c=mix(a,b,low);
    c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.022;vec2 q=y-.5;c*=1.-.34*dot(q,q);
    O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["couch", "bunny", "tuft", "floor"], RP = { floor: 1 }, AL = { bunny: 1, tuft: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, vw = s.w, vh = vw / a;
      g.uniform4f(U.F, s.x - vw * s.ax, s.y - vh * s.ay, vw, vh); g.uniform4f(U.V, s.fov, s.fov / a, s.vx, s.vy); g.uniform4f(U.K, s.kx, s.ky, s.kz, s.pit); g.uniform4f(U.L, s.lx, s.ly, s.lamp, s.day);
      ["T", "low", "dirt", "on", "eye", "pel", "blk", "ear"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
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
    var o = { t: t, T: t, on: t > 14 ? 1 : 0 }, E = Math.exp, dv = lin(t, 2.9, 5.2), k = dv * dv * (3 - 2 * dv), up = ease(lin(t, 15.6, 18.6)), W0 = wd ? 3500 : 1500;
    /* the living room: slowly closer, then down into the dark under the couch; at the end, up again */
    var W1 = mx(W0, W0 * .94, lin(t, 0, 3.4));
    if (t < 10) { o.w = W1 * E(Math.log(110 / W1) * k); o.x = mx(wd ? 1500 : 1850, 2080, ease(lin(t, 2.9, 4.4))); o.y = mx(wd ? 1420 : 1500, 2098, ease(lin(t, 2.9, 4.6))); o.ax = wd ? mx(.38, .5, k) : .5; o.ay = mx(wd ? .56 : .5, .5, k); }
    else { var e = lin(t, 15.4, 18.8), z = ease(e), We = wd ? 2700 : 1180; o.w = 170 * E(Math.log(We / 170) * z) * (1 - .04 * lin(t, 18.4, 21)); o.x = mx(2080, 2170, z); o.y = mx(2098, 1480, Math.pow(z, .8)); o.ax = wd ? mx(.5, .66, z) : .5; o.ay = mx(.5, wd ? .55 : .42, z); }
    o.low = t < 10 ? sm(lin(t, 4.75, 5.15)) : 1 - sm(lin(t, 15.2, 15.6));
    /* under the couch */
    var go = sm(lin(t, 5, 13)); o.fov = wd ? 1.75 : .74; o.vx = wd ? .64 : .5; o.vy = wd ? .47 : .45; o.kx = mx(-.10, .02, go); o.ky = mx(.40, .46, go); o.kz = mx(-.15, wd ? .55 : .85, go); o.pit = 0;
    if (t > 13.2) { o.kz = mx(.2, .5, lin(t, 13.2, 15.6)); o.pit = 1.15 * ease(lin(t, 14.5, 15.9)); }
    var sw = ease(lin(t, 8.3, 10)), j = .008; o.lx = mx(-.42, .03, sw) + j * Math.sin(t * 2.3); o.ly = mx(-.16, .015, sw) + j * Math.sin(t * 3.1 + 1); if (!wd) o.lx = mx(-.24, .03, sw) + j * Math.sin(t * 2.3);
    var off = t > 12.9; o.lamp = off || t < 7.9 ? 0 : t < 8.02 ? .5 : t < 8.1 ? .05 : 1; o.day = t < 13.3 ? 0 : sm(lin(t, 13.3, 13.7)); if (t < 5.6) o.day = .05 * (1 - lin(t, 5, 5.6));
    o.dirt = t < 13.1 ? 1 : 0; o.pel = t < 13.1 ? 1 : 0;
    var bk = function (c) { return Math.min(1, Math.abs(t - c) / .09); }; o.blk = Math.min(sm(lin(t, 5.9, 6.25)), bk(7.0), bk(7.3)); o.eye = t < 5.9 || t > 13 ? 0 : t < 7.9 ? 1 : .22 * (1 - sw); o.ear = Math.max(0, osc(t, 10.5, 1, 15, 3.2)) + Math.max(0, osc(t, 11.7, .8, 15, 3)) + Math.max(0, osc(t, 18.9, 1, 15, 3));
    return o;
  }
  W.SebaBunny = { create: create, at: at, end: 21 };
})(window);
