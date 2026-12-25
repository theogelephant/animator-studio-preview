/* scenes/ring.js: one phone. It falls on the sidewalk face down, somebody turns it over, the screen is a spider web, and Mami is calling. Fourteen times.
   The same phone gets a new glass on the bench, and she calls again. The cracks are from a photo of a real broken phone, the sidewalk and Mami are real photos.
   SebaRing.create({canvas, base}).start() then draw(SebaRing.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,C;uniform vec3 pos,rot,ga,gb;uniform float px,T,lit,msg,crk,bench,expo,land;uniform sampler2D crack_,ring_,miss_,pave_;
  const vec3 B=vec3(3.60,7.80,.42);const float R=1.12,E=.17;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
  float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return min(max(q.x,q.y),0.)+length(max(q,0.))-r;}
  float bump(vec3 p){float d=rr(p.xy-vec2(2.02,5.95),vec2(1.12,1.42),.55);vec2 w=vec2(d,abs(p.z+.46)-.10);return min(max(w.x,w.y),0.)+length(max(w,0.))-.05;}
  float sd(vec3 p){vec2 w=vec2(rr(p.xy,B.xy,R)+E,abs(p.z)-B.z+E);return min(min(max(w.x,w.y),0.)+length(max(w,0.))-E,bump(p));}
  vec3 lampN=normalize(vec3(-.42,.62,.75));
  vec3 env(vec3 d){vec3 n=mix(vec3(.016,.022,.042),vec3(.05,.07,.12),smoothstep(.0,1.,d.z))+vec3(1.6,1.05,.55)*smoothstep(.975,.996,dot(d,lampN))+vec3(.20,.12,.05)*smoothstep(.80,1.,dot(d,lampN));
    vec2 q=d.xy/max(d.z,.05);float wx=smoothstep(.62,.52,abs(q.x+.75))*smoothstep(1.05,.9,abs(q.y-.62));float bar=smoothstep(.015,.03,abs(q.x+.75));vec3 b=vec3(.10,.115,.13)+vec3(1.05,1.08,1.12)*wx*(.25+.75*bar);return mix(n,b,bench);}
  float inG(vec2 p,float g){return rr(p,B.xy-g,R-g);}
  /* what the screen shows, and the broken glass over it */
  vec3 screen(vec2 p,vec3 r,float k,float und){vec2 u=vec2(p.x/(2.*(B.x-.14))+.5,.5-p.y/(2.*(B.y-.14)));vec2 cu=vec2(p.x/(2.*(B.x-.05))+.5,.5-p.y/(2.*(B.y-.05)));float c=texture(crack_,cu).r*k;vec2 e=vec2(.0016,.0008);vec2 g=vec2(texture(crack_,cu+vec2(e.x,0.)).r-texture(crack_,cu-vec2(e.x,0.)).r,texture(crack_,cu+vec2(0.,e.y)).r-texture(crack_,cu-vec2(0.,e.y)).r)*k;
    vec2 uu=u+g*vec2(.020,.010);vec3 im=mix(texture(ring_,uu).rgb,texture(miss_,uu).rgb,msg);float a=1.-smoothstep(-.03,.0,inG(p,.14));vec3 s=vec3(.006,.007,.010);s+=im*im*(1.05*lit)*a;
    float f=.045+.95*pow(1.-max(abs(r.z),0.),5.);vec3 rf=normalize(r+vec3(g*1.6,0.));s+=env(rf)*f*(1.+c*5.);
    vec3 amb=mix(vec3(.60,.50,.42),vec3(.85,.90,.95),bench);vec3 rainbow=.95+.14*cos(6.283*(cu.y*7.+cu.x*4.+vec3(0.,.33,.67)));s+=c*amb*rainbow*(.95+.1*bench);s+=c*im*im*lit*1.1;return s;}
  vec3 ground(vec2 p,out float sp){vec3 a=texture(pave_,p/46.+.13).rgb;a*=a;float jt=min(abs(p.y+13.5),abs(p.x-15.));jt=min(jt,abs(p.y-34.));a*=mix(.22,1.,smoothstep(.28,.55,jt));a=mix(vec3(dot(a,vec3(.33))),a,.35)*vec3(.98,1.,1.02);vec3 f2=texture(pave_,p/11.+.4).rgb;a*=.55+1.0*f2.g*f2.g*1.6;float gr=h1(floor(p*17.));a*=.90+.20*gr;a=mix(a,vec3(.05),.65*smoothstep(.93,.97,ns(p*3.1+4.)));a=mix(a,vec3(.42,.40,.37),.5*smoothstep(.94,.98,ns(p*3.7+11.)));a*=.75+.5*ns(p*.35);
    /* the bench: a blue silicone mat with molded lines */
    vec2 q=p;float n=ns(q*9.)*.5+ns(q*31.)*.5;vec3 m=vec3(.030,.150,.27)*(.90+.16*n);vec2 k=abs(vec2(q.x+7.2,q.y-10.6));float ln=min(k.x,k.y);m*=1.-.40*exp(-pow(ln/.10,2.))+.0;m*=1.+.25*exp(-pow((ln-.16)/.06,2.));float tk=step(q.x,-7.2)*step(-8.0-.4*step(mod(floor(q.y),5.),.5),q.x)*smoothstep(.40,.44,abs(fract(q.y)-.5));m*=1.-.35*tk;sp=mix(.0,.05,bench);return mix(a,m,bench);}
  void main(){vec2 uv=v-vec2(V.z,1.-V.w);vec3 fw=vec3(0,0,-1),ri=vec3(1,0,0),up=vec3(0,1,0);mat3 cm=rz(C.w)*rx(C.z);vec3 tg=vec3(C.xy,0.);const float DD=46.;vec3 ro=tg-cm*fw*DD;vec3 rd=normalize(cm*(fw*DD+ri*uv.x*V.x+up*uv.y*V.x*V.y));
    mat3 M=rz(rot.z)*rx(rot.x)*ry(rot.y);vec3 c;
    /* ground */
    float tgz=-ro.z/rd.z;vec3 gp=ro+rd*tgz;float sp;vec3 al=ground(gp.xy,sp);
    vec3 L=mix(lampN,normalize(vec3(-.45,.5,.9)),bench);float hh=pos.z;vec2 sc=gp.xy-pos.xy+L.xy/L.z*max(hh-.0,0.);sc=(rz(-rot.z)*vec3(sc,0.)).xy;float wx=abs(cos(rot.y))*B.x+abs(sin(rot.y))*B.z,wy=abs(cos(rot.x))*B.y+abs(sin(rot.x))*B.z;float so=.22+hh*.42;float dS=rr(sc,vec2(wx,wy),min(R,min(wx,wy)));float sh=1.-smoothstep(-so,so,dS);vec2 cc=(rz(-rot.z)*vec3(gp.xy-pos.xy,0.)).xy;float ct=rr(cc,vec2(wx,wy),min(R,wx))-0.;float ao=1.-.75*exp(-max(ct,0.)/(.35+hh*.6))/(1.+hh*.55);
    float pool=mix(exp(-dot(gp.xy-vec2(-3.,5.),gp.xy-vec2(-3.,5.))/330.),1.,bench);vec3 key=mix(vec3(1.45,1.04,.70)*.80,vec3(1.25,1.24,1.18),bench),am=mix(vec3(.022,.034,.072),vec3(.34,.38,.44),bench);
    c=al*(am*ao+key*pool*(1.-sh*.93)*mix(1.,ao,.4));vec3 gl=mix(vec3(.62,.48,.34),vec3(.30,.26,.25),msg);c+=al*gl*lit*2.6*exp(-max(ct,0.)/2.6)*step(0.,cos(rot.y))*step(hh,1.5);
    /* dust when it lands */
    if(land>0.&&land<1.){float dr=ct-land*5.;c+=vec3(.30,.22,.15)*exp(-dr*dr/(.5+land*6.))*(1.-land)*.35*ns(gp.xy*1.3+land*3.);}
    /* the phone */
    vec3 lo=(ro-pos)*M,ld=rd*M;vec3 bb=B+vec3(.05,.05,.25);vec3 iv=1./(ld+vec3(1e-6));vec3 t0=(-bb-lo)*iv,t1=(bb-lo)*iv,mn=min(t0,t1),mx=max(t0,t1);float ta=max(max(mn.x,mn.y),mn.z),tb=min(min(mx.x,mx.y),mx.z);float e=px*.75;
    if(tb>ta){float t=ta,md=9.,mt=ta;for(int i=0;i<56;i++){float d=sd(lo+ld*t);if(d<md){md=d;mt=t;}if(d<.0015||t>tb)break;t+=d*.92;}
      if(md<e){vec3 p=lo+ld*mt;vec2 h=vec2(.012,0.);vec3 n=normalize(vec3(sd(p+h.xyy)-sd(p-h.xyy),sd(p+h.yxy)-sd(p-h.yxy),sd(p+h.yyx)-sd(p-h.yyx)));vec3 r=reflect(ld,n);vec3 wn=M*n,wr=M*r;float df=max(dot(wn,L),0.);vec3 s;
        vec3 metal=vec3(.42,.43,.45);float fr=.55;s=metal*(am*.9+key*df*.42)+env(wr)*fr;
        /* antenna lines and buttons on the side */
        if(p.z>B.z-.05){float ig=inG(p.xy,.05);vec3 rl=vec3(wr.xy,wr.z);vec3 k=screen(p.xy,rl,crk,1.);s=mix(k,s,smoothstep(-.02,.02,ig));}
        else if(n.z<-.6&&bump(p)>.03){float gr=ns(p.xy*60.);vec3 bc=mix(vec3(.17,.045,.035),vec3(.20,.055,.042),gr);float sf=pow(max(dot(wr,L),0.),18.);s=bc*(am+key*df)*1.25+key*sf*.16+env(wr)*.05+key*.10*smoothstep(-.9,1.,dot(p.xy,vec2(-.10,.10)))*df;float sc1=smoothstep(.985,1.,ns(vec2(p.x*3.+p.y*.7,p.y*.25)*6.));s+=sc1*.05*key;s*=.9+.1*smoothstep(-.02,-.4,rr(p.xy,B.xy-.14,R-.14));float lg=abs(length(p.xy-vec2(0.,.6))-.62)-.045;}
        else if(bump(p)<=.03){vec2 b=p.xy-vec2(2.02,5.95);s=vec3(.12,.035,.028)*(am+key*df)*1.1+env(wr)*.10;if(n.z<-.6){for(int i=0;i<2;i++){float d=length(b-vec2(.42*0.,i==0?.62:-.62))-.50;float ring=smoothstep(.06,.02,abs(d));float ins=1.-smoothstep(-e,e,d);vec3 lens=vec3(.008,.010,.016)+env(normalize(wr+vec3((b-vec2(0.,i==0?.62:-.62))*1.6,0.)))*.35;float iris=length(b-vec2(0.,i==0?.62:-.62));lens+=vec3(.05,.03,.12)*smoothstep(.30,.16,iris)*(.6+df);s=mix(s,lens,ins);s=mix(s,vec3(.5)*(am+key*df),ring*.8);}}}
        c=mix(c,s,1.-smoothstep(e*.25,e,md));}}
    /* the glass that comes off (ga) and the new one that goes on (gb): x = how high over the phone, y = how far away, z = visible */
    for(int i=0;i<2;i++){vec3 gg=i==0?ga:gb;if(gg.z<.01)continue;vec3 go=vec3(0.,gg.y,0.);float tl=i==0?gg.x*.045:-gg.x*.045;mat3 tm=rx(tl);vec3 qo=(lo-go-vec3(0.,0.,B.z+.02+gg.x))*tm,qd=ld*tm;float t=-qo.z/qd.z;vec2 p=(qo+qd*t).xy;float d=inG(p,.05);if(d<e){float m=1.-smoothstep(-e,e,d);vec3 wr=M*(tm*reflect(qd,vec3(0,0,1)));float k=i==0?1.:0.;vec2 cu=p*vec2(1.,-1.)/(2.*(B.xy-.05))+.5;float cr=texture(crack_,cu).r*k;vec3 g=c*mix(vec3(.80,.86,.86),vec3(.90,.95,.95),1.-k);float ff=.06+.9*pow(1.-abs(qd.z),5.);g+=env(wr)*ff*1.8;g+=vec3(.05,.065,.07)*(am+.3);g+=cr*vec3(.85,.9,.95)*.7;g+=vec3(.55,.75,.75)*smoothstep(-.10,-.0,d)*.55;c=mix(c,g,m*gg.z);}}
    c*=expo;vec2 z=v-.5;c*=1.-.55*dot(z,z);c=max(c-.004,0.);c=c*1.12/(1.+c*.32);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.35);O=vec4(c+(h1(v*913.+T)-.5)*.008,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["crack", "ring", "miss", "pave"], RP = { pave: 1 }, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      g.uniform4f(U.V, s.w, h / w, s.ax, s.ay); g.uniform4f(U.C, s.x, s.y, s.tilt, s.roll); g.uniform1f(U.px, s.w / o.canvas.width);
      g.uniform3f(U.pos, s.pos[0], s.pos[1], s.pos[2]); g.uniform3f(U.rot, s.rot[0], s.rot[1], s.rot[2]); g.uniform3f(U.ga, s.ga[0], s.ga[1], s.ga[2]); g.uniform3f(U.gb, s.gb[0], s.gb[1], s.gb[2]);
      ["T", "lit", "msg", "crk", "bench", "expo", "land"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function at(t, wd) {
    var PI = Math.PI, l = t - .62, f = lin(t, 0, .62), zc = .57 + 26 * (1 - f * f), b = l > 0 ? Math.abs(Math.sin(Math.min(l, .62) * 5.06)) * 1.5 * Math.exp(-l * 4.2) : 0, F = sm((t - 3.0) / 1.15);
    var z = (l < 0 ? zc : .57 + b) + Math.sin(PI * F) * 6.4 - .15 * F, buzz = (t > 5.5 && t < 8.3) || t > 14.1 ? (Math.sin(t * 5.2) > -.25 ? 1 : 0) : 0, j = buzz * (t > 14.1 ? .5 : 1);
    var rx1 = l < 0 ? (1 - f) * 2.5 : osc(t, .62, .16, 10.2, 4.5), ry1 = PI + (l < 0 ? (1 - f) * .9 : osc(t, .66, .10, 13, 5)) + PI * F, rz1 = -.09 + (l < 0 ? (1 - f) * -.9 : 0) + .05 * F - .04 * sm((t - 10.4) / .3) * 1;
    var on1 = sm((t - 5.4) / .25) * (1 - sm((t - 8.35) / .2)), on2 = sm((t - 8.75) / .25) * (1 - sm((t - 10.15) / .25)), on3 = sm((t - 13.95) / .45), msg = t > 8.55 && t < 12 ? 1 : 0;
    var g1 = lin(t, 10.95, 12.2), g2 = lin(t, 12.0, 13.35), e1 = g1 * g1 * (3 - 2 * g1), e2 = 1 - ease(g2), dip = Math.min(1, 1 - sm((t - 10.15) / .3) + sm((t - 10.5) / .35));
    var w = wd ? key(t, [[0, 44], [2.8, 41], [4.3, 38], [5.6, 34], [8.2, 27], [8.6, 27], [10.2, 25], [10.5, 38], [13.4, 36], [17, 33]]) : key(t, [[0, 16.5], [2.8, 15], [4.3, 13.6], [5.8, 12.6], [8.3, 10.2], [8.6, 10.2], [10.2, 9.4], [10.5, 14.6], [13.4, 13.6], [17, 12.4]]);
    var y = wd ? key(t, [[0, 0], [5.6, .5], [8.2, 2.4], [10.2, .6], [10.5, 0], [17, .4]]) : key(t, [[0, -1.2], [2.8, -1.2], [5.6, 0], [8.3, 2.2], [8.7, .6], [10.2, .6], [10.5, -.6], [17, -.2]]);
    return { t: t, T: t % 50, w: w, ax: wd ? .69 : .5, ay: wd ? .5 : .40, x: 0, y: y, tilt: key(t, [[0, .30], [2.8, .26], [4.2, .20], [8, .10], [10.2, .06], [10.5, .34], [13.6, .26], [17, .12]]), roll: key(t, [[0, .10], [4, .02], [10.2, -.03], [10.5, .08], [17, 0]]),
      pos: [j * .035 * Math.sin(t * 190), j * .02 * Math.sin(t * 170 + 1), z], rot: [rx1, ry1, rz1 + j * .0022 * Math.sin(t * 181)],
      lit: Math.max(on1, on2, on3), msg: msg, crk: g1 > 0 ? 0 : 1, bench: t > 10.5 ? 1 : 0, expo: dip, land: l > 0 && l < .9 ? l / .9 : 0,
      ga: g1 > 0 && g1 < 1 ? [e1 * 5.5, 34 * g1 * g1 * g1, 1] : [0, 0, 0], gb: g2 > 0 && g2 < 1 ? [e2 * 5, -30 * e2 * e2, 1] : [0, 0, 0] };
  }
  W.SebaRing = { create: create, at: at, end: 17.2 };
})(window);
