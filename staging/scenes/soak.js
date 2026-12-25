/* scenes/soak.js: a house in a storm, and the sprinklers come up. Nobody told them it is raining. Then they know. The next morning the sun is out: that is when.
   One real photo of a house. The storm, the clouds, the rain, the lightning, the lights inside, the sprinklers and their water are worked out here.
   SebaSoak.create({canvas, base}).start() then draw(SebaSoak.at(t, wide)). The photo is 1.5 wide and 1 high, y goes down */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,B,G;uniform float T,H[6],J[6];uniform sampler2D y_,m_;
  const vec2 P[6]=vec2[6](vec2(.655,.735),vec2(.515,.632),vec2(.885,.672),vec2(.265,.655),vec2(1.165,.775),vec2(.10,.80));
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  float dep(float y){return max(.05,(y-.46)/.27);}
  /* rain: thin lines that fall, three distances */
  float rain(vec2 e,float n,float sp,float wd,float len){vec2 q=e*n;q.x+=q.y*.10;float c=floor(q.x);float o=h1(vec2(c,n));float yy=q.y/len-T*sp*(.85+.3*o)+o*31.;float r=floor(yy);float k=h1(vec2(c,r+n));vec2 f=vec2(fract(q.x)-.5-(k-.5)*.7,fract(yy));return step(.52,k)*smoothstep(wd,wd*.2,abs(f.x))*smoothstep(0.,.75,f.y)*smoothstep(1.,.93,f.y);}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),e=(y-.5)*vec2(V.w,1.),p=V.xy+e*V.z;float px=V.z/900.;
    float sun=B.x,st=1.-sun,fl=B.z;vec2 uv=vec2(p.x/1.5,p.y);
    /* water on the lens-side air bends far things a little */
    vec3 k=lin(texture(y_,uv).rgb),M=texture(m_,uv).rgb;float lawn=M.b,win=M.g,sky=M.r;float gl=dot(k,vec3(.3,.6,.1));
    /* by day */
    vec3 day=k*vec3(1.12,1.04,.94);
    /* in the storm: no sun, so the light comes from everywhere, blue and low */
    vec3 dk=mix(k,vec3(gl),.38);dk=pow(max(dk,0.),vec3(.86))*vec3(.115,.150,.185);dk*=mix(1.,.62,smoothstep(.55,1.05,p.y));
    /* clouds */
    vec2 cq=vec2(p.x*2.2,p.y*5.2);float c1_=fb(cq+vec2(T*.10,0.)),c2_=fb(cq*1.9+c1_*2.2+vec2(T*.17,3.));vec3 cl=mix(vec3(.020,.026,.036),vec3(.120,.145,.170),smoothstep(.25,.85,c1_*.55+c2_*.5));cl*=mix(.75,1.5,smoothstep(.0,.32,p.y));
    cl+=vec3(.70,.78,1.)*fl*(.25+.9*smoothstep(.35,.8,c2_))*exp(-pow((p.x-.95)*1.3,2.));
    dk=mix(dk,cl,sky);
    dk*=1.+fl*mix(3.4,.4,sky);dk+=k*vec3(.55,.66,.95)*fl*.30*(1.-sky);
    /* lights on inside: somebody is home, dry */
    vec3 wm=vec3(1.,.56,.20);float bl=.55+.55*smoothstep(.05,.6,gl);dk=mix(dk,wm*bl*.72*B.w,win*min(1.,B.w));
    /* and looks at it */
    {vec2 z=p-vec2(.797+.0012*sin(T*.7),.391);float hd=length(z*vec2(1.12,1.))-.0088;float sh=max(length((z-vec2(0.,.040))*vec2(1.,.72))-.0215,-(z.y-.008));float d=min(hd,min(sh,max(abs(z.x)-.0042,abs(z.y-.010)-.008)));dk=mix(dk,vec3(.055,.032,.018),smoothstep(.0018,-.0012,d)*win*.93*min(1.,B.w));}
    float spill=0.;vec2 w0=(p-vec2(.79,.41))*vec2(1.,1.5),w1=(p-vec2(.462,.41))*vec2(1.2,1.6),w2=(p-vec2(.245,.41))*vec2(1.2,1.6),lm=(p-vec2(1.031,.372));
    spill=exp(-dot(w0,w0)*32.)*.9+exp(-dot(w1,w1)*70.)*.5+exp(-dot(w2,w2)*70.)*.5;float lp=exp(-dot(lm,lm)*90.);
    dk+=k*wm*(spill*1.0+lp*1.7)*B.w*(1.-sky)*(1.-win);dk+=wm*1.6*exp(-dot(lm,lm)*9000.)*B.w;dk+=wm*.030*B.w*(exp(-dot(w0,w0)*9.)+exp(-dot(lm,lm)*30.));
    /* the ground is wet: it shines, and every drop jumps */
    float wet=G.x;float gd=smoothstep(.50,.60,p.y)*(1.-sky);float stone=gd*(1.-lawn);
    if(wet>0.&&st>0.){vec2 rf=vec2(uv.x+.004*(ns(p*vec2(90.,40.)+T*3.)-.5),clamp(1.10-uv.y*1.06,0.,1.));vec3 r=lin(textureLod(y_,rf,3.).rgb)*vec3(.12,.15,.19);r+=wm*textureLod(m_,rf,3.).g*.35*B.w;dk+=r*stone*wet*.8;
      float d=dep(p.y);vec2 g=vec2((p.x-.7)/d*60.,1./d*46.);for(int i=0;i<2;i++){vec2 gg=g*(1.+float(i)*.7)+float(i)*7.3;vec2 id=floor(gg);float tt=T*3.1+h1(id)*7.;float n=floor(tt),f=fract(tt);vec2 o=vec2(h1(id+n),h1(id+n+3.))*.7+.15;vec2 z=(fract(gg)-o);float s=length(z*vec2(1.,1.2));float ring=smoothstep(.09,.0,abs(s-f*.34))*(1.-f)*stone;float hop=smoothstep(.10,.0,length(vec2(z.x*1.3,z.y*.5+f*.4*(1.-f)*3.-.1)))*(1.-f);dk+=vec3(.55,.66,.80)*(ring*.10+hop*(.10*lawn+.09*stone))*B.y*gd;}
      dk+=vec3(.05,.065,.08)*smoothstep(.45,.62,p.y)*smoothstep(.95,.6,p.y)*B.y*.35*(.6+.8*fb(vec2(p.x*5.-T*.25,p.y*9.)));}
    vec3 c=mix(dk,day,sun);
    /* sprinklers */
    vec3 wc=mix(vec3(.34,.42,.50)*(1.+fl*3.5),vec3(1.28,1.24,1.12),sun);float wa=0.;vec3 add=vec3(0.);
    for(int n=0;n<6;n++){vec2 b=P[n];float s=dep(b.y)*1.0,h=H[n],j=J[n];
      /* where the water lands it is darker and wet */
      if(j>0.){vec2 e2=(p-b)/vec2(.30*s,.075*s);c*=1.-.20*j*smoothstep(1.2,.2,length(e2))*lawn;}
      vec2 q=(p-b)/s;
      if(j>.01&&abs(q.x)<.40&&q.y>-.27&&q.y<.13){for(int i=0;i<26;i++){float az=(float(i)+.5+.5*h1(vec2(float(i),float(n)+5.)))/26.*3.1416*2.+float(n);float R=.33*j*(.70+.45*h1(vec2(float(i),float(n)))),cx=cos(az)*R,sy=sin(az)*R*.24;float hh=(.085+.055*h1(vec2(float(i),9.)))*j;
        if(abs(cx)<.10)cx=(.10+.25*abs(cx))*sign(cx+.001);float u=q.x/cx;if(u<.0||u>1.02)continue;float yy=-.038*h+u*(sy+.038*h)-4.*hh*u*(1.-u);float sl=(sy+.038*h-4.*hh*(1.-2.*u))/cx;float d=abs(q.y-yy)/sqrt(1.+sl*sl);float w=.0007+.0080*u*u+.0012*u;if(d>w*2.2)continue;
        float al=u*length(vec2(cx,hh*2.));float str=ns(vec2(al*330.-T*44.,(q.y-yy)*620.+float(i)*5.));float br=mix(1.,smoothstep(.48,.86,str)*1.9,smoothstep(.04,.34,u));float A=smoothstep(w*1.6,w*.2,d)*br*mix(.80,.42,u)*smoothstep(1.02,.86,u)*(sy>0.?1.:.66);wa=max(wa,A);}
        /* the fine mist */
        vec2 g=q/vec2(.34,.125)+vec2(0.,.50);wa+=.26*j*smoothstep(1.,.05,length(g))*fb(q*vec2(16.,22.)+vec2(0.,T*2.2));}
      /* the little head that comes up out of the grass */
      if(h>.01&&abs(q.x)<.03&&q.y<.02&&q.y>-.10){float top=-.044*h;float bw=.0052;float bd=max(abs(q.x)-bw,max(top-q.y,q.y-.004));float cap=max(abs(q.x)-.0074,max(top-.004-q.y,q.y-top-.007));float D=min(bd,cap)*s;float A=smoothstep(px*.9,-px*.9,D);
        float gr=ns(vec2(p.x*1100.,3.))*.008+ns(vec2(p.x*420.,8.))*.008;A*=smoothstep(.001,-.002,q.y+gr-.002);
        float nx=q.x/(cap<bd?.0074:bw);vec3 kk=vec3(.020,.022,.024)*(1.+st);kk+=mix(vec3(.10,.13,.16)*(1.+fl*5.),vec3(.55,.50,.42),sun)*pow(max(0.,1.-abs(nx+.45)*1.8),2.)*.7;kk*=.55+.45*smoothstep(.0,.004,abs(q.y-top-.012));kk=mix(kk,mix(vec3(.05,.07,.09),vec3(.42,.40,.36),sun),step(cap,0.)*smoothstep(-.002,-.004,q.y-top)*.6);c=mix(c,kk,A);}
    }
    wa=min(wa,1.);c=mix(c,wc,wa*mix(.62,.80,sun));
    /* sun in the water */
    if(G.y>0.){vec2 q=(p-vec2(G.z,1.00))*vec2(1.,1.);float r=length(q);float h=(r-.40)/.050;vec3 rb=clamp(vec3(1.-abs(h-.85)*2.2,1.-abs(h-.5)*2.6,1.-abs(h-.15)*2.4),0.,1.);c+=rb*rb*vec3(.55,.42,.70)*G.y*smoothstep(-.05,-.2,q.y)*(.30+1.5*wa);}
    /* the rain in the air */
    if(B.y>0.){vec2 z=e/ V.z*mix(1.,V.z,.6);float r=rain(z,24.,2.2,.050,4.2)*.55+rain(z+3.1,44.,2.0,.07,6.)*.40+rain(z+7.7,80.,1.6,.10,9.)*.28;c+=(vec3(.17,.21,.26)*(1.+fl*5.)+wm*spill*.10*B.w)*r*B.y;c=mix(c,vec3(.075,.092,.112)*(1.+fl*3.),.11*B.y*(1.-win*.6));}
    c+=vec3(1.,.80,.50)*sun*.10*pow(max(0.,1.-length(e-vec2(V.w*.5,-.55))),2.);
    c*=G.w;c=c/(1.+c*.10);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.20);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.022;vec2 vq=y-.5;c*=1.-.38*dot(vq,vq);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["y", "m"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; s.z = Math.min(s.z, 1.47 / a); s.cx = Math.max(s.z * a / 2 + .01, Math.min(1.49 - s.z * a / 2, s.cx)); s.cy = Math.max(s.z / 2 + .003, Math.min(.997 - s.z / 2, s.cy));
      g.uniform4f(U.V, s.cx, s.cy, s.z, a); g.uniform4f(U.B, s.sun, s.rain, s.fl || 0, s.lamp); g.uniform4f(U.G, s.wet, s.bow || 0, s.bx || .5, s.lum === undefined ? 1 : s.lum);
      g.uniform1fv(U["H[0]"] || U.H, s.up); g.uniform1fv(U["J[0]"] || U.J, s.jet);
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
    var o = { t: t, T: t, lum: ease(lin(t, 0, .7)) }, day = ease(lin(t, 14.1, 16.3)), i;
    o.sun = day; o.rain = 1 - ease(lin(t, 13.7, 15.2)); o.wet = 1; o.lamp = (1 + .02 * Math.sin(t * 9)) * (1 - day);
    /* lightning, twice, and once far away */
    function f(a, s) { var x = t - a; return x < 0 ? 0 : s * (Math.exp(-x * 11) + .75 * (x > .16 ? Math.exp(-(x - .16) * 6) : 0)); }
    o.fl = Math.min(1.1, f(1.5, .22) + f(6.7, 1) + f(12.7, .30));
    /* they come up one by one, very sure */
    o.up = []; o.jet = []; for (i = 0; i < 6; i++) { var d = [0, .35, .6, .9, 1.15, 1.4][i], u = back(lin(t, 3.7 + d, 4.15 + d)) * (1 - ease(lin(t, 11.5 + d * .35, 12.0 + d * .35))), j = ease(lin(t, 4.25 + d, 5.3 + d)) * (1 - ease(lin(t, 10.6 + d * .3, 11.45 + d * .3)));
      u += back(lin(t, 17.0 + d * .6, 17.45 + d * .6)); j += ease(lin(t, 17.5 + d * .6, 18.7 + d * .6)); o.up.push(u); o.jet.push(j); }
    o.bow = ease(lin(t, 19.0, 20.6)) * .55; o.bx = wd ? .98 : .70;
    var a = ease(lin(t, 0, 4.2)), n = ease(lin(t, 7.4, 9.4)), b = ease(lin(t, 13.4, 16.6)), q = ease(lin(t, 17, 23));
    o.z = mx(mx(.92, .86, a), wd ? .50 : .52, n); o.z = mx(o.z, mx(.90, .84, q), b);
    o.cx = mx(wd ? .62 : .70, wd ? .50 : .655, n); o.cx = mx(o.cx, wd ? .60 : .705, b);
    o.cy = mx(mx(.50, .53, a), wd ? .66 : .74, n); o.cy = mx(o.cy, wd ? .50 : .54, b);
    return o;
  }
  function back(x) { return x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); }
  W.SebaSoak = { create: create, at: at, end: 24 };
})(window);
