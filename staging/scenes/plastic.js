/* scenes/plastic.js: grandma's good sofa, still under its clear plastic cover. Nobody sits there. She says yes, the plastic is pulled off, the old flower cloth goes and a green velvet comes on the same wood. At night the lamp goes on and the dog is already on it.
   Real photos: the room with the sofa, the flower cloth, the plastic, the dog. The way the plastic shines and goes, and the change of cloth, are worked out here.
   SebaPlastic.create({canvas, base}).start() then draw(SebaPlastic.at(t, wide)). Units: the width of the photo is 1 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,C,L;uniform float T;uniform sampler2D room_,mask_,old_,film_,dog_;
  const vec2 SZ=vec2(1.,1./1.625);
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec2 mi(vec2 u){return 1.-abs(1.-mod(u,2.));}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  /* which part of the sofa: the flowers do not run straight from the back to the seat */
  vec2 part(vec2 p){float x=p.x;if(x<.107)return vec2(p.x*1.6+.3,p.y+.1);if(x>.893)return vec2(p.x*1.6+.1,p.y+.4);if(p.y>.968)return p+vec2(.31,.17);if(p.y>.872)return vec2(p.x*(1.+(.968-p.y)*.3)+.12,p.y*1.05+.52);return p;}
  vec3 cloth(vec2 p){p.y=1.62-abs(1.62-p.y);vec3 r=lin(texture(room_,p*SZ).rgb);float f=texture(mask_,p*SZ).r;if(f<.01||C.w>=1.)return r;float l=dot(r,vec3(.3,.6,.1)),sh=l/.150;
    vec2 u=part(p)*vec2(2.05,2.56);vec3 o=lin(texture(old_,mi(u)).rgb);o*=1.35;/* thirty years of light and of nobody sitting */o=mix(o,vec3(dot(o,vec3(.33))),.12)*pow(max(sh,0.),.92);
    /* cotton under the cloth, before the new one goes on */
    vec3 b=vec3(.74,.67,.55)*(.86+.22*fb(p*vec2(60.,190.)))*pow(max(sh,0.),.80);
    float e=p.x+(fb(vec2(p.y*9.,1.))-.5)*.05+(p.y-.9)*.22,a=C.w*1.75-.22,b2=a-.42;
    float d1=e-a,d2=e-b2;vec3 c=d1>0.?o:b;
    c*=1.-.60*smoothstep(-.030,0.,d1)*step(d1,0.);c*=1.+.35*smoothstep(.012,0.,abs(d1-.006))*step(0.,d1);
    if(d2<0.){c=r;c*=1.+.25*smoothstep(-.010,0.,d2);}else c*=1.-.55*smoothstep(.030,0.,d2);
    return mix(r,c,f);}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=C.xy+(y-V.zw)*V.xy;vec3 c;float k=C.z;
    /* the plastic: a cover with the shape of the sofa. When it is pulled, the top goes first and it gets narrow */
    float up=k*k*1.75,na=1.-.62*smoothstep(0.,.75,k)*clamp((1.02-p.y-up*.0)*1.6+.25,0.,1.),st=1.+k*.55;
    vec2 q=vec2(.487+(p.x-.487)/na+(fb(vec2(p.y*5.,k*3.))-.5)*.10*k,.995-(.995-p.y-up)/st);
    float cov=k<.99?texture(mask_,q*SZ).g:0.;cov*=smoothstep(.0,.004,.986+(fb(vec2(q.x*7.,3.))-.5)*.05-q.y+.012);cov=smoothstep(.35,.60,cov)*step(q.x,.985)*step(.02,q.x);
    vec2 w=q+vec2(fb(q*3.+k*2.)-.5,fb(q*3.+7.+k*2.)-.5)*.16*k;vec3 f1=texture(film_,mi(w*vec2(1.12,1.0)+.07)).rgb,f2=texture(film_,mi(w.yx*vec2(1.45,1.3)+vec2(.31,.17))).rgb;
    vec2 rf=vec2(f1.r-f2.g,f1.g-f2.b)*.006*cov;
    c=cloth(p+rf);
    if(cov>.0){float g=.5+.5*sin(q.x*7.+q.y*4.-T*.8+fb(q*3.)*5.),g2=.5+.5*sin(q.x*-5.+q.y*9.+T*.6+fb(q*2.+5.)*6.);
      float thin=pow(f1.b,1.7)*(.35+1.3*g)+pow(f2.r,1.6)*(.25+1.1*g2)*.7,big=pow(f1.g,1.5)*(.35+1.0*g2)+pow(f2.g,1.7)*(.2+.9*g)*.8;
      float edge=texture(mask_,q*SZ).g;edge=smoothstep(.35,.5,edge)*smoothstep(.92,.55,edge);
      vec3 pl=c*(.90-.16*big)+vec3(.030,.032,.036);pl+=vec3(1.,1.02,1.06)*(thin*.62+big*.60+edge*.10*(.4+g));c=mix(c,pl,cov);}
    else if(k>0.&&k<.99){float s=texture(mask_,(q+vec2(-.03,-.03))*SZ).g;c*=1.-.22*s;}
    /* the dog: on the left cushion, or on the right one */
    if(L.z>0.){vec2 dq=(p-vec2(.402,.7485))/vec2(.345,.345*.5246);dq.y=1.-(1.-dq.y)*(1.-.006*sin(T*2.1));vec2 sc=(p-vec2(.565,.8935))/vec2(.185,.017);float s=exp(-dot(sc,sc)*1.1);s=max(s,.75*exp(-dot((p-vec2(.450,.8985))/vec2(.045,.008),(p-vec2(.450,.8985))/vec2(.045,.008))));c*=1.-.72*s;
      if(dq.x>0.&&dq.x<1.&&dq.y>0.&&dq.y<1.){vec4 d=texture(dog_,dq);vec3 dc=lin(d.rgb)*.80;float un=smoothstep(.45,.98,dq.y);dc*=mix(vec3(1.),vec3(.62,.66,.52),un*.75);c=mix(c,dc,d.a);}}
    /* evening, and somebody turns on the lamp */
    vec2 lp=p-vec2(.02,.60);float ll=length(lp*vec2(1.,1.12));vec3 nt=c*vec3(.045,.060,.105);vec3 wm=c*vec3(1.30,.80,.42)*(1.45*exp(-ll*ll*2.6)+.26+.22*exp(-ll*1.2));
    float shd=smoothstep(.0545,.0525,abs(p.x-.0)-.030)*smoothstep(.505,.510,p.y)*smoothstep(.587,.583,p.y);
    vec3 ev=nt+wm*L.y;ev+=vec3(1.,.62,.26)*L.y*.10*exp(-ll*ll*9.);c=mix(c,ev,L.x);
    c*=L.w;c=c/(1.+c*.10);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018;vec2 vq=y-.5;c*=1.-.35*dot(vq,vq);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["room", "mask", "old", "film", "dog"], RP = { old: 2, film: 2 }, AL = { dog: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h;
      g.uniform4f(U.V, s.wid, s.wid / a, s.vx, s.vy); g.uniform4f(U.C, s.cx, s.cy, s.lift, s.cloth); g.uniform4f(U.L, s.night, s.lamp, s.dog, s.lum);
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
  function at(t, wd) {
    var o = { t: t, T: t, lum: 1 };
    o.lift = t < 6.9 ? .05 * ease(lin(t, 6.2, 6.9)) : t < 9 ? mx(.05, 1, Math.pow(lin(t, 6.9, 9), 1.5)) : 1;
    o.cloth = lin(t, 9.4, 12.9); o.night = ease(lin(t, 13.6, 14.6)); o.lamp = t < 15.3 ? 0 : t < 15.38 ? .7 : t < 15.46 ? .25 : 1; o.dog = t > 14.7 ? 1 : 0;
    var a = ease(lin(t, 0, 5.8)), b = ease(lin(t, 5.9, 8.4)), c = ease(lin(t, 13.6, 15.2)), d = lin(t, 15.2, 21);
    if (wd) { o.wid = mx(mx(.86, .56, a), 1.0, b); o.cx = mx(mx(.47, .52, a), .5, b); o.cy = mx(mx(.86, .86, a), .875, b); o.wid = mx(o.wid, .84 - .10 * d, c); o.cx = mx(o.cx, .43 + .02 * d, c); o.cy = mx(o.cy, .84, c); o.vx = .5; o.vy = .5; }
    else { o.wid = mx(mx(.60, .40, a), .84, b); o.cx = mx(mx(.33, .30, a), .487, b); o.cy = mx(mx(.87, .87, a), .86, b); o.wid = mx(o.wid, .60 - .06 * d, c); o.cx = mx(o.cx, .50 + .03 * d, c); o.cy = mx(o.cy, .84, c); o.vx = .5; o.vy = .455; }
    return o;
  }
  W.SebaPlastic = { create: create, at: at, end: 20 };
})(window);
