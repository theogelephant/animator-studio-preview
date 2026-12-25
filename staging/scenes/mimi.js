/* scenes/mimi.js: Mimi the cat thinks it is cloudy. A squeegee goes down the glass and it was the window. The pigeon was there the whole time.
   The window with the cat, the hand with the squeegee, the pigeon, the ledge and the beach are real photos. The glass is cut out of the window; the dirt, the water, the light and the movement are worked out here.
   One unit is the width of the window photo, y goes down. SebaMimi.create({canvas, base}).start() then draw(SebaMimi.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F;uniform float px,T,p1,p2,sun,bob,tail;uniform sampler2D room_,view_,hand_,pigeon_,ledge_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*9.)*.08;}
  float lod(float s){return log2(max(1.,s/px));}
  vec4 cut(sampler2D t,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);return textureLod(t,u,l);}
  const float RH=3482./2700.;const float Y0=.090,Y1=.905;
  /* what is outside: the beach, the ledge, the pigeon. b: how blurred */
  vec3 outside(vec2 p,float b){vec2 u=vec2((p.x-F.x-F.z*.5)*.93+F.x+F.z*.5,p.y);u=vec2((u.x+.42)/1.50,(u.y-.03)/1.0);
    vec2 wv=vec2(0.);float sea=smoothstep(.685,.70,u.y);wv.x=sea*(ns(vec2(u.x*60.,u.y*340.-T*1.2))-.5)*.0025;wv.y=sea*(ns(vec2(u.x*40.+T*.5,u.y*260.))-.5)*.002;
    vec3 c=textureLod(view_,clamp(u+wv,.001,.999),max(lod(1700.),b)).rgb;float gl=sea*smoothstep(.80,.96,ns(vec2(u.x*220.,u.y*900.)+vec2(T*.6,-T*1.7)));c+=gl*.22*sun;
    /* ledge */
    float ly=.840;float e=(p.y-ly);if(e>-.01){vec2 l=vec2(1.-abs(1.-mod(p.x*2.6,2.)),clamp(e/.075,0.,1.));vec3 k=textureLod(ledge_,l,max(lod(2600.),b-.5)).rgb*1.12;k*=.86+.25*smoothstep(0.,.01,e);
      vec2 sh=vec2((p.x-.235)/.085,(p.y-ly-.012)/.0085);k*=1.-.5*exp(-dot(sh,sh))*step(p.x,.6);c=mix(c,k,smoothstep(-.0006-b*.0012,.0006+b*.0012,e));}
    /* the pigeon: its head goes forward in little steps */
    vec2 q=(p-vec2(.115,.6705))/vec2(.232,.232*904./1100.);float up=1.-smoothstep(.12,.62,q.y);q.x-=bob*.040*up*smoothstep(.45,.7,q.x);q.y+=abs(bob)*.010*up;
    vec4 g=cut(pigeon_,q,max(lod(1100./.232),b));c=mix(c,g.rgb*(1.02+.10*sun),g.a);return c;}
  void main(){vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;vec2 q=vec2(abs(p.x),p.y);float cat=step(0.,p.x);
    /* Mimi breathes and moves the end of her tail */
    if(p.x>0.){vec2 d=(q-vec2(.725,.985))/vec2(.085,.075);float m=exp(-dot(d,d)*1.6)*smoothstep(.60,.70,q.x);q.y+=tail*.018*m;q.x+=tail*.006*m;d=(q-vec2(.57,.88))/vec2(.10,.11);q.x+=(q.x-.57)*.012*sin(T*1.9)*exp(-dot(d,d)*1.5);}
    vec2 u=vec2(q.x,clamp(q.y,.004,1.285)/RH);float side=smoothstep(.0,.03,-p.y);vec4 r=textureLod(room_,u,lod(2700.));if(p.y<0.)r.rgb=textureLod(room_,vec2(u.x,.012),4.).rgb;
    if(p.y>1.165){float k=smoothstep(1.165,1.185,p.y);r.rgb=mix(r.rgb,textureLod(room_,vec2(u.x,1.262/RH),6.5).rgb,k)*(1.-.45*smoothstep(1.2,1.6,p.y));}float R=step(.45,q.x);
    vec3 c;
    if(r.a<.995){
      float pr=R>.5?p1:p2;if(cat<.5)pr=R>.5?p2:p2;float yb=mix(Y0-.10,Y1+.06,pr);vec2 X=R>.5?vec2(.500,.812):vec2(.092,.383);
      float wob=(ns(vec2(p.x*9.,pr*7.))-.5)*.003;float d=p.y-yb-wob;float done=step(1.,pr);
      float dirty=(1.-done)*smoothstep(-.0012,.0012,d);
      float wet=smoothstep(.0,.02,pr)*(1.-done);
      vec3 cl=outside(p,0.);cl*=mix(.80,1.05,sun);
      /* thin lines the rubber leaves, and they dry */
      float ed=min(p.x-X.x,X.y-p.x);float ln=exp(-pow((ed-.012-.003*ns(vec2(p.y*22.,2.)))/.0016,2.))*(1.-smoothstep(.0,.35,-d))*(1.-done);cl=mix(cl,vec3(.93,.96,.97),ln*.55*step(d,0.));
      /* months of dirt */
      vec2 z=p*vec2(1.,1.);float rain=fb(vec2(z.x*46.+3.*ns(z*5.),z.y*2.6));float spots=smoothstep(.60,.86,ns(z*96.))*.6+smoothstep(.66,.9,ns(z*210.+4.));float big=fb(z*5.+11.);
      float run=smoothstep(.52,.80,ns(vec2(z.x*70.,z.y*1.7+3.)))*smoothstep(.2,.7,ns(vec2(z.x*20.,z.y*5.)));float hz=.55+.34*(big-.5)+.42*(rain-.5)+.12*run;hz+=.16*smoothstep(.13,.0,min(ed,min(p.y-Y0,Y1-p.y)));
      vec3 dt=outside(p+(vec2(ns(z*70.),ns(z*70.+9.))-.5)*.006,lod(1700.)+5.3-1.2*wet);float gd=dot(dt,vec3(.3,.55,.15));dt=mix(vec3(gd),dt,.35)*.80;
      vec3 hc=mix(vec3(.545,.525,.480),vec3(.62,.63,.63),wet*.6)*(.92+.16*big);vec3 dc=mix(dt,hc,clamp(hz,.2,.94));dc=mix(dc,vec3(.40,.355,.285),(1.-wet*.75)*clamp(.34*run+.30*spots*smoothstep(.35,.7,fb(z*9.))+.20*smoothstep(.55,.8,rain),0.,.6));
      /* the arm, on the other side of the wet glass */
      float bw=(X.y-X.x)*1.0;vec2 hu=vec2((p.x-X.x-bw*.0)/bw*1300./1560.+.0385,(p.y-yb)/bw*1300./2500.+.0262);
      if(pr>0.&&pr<1.){vec4 hs=cut(hand_,hu,max(lod(1300./bw),3.6));dc=mix(dc,mix(hs.rgb,hc,.34),hs.a*.92);}
      /* water: drops and runs under the rubber */
      vec2 cg=vec2(p.x*120.,p.y*34.+T*.5+ns(vec2(floor(p.x*120.),1.))*9.);vec2 ci=floor(cg),cf=fract(cg)-.5;float hh=h1(ci);float dr=smoothstep(.34,.18,length(cf*vec2(1.,.55)+vec2(hh-.5,.0)*.5))*step(.80,hh)*(.35+.65*h1(ci+7.));dc+=wet*dr*(.17*smoothstep(-.1,-.35,cf.y)+.05);dc-=wet*dr*.12*smoothstep(.0,.3,cf.y);
      c=mix(cl,dc,dirty);
      if(pr>0.&&pr<1.){float fo=exp(-pow((d-.016)/.0075,2.))*(.55+.65*ns(vec2(p.x*150.,d*300.)));c=mix(c,vec3(.93,.95,.95),clamp(fo,0.,.92)*dirty);
        vec4 hc2=cut(hand_,hu,lod(1300./bw));float nr=1.-smoothstep(.030,.13,d);float k=hc2.a*max(nr,.0);c=mix(c,hc2.rgb*1.06,k);}
      /* the glass itself: a pale reflection of the room */
      c+=vec3(.05,.045,.04)*(1.-dirty)*smoothstep(.2,.9,fract((p.x*1.+p.y*.55)*1.6))*.5;
      c*=1.-.22*exp(-max(min(ed,p.y-Y0),0.)*70.);
    } else c=vec3(.6);
    /* the room: grey first, then the sun comes in */
    vec3 rm=r.rgb;float gy=dot(rm,vec3(.3,.55,.15));vec3 dull=mix(vec3(gy),rm,.62)*vec3(.70,.735,.78);vec3 lit=pow(rm,vec3(1.04))*vec3(1.07,1.045,1.0);rm=mix(dull,lit,sun);
    if(p.y<0.)rm*=1.-.10*smoothstep(0.,.35,-p.y);
    /* sun on the sill */
    float bm=smoothstep(.0,.03,p.y-1.0)*(1.-smoothstep(1.13,1.17,p.y));float sx=p.x+(p.y-1.)*.55;float st=smoothstep(.10,.13,sx)*(1.-smoothstep(.40,.43,sx))+smoothstep(.54,.57,sx)*(1.-smoothstep(.86,.89,sx));rm*=1.+sun*bm*st*vec3(.26,.20,.10);
    c=mix(c,rm,r.a);
    c=mix(c,c*c*(3.-2.*c),.22);vec2 z2=v-.5;c*=1.-.34*dot(z2,z2);O=vec4(c,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["room", "view", "hand", "pigeon", "ledge"], RP = { ledge: 1 }, AL = { room: 1, hand: 1, pigeon: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; g.uniform4f(U.F, s.x - kw / 2, s.y - kh * s.ay, kw, kh); g.uniform1f(U.px, o.canvas.width / kw);
      ["T", "p1", "p2", "sun", "bob", "tail"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function at(t, wd) {
    var st = function (a, l) { var x = (t - a) / l; return x <= 0 ? 0 : x >= 1 ? 1 : x * .55 + sm(x) * .45; };
    var bobs = 0, tb = [10.7, 11.5, 13.3, 14.5, 15.0], i; for (i = 0; i < tb.length; i++) { var x = (t - tb[i]) / .42; if (x > 0 && x < 1) bobs = Math.sin(x * Math.PI); }
    var p1 = st(6.0, 1.75), p2 = st(8.0, 1.75);
    var c = wd ? { w: [[0, 1.44], [2.8, 1.40], [3.9, .98], [5.4, .94], [6.2, 1.40], [10.2, 1.36], [12.6, .98], [16, .93]], x: [[0, .27], [2.8, .28], [3.9, .43], [5.4, .43], [6.2, .28], [10.2, .28], [12.6, .33], [16, .33]], y: [[0, .60], [2.8, .60], [3.9, .82], [5.4, .82], [6.2, .57], [10.2, .60], [12.6, .80], [16, .80]] }
      : { w: [[0, .86], [2.8, .82], [3.9, .56], [5.4, .53], [6.2, .86], [10.2, .83], [12.6, .72], [16, .69]], x: [[0, .47], [2.8, .47], [3.9, .60], [5.4, .60], [6.2, .465], [10.2, .46], [12.6, .435], [16, .44]], y: [[0, .60], [2.8, .60], [3.9, .84], [5.4, .84], [6.2, .57], [10.2, .60], [12.6, .80], [16, .80]] };
    return { t: t, T: t, p1: p1, p2: p2, sun: .5 * sm((t - 6.6) / 1.4) + .5 * sm((t - 8.6) / 1.4), bob: bobs, tail: Math.sin(t * 1.35) * (.5 + .5 * Math.sin(t * .47 + 1)) + (t > 10.6 ? .5 * Math.sin((t - 10.6) * 5) * Math.exp(-(t - 10.6) * .5) : 0),
      w: key(t, c.w), x: key(t, c.x), y: key(t, c.y), ay: wd ? .52 : .36 };
  }
  W.SebaMimi = { create: create, at: at, end: 16.2 };
})(window);
