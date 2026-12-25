/* scenes/drawer.js: the drawer that every kitchen has, seen from above. It sticks, it opens, everything is in there, and one key that nobody knows. Then the kitchen is new, the drawer is oak and empty, it closes softly, and when it opens again the key is back.
   Real photos: every single thing in the drawer, the paper, the oak, the marble, the floor. How it slides, the light and the shadows are worked out here.
   SebaDrawer.create({canvas, base}).start() then draw(SebaDrawer.at(t, wide)). Units: the inside of the drawer is 1 wide and 1.1 deep; the edge of the counter is y 0 and y goes down */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,C,L,K;uniform float T;uniform sampler2D low_,top_,key_,liner_,oak_,marble_,floor_;
  const float DP=1.10;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec2 mi(vec2 u){return 1.-abs(1.-mod(u,2.));}
  float inb(vec2 u){return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
  vec2 ku(vec2 q){q-=K.xy;float s=sin(K.z),c=cos(K.z);q=mat2(c,-s,s,c)*q;return q/vec2(.120,.200)+.5;}
  /* the inside of the drawer; q.x from -.5 to .5, q.y from 0 (the back) to 1.1 (the front) */
  vec3 inside(vec2 q,float nw){vec2 u=vec2(q.x+.5,q.y/DP);vec3 c;
    if(nw<.5){c=lin(texture(liner_,mi(u*vec2(1.25,1.37)+vec2(.04,.1))).rgb)*.95;c=mix(c,c*vec3(.72,.60,.44),.55*smoothstep(.45,.75,fb(q*3.+5.)));/* a ring, a corner that came off */float r=length(q-vec2(.27,.80));c*=1.-.30*smoothstep(.008,.003,abs(r-.075+.004*ns(q*30.)));}
    else{c=lin(texture(oak_,vec2(u.x*.98+.01,u.y*.98+.01)).rgb)*vec3(1.16,1.18,1.14);}
    float md=1.-L.w;
    if(md>.0){vec2 a=u-vec2(0.,L.x),b=u-vec2(.004*sin(L.y*30.),L.y);
      float s=textureLod(low_,a-vec2(.012,.014),3.6).a*inb(a);c*=1.-.62*s;vec4 k=texture(low_,a);c=mix(c,lin(k.rgb)*.95,k.a*inb(a)*step(.02,k.a));
      s=textureLod(top_,b-vec2(.016,.019),4.).a*inb(b);c*=1.-.58*s;k=texture(top_,b);c=mix(c,lin(k.rgb)*1.,k.a*inb(b)*step(.02,k.a));}
    if(K.w>.0){vec2 w=ku(q-vec2(0.,(nw<.5?L.y*DP:L.y)));vec2 w2=ku(q-vec2(.008,.010)-vec2(0.,(nw<.5?L.y*DP:L.y)));c*=1.-.66*textureLod(key_,clamp(w2,0.,1.),2.6).a*inb(w2)*K.w;vec4 k=texture(key_,w);vec3 kc=lin(k.rgb)*1.12;float gl=clamp(1.-abs(clamp(w.y,-1.,2.)+clamp(w.x,-1.,2.)*.35-fract(T*.23)*3.+.6)*6.,0.,1.);kc+=vec3(1.,.86,.5)*.8*k.a*gl*gl;c=mix(c,kc,k.a*inb(w)*step(.02,k.a));}
    return c;}
  vec3 brass(float d,float lx){float n=sqrt(max(0.,1.-d*d));float s=pow(max(0.,dot(normalize(vec3(d,-.35,n)),normalize(vec3(-.45,-.5,.75)))),18.);vec3 b=mix(vec3(.16,.085,.022),vec3(.78,.50,.19),.5-.5*d*.9+.25*n);return b*(.55+.45*n)+vec3(1.,.90,.66)*s*.9;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=C.xy+(y-V.zw)*V.xy;vec3 c;float tr=C.z*DP;
    /* what is new comes in from the left */
    float e=p.x-(C.w*5.2-2.6)+(p.y)*.10;float nw=step(e,0.);
    float fw=fwidth(p.x);
    if(p.y<0.){/* the counter */
      if(nw>.5){c=lin(texture(marble_,mi(p*vec2(.42,.63)+vec2(.52,.80))).rgb)*1.04;}
      else{vec2 pr=mat2(.8,.6,-.6,.8)*p+(vec2(ns(p*120.),ns(p*120.+9.))-.5)*.010;float sp=ns(pr*230.),s2=ns(mat2(.6,.8,-.8,.6)*pr*150.+40.);c=vec3(.36,.335,.215);c=mix(c,vec3(.62,.58,.44),smoothstep(.70,.80,sp));c=mix(c,vec3(.13,.11,.07),smoothstep(.76,.84,s2));c*=.86+.28*fb(p*2.2);float sc=smoothstep(.985,1.,1.-abs(fb(p*vec2(3.,9.)+8.)-.5)*2.);c=mix(c,vec3(.56,.53,.42),sc*.35);float r=length(p-vec2(-.33,-.20));c*=1.-.35*smoothstep(.010,.003,abs(r-.085+.006*ns(p*26.)));}
      float g=nw>.5?exp(-pow((p.y+.012)*150.,2.)):exp(-pow((p.y+.010)*170.,2.));c+=vec3(.5)*g*(nw>.5?.5:.18);c*=1.-.35*smoothstep(-.004,0.,p.y);
      if(nw>.5)c*=1.-.0;else c*=1.-.45*exp(-e*28.)*step(0.,e);
      c*=.90+.22*fb(p*.9+2.);}
    else{/* the floor, far below */
      vec2 f=(p-vec2(0.,.2))*.62;c=lin(textureLod(floor_,mi(vec2(f.x*.62+f.y*.10+.60,f.y*.62-f.x*.10+.06)),1.6).rgb);
      if(nw>.5)c=vec3(dot(c,vec3(.33)))*vec3(1.25,1.10,.92)*.95;else{vec2 q=fract(p*1.55+.3)-.5;vec2 id=floor(p*1.55+.3);float ch=mod(id.x+id.y,2.);c=mix(vec3(.38,.34,.25),vec3(.12,.15,.12),ch)*(.8+.4*fb(p*5.));c*=1.-.35*smoothstep(.485,.5,max(abs(q.x),abs(q.y)));}
      c*=.62*(1.-.80*exp(-p.y*4.2));
      /* the shadow of the open drawer on the floor */
      vec2 s=vec2(max(abs(p.x-.05)-.50,0.),max(p.y-tr-.06,0.));c*=1.-.58*exp(-dot(s,s)*46.)*smoothstep(.0,.12,C.z);
      /* the drawer */
      float ax=abs(p.x);vec3 pn=nw>.5?vec3(.030,.080,.078):vec3(.60,.545,.42);
      if(ax<.545&&p.y<tr+.052){vec2 q=vec2(p.x,p.y-tr+DP);
        if(p.y<tr){if(ax<.5){c=inside(q,nw);float w=(.5-ax),fr=tr-p.y;/* light and the shade of the walls */c*=1.-.62*exp(-(q.x+.5)*20.)-.24*exp(-(.5-q.x)*30.);c*=1.-.34*exp(-fr*34.);c*=1.-.55*exp(-w*150.);}
          else{/* the sides */vec3 w=nw>.5?lin(texture(oak_,vec2(.1+(ax-.5)*2.,q.y*.8)).rgb)*1.35:vec3(.50,.40,.27)*(.75+.45*fb(vec2(p.x*160.,q.y*9.)));c=w*(ax>.541||ax<.504?.55:1.);if(ax>.525){c=mix(vec3(.30,.31,.32),vec3(.62),smoothstep(.531,.534,ax)*smoothstep(.541,.538,ax));if(nw<.5)c*=vec3(.75,.55,.40)*(.5+fb(q*40.));}}
          /* it comes from under the counter */c*=1.-.86*exp(-p.y*11.);c*=1.-.30*exp(-p.y*2.6);}
        }
      /* the front */
      if(ax<.565&&p.y>=tr&&p.y<tr+.052){float h=(p.y-tr)/.052;c=pn*(.80+.35*fb(p*vec2(6.,60.)));if(nw<.5){float ch=smoothstep(.62,.70,fb(p*vec2(26.,90.)+3.));c=mix(c,vec3(.24,.16,.09),ch*.75);}c*=mix(1.15,.72,smoothstep(.0,1.,h));c+=.16*pn*exp(-pow((h-.10)*14.,2.));c*=1.-.5*smoothstep(.93,1.,h);c*=1.-.6*exp(-p.y*20.)*0.;}
      /* the handle */
      if(nw>.5){float yc=tr+.052+.034;vec2 b=vec2(max(ax-.17,0.),p.y-yc);float r=.0125,d=length(b);vec2 sh=vec2(max(abs(p.x-.012)-.17,0.),p.y-yc-.020);c*=1.-.35*exp(-dot(sh,sh)*2200.);for(int i=0;i<2;i++){float px=i==0?-.13:.13;if(abs(p.x-px)<.009&&p.y>tr+.05&&p.y<yc)c=brass((p.x-px)/.009,0.)*.7;}float a=smoothstep(r+fw,r-fw,d);c=mix(c,brass(clamp((p.y-yc)/r,-1.,1.),0.),a);}
      else{vec2 k=p-vec2(0.,tr+.052+.024);float d=length(k*vec2(1.,1.08)),r=.036;vec2 sh=k-vec2(.012,.016);c*=1.-.45*exp(-dot(sh,sh)*700.);vec3 n=vec3(k/r,sqrt(max(0.,1.-dot(k,k)/(r*r))));float df=clamp(dot(n,normalize(vec3(-.4,-.5,.8))),0.,1.);vec3 kb=vec3(.46,.33,.17)*(.25+.8*df)+vec3(1.,.93,.8)*pow(df,40.)*.6;c=mix(c,kb,smoothstep(r+fw,r-fw,d));}
    }
    /* light from a window on the left */
    c*=1.12-.20*smoothstep(-.9,1.1,p.x);c*=mix(vec3(1.05,1.,.90),vec3(1.,1.01,1.02),nw);
    c*=L.z;c=c/(1.+c*.16);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.28);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018;vec2 vq=y-.5;c*=1.-.38*dot(vq,vq);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["low", "top", "key", "liner", "oak", "marble", "floor"], RP = { floor: 2 }, AL = { low: 1, top: 1, key: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h;
      g.uniform4f(U.V, s.wid, s.wid / a, s.vx, s.vy); g.uniform4f(U.C, s.cx, s.cy, s.open, s.now); g.uniform4f(U.L, s.s1, s.s2, s.lum, s.empty); g.uniform4f(U.K, s.kx, s.ky, s.ka, s.kon);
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
  function out(x) { return 1 - Math.pow(1 - x, 3); }
  /* how open it is: it sticks twice, then it comes all at once */
  function open(t) {
    if (t < 2.7) return .012 * ease(lin(t, .5, 1)) * (1 - ease(lin(t, 1.1, 1.5)));
    if (t < 3.0) return mx(0, .15, out(lin(t, 2.7, 3.0)));
    if (t < 3.6) return .15 + .006 * Math.sin((t - 3) * 60) * Math.exp(-(t - 3) * 6);
    if (t < 3.8) return mx(.15, .24, out(lin(t, 3.6, 3.8)));
    if (t < 4.35) return .24 + .006 * Math.sin((t - 3.8) * 60) * Math.exp(-(t - 3.8) * 6);
    if (t < 9.9) return mx(.24, 1, out(lin(t, 4.35, 4.9)));
    if (t < 12.6) return 1 - Math.pow(lin(t, 9.9, 10.45), 1.6);
    if (t < 16.1) return ease(lin(t, 12.6, 14.5));
    if (t < 17.9) return 1 - ease(lin(t, 16.1, 17.6));
    return ease(lin(t, 17.9, 19.6));
  }
  /* the things keep going a little when the drawer stops */
  function slide(t, k) { var x = 0; [[3.0, .5], [3.8, .45], [4.9, 1.2]].forEach(function (h) { if (t > h[0]) x += h[1] * .030 * k * (1 - Math.exp(-(t - h[0]) * 9)); }); var b = lin(t, 9.9, 10.45); return -.055 * k + x * 1.0 - .02 * k * b; }
  function at(t, wd) {
    var o = { t: t, T: t, lum: 1.18 }, nw = t > 11.6;
    o.open = open(t); o.now = ease(lin(t, 10.7, 12.3)); o.empty = nw ? 1 : 0; o.s1 = slide(t, .7); o.s2 = nw ? 0 : slide(t, 1.25);
    o.kon = !nw || t > 17.7 ? 1 : 0; o.kx = nw ? .03 : .045; o.ky = nw ? .60 : .585; o.ka = nw ? .62 : -.75;
    if (nw && t > 17.7) { var s = lin(t, 19.45, 19.6), r = t > 19.3 ? Math.exp(-(t - 19.3) * 5) : 1; o.s2 = -.05 * r; o.ka = .62 + .22 * r; }
    var z = ease(lin(t, 6.6, 8.1)) * (1 - ease(lin(t, 9.2, 10.2))), f = ease(lin(t, 19.4, 22)) * .45;
    z = Math.max(z, f); o.wid = wd ? mx(2.55, 1.15, z) : mx(1.20, .52, z);
    if (wd) { o.cx = mx(0, o.kx, z); o.cy = mx(.62, nw ? .60 : .60, z); o.vx = mx(.66, .66, z); o.vy = .5; }
    else { o.cx = mx(0, o.kx, z); o.cy = mx(.52, .60, z); o.vx = .5; o.vy = mx(.40, .36, z); }
    var j = t > 10.45 ? Math.exp(-(t - 10.45) * 9) * Math.sin((t - 10.45) * 70) * .008 : 0; o.cy += j;
    return o;
  }
  W.SebaDrawer = { create: create, at: at, end: 23 };
})(window);
