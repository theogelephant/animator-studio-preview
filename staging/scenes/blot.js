/* scenes/blot.js: an oil stain on the floor of a garage, seen from above like the cards of a psychologist. A butterfly? It was the truck. Then a thick clear floor is poured over it, the camera looks up, and the whole street is in the floor: the truck sleeps outside.
   Real photos: the concrete, and the street with the truck. The stain, the pour and what the floor reflects are worked out here.
   SebaBlot.create({canvas, base}).start() then draw(SebaBlot.at(t, wide)). Units: meters; the garage goes from z 0 (the door) to z 6 (behind us) */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 V,K,S,D;uniform float T,lum;uniform sampler2D truck_,slab_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
  float el(vec2 p,vec2 c,vec2 r,float a){p-=c;float s=sin(a),o=cos(a);p=mat2(o,-s,s,o)*p;return 1.-length(p/r);}
  float sx(float a,float b){return log(exp(a*7.)+exp(b*7.))/7.;}
  /* the stain: the same on both sides, as when a paper is folded. Over 0 there is oil */
  float blot(vec2 p){float fold=p.x;p.x=abs(p.x);p+=(vec2(fb(p*3.1+1.),fb(p*3.1+7.))-.5)*.16*vec2(smoothstep(0.,.10,p.x),1.);float g=S.x,w=S.y;
    float a=el(p,vec2(.0,.0),vec2(.085,.40)*g,0.);
    a=sx(a,el(p,vec2(mix(.13,.34,w),-.17)*g,vec2(mix(.20,.36,w),mix(.17,.215,w))*g,mix(.2,-.42,w)));
    a=sx(a,el(p,vec2(mix(.12,.25,w),.18)*g,vec2(mix(.17,.25,w),mix(.14,.17,w))*g,mix(-.2,.55,w)));
    a=sx(a,el(p,vec2(.075,-.47)*g,vec2(.018,.13)*g*w,-.45)*1.2-.05);
    a=max(a,el(p,vec2(.62,-.26)*g,vec2(.030),0.)*w);a=max(a,el(p,vec2(.50,.36)*g,vec2(.045,.038),0.));a=max(a,el(p,vec2(.27,.47)*g,vec2(.022),0.));a=max(a,el(p,vec2(.40,-.52)*g,vec2(.030,.024),0.)*w);
    vec2 hq=p+vec2(fb(p*6.+3.),fb(p*6.+8.))*.22;float holes=smoothstep(.60,.74,fb(hq*5.2+11.))*.62*smoothstep(.05,.15,p.x);a-=holes;
    return a+(fb(p*9.)-.5)*.42+(fb(p*31.)-.5)*.14+(ns(vec2(fold,p.y)*46.)-.5)*.05;}
  float front(float x){return S.z+(fb(vec2(x*1.5+3.,2.))-.5)*.9+(fb(vec2(x*6.,7.))-.5)*.16;}
  vec3 street(vec3 o,vec3 d){float t=(-2.7-o.z)/min(d.z,-1e-3);vec3 p=o+d*t;vec2 u=vec2((p.x-.04)/7.4+.60,.872-(p.y+.05)/4.93);u.y=.998-abs(.998-u.y);u=clamp(u,.002,.998);float fw=fwidth(u.x);vec3 c=textureLod(truck_,u,clamp(log2(fw*3200.)-.3,0.,7.)).rgb;return pow(c,vec3(2.05))*2.5;}
  float bri(vec3 p){return 1./(1.+max(p.z,0.)*max(p.z,0.)*.055);}
  /* everything that is not the floor: two walls, the ceiling, the wall of the door */
  vec3 room(vec3 o,vec3 d,float bl){float tx=((d.x>0.?1.9:-1.9)-o.x)/(abs(d.x)<1e-5?1e-5:d.x),ty=d.y>0.?(2.65-o.y)/d.y:1e5,tz=d.z<0.?(0.-o.z)/d.z:1e5;float t=min(tx,min(ty,tz));vec3 p=o+d*t;float dt=S.w*2.18;
    if(t==tz){float e=.006+bl;float in_=smoothstep(1.32+e,1.32-e,abs(p.x))*smoothstep(dt+e,dt-e,p.y);vec3 wl=vec3(.30,.31,.33)*(.55+.2*fb(p.xy*3.));wl*=1.-.55*smoothstep(1.32,1.9,abs(p.x));/* white frame around the door */float fr=smoothstep(1.43+e,1.43-e,abs(p.x))*smoothstep(2.30+e,2.30-e,p.y);wl=mix(wl,vec3(.62,.63,.64)*.62,fr);
      /* the door itself, in long panels, while it goes up */float py=(p.y-dt)/.54;vec3 dr=vec3(.34,.35,.37)*(1.-.45*smoothstep(.5-.03-e,.5,abs(fract(py)-.5)))*(.45+.35*exp(-(p.y-dt)*2.));if(abs(p.x)<1.32&&p.y>dt&&p.y<2.18)wl=dr;
      return mix(wl,street(o,d),in_);}
    float b=S.w;vec3 c=vec3(.62,.62,.61);float n=texture(slab_,(t==tx?p.zy:p.xz)*.4).g;c*=.86+.26*n;if(t==ty)c*=.72;float lit=(.10+1.25*b*exp(-p.z*.55)*(t==tx?smoothstep(-.2,1.6,p.z)*.8+.25:.6));c*=lit;if(t==tx){c*=.55+.45*smoothstep(0.,.5,p.y);c=mix(c,vec3(.10,.105,.11)*lit*2.,smoothstep(.115,.105,p.y));}return c;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),s=(y-V.zw)*V.xy;float cp=cos(K.w),sp=sin(K.w);vec3 d=normalize(vec3(s.x,-s.y*cp-sp,s.y*sp*-1.*-1.*-1.-cp));d=normalize(vec3(s.x,-s.y*cp-1.*sp,-cp+s.y*sp));vec3 o=K.xyz;vec3 c;
    float tf=d.y<0.?-o.y/d.y:1e5;vec3 p=o+d*min(tf,60.);
    if(tf<1e4&&p.z>0.&&abs(p.x)<1.9){vec2 q=p.xz;float fz=front(q.x),wet=smoothstep(.004,-.004,q.y-fz);
      vec2 su=q*vec2(.62,.92)+.13;vec3 dx=dFdx(p),dy=dFdy(p);vec2 g1=dx.xz*vec2(.62,.92),g2=dy.xz*vec2(.62,.92);vec3 al=textureGrad(slab_,su,g1,g2).rgb;float hgt=al.g;al=pow(al,vec3(2.2))*1.45*vec3(1.02,1.,.97);al*=.80+.42*fb(q*1.1+4.);
      /* a cut line across the slab, a thin crack */
      al*=1.-.62*smoothstep(.010,.003,abs(q.y-3.72+.0));al*=1.-.5*smoothstep(.006,.0,abs(q.x-1.02-(fb(vec2(q.y*2.2,1.))-.5)*.55))*step(.0,1.);
      vec2 bp=q-vec2(0.,2.35);float bo=blot(bp),oil=smoothstep(-.02,.10,bo),halo=smoothstep(-.42,.05,bo);
      vec3 ol=mix(al*vec3(.62,.55,.46),vec3(.011,.008,.007)+al*.035*(1.-smoothstep(.05,.5,bo)),oil);al=mix(al,ol,max(oil,halo*.62));
      vec3 n=vec3(0.,1.,0.);float amb=.10+.95*S.w*bri(p)+(1.-S.w)*.55;/* the lamp over the stain at the start */float lamp=exp(-dot(bp,bp)*.55);amb=mix(amb,.30+1.05*lamp,1.-S.w);
      /* a new drop on the stain: a ring that opens */
      float rg=0.;if(D.z>0.){vec2 r=bp-D.xy;float l=length(r);rg=exp(-pow((l-D.z*.22)*34.,2.))*exp(-D.z*3.4)*oil;n.xz+=normalize(r+1e-4)*rg*.8;}
      vec3 rd=reflect(d,normalize(n+vec3((fb(q*38.)-.5)*.5,0.,(fb(q*38.+9.)-.5)*.5)*(oil>.5?.10:.35)));float fr=.03+.97*pow(1.-max(dot(-d,n),0.),5.);
      c=al*amb;c+=vec3(.55,.60,.68)*fr*S.w*.35*bri(p)*(.6+.8*hgt);
      /* wet oil has a shine, and a little of the colors of gasoline at the edge */
      vec3 lp=vec3(.35,2.5,2.35-.9),ld=normalize(lp-p);float sp1=pow(max(dot(reflect(-ld,normalize(n+vec3((fb(bp*3.)-.5)*.10,0.,(fb(bp*3.+5.)-.5)*.10))),-d),0.),700.);c+=vec3(1.,.95,.86)*sp1*oil*.55*(1.-S.w*.7)+rg*.30;
      float fi=bo*9.+fb(bp*5.)*3.;vec3 ir=.5+.5*cos(6.283*(fi*.5+vec3(0.,.33,.67)));c+=ir*.055*smoothstep(-.02,.06,bo)*smoothstep(.30,.10,bo)*(1.-S.w*.6);
      if(wet>0.){/* the new floor: thick, clear on top, gray and blue metal below that was still moving when it dried */
        float age=clamp((fz-q.y)*1.4,0.,1.);vec2 w=q*1.05+vec2(7.3,2.1);vec2 k=vec2(fb(w*1.3+T*.03*(1.-age)),fb(w*1.3+5.2));vec2 k2=vec2(fb(w+k*2.6+1.7),fb(w+k*2.6+8.3));float m=fb(w*1.1+k2*2.7);float vein=pow(1.-abs(2.*fb(w*.9+k2*2.2+3.)-1.),7.);
        vec3 e=mix(vec3(.030,.050,.066),vec3(.17,.225,.255),smoothstep(.25,.72,m));e=mix(e,vec3(.50,.56,.58),vein*.55);e*=.86+.30*ns(q*620.);
        float dq=fz-q.y;/* the edge is round and fat */float ed=exp(-dq*16.);vec3 wn=normalize(vec3((fb(q*3.+T*.25)-.5)*.16*(1.-age)+(ns(q*2.2)-.5)*.010,1.,ed*1.9+(fb(q*3.+7.+T*.25)-.5)*.16*(1.-age)+(ns(q*2.2+4.)-.5)*.010));
        vec3 r2=reflect(d,wn);r2.y=abs(r2.y)+.002;float f2=.045+.955*pow(1.-max(dot(-d,wn),0.),4.2);vec3 rf=room(p+vec3(0.,.002,0.),r2,.012);
        float up=exp(-pow(length((p+r2*(2.6/max(r2.y,.05))).xz-vec2(.1,2.0))*1.5,2.));rf+=vec3(1.,.97,.9)*2.2*up*(1.-S.w)*step(.2,r2.y);
        vec3 ep=e*(amb*1.05+.10)+rf*f2*1.35;ep+=vec3(.8,.9,1.)*ed*.05;c=mix(c,ep,wet);}
      else c*=1.-.45*exp(-(q.y-fz)*30.);
      c*=1.-.35*smoothstep(1.55,1.9,abs(p.x));}
    else c=room(o,d,0.);
    /* the drop on its way down, close to the camera */
    if(D.w>0.){vec3 dp=vec3(D.x,D.w,2.35+D.y);vec3 l=dp-o;float t=dot(l,d);vec3 r=l-d*t;float R=.017,q=length(r)/R;if(q<1.&&t>0.){float z=sqrt(1.-q*q);c=mix(vec3(.02,.014,.010),vec3(.9,.85,.75),pow(max(0.,1.-length(r.xz/R-vec2(.35,-.4))*1.8),2.));c+=.05*(1.-z);}else{float sd=length((p.xz-dp.xz))/ (.03+D.w*.03);if(tf<1e4)c*=1.-.45*exp(-sd*sd)*(1.-S.w);}}
    c*=lum;c=c/(1.+c*.26);c=pow(max(c,0.),vec3(1./2.1));c=mix(c,c*c*(3.-2.*c),.35);
    c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.022;vec2 vq=y-.5;c*=1.-.42*dot(vq,vq);O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["truck", "slab"], RP = { slab: 1 }, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h;
      g.uniform4f(U.V, s.fov, s.fov / a, s.vx, s.vy); g.uniform4f(U.K, s.kx, s.ky, s.kz, s.pit); g.uniform4f(U.S, s.grow, s.wing, s.pour, s.open); g.uniform4f(U.D, s.dx, s.dz, s.dt, s.dh);
      ["T", "lum"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  /* the drops: when they land, and where */
  var DR = [[3.55, .03, -.06], [6.55, -.05, .10], [7.9, .02, -.02]];
  function at(t, wd) {
    var o = { t: t, T: t, dx: 0, dz: 0, dt: 0, dh: 0 };
    DR.forEach(function (d) { var f = d[0] - t; if (f > 0 && f < .62) { o.dh = Math.max(.001, 2.0 - 4.9 * Math.pow(.62 - f, 2) * 1.06); o.dx = d[1]; o.dz = d[2]; } if (t >= d[0] && t < d[0] + 2) { o.dt = t - d[0] + .001; o.dx = d[1]; o.dz = d[2]; } });
    /* the stain opens its wings after the first drop, and grows after the others */
    o.wing = mx(.10, 1, ease(lin(t, 3.55, 5.4))); o.grow = mx(.80, 1, ease(lin(t, 3.55, 5.0))) + .06 * ease(lin(t, 6.55, 7.6)) + .05 * ease(lin(t, 7.9, 9));
    o.pour = t < 9.3 ? -2 : mx(-.4, 7.2, Math.pow(lin(t, 9.3, 14.6), 1.15)); if (t >= 14.6) o.pour = 9;
    o.open = ease(lin(t, 12.6, 15.8));
    var z = ease(lin(t, 11.8, 16.4)), e = lin(t, 0, 11.8); o.lum = mx(1.0, 1.16, z);
    o.pit = mx(Math.PI / 2 - .02, wd ? .20 : .235, z); o.kx = 0; o.ky = mx(mx(2.45, 2.2, e), wd ? 1.05 : 1.22, z); o.kz = mx(2.35, wd ? 4.6 : 5.6, z) - .35 * lin(t, 16, 21); o.fov = mx(wd ? 1.42 : .80, wd ? 1.75 : .60, z); o.vx = mx(wd ? .66 : .5, wd ? .60 : .5, z); o.vy = mx(wd ? .5 : .37, wd ? .53 : .40, z);
    return o;
  }
  W.SebaBlot = { create: create, at: at, end: 21 };
})(window);
