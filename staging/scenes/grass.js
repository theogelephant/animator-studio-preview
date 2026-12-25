/* scenes/grass.js: one beautiful rectangle of grass in a dry yard, and what is right under it: a septic tank nobody opened in nine years.
   One tall picture: the sky, the house, the lawn, the cut earth with its roots, the tank. The camera goes down, a hose empties the tank, the camera comes back and the grass is ordinary.
   House, earth and the close grass are photos. The good patch, the tank, the water and the light are worked out here.
   SebaGrass.create({canvas, base}).start() then draw(SebaGrass.at(t, wide)). Units: the house photo is 1600 wide, y down, the lawn is cut at y 1046 */
(function (G) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform float A,T;uniform vec4 C,B,L;uniform float R;uniform sampler2D house_,patch_,edge_,soil_,macro_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec4 ta(sampler2D s,vec2 u,float l){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);vec4 t=textureLod(s,u,l);return vec4(lin(t.rgb),clamp((t.a*255.-2.)/252.,0.,1.));}
  float rb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  const float CUT=1046.;const vec2 TC=vec2(800.,1500.),TH=vec2(272.,205.);
  vec3 dirt(vec2 p,float l){vec2 u=vec2(p.x-30.+40.*ns(p*.004),p.y-CUT)/vec2(1600.,900.);u.y=1.-abs(1.-mod(u.y,2.));u.x=1.-abs(1.-mod(u.x,2.));vec3 c=lin(textureLod(soil_,u,l).rgb);float d=p.y-CUT;float g=dot(c,vec3(.33));
    /* dark ground on top, then clay, then darker */c=mix(c,vec3(g)*vec3(1.05,.92,.80)*.62,smoothstep(150.,20.,d+60.*(fb(p*.01)-.5)));c=mix(c,mix(vec3(g),c,.55)*vec3(1.0,.86,.70)*.70,smoothstep(380.,560.,d+90.*(fb(p*.008+3.)-.5)));
    /* a few stones */vec2 q=p/95.;vec2 id=floor(q);vec2 o=vec2(h1(id+3.),h1(id+9.))*.5+.25;float rs=h1(id+21.);if(rs>.90){vec2 z=(fract(q)-o)*vec2(1.,1.35);float an=atan(z.y,z.x);float r=.10+.13*fract(rs*37.)+.02*sin(an*3.+rs*50.);float e=length(z);float px=C.z/90000.;float m=smoothstep(r+px,r-px,e);vec3 st=vec3(.23,.21,.18)*(.55+.75*clamp(-z.y/r*.8+.4,0.,1.2))*(.7+.6*fb(p*.09));c*=1.-.6*smoothstep(r+.07,r,length(z-vec2(.0,.03)));c=mix(c,st,m);}
    return c;}
  /* how far the bad water went */
  float seep(vec2 p){float w=TH.x+36.+70.*(fb(vec2(p.y*.012,2.))-.4);float d=abs(p.x-TC.x)-w;float a=smoothstep(60.,-50.,d+50.*(fb(p*.016)-.5))*smoothstep(CUT-30.,CUT+30.,p.y)*smoothstep(1500.,1330.,p.y);return a*B.w;}
  vec3 tank(vec2 p,vec3 c,float px){vec2 q=p-TC;
    /* the neck that goes up to the lawn */vec2 nq=p-vec2(800.,1190.);float nk=max(abs(nq.x)-74.,abs(nq.y)-112.);float ni=max(abs(nq.x)-52.,abs(nq.y)-130.);
    float out_=min(rb(q,TH+34.,16.),nk);float in_=min(rb(q,TH,8.),ni);
    /* pipes */vec2 pi=p-vec2(300.,1392.);float pd=abs(pi.y+pi.x*.05)-24.;vec2 po=p-vec2(1300.,1418.);float pe=abs(po.y-po.x*.05)-24.;float pp=p.x<800.?pd:pe;bool pip=pp<0.&&abs(q.x)>TH.x-46.;
    c*=1.-.55*smoothstep(46.,0.,out_);c*=1.-.45*smoothstep(26.,0.,pp)*step(TH.x,abs(q.x));
    float con=ns(p*.35)*.35+fb(p*.06)*.65;vec3 cc=vec3(.42,.40,.36)*(.62+.62*con);cc*=1.-.35*smoothstep(.62,.70,fb(p*vec2(.05,.012)+4.));cc*=.70+.30*smoothstep(34.,0.,in_);cc+=.05*smoothstep(4.,0.,abs(in_-2.));
    c=mix(c,cc,smoothstep(px,-px,out_));
    /* inside */
    if(in_<px){float am=.16+.30*L.w;float sf=TC.y+TH.y-B.x*(2.*TH.y-10.)+ (2.+5.*L.z)*sin(p.x*.028+T*2.2)+(1.+5.*L.z)*sin(p.x*.061-T*3.1);vec3 bk=vec3(.20,.185,.155)*(.55+.7*fb(p*.03+7.))*am;/* old water lines on the wall */bk*=1.-.45*smoothstep(.55,.75,fb(p*vec2(.02,.09)));bk=mix(bk,vec3(.035,.028,.012),.75*smoothstep(-12.,20.,p.y-(TC.y-TH.y+26.))*(.6+.4*fb(p*.05)));
      /* light falls through the open lid */float lx=abs(p.x-800.-(p.y-1190.)*.03);float be=L.w*exp(-pow(lx/(52.+(p.y-1080.)*.12),4.));bk+=vec3(.62,.55,.40)*be*.15*(.7+.5*fb(p*.02+vec2(0.,-T*.1)));bk+=bk*be*2.2;
      vec3 w=bk;float dp=p.y-sf;if(dp>0.){vec2 z=p+vec2(6.*sin(p.y*.05+T),0.);float mu=fb(z*.011+vec2(T*.08,-T*.05));w=mix(vec3(.105,.075,.020),vec3(.020,.013,.004),smoothstep(0.,190.,dp))*(.6+.9*mu);w+=vec3(.20,.15,.045)*be*exp(-dp*.018);
          /* bubbles */for(int i=0;i<3;i++){float f=float(i);vec2 b=p/(26.+f*12.)+vec2(f*7.3+.3*sin(p.y*.03+f),T*(1.1+.5*f));vec2 id=floor(b);vec2 o=fract(b)-.5-.3*(vec2(h1(id),h1(id+5.))-.5);float r=.05+.14*h1(id+9.);if(h1(id+17.)>.91){float e=length(o);w+=vec3(.07,.055,.025)*smoothstep(.05,.0,abs(e-r))*(.5+.5*step(o.y,0.))+vec3(.12,.10,.05)*smoothstep(.04,.0,length(o+r*.4));}}
          }
      /* the top of the water, thick */float sc=smoothstep(11.,3.,abs(dp-5.-6.*ns(vec2(p.x*.05,T*.3))));w=mix(w,vec3(.24,.19,.085)*(.6+.8*fb(p*.11+T*.03))*(.55+.9*L.w),sc*.9);w+=vec3(.7,.62,.42)*.30*be*smoothstep(3.,0.,abs(dp));
      w*=.55+.45*smoothstep(0.,40.,-in_);
      c=mix(c,w,smoothstep(px,-px,in_));}
    if(pip){float r=clamp(pp/-24.,0.,1.);float n=(p.x<800.?(pi.y+pi.x*.05):(po.y-po.x*.05))/24.;vec3 pv=vec3(.70,.68,.62)*(.30+.75*exp(-pow((n+.35)/.42,2.)))*(.85+.25*fb(p*vec2(.02,.1)));if(abs(abs(q.x)-TH.x-70.)<16.)pv*=1.12;c=mix(c,pv,smoothstep(0.,2.*px,-pp));}
    /* the lid */float ld=rb(p-vec2(800.+210.*L.w,1077.-10.*L.w),vec2(86.,11.),4.);if(L.w<.02||L.w>.98||true)c=mix(c,vec3(.36,.34,.30)*(.7+.5*con)*(1.1-.5*smoothstep(1066.,1090.,p.y+10.*L.w)),smoothstep(px,-px,ld)*step(p.y,1100.)*(1.-smoothstep(.0,.5,L.w)));
    /* the hose */if(B.y>.001){float he=mix(980.,TC.y+TH.y-26.,B.y);float hx=800.+7.*sin(p.y*.012+T*.8)+L.z*2.*sin(p.y*.09-T*30.);float d=abs(p.x-hx)-25.;float y=p.y-he;float hd=max(d,y);if(hd<px&&p.y>CUT-60.){float n=(p.x-hx)/25.;float ri=.5+.5*cos(p.y*.42-0.);vec3 k=vec3(.030,.032,.036)*(.5+ri*.8);k+=vec3(.50,.52,.55)*(.25+.75*L.w)*exp(-pow((n+.42)/.20,2.))*(.12+.40*ri);k*=1.-.55*n*n;if(y>-44.){k=vec3(.42,.40,.37)*(.25+.9*exp(-pow((n+.4)/.35,2.)));k*=1.-.4*step(-6.,y);}
        float un=p.y-(TC.y+TH.y-B.x*(2.*TH.y-10.));k=mix(k,vec3(.05,.036,.011),smoothstep(0.,30.,un)*.80);c=mix(c,k,smoothstep(px,-px,hd));}}
    return c;}
  vec3 world(vec2 p,float px){float l=max(0.,log2(px*2.2));vec3 c;
    if(p.y<CUT){vec2 u=vec2(p.x,abs(p.y))/vec2(1600.,1066.3);u.x=1.-abs(1.-mod(u.x+2.,2.));c=lin(textureLod(house_,clamp(u,.0005,.9995),max(0.,log2(px*2.1))).rgb);
      /* the clouds move a little */
      /* the good rectangle, and its shadow */float gs=smoothstep(26.,-14.,abs(p.x-806.)-(212.+(p.y-800.)*.47))*smoothstep(786.,806.,p.y)*step(p.y,1050.);c*=1.-.45*gs*B.z;c=mix(c,c*vec3(.72,1.12,.62),gs*(1.-B.z)*.18);}
    else if(p.y>CUT+R*1500.){float d=p.y-CUT-R*1500.;float yy=1046.-(280.-abs(mod(d,560.)-280.));vec2 u=vec2(p.x+d*.35,yy)/vec2(1600.,1066.3);u.x=1.-abs(1.-mod(u.x+2.,2.));c=lin(textureLod(house_,u,max(0.,log2(px*2.1))).rgb);c*=mix(1.,.72,smoothstep(0.,500.,d));c*=1.-.6*smoothstep(40.,0.,d)*smoothstep(0.,.02,R);}
    else{c=dirt(p,max(0.,log2(px*1.5)));float s=seep(p);c=mix(c,c*vec3(.30,.25,.17)+vec3(.010,.008,.002)*fb(p*.04+T*.1),s);
      /* daylight reaches the first part */c*=mix(1.25,.62,smoothstep(0.,420.,p.y-CUT));c=tank(p,c,px);}
    /* the grass that is too good */if(B.z>.01&&p.y>640.&&p.y<1062.&&p.x>430.&&p.x<1170.){float row=p.y;float b=1050.;vec2 q=p;/* it gets cut: every tuft goes down to where it stands */
        float k=mix(.18,1.,B.z);float sw=sin(T*1.6+p.x*.012+p.y*.01)*3.2+sin(T*2.9+p.x*.03)*1.3;q.x+=sw*smoothstep(1040.,800.,p.y)*.8;
        if(B.z<.999){/* tufts are about 95 tall near us and 45 far away */float hh=mix(46.,92.,clamp((p.y-760.)/270.,0.,1.));q.y=p.y-hh*(1.-k)*(.9+.2*ns(p*.05));}
        vec4 g=ta(patch_,(q-vec2(440.,660.))/vec2(720.,400.),max(0.,log2(px*2.2)));vec3 gc=g.rgb*1.12;gc=mix(gc,vec3(dot(gc,vec3(.3,.6,.1)))*vec3(1.75,1.45,.72),1.-smoothstep(.0,.8,B.z));g.a*=smoothstep(0.,.14,B.z)*smoothstep(1046.,1030.,p.y);c=mix(c,gc,g.a);}
    /* the edge of the lawn hangs over the cut */{vec2 u=vec2(mod(p.x,1600.)/1600.,(p.y-992.)/95.);c*=1.-.55*smoothstep(0.,.04,R)*smoothstep(1100.,1052.,p.y)*step(1046.,p.y)*(1.-smoothstep(.3,.8,L.w)*step(abs(p.x-800.),52.));float near_=smoothstep(330.,300.,abs(p.x-804.));c*=1.;vec4 g=ta(edge_,u,max(0.,log2(px*2.)));float o=1.-smoothstep(.2,.6,L.w)*step(abs(p.x-800.),50.+3.*sin(p.y));g.a*=smoothstep(992.,1012.,p.y)*mix(near_*B.z,1.,smoothstep(0.,.03,R));vec3 gc=g.rgb*1.05;gc=mix(gc,gc*vec3(.35,.72,.22)*1.5,smoothstep(330.,240.,abs(p.x-800.))*B.z*.8);c=mix(c,gc,g.a*o);}
    return c;}
  void main(){vec2 s=vec2((v.x-.5)*A,.5-v.y);vec2 p=C.xy+s*C.z;float px=C.z/1000.*.6;vec3 c=vec3(0.);
    if(C.w<.999)c=world(p,px);
    if(C.w>.001){vec2 u=vec2(.46,.50)+s*L.y*vec2(.75,1.);float hh=1.-u.y;u.x+=.012*sin(T*1.1+u.x*5.)*hh*hh+.004*sin(T*2.3+u.x*19.)*hh;u.y+=.004*sin(T*1.4+u.x*9.);u=1.-abs(1.-mod(u+2.,2.));float bl=C.w<1.?(1.-C.w)*4.:0.;vec3 k=lin(textureLod(macro_,u,max(0.,log2(1.8*L.y))+bl).rgb);k*=1.05+.12*sin(T*.8+u.x*4.);c=mix(c,k,C.w);}
    c*=L.x;c=c*(1.+c*.12)/(1.+c*.30)*1.08;c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.25);c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.014;vec2 y=v-.5;c*=1.-.36*dot(y,y);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["house", "patch", "edge", "soil", "macro"], RP = {}, AL = { patch: 1, edge: 1 };
    function size(q) { if (q) low = q; var d = Math.min(G.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h; g.uniform1f(U.A, a); g.uniform4f(U.C, s.x, s.y, s.z, s.mac); g.uniform4f(U.B, s.lv, s.hose, s.grow, s.wet); g.uniform4f(U.L, s.lum, s.mz, s.rush, s.lid); g.uniform1f(U.T, s.t); g.uniform1f(U.R, s.open); g.drawArrays(5, 0, 4);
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
    var o = { t: t, lum: ease(lin(t, 0, .8)), mac: 1 - ease(lin(t, 3.9, 4.9)), mz: .62, lv: .985, hose: 0, grow: 1, wet: 1, rush: 0, lid: 0 };
    o.mz = (wd ? .60 : .74) * (1 - .10 * lin(t, 0, 3.6)) * (1 + 2.2 * Math.pow(lin(t, 3.5, 4.9), 2));
    var Z = wd ? 1000 : 1500, X = wd ? 640 : 800, near = [800, 900, 330], yard = wd ? [X, 560, 940] : [800, 700, Z], low = wd ? [610, 1450, 860] : [800, 1535, 1370], c, k;
    function mix3(a, b, q) { return [mx(a[0], b[0], q), mx(a[1], b[1], q), a[2] * Math.pow(b[2] / a[2], q)]; }
    c = mix3(near, yard, ease(lin(t, 3.9, 6.4))); c[2] *= 1 - .03 * lin(t, 6.4, 8.2);
    k = ease(lin(t, 8.0, 10.6)); c = mix3(c, low, k); k = ease(lin(t, 17.0, 19.9)); c = mix3(c, yard, k); c[2] *= 1 - .03 * lin(t, 19.9, 24);
    o.x = c[0]; o.y = c[1]; o.z = c[2];
    o.open = Math.max(0, ease(lin(t, 7.9, 10.4)) - ease(lin(t, 17.6, 20.0)));
    o.lid = ease(lin(t, 12.5, 13.1)); o.hose = ease(lin(t, 12.9, 14.0)); var e = lin(t, 14.0, 16.9); o.lv = mx(.985, .07, e * e * (3 - 2 * e)); o.rush = Math.min(lin(t, 14, 14.3), 1 - lin(t, 16.7, 17.1)); o.wet = 1 - .75 * ease(lin(t, 14.6, 18.0));
    o.hose *= 1 - ease(lin(t, 17.0, 18.0)); o.lid *= 1 - ease(lin(t, 18.1, 18.8)); o.grow = 1 - ease(lin(t, 19.6, 21.2)); return o;
  }
  G.SebaGrass = { create: create, at: at, end: 24 };
})(window);
