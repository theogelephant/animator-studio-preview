/* scenes/fridge.js: one fridge at two in the morning. A note on the door says no to the strawberries. The door opens anyway, twice. The third time the light doesn't come on. Then somebody fixes it, and the strawberries are gone.
   The fridge is a real photo; the strawberries leave one by one; the door is a real door that turns on its hinge.
   SebaFridge.create({canvas, base}).start() then draw(SebaFridge.at(t, wide)) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 O;uniform sampler2D fridge_,berries_,note_,kitchen_;
uniform vec3 C;uniform vec2 k,o;uniform float T,px,lamp,open,ate,night,fog;
const vec3 COLD=vec3(.90,.97,1.06);
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float no(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){return no(q)*.5+no(q*2.1+7.)*.27+no(q*4.3+3.)*.15+no(q*8.7)*.08;}
float bx(vec2 p,vec2 c,vec2 h,float s){vec2 d=abs(p-c)-h;return smoothstep(s,-s,max(d.x,d.y));}
/* the street light through the kitchen window */
float win(vec2 p){vec2 q=p-vec2(-.28,.62);q.x+=q.y*.34;float a=bx(q,vec2(-.25,0.),vec2(.215,.40),.045)+bx(q,vec2(.25,0.),vec2(.215,.40),.045);return a*(.78+.22*no(p*3.+1.));}
vec3 inside(vec2 p){vec2 u=vec2((p.x+1.)*.5,(1.5-p.y)/3.);float ld=max(0.,log2(1000./px*2.*1.));u=vec2(clamp(u.x,.002,.998),1.-abs(1.-max(abs(u.y),.001)));vec3 c=textureLod(fridge_,u,ld).rgb;
  vec2 q=(u*vec2(2000.,3000.)-vec2(620.,1420.))/vec2(780.,420.);if(ate>.5&&q.x>.01&&q.x<.99&&q.y>.01&&q.y<.95){float r=floor(ate-.5);c=mix(c,textureLod(berries_,vec2(q.x,(q.y+r)/3.),ld).rgb,smoothstep(.01,.05,min(q.x,1.-q.x)));}
  c=li(c);if(p.y<-1.44)c=mix(c,vec3(.80,.83,.86)*mix(1.,.35,smoothstep(-1.5,-1.9,p.y))*(1.-.75*bx(vec2(p.x,p.y),vec2(0.,-1.635),vec2(2.,.006),.006)),smoothstep(-1.44,-1.50,p.y));return c;}
