/* scenes/weld.js: a white iron gate, one curl came loose. Don't look. The dark glass comes down, the arc, the bead. Then somebody tries to break it.
   The ironwork and the garden are real photos; the light on the iron, the arc, the sparks and the bead are worked out here.
   SebaWeld.create({canvas, base}).start() then draw(SebaWeld.at(t, wide)). Units: the photo at 1600 wide; the weld is at 427, 835 */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,BD;uniform float A,T,pa,ev,vis,arc,yy,lod,sm;uniform sampler2D gate_,piece_,garden_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*9.1+5.)*.08;}
  vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,-s*p.x+c*p.y);}
  vec4 tx(sampler2D s,vec2 l){vec2 u=l/vec2(432.,1078.);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.,.5,.5,0.);vec4 c=textureLod(s,u,max(0.,lod));c.a=smoothstep(.02,.98,c.a);return c;}
  const vec2 WD=vec2(427.,835.);
  /* white paint, rust where water sits, light from the sky, and the arc */
  vec3 iron(vec2 p,vec2 n2,float lum,float ru){
    vec3 n=normalize(vec3(n2,sqrt(max(.04,1.-dot(n2,n2)))));float g=fb(p*.055),g2=fb(p*.23+9.);
    float r=smoothstep(.50,.60,g*.55+g2*.25+ru*.36);vec3 al=vec3(.90,.895,.87)*(.62+.40*lum)*(.90+.14*g2);
    al=mix(al,vec3(.40,.185,.085)*(.45+1.1*fb(p*.42)),r);al=mix(al,al*vec3(.80,.66,.52),smoothstep(.36,.52,g*.55+g2*.2+ru*.34)*.65);
    n=normalize(n+vec3((g2-.5)*.35*r,(fb(p*.3+4.)-.5)*.45*r,0.));
    vec3 day=vec3(.58,.62,.58)*(.72-.30*n.y)+vec3(.62,.58,.48)*max(0.,dot(n,normalize(vec3(-.62,-.55,.56))))*1.25;
    vec3 eve=vec3(.30,.27,.33)*(.75-.25*n.y)+vec3(1.0,.56,.26)*max(0.,dot(n,normalize(vec3(.85,-.25,.40))))*1.2;
    vec3 c=al*mix(day,eve,ev);c+=vec3(1.)*pow(max(0.,dot(n,normalize(vec3(-.30,-.42,.85)))),40.)*.20*(1.-r)*(1.-.6*ev);
    if(arc>0.){vec3 L=vec3(vec2(WD.x+5.,yy)-p,34.);float d2=dot(L,L);L/=sqrt(d2);c+=al*vec3(.72,.86,1.)*max(0.,dot(n,L)*.85+.15)*arc*120000./(d2+260.);}
    return c;}
  float seg(vec2 p,vec2 a,vec2 b){vec2 q=b-a;return length(p-a-q*clamp(dot(p-a,q)/dot(q,q),0.,1.));}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=F.xy+y*F.zw,c=F.xy+F.zw*.5;float px=F.z*fwidth(v.x);
    vec2 b=y-.5;b*=A<.91?vec2(A/.91,1.):vec2(1.,.91/A);b=b*min(.94,.62+.38*F.z/760.)+vec2(.5,.5)+clamp((c-vec2(430.,1000.))*.00012,vec2(-.03),vec2(.03));
    vec3 g=texture(garden_,clamp(b,vec2(.004),vec2(.996))).rgb;g=pow(g,vec3(1.25))*vec3(.88,.92,.86);float lu=dot(g,vec3(.33));
    vec3 ge=g*vec3(.98,.66,.44)*.72+vec3(.30,.13,.04)*lu;vec3 col=mix(g,ge,ev);
    if(arc>0.)col+=vec3(.5,.7,1.)*.10*arc*exp(-length(p-WD)/500.);
    /* the gate: one real piece of ironwork, turned over every other time, with flat bars across */
    vec2 k=floor(vec2((p.x-188.)/432.,p.y/1078.));vec2 l=vec2(p.x-188.-k.x*432.,p.y-k.y*1078.);float fl=mod(k.x+k.y,2.);if(fl>.5)l.y=1078.-l.y;float sg=fl>.5?-1.:1.;bool me=k.x==0.&&k.y==0.;
    vec2 jl=l+vec2(188.,0.);float ru=exp(-pow(length((jl-vec2(408.,842.))*vec2(1.,.62))/46.,2.))+.55*exp(-(1078.-l.y)/34.)+.35*exp(-abs(jl.x-404.)/9.)*exp(-max(0.,l.y-840.)/110.)*step(840.,l.y);
    vec4 t=tx(gate_,l);
    {/* what it hides from the light behind: a soft dark line on the garden is wrong, so only the iron itself */
      if(t.a>.004){vec2 n=(t.gb-.5)*2.;n.y*=sg;float hb=me?exp(-pow((p.x-426.)/7.,2.))*smoothstep(64.,40.,abs(p.y-WD.y)):0.;col=mix(col,iron(p+k*37.,n,t.r,ru+hb*1.2),t.a);}}
    vec2 q=p;float an=0.;if(me||(k.y==0.&&k.x==1.&&pa>.001)){an=pa;q=rot(p-vec2(515.,1078.),an)+vec2(515.,1078.);}
    vec4 w=me||k.x==1.&&k.y==0.&&pa>.001?tx(piece_,q-vec2(188.,0.)):vec4(0.);
    if(w.a>.004){vec2 n=rot((w.gb-.5)*2.,-an);float hb=exp(-pow((q.x-429.)/9.,2.))*smoothstep(60.,36.,abs(q.y-WD.y));col=mix(col,iron(q,n,w.r,exp(-pow(length((q-vec2(424.,842.))*vec2(1.,.62))/40.,2.))+hb*.9+.5*exp(-(1078.-q.y)/34.)),w.a);}
    if(!me){vec4 z=tx(piece_,l);if(z.a>.004){vec2 n=(z.gb-.5)*2.;n.y*=sg;col=mix(col,iron(p+k*37.,n,z.r,ru),z.a);}}
    {float r=p.y-1078.*floor(p.y/1078.+.5);float e=17.-abs(r);if(e>-px){float bv=smoothstep(5.,0.,e);vec2 n=vec2((fb(p*.09)-.5)*.10,sign(r)*bv*.85+(fb(p*.12+3.)-.5)*.10);float un=exp(-(17.-r)/7.);col=mix(col,iron(p*1.03+21.,n,.86,.30*un+.45*exp(-pow((l.x-216.)/22.,2.))),smoothstep(-px*.5,px*.5,e));}}
    /* burnt paint around it, and the bead, one drop on top of the other */
    if(BD.x>0.){float yb=800.,ye=BD.x;float d=seg(p,vec2(427.,yb),vec2(427.,ye));float on=max(t.a,w.a);col*=1.-on*.82*smoothstep(44.,8.,d+(fb(p*.16)-.5)*18.)*BD.z;
      float rp=(p.y-(p.x-427.)*(p.x-427.)*.075);float cy=fract(rp/5.0);float R=9.+.9*ns(vec2(p.y*.12,3.))+.32*cos(cy*6.28);float e=R-seg(p,vec2(427.,yb+3.),vec2(427.,ye-3.));if(e>-px){float nx=clamp((p.x-427.)/R,-1.,1.);vec2 n=vec2(nx*.85,(cy-.5)*.72);vec3 nn=normalize(vec3(n,.7));vec3 st=vec3(.34,.32,.30)*(.75+.5*ns(p*.5));st=mix(st,vec3(.30,.27,.42),.5*smoothstep(.45,.7,ns(p*.07+2.)));
        vec3 li=mix(vec3(.62,.66,.66)*(.7-.35*nn.y)+vec3(1.2,1.1,.9)*pow(max(0.,dot(nn,normalize(vec3(-.4,-.5,.75)))),6.),vec3(.35,.31,.36)+vec3(1.7,.95,.45)*pow(max(0.,dot(nn,normalize(vec3(.7,-.3,.6)))),5.),ev);vec3 m=st*li;
        if(arc>0.){float d2=dot(p-vec2(427.,yy),p-vec2(427.,yy))+500.;m+=st*vec3(.8,.9,1.)*arc*30000./d2*max(.1,.6+nn.y);}
        float age=BD.y+max(0.,(ye-p.y))/17.;float he=exp(-age/1.7)*(.75+.35*cy);m+=vec3(7.,2.1,.34)*pow(he,1.6)+vec3(2.2,1.6,.6)*pow(he,5.);col=mix(col,m,smoothstep(-px*.6,px*.6,e));}
      float gl=exp(-BD.y/2.1);col+=vec3(1.,.34,.07)*.55*gl*exp(-d/26.);}
    /* the rod, the arc, the sparks, the smoke */
    if(arc>0.){vec2 a=vec2(431.,yy-3.);vec2 dr=normalize(vec2(.80,-.60));vec2 e=p-a-dr*7.;float s=dot(e,dr),n=dot(e,vec2(-dr.y,dr.x));if(s>0.&&abs(n)<5.2+px){float f=n/5.2;vec3 r=vec3(.42,.40,.37)*(vec3(.55)*(1.-f*f*.7)+vec3(.8,.9,1.)*arc*26000./(s*s+400.)*(.5+.5*f));r+=vec3(9.,3.,.7)*exp(-s/9.);col=mix(col,r,smoothstep(5.2+px*.5,5.2-px*.5,abs(n)));}
      float d=length((p-a)*vec2(1.,.92));col+=vec3(.80,.92,1.)*arc*(260.*exp(-d*d/70.)+26.*exp(-d/13.)+3.2*exp(-d/62.));
      for(int i=0;i<46;i++){float fi=float(i),ph=h1(vec2(fi,2.7)),cyc=floor(T*1.55+ph),lf=fract(T*1.55+ph);vec3 r=vec3(h1(vec2(fi,cyc)),h1(vec2(cyc,fi+3.)),h1(vec2(fi+9.,cyc+5.)));float an=-1.57+(r.x-.5)*5.2;vec2 v0=vec2(cos(an),sin(an))*(170.+520.*r.y*r.y);float tt=lf*(.45+.4*r.z);vec2 q0=a+v0*tt+vec2(0.,520.)*tt*tt;float t2=max(0.,tt-.034);vec2 q1=a+v0*t2+vec2(0.,520.)*t2*t2;float dd=seg(p,q0,q1+vec2(.01,.3));float lw=.8+1.0*r.z;col+=mix(vec3(60.,34.,12.),vec3(26.,7.,1.2),lf)*(1.-lf)*arc*smoothstep(lw+px,lw*.3,dd);}}
    if(sm>0.){vec2 q=(p-vec2(434.,820.))*vec2(1.,-1.);float up=q.y/300.;if(up>-.05){float wd=16.+up*90.;float wx=q.x-(fb(vec2(up*2.6-T*.55,T*.2))-.5)*120.*up;float dn=fb(vec2(wx*.022,up*5.-T*1.1))*exp(-wx*wx/(wd*wd))*smoothstep(-.03,.08,up)*exp(-up*1.6);vec3 lc=mix(vec3(.78,.80,.80),vec3(.72,.60,.52),ev)*.9+vec3(.6,.75,1.)*arc*9.*exp(-up*4.);col=mix(col,lc,clamp(dn*.75*sm,0.,.8));}}
    /* inside the helmet: a dark green glass comes down in front of you */
    float ed=vis*1.35-y.y;float in_=smoothstep(-.035,.045,ed);if(in_>0.){vec3 h=1.-exp(-col*vec3(.027,.052,.033)*1.35);vec2 f=vec2(abs(y.x-.5)*2.,abs(y.y-(vis*1.35-.85)+.0)*1.0);vec2 r=max(abs(vec2(y.x-.5,(y.y-(vis*1.35-.88))*.98))-vec2(.40,.40),0.);float fr=smoothstep(.012,.085,length(r));h*=1.-fr;h+=vec3(.012,.013,.014)*fr;col=mix(col,h,in_);}
    col=min(col,vec3(1.6));col=mix(col,1.-exp(-col*1.35)*.98,.0)+(h1(p*3.1+T)-.5)*.014;O=vec4(clamp(col,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["gate", "piece", "garden"], RP = {}, AL = { gate: 1, piece: 1 };
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a, x = s.x - kw * s.ax, y = s.y - kh * s.ay;
      g.uniform4f(U.F, x, y, kw, kh); g.uniform1f(U.A, a); ["T", "pa", "ev", "vis", "arc", "yy", "lod", "sm"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], k === "lod" ? Math.log(1.602 * kw / o.canvas.width) / Math.LN2 : s[k]); }); g.uniform4fv(U.BD, s.BD); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  var FIX = 4.5, DOWN = 5.5, TACK = 6.4, GO = 7.1, STOP = 11.3, UP = 12.3, EVE = 13.6, SHAKE = 16.8;
  function at(t, wd) {
    /* the curl hangs and knocks in the wind, until somebody pushes it back */
    var win = Math.sin(t * 2.1) * .5 + Math.sin(t * 3.7 + 1) * .3, f = sm(lin(t, FIX, FIX + .55)), an = (.150 + .022 * win) * (1 - f);
    var fk = .80 + .20 * Math.sin(t * 83) * Math.sin(t * 57 + 1) + .10 * Math.sin(t * 131), on = t > TACK && t < TACK + .22 || t > GO && t < STOP ? 1 : 0, arc = on * fk * Math.min(1, t < GO ? 1 : (t - GO) * 14 + .3);
    var pr = lin(t, GO, STOP), ye = t < GO ? 806 : mx(806, 872, pr), age = t < TACK ? 99 : t < GO ? t - TACK : t < STOP ? 0 : t - STOP;
    var vis = t < UP ? sm(lin(t, DOWN, DOWN + .42)) : 1 - sm(lin(t, UP, UP + .7));
    var s = t - SHAKE, sh = 0; [0, .55, 1.0].forEach(function (a, i) { var q = s - a; if (q > 0) sh += (i === 1 ? -1 : 1) * 9 * Math.exp(-q * 5) * Math.sin(q * 38); });
    var z = sm(lin(t, 2.6, 5.3)), b = sm(lin(t, UP + 1.6, SHAKE)), V = wd ? { w: 1500 - 80 * sm(t / 4) - 700 * z + 640 * b, x: 435 - 20 * z, ax: .62, y: 850, ay: .5 } : { w: 640 - 30 * sm(t / 4) - 250 * z + 200 * b, x: 442 - 6 * z, ax: .5, y: 850 - 10 * z, ay: .36 };
    if (on) { V.x += (fk - .8) * 1.2; }
    return { t: t, T: t % 12, pa: an, ev: sm(lin(t, EVE, SHAKE + .4)), vis: vis, arc: Math.max(0, arc), yy: t < GO ? 806 : ye, BD: [t > TACK ? ye : 0, age, Math.min(1, t < GO ? .3 * lin(t, TACK, GO) : .3 + pr * 1.4), 0], sm: Math.min(1, on ? .75 : t > STOP ? .75 * Math.exp(-(t - STOP) * .75) : t > TACK && t < GO ? .3 : 0), w: V.w, x: V.x + sh, ax: V.ax, y: V.y, ay: V.ay };
  }
  W.SebaWeld = { create: create, at: at, end: 20 };
})(window);
