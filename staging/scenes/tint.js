/* scenes/tint.js: two in the afternoon in July, a parked car, an egg on the shelf under the back window. It cooks. Then the dark film slides down the glass and the car is just a car again.
   The egg, its shells and the street are real photos. The white turns white from the edges in, the haze and the light are worked out here. Units: the egg photo is 800 wide.
   SebaTint.create({canvas, base}).start() then draw(SebaTint.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F;uniform float px,T,cook,heat,film,sun,steam;uniform sampler2D shelf_,egg_,mask_,street_,fried_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.)*.25+ns(p*4.1+3.)*.14+ns(p*8.3+1.)*.11;}
  /* how high the cooked white stands: soft lumps, little bubbles, a lace at the rim */
  float hw(vec2 q,float d){float b=0.;for(int i=0;i<2;i++){float s=i==0?.10:.19;vec2 g=q*s+float(i)*5.;vec2 c=floor(g);vec2 f=fract(g)-.5;float r=h1(c+3.);b+=(r>.62?1.:0.)*smoothstep(.34*r+.10,.0,length(f-(vec2(h1(c+9.),h1(c+17.))-.5)*.4))*(i==0?1.:.6)*exp(-d/30.);}return fb(q*.020)*5.5+fb(q*.055)*1.5+b*1.3+smoothstep(0.,20.,d)*3.6;}
  void main(){vec2 p=F.xy+vec2(v.x,1.-v.y)*F.zw;float hz=heat*smoothstep(760.,400.,p.y);vec2 w=vec2(fb(vec2(p.x*.018,p.y*.012+T*1.3))-.5,fb(vec2(p.x*.016+40.,p.y*.013+T*1.5))-.5);vec2 q=p+w*vec2(4.,3.)*hz*smoothstep(330.,430.,1000.-p.y);
    /* the street behind the back window */
    vec2 g=p+w*vec2(26.,16.)*heat;vec2 su=vec2(.5+(g.x-400.)/1250.,.52+(g.y-300.)/1700.);if(su.x<0.)su.x=-su.x;if(su.x>1.)su.x=2.-su.x;vec3 st=textureLod(street_,su,1.3).rgb;st*=st;st=st*mix(1.,1.45,sun)+vec3(.10,.085,.055)*sun;
    float ds=length((g-vec2(620.,-60.))*vec2(1.,1.));st+=vec3(1.6,1.35,.95)*sun*(exp(-ds/130.)+.16*exp(-ds/420.));
    /* the thin lines that heat the back window */
    float ln=mod(p.y+((p.x-400.)/900.)*((p.x-400.)/900.)*-26.+8.,46.);float dl=abs(ln-23.);st*=1.-.62*(1.-smoothstep(1.1,1.1+max(px,.8),dl));
    /* the film comes down */
    float fe=mix(-360.,470.,film)+3.*sin(p.x*.012)+((p.x-400.)/900.)*((p.x-400.)/900.)*26.;float on=1.-smoothstep(-px,px,p.y-fe);vec3 tn=st*vec3(.105,.125,.150);tn+=vec3(.010,.013,.018);float wet=0.;if(film<1.){float bub=smoothstep(.62,.80,fb(p*vec2(.035,.028)+3.))*smoothstep(150.,0.,fe-p.y);tn+=bub*vec3(.05,.06,.07);}
    vec3 c=mix(st,tn,on);float ed=p.y-fe;c=mix(c,vec3(.012,.013,.016),(1.-smoothstep(5.,5.+px*1.5,abs(ed+4.)))*step(film,.995));c+=vec3(.8)*exp(-pow((ed-1.5)/1.6,2.))*step(film,.995)*.6;
    float cv=film;/* light left inside */
    vec3 key=mix(vec3(1.62,1.36,.98),vec3(.52,.57,.66),cv)*mix(.75,1.,sun);
    /* the shelf and the sun on it */
    vec2 sh=vec2((q.x+650.)/2100.,q.y/1200.);sh.x=1.-abs(1.-mod(sh.x+2.,2.));if(sh.y>.99)sh.y=1.98-sh.y;vec4 s=texture(shelf_,sh);vec3 sc=s.rgb*s.rgb;
    float pa=(q.x-400.)-(q.y-420.)*.62;float ed1=smoothstep(-470.,-455.+(q.y-420.)*.05,pa)*(1.-smoothstep(560.,572.+(q.y-420.)*.06,pa));float lit=mix(.30,1.,ed1)*(1.-.42*smoothstep(860.,1150.,q.y));lit=mix(lit,.85,cv);
    vec3 base=sc*key*lit*1.25;
    vec2 eu=vec2(q.x/800.,(q.y-355.)/645.);
    if(eu.x>0.&&eu.x<1.&&eu.y>0.&&eu.y<1.){vec4 e=texture(egg_,eu);vec3 k=texture(mask_,eu).rgb;vec3 ec=e.rgb*e.rgb;float d=k.b*85.;float el=mix(lit,mix(.62,1.,lit),.6);
      vec3 egg=ec*key*el*1.35;
      /* cooking: first the rim and around the yolk, then everywhere */
      vec2 pq=vec2(q.x,(q.y-600.)*2.1);float n=fb(pq*.020)*.7+ns(pq*.09)*.3;float ck=smoothstep(0.,.16,cook*1.45-n*.62-.52*smoothstep(0.,55.,d)+.05);
      vec3 al=texture(fried_,eu).rgb;al*=al;float cr=smoothstep(.6,1.,cook)*exp(-d/(3.+4.*ns(pq*.05)));al=mix(al,al*vec3(.62,.36,.14),cr*.6);
      vec3 wh=al*mix(key,vec3(dot(key,vec3(.33))),.35)*el*1.02;wh*=1.-.30*exp(-abs(length((q-vec2(408.,690.))*vec2(1.,1.75))-140.)/9.)*step(690.,q.y);wh=mix(egg*2.2+wh*.25,wh,smoothstep(.2,.9,ck));
      egg=mix(egg,wh,k.r*ck);
      /* the yolk goes a little paler and duller on top */
      float yk=k.g*smoothstep(.35,1.,cook);egg=mix(egg,egg*vec3(1.02,1.02,1.25)*.9+vec3(.10,.07,.035)*key*(.5+.5*ns(pq*.05)),yk*.38);
      /* small bubbles that still pop */
      float bb=0.;vec2 bg=pq*.075;vec2 bc=floor(bg);float ph=fract(T*(.5+h1(bc))+h1(bc+4.));float br=.34*ph*step(.70,h1(bc+8.));float bd=length(fract(bg)-.5);bb=smoothstep(.05,.0,abs(bd-br))*(1.-ph)*step(.03,br);egg+=bb*key*.35*k.r*heat*smoothstep(.12,.3,cook)*smoothstep(26.,6.,d);
      base=mix(base,egg,e.a);float shc=clamp(1.-k.r-k.g,0.,1.);}
    c=mix(c,base,max(s.a,(eu.x>0.&&eu.x<1.&&eu.y>0.&&eu.y<1.)?texture(egg_,eu).a:0.));
    /* steam, only while it cooks */
    float up=(690.-p.y);float sm=fb(vec2(p.x*.011+w.x*2.+sin(p.y*.012+T)*.35,p.y*.0065+T*.55));float col=exp(-pow((p.x-440.-up*.12)/(120.+up*.25),2.))*smoothstep(0.,80.,up)*smoothstep(520.,120.,up);c+=vec3(.55,.52,.47)*pow(smoothstep(.36,.86,sm),1.2)*col*steam*.26;
    c+=vec3(1.,.80,.48)*sun*(1.-cv)*.10*exp(-ds/700.);
    vec2 z=v-.5;c*=1.-.5*dot(z,z);c=c/(1.+c*.26);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);O=vec4(c+(h1(v*913.+T)-.5)*.008,1);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["shelf", "egg", "mask", "street", "fried"], RP = {}, AL = { shelf: 1, egg: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a; g.uniform4f(U.F, s.x - kw * s.ax, s.y - kh * s.ay, kw, kh); g.uniform1f(U.px, kw / o.canvas.width);
      ["T", "cook", "heat", "film", "sun", "steam"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function at(t, wd) {
    var co = key(t, [[0, 0], [2.4, .02], [5.0, .50], [7.8, 1], [99, 1]]), fi = key(t, [[0, 0], [9.0, 0], [11.4, 1], [99, 1]]), he = key(t, [[0, .55], [2.5, .7], [6, 1], [9.2, 1], [11.6, 0], [99, 0]]);
    var K = wd ? { w: [[0, 1560], [2.6, 1500], [5.6, 1120], [8.4, 1000], [9.4, 1460], [12, 1420], [17, 1340]], x: [[0, 400], [99, 400]], y: [[0, 600], [2.6, 600], [5.6, 690], [8.4, 700], [9.4, 560], [17, 580]] }
      : { w: [[0, 860], [2.6, 830], [5.4, 620], [8.4, 540], [9.4, 840], [12, 820], [17, 760]], x: [[0, 410], [2.6, 410], [5.4, 440], [8.4, 440], [9.4, 410], [17, 420]], y: [[0, 560], [2.6, 560], [5.4, 690], [8.4, 705], [9.4, 520], [17, 560]] };
    return { t: t, T: t % 60, cook: co, heat: he, film: fi, sun: 1, steam: key(t, [[0, 0], [3.4, 0], [6, 1], [9, 1], [11.5, .12], [99, .12]]),
      w: key(t, K.w), x: key(t, K.x), y: key(t, K.y), ax: wd ? .70 : .5, ay: wd ? .52 : .40 };
  }
  W.SebaTint = { create: create, at: at, end: 17 };
})(window);