void main(){vec2 s=(v*2.-1.)*k+o;vec3 D=vec3(s,-1.);float L=lamp*smoothstep(.02,.5,open);vec3 c;
  vec3 moon=vec3(.25,.33,.50)*.92*night+vec3(1.,.93,.82)*(1.-night)*2.2;
  float t0=(-C.z)/D.z;vec3 P=C+D*t0;px;float tb=t0;
  if(P.x>-1.03&&P.x<1.06){
    vec2 p=P.xy;vec3 a=inside(vec2(clamp(p.x,-1.,1.),p.y));float body=max(smoothstep(1.150,1.158,p.y),max(smoothstep(-.985,-1.,p.x),smoothstep(.985,1.,p.x)));
    float fall=1.-.20*smoothstep(1.1,-1.5,p.y);vec3 in_=a*COLD*(L*.80*fall)+a*moon*.050*(.5+.8*smoothstep(-1.,.7,-p.x))*smoothstep(.0,.5,open);
    vec3 out_=vec3(.80)*(moon*(.085+.12*win(p*vec2(1.,1.)))+L*vec3(.9,.95,1.)*.10*exp(-abs(p.y-1.15)*3.));
    c=mix(in_,out_,body);c*=1.-.6*smoothstep(1.02,1.06,abs(p.x));
    /* cold air rolling out */
    float f=fbm(vec2(p.x*1.6+T*.10,p.y*2.2+T*.42))*fbm(vec2(p.x*3.+4.,p.y*1.4+T*.26));float dn=smoothstep(.35,-1.1,p.y);c=mix(c,vec3(.80,.88,.96)*(.25+.75*L),clamp(f*1.5*dn*fog,0.,.6));
  }else{tb=(-.7-C.z)/D.z;P=C+D*tb;vec2 u=vec2((P.x+4.05)/2.9,.5-(P.y-.05)/3.70);u.x=1.-abs(1.-abs(u.x));vec3 a=li(textureLod(kitchen_,clamp(u,.002,.998),max(0.,log2(560./(px/tb)))).rgb);float d=max(0.,-1.-P.x);
    c=a*(vec3(1.,.94,.86)*.85*mix(1.,1.7,1.-night)+moon*.6)+(a*.8+.012)*COLD*L*1.5*exp(-d*.75)*open;c*=1.-.65*exp(-d*7.);}
  /* the door, on its hinge at the right */
  float an=open*1.92,ca=cos(an),sa=sin(an);vec3 e=vec3(-ca,0.,sa),n=vec3(sa,0.,ca),H=vec3(1.01,0.,.015);vec3 R=C-H;vec3 lo=vec3(dot(R,e),R.y,dot(R,n)),ld=vec3(dot(D,e),D.y,dot(D,n));
  vec3 bmin=vec3(0.,-4.,0.),bmax=vec3(2.03,1.142,.13);vec3 i1=(bmin-lo)/ld,i2=(bmax-lo)/ld,mn=min(i1,i2),mx=max(i1,i2);float ta=max(max(mn.x,mn.y),mn.z),te=min(min(mx.x,mx.y),mx.z);
  if(te>max(ta,0.)&&ta>.02&&ta<tb+.02){vec3 q=lo+ld*ta;vec2 p=vec2(1.01-q.x,q.y);vec3 w=C+D*ta;float ppw=px/ta;vec3 g;
    if(mn.z>=mn.x&&mn.z>=mn.y&&ld.z<0.){ /* the front */
      float ed=min(min(q.x,2.03-q.x),1.142-q.y);float pe=(no(p*160.)-.5)*.022*smoothstep(150.,420.,ppw);float am=.13+.05*fbm(p*.9+3.);g=vec3(.82,.83,.82)*moon*(am+win(p)*.62+pe);
      /* the handle, pressed into the edge */
      vec2 hp=vec2(q.x-1.80,p.y-.10);float hd=max(abs(hp.x)-.050,abs(hp.y)-.40);g*=1.-.62*smoothstep(.012,-.012,hd)*(.55+.45*smoothstep(-.05,.05,hp.x));g+=moon*.10*smoothstep(.012,.0,abs(hd))*step(0.,hp.x)*.5;
      /* the note */
      vec2 np=p-vec2(-.02,-.10);float r=.035;np=mat2(cos(r),sin(r),-sin(r),cos(r))*np;vec2 nu=np/vec2(.94)+.5;nu.y=1.-nu.y;float cu=smoothstep(.55,1.,nu.y);
      float sh=bx(np-vec2(.018,-.030-.03*cu),vec2(0.),vec2(.47,.47),.03+.03*cu);g*=1.-.50*sh;
      if(nu.x>0.&&nu.x<1.&&nu.y>0.&&nu.y<1.){vec3 nt=li(textureLod(note_,vec2((clamp(nu.x,.003,.997)+step(.5,ate))*.5,nu.y),max(0.,log2(1200./.94/ppw))).rgb);g=nt*(moon*(.24+win(p)*.62)+vec3(.02,.015,.01))*(1.+.10*cu);}
      g*=smoothstep(-.004,.05,ed)*.35+.65;g+=vec3(.75,.85,1.)*L*.05*smoothstep(.12,.0,2.03-q.x);
    }else if(mn.x>=mn.y&&mn.x>=mn.z){float z=q.z/.13;g=vec3(.75)*moon*.08+vec3(.8,.87,.95)*L*.42*smoothstep(.55,.0,z);g*=1.-.8*bx(vec2(z,0.),vec2(.10,0.),vec2(.08,1.),.02); /* its edge, with the rubber */
    }else if(ld.z>0.){ /* the inside of it */
      float x=q.x/2.03;float b=0.;for(int i=0;i<3;i++){float y0=.62-float(i)*.86;b+=bx(vec2(q.x,q.y),vec2(1.01,y0),vec2(.84,.16),.02);b-=.55*bx(vec2(q.x,q.y),vec2(1.01,y0+.185),vec2(.82,.03),.03);}float lin=bx(q.xy,vec2(1.01,-1.),vec2(.93,2.07),.02);g=vec3(.80,.84,.88)*(.34+.22*lin+.30*b);g*=COLD*L*(.95-.55*x)*mix(1.,.8,x)+moon*.05;
    }else g=vec3(.5)*moon*.05;
    c=g;}
  /* the light in the air */
  c+=vec3(.62,.78,1.)*L*.030*exp(-length((s-(vec2(0.,0.)-C.xy)/C.z)*vec2(.8,.5))*1.4);
  c*=1.55;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));vec2 g=v-.5;c*=1.-.40*dot(g,g);c+=(h1(gl_FragCoord.xy*.013+fract(T*3.7))-.5)*.016;O=vec4(c,1.);}`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["fridge", "berries", "note", "kitchen"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kx, ky; if (a > 1) { ky = s.k; kx = ky * a; } else { kx = s.k; ky = kx / a; }
      g.uniform3f(U.C, s.C[0], s.C[1], s.C[2]); g.uniform2f(U.k, kx, ky); g.uniform2f(U.o, s.ox * kx, s.oy * ky); g.uniform1f(U.px, o.canvas.height / (2 * ky));
      ["T", "lamp", "open", "ate", "night", "fog"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function at(t, wd) {
    var lamp = 1, a = t; if (t > 10.6) { lamp = t < 11.75 ? 1 : t < 11.83 ? .15 : t < 11.98 ? .8 : t < 12.04 ? .1 : t < 12.3 ? .55 : t < 12.36 ? 0 : t < 12.5 ? .28 * (1 - (t - 12.36) / .14) : 0; if (t > 14.6) lamp = t < 14.66 ? .5 : t < 14.78 ? .06 : 1; }
    return { t: t, T: t, lamp: lamp, ate: t < 6.4 ? 0 : t < 10.3 ? 1 : t < 14.5 ? 2 : 3, fog: key(t, [[14.7, 0], [15.6, 1], [17.6, .62]]), night: 1,
      open: key(t, [[2.6, 0], [3.8, 1], [5.5, 1], [6.3, 0], [7.2, 0], [8.1, 1], [9.5, 1], [10.2, 0], [10.7, 0], [11.6, 1]]),
      C: [key(t, [[0, wd ? .05 : -.04], [2.4, wd ? 0 : .0], [18, 0]]), key(t, [[0, wd ? .1 : .06], [2.6, 0], [4.6, -.08], [5.6, 0], [8.8, -.08], [9.6, 0], [12.4, -.08], [14.2, .02], [18, .0]]), key(t, [[0, 3.25], [2.6, 3.0], [4.7, 1.55], [5.0, 1.52], [5.9, 2.85], [7.1, 2.75], [8.9, 1.42], [9.2, 1.40], [10.0, 2.85], [10.7, 2.8], [12.6, 1.9], [14.4, 2.25], [17.4, 2.9]])],
      k: wd ? .40 : .325, ox: wd ? -.40 : 0, oy: wd ? -.02 : key(t, [[0, -.24], [2.6, -.24], [4.7, -.26], [14.4, -.2], [17, -.16]]) };
  }
  W.SebaFridge = { create: create, at: at, end: 17.6 };
})(window);
