/* scenes/storm.js: a window, a palm tree and a hurricane that was going to turn. It did not turn. The shutters close, somebody brings the dominoes, and in the morning there is a chair in the palm tree that nobody knows.
   The palm, the chair and the dominoes are photos. The palm bends because every leaf is turned toward the wind around the crown. The sky, the rain on the glass, the window and the accordion shutters are worked out here.
   SebaStorm.create({canvas, base}).start() then draw(SebaStorm.at(t, wide)). Units: the palm photo is 1200 x 800, y down */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,W,K,L;uniform sampler2D crown_,trunk_,chair_,domino_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  mat2 rt(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  float bx(vec2 p,vec2 c,vec2 b){vec2 q=abs(p-c)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
  vec4 ta(sampler2D s,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(s,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-2.)/252.,0.,1.));}
  /* the window: x 96..964, y TOP..760 */
  uniform float R;
  vec3 sky(vec2 p){vec2 q=p/900.;float y=(p.y+500.)/1300.;vec3 a=mix(vec3(.10,.29,.68),vec3(.42,.66,.90),smoothstep(0.,1.,y));float c=fb(q*vec2(1.5,2.6)+vec2(T*.012,3.));float d=fb(q*vec2(3.,5.)+vec2(T*.02,9.));float m=smoothstep(.50,.78,c*.7+d*.35);a=mix(a,vec3(.94,.95,.97)*(.80+.25*d),m*.85);
    vec2 z=q*vec2(1.3,2.2)+vec2(-T*.22,0.);float e=fb(z+.8*fb(z*1.7+vec2(-T*.05,2.)));vec3 b=mix(vec3(.075,.095,.10),vec3(.31,.35,.34),smoothstep(.25,.75,e));b*=.80+.5*y;b+=L.y*vec3(.9,.95,1.)*(.4+.8*e);return mix(a,b,W.z);}
  vec4 palm(vec2 p,float l,out float dep){float w=W.x;vec2 q=p;float g=sin(T*2.1)*.5+sin(T*3.7+1.)*.3;float h=clamp((800.-p.y)/800.,0.,1.6);q.x-=(w*(120.+26.*g)+4.*sin(T*.9)*(1.-w))*h*h;q.y-=w*26.*h*h;
    vec2 k=vec2(540.,402.);vec2 d=q-k;float r=length(d);float th=atan(d.y,d.x);
    /* every leaf turns toward the wind */float tw=w*smoothstep(10.,210.,r);float th0=-.12;float a=th-th0;a=atan(sin(a),cos(a));float f=1.-(.60+.05*g)*tw;float sr=a/f;sr+=w*(.045*sin(T*13.+r*.010+a*5.)+.022*sin(T*23.+r*.018+a*9.))*smoothstep(60.,320.,r)+(1.-w)*.012*sin(T*1.3+a*2.)*r/300.;
    vec4 c=vec4(0.);if(abs(sr)<3.1416){float rr=r*(1.+w*(.12*abs(sr)/3.14));vec2 s=k+rr*vec2(cos(sr+th0),sin(sr+th0));c=ta(crown_,s/vec2(1200.,800.),l);}
    vec4 tr=ta(trunk_,(q-vec2(460.,400.))/vec2(180.,400.),l);tr.a*=smoothstep(404.,424.,q.y);dep=tr.a;c=vec4(mix(c.rgb,tr.rgb,tr.a),max(c.a,tr.a));return c;}
  vec4 chr(vec2 p,float l){vec2 q=rt(K.z)*(p-K.xy);return ta(chair_,q/vec2(K.w>1.5?178.:215.,K.w>1.5?250.:302.)+.5,l+.5);}
  vec3 outside(vec2 p,float l){vec3 c=sky(p);float dep;vec4 t=palm(p,l,dep);vec3 k=t.rgb*mix(vec3(1.5,1.55,1.25),vec3(.62,.72,.70),W.z);k+=L.y*t.rgb*1.5;
    if(K.w>1.5){/* stuck in the palm: the leaves in front stay in front */vec4 h=chr(p,l);c=mix(c,k,t.a);float fr=smoothstep(.50,.58,ns(p*.03+4.)*.55+smoothstep(255.,330.,p.y+(p.x-600.)*.25)*.75);c=mix(c,h.rgb*1.12*(.62+.38*smoothstep(330.,200.,p.y)),h.a*(1.-t.a*fr));}
    else{c=mix(c,k,t.a);if(K.w>.5){vec3 h=vec3(0.);float ha=0.;for(int i=0;i<5;i++){vec4 z=chr(p+vec2(float(i-2)*2.6,float(i-2)*.8),l+.5);h+=z.rgb*z.a;ha+=z.a;}c=mix(c,h/max(ha,.01)*.80,ha/5.);}}
    /* rain in the air */if(W.y>.01){float s=0.;for(int i=0;i<3;i++){float f=float(i);vec2 q=rt(-1.05-.05*f)*p/vec2(5.+3.*f,190.+90.*f);q.y+=T*(7.+2.*f);q.x+=f*31.;vec2 id=floor(vec2(q.x,q.y+h1(vec2(floor(q.x),f))*9.));float z=h1(id+f*7.);s+=step(.80,z)*smoothstep(.5,.1,abs(fract(q.x)-.5))*(.35+.65*h1(id+3.));}c+=vec3(.30,.34,.35)*s*.20*W.y;c=mix(c,vec3(.20,.24,.245),W.y*.24);}
    return c;}
  /* accordion shutters, seen from inside: they come from both sides and meet in the middle */
  vec4 shut(vec2 p,float px){float s=W.w;if(s<=.0)return vec4(0.);float hw=434.;float x=min(p.x-96.,964.-p.x);float ed=hw*mix(.085,1.001,s);if(x>ed)return vec4(0.);float n=x/ed*11.;float f=fract(n),id=floor(n);float open=sqrt(max(0.,1.-s*s*.86));float tri=abs(f-.5)*2.;float sl=(f<.5?1.:-1.);float side=p.x<530.?1.:-1.;
    vec3 al=vec3(.50,.50,.47);float amb=mix(1.,.12,smoothstep(.2,1.,s));vec3 ol=mix(vec3(1.,.95,.86),vec3(.40,.46,.48),W.z);vec3 c=al*ol*(.62+.30*sl*side*open)*amb*(.55+.55*tri);/* ribs pressed in the metal */c*=.90+.18*smoothstep(.10,.04,abs(abs(f-.5)-.22));c*=.93+.10*ns(vec2(p.x*.4,p.y*.02));
    /* daylight gets in through the joints */float sd=min(f,1.-f)*ed/11.;vec3 o=mix(vec3(1.,.93,.78)*1.5,vec3(.30,.36,.38)*.8,W.z)+L.y*vec3(1.6,1.8,2.);float hole=smoothstep(.36,.30,abs(fract(p.y/46.+id*.37)-.5));c+=o*smoothstep(2.6,.4,sd)*hole*.9*smoothstep(.5,1.,s);c+=o*.10*exp(-sd*.16)*smoothstep(.6,1.,s);
    float mid=ed-x;c+=o*.9*smoothstep(3.5,.6,mid)*smoothstep(.985,1.,s);if(mid<14.&&s<.995)c=al*(.10+.5*amb*smoothstep(0.,10.,mid));/* the lock */if(s>.9){float lk=bx(vec2(abs(p.x-530.),p.y),vec2(12.,330.),vec2(9.,26.));c=mix(c,vec3(.035),smoothstep(px,-px,lk));}
    return vec4(c,smoothstep(0.,px*1.5,ed-x));}
  void main(){vec2 s=vec2((v.x-.5)*A,.5-v.y);vec3 c;
    if(C.w>.5){/* candle and dominoes */vec2 p=C.xy+s*C.z;float px=C.z/1000.;vec2 u=p/vec2(900.,641.);vec2 m=1.-abs(1.-mod(u+2.,2.));c=lin(textureLod(domino_,m,max(0.,log2(px*2.1))).rgb);c=mix(vec3(dot(c,vec3(.33))),c,.80);float fl=.86+.10*sin(T*7.3)+.06*sin(T*17.1+1.)+.05*sin(T*29.);vec2 q=(p-vec2(470.+9.*sin(T*3.),250.))/vec2(470.,400.);float li=exp(-dot(q,q)*1.15);c*=vec3(1.75,1.10,.52)*li*fl*1.55;c*=smoothstep(-.12,.16,u.y)*smoothstep(1.18,.86,u.y)*smoothstep(-.08,.08,u.x)*smoothstep(1.35,.97,u.x);
      /* lightning comes in through the shutters in thin lines */float ln=smoothstep(.10,.03,abs(fract((p.x+p.y*.35)/96.)-.5));c+=lin(textureLod(domino_,m,2.).rgb)*vec3(.55,.7,1.)*L.y*(.10+.9*ln)*.8*smoothstep(-.10,.14,u.y)*smoothstep(1.05,.85,u.y);}
    else{vec2 p=C.xy+s*C.z;float px=C.z/1000.;float l=max(0.,log2(px*2.5*.9));vec2 wc=vec2(530.,(760.+R)*.5),wb=vec2(434.,(760.-R)*.5);float d=bx(p,wc,wb);
      float day=mix(1.,.34,W.z);day*=1.-.93*W.w;day+=L.y*.8*(1.-W.w*.9);vec3 lc=mix(vec3(1.,.96,.88),vec3(.72,.86,.92),W.z);
      if(d<0.){/* water on the glass bends the view */vec2 off=vec2(0.);float dr=0.;if(L.z>.01){for(int i=0;i<2;i++){float f=float(i);vec2 g=p/(34.+30.*f);g.y-=T*(.12+.5*f)*(.3+h1(vec2(floor(g.x),f)));g.x+=T*.10*f;vec2 id=floor(g);vec2 o=fract(g)-.5-.5*(vec2(h1(id+f),h1(id+5.+f))-.5);float r=.10+.24*h1(id+11.+f);float on=step(1.-.62*L.z,h1(id+17.));float e=length(o*vec2(1.,.8));float k=smoothstep(r,r*.6,e)*on;off+=-o*k*(60.+40.*f);dr+=k*smoothstep(.0,r,length(o+vec2(.04,.05)))*.5;}
            /* water running down */float rv=fb(vec2(p.x*.045,p.y*.006-T*1.1))-.5;off.x+=rv*13.*L.z;off.y+=rv*8.*L.z;}
        c=outside(p+off,l+min(1.5,length(off)*.05));c+=dr*.035*vec3(.8,1.,1.)*day;
        /* the glass shines a little */c+=vec3(.8,.9,1.)*.030*smoothstep(.35,.65,ns(vec2((p.x+p.y*.8)*.0035,1.)))*day;
        vec4 h=shut(p,px);c=mix(c,h.rgb,h.a);c*=1.-.45*smoothstep(-34.,0.,d);}
      else{/* the wall, the frame and the sill */vec3 wall=vec3(.50,.155,.105);float n1=ns(p*.10)+.5*ns(p*.23),n2=ns((p+vec2(3.,4.))*.10)+.5*ns((p+vec2(3.,4.))*.23);wall*=1.+(n2-n1)*.22;float fall=exp(-max(d-50.,0.)*.0016);wall*=(.10+.62*day*fall)*lc;
        c=wall;float fr=52.;vec2 cs=vec2(530.,800.);float sill=bx(p,cs,vec2(520.,20.));float ap=bx(p,vec2(530.,848.),vec2(486.,28.));
        c*=1.-.60*smoothstep(40.,0.,d-fr)*step(p.y,800.);c*=1.-.55*smoothstep(70.,0.,max(0.,bx(p,vec2(536.,850.),vec2(505.,34.))));
        vec3 wh=vec3(.80,.77,.70);if(d<fr&&p.y<782.){float z=d/fr;vec2 e=(p-wc)/1.;bool ho=abs(e.y)-wb.y>abs(e.x)-wb.x;float dir=ho?(e.y<0.?-.18:.22):(e.x<0.?.05:.12);float bev=smoothstep(0.,.10,z)*smoothstep(.34,.24,z)+smoothstep(.40,.50,z)*smoothstep(1.,.92,z);c=wh*lc*day*(.42+.22*bev+dir*(1.-bev)*1.6);c*=1.-.5*smoothstep(.05,.0,abs(z-.37));c+=wh*.012;}
        if(ap<0.){c=wh*lc*day*(.30+.05*sin(p.y*.35))+wh*.010;c*=1.-.6*smoothstep(836.,820.,p.y);}
        if(sill<0.){float ty=(p.y-780.)/40.;float top=smoothstep(.62,.55,ty);c=mix(wh*lc*day*.34,wh*lc*day*(.95-.25*abs(p.x-530.)/520.),top)+wh*.012;c+=lc*day*.25*top*smoothstep(.52,.60,ty);if(W.w<.9){c*=mix(1.,.72+.28*smoothstep(-.2,.2,sin((p.x-530.)*.02+1.)),top*.4);}}
      }
      c+=vec3(.9,.95,1.)*L.w*0.;}
    c*=L.x;c=c*(1.+c*.12)/(1.+c*.32)*1.10;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.014;vec2 y=v-.5;c*=1.-.40*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["crown", "trunk", "chair", "domino"], RP = {}, AL = { crown: 1, trunk: 1, chair: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform1f(U.A, a); g.uniform4f(U.C, s.x, s.y, s.z, s.dom); g.uniform4f(U.W, s.wind, s.rain, s.storm, s.shut); g.uniform4f(U.K, s.cx, s.cy, s.ca, s.con); g.uniform4f(U.L, s.lum, s.bolt, s.wet, s.wd); g.uniform1f(U.T, s.t); g.uniform1f(U.R, s.top); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  function pop(t, a) { return t < a ? 0 : Math.exp(-(t - a) * 9) + .7 * (t > a + .16 ? Math.exp(-(t - a - .16) * 6) : 0); }
  function at(t, wd) {
    var o = { t: t, dom: 0, wind: 0, rain: 0, storm: 0, shut: 0, wet: 0, bolt: 0, cx: 0, cy: 0, ca: 0, con: 0, wd: wd ? 1 : 0, lum: ease(lin(t, 0, .8)), top: wd ? -330 : -500 }, z = wd ? 1330 : 2100;
    o.x = wd ? 80 : 530; o.y = wd ? 262 : 450; o.z = z * (1 - .045 * ease(lin(t, 0, 12)));
    if (t < 12.7) { /* it did not turn */
      o.storm = ease(lin(t, 3.9, 6.3)); o.wind = .92 * ease(lin(t, 4.5, 7.2)); o.rain = ease(lin(t, 5.6, 7.4)); o.wet = ease(lin(t, 5.9, 8.2)); o.shut = ease(lin(t, 9.3, 12.0)); o.bolt = pop(t, 6.9) * .5 + pop(t, 8.9) * .6 + pop(t, 12.05) * .9;
      var k = lin(t, 7.2, 8.7); if (k > 0 && k < 1) { o.con = 1; o.cx = mx(-60, 1130, k); o.cy = 60 - 380 * k + 560 * k * k; o.ca = .9 - k * 4.6; }
      o.x += Math.sin(t * 31) * 1.2 * o.wind; if (t > 12.5) o.lum = 1 - lin(t, 12.5, 12.7); return o;
    }
    if (t < 17.3) { /* somebody brought dominoes */
      o.dom = 1; var q = lin(t, 12.7, 17.3); o.x = wd ? mx(330, 300, q) : mx(470, 455, q); o.y = wd ? 330 : mx(400, 392, q); o.z = (wd ? 720 : 1080) * (1 - .10 * q); o.lum = ease(lin(t, 12.7, 13.3)) * (1 - ease(lin(t, 16.9, 17.3))); o.bolt = pop(t, 15.2) * .8; return o;
    }
    /* that is not our chair */
    o.z = z * .97; o.lum = ease(lin(t, 17.3, 17.9)); o.shut = 1 - ease(lin(t, 18.0, 20.3)); o.con = 2; o.cx = 628; o.cy = 196; o.ca = -.30 + .02 * Math.sin(t * 1.1); var f = ease(lin(t, 20.4, 23.2)); o.z *= 1 - (wd ? .10 : .13) * f; o.y -= (wd ? 10 : 26) * f; return o;
  }
  G.SebaStorm = { create: create, at: at, end: 24 };
})(window);
