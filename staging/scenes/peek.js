/* scenes/peek.js: closed blinds, very close. Two slats open a little. A window across the street, and somebody opening two slats too. Snap. Then new blinds, and you look all you want.
   The street and the person looking are real photos; the slats are worked out here one by one, so they can bend, snap, go up and turn.
   SebaPeek.create({canvas, base}).start() then draw(SebaPeek.at(t, wide)). Units: near, one slat is 1 high and the gap is at 0, 0; far, the photo of the wall is 4769 wide */
(function (W) {
  "use strict";
  var FS = `#version 300 es
  precision highp float;in vec2 v;out vec4 O;uniform vec4 F,V,O1,N1,GP;uniform float T,eo,gold,soft;uniform sampler2D wall_,eye_;
  float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}
  /* across the street: a blue wall, a window, and in it somebody else's blinds */
  vec3 far(vec2 p){
    vec2 u=p/vec2(4769.,3179.);u=abs(u);u=1.-abs(1.-u);u.y=max(u.y,.014);vec3 c=texture(wall_,clamp(u,vec2(.002),vec2(.998))).rgb;c=pow(c,vec3(.92))*1.12;
    vec2 a=vec2(262.,690.),b=vec2(1736.,1892.);vec2 q=(p-a)/(b-a);float px=abs(V.z)*fwidth(v.x);
    float in_=smoothstep(-px,px,min(min(p.x-a.x,b.x-p.x),min(p.y-a.y,b.y-p.y)));
    if(in_>0.){float yg=.592+.010*(q.x-.4),d=q.y-yg;q.y=yg+sign(d)*(abs(d)+(1.-eo)*.036*exp(-abs(d)/.10));vec3 e=texture(eye_,clamp(q,vec2(.002),vec2(.998))).rgb;e=pow(e,vec3(1.35))*vec3(.93,.92,.90);
      float sh=smoothstep(0.,.10,(p.y-a.y)/(b.y-a.y))*.35+.65;sh*=.72+.28*smoothstep(0.,.05,(p.x-a.x)/(b.x-a.x));c=mix(c,e*sh,in_);}
    /* sun through some tree, moving */
    vec2 s=p*.0016+vec2(sin(T*.5)*.05,cos(T*.4)*.03);float l=smoothstep(.25,.75,fb(s*1.1+vec2(p.y*.0006,0.)));vec3 day=mix(vec3(.86,.89,.93),vec3(1.06,1.03,.97),l),gd=mix(vec3(.86,.70,.62),vec3(1.12,.94,.76),l);
    return c*mix(day,gd,gold);}
  /* a set of blinds: P = how far down (1 all the way), how closed (1 shut, 0 flat), kind (0 old white, 1 new wood), how much of it there is */
  vec4 blinds(vec2 p,vec4 P,float gap,vec3 back){
    if(P.w<=0.)return vec4(0.);float T0=-30.,s=max(.018,P.x),px=F.z*fwidth(v.x)*(1.+soft*2.);vec4 o=vec4(0.);
    float end=T0+66.*s;float yy=(p.y-T0)/s,yq=yy;float hh=mix(.045,.585,P.y);if(p.y<T0-1.)return vec4(0.);
    vec3 lt=mix(vec3(1.,.985,.95),vec3(1.,.72,.42),gold);
    for(int j=-4;j<=4;j++){float i=floor(yy+.5)+float(j);if(i>65.)continue;float c=T0+i*s;float r1=h1(vec2(i,3.)),r2=h1(vec2(i,9.));
      float g=0.;if(P.z<.5){float n=i-30.;float k=n<0.?-1.:1.;float ii=n<0.?-n-1.:n;float gx=p.x/(GP.x+ii*.7);g=k*gap*exp(-ii/1.35)*exp(-gx*gx);c+=g+(r1-.5)*.05*sin(p.x*.13+r2*9.)+.035*sin(T*1.3+i*.3)*P.x;
        }
      else c+=(r1-.5)*.008;
      float tw=P.z<.5?abs(g)*.06*(1.-smoothstep(0.,1.6,abs(g))):0.;float h=hh*(1.-tw)+(P.z<.5?(r2-.5)*.012:0.);float d=(p.y-c)/h;float a=smoothstep(px/h,-px/h,abs(d)-1.);if(a<=0.)continue;
      vec3 b;float cr=1.-d*d;
      if(P.z<.5){float gr=.90+.10*fb(vec2(p.x*.5,i*7.+d*.6));b=vec3(.80,.785,.74)*gr;float tr=(.74+.24*d)*(.86+.24*fb(vec2(p.x*.09+T*.05,p.y*.10+i*.02)));b=b*(vec3(.14,.145,.16)+lt*tr*1.05);b+=lt*.34*pow(max(0.,-d),7.)*P.y+lt*.12*smoothstep(.8,1.,d);b*=.90+.14*r1;b+=lt*.10*abs(g)*(1.-abs(d));}
      else{float gn=fb(vec2(p.x*.16+r1*40.,d*3.2+i*11.))*.6+fb(vec2(p.x*1.1+r2*30.,d*11.+i*5.))*.4;b=mix(vec3(.235,.120,.062),vec3(.50,.285,.150),gn)*(.80+.34*r2);float up=mix(.30,.12,P.y);b*=vec3(.42,.40,.42)+lt*(.55*smoothstep(-.2,-1.,d)+.30)*1.25+lt*up;b+=lt*.30*pow(max(0.,-d),12.)*(1.-.6*P.y)+vec3(.05,.03,.02)*cr;}
      /* the ones in front hide the ones behind a little */
      float sh=smoothstep(1.,.45,d);b*=.80+.20*sh;o=mix(o,vec4(b,1.),a);}
    /* cords, the rail on top, the bar at the bottom */
    if(p.y<end){for(int j=-2;j<=2;j++){float x=float(j)*13.-5.2;float d=abs(p.x-x);float w=P.z<.5?.055:.34;float a=smoothstep(w+px,w-px,d)*step(p.y,end);if(P.z<.5){a*=.75;vec3 b=vec3(.62,.60,.56)*(.35+.6*lt);o=mix(o,vec4(b*(1.+.2*sin(p.y*22.)),1.),a);}else{vec3 b=vec3(.30,.165,.095)*(.45+.55*lt)*(.88+.12*sin(p.x*60.)*sin(p.y*60.));o=mix(o,vec4(b,1.),a);}}}
    {float d=abs(p.y-end)/.62;float a=smoothstep(1.+px,1.-px,d);vec3 b=(P.z<.5?vec3(.70,.69,.65):vec3(.34,.19,.10))*(.45+.5*(1.-d*d))*(.5+.5*lt);o=mix(o,vec4(b,1.),a);}
    o*=P.w;return o;}
  void main(){
    vec2 y=vec2(v.x,1.-v.y),p=F.xy+y*F.zw,q=V.xy+y*V.zw;
    vec3 c=far(q);vec3 lt=mix(vec3(1.),vec3(1.,.80,.56),gold);
    vec4 a=blinds(p,O1,GP.y,c),n=blinds(p,N1,0.,c);
    /* light bleeding round the edges of what is in front */
    c=c*(1.-a.a)+a.rgb*min(1.,a.a);c=mix(c,n.rgb,min(1.,n.a));
    if(GP.y>.05){float d=length(p/vec2(GP.x*1.3,1.2+GP.y));c+=vec3(.55,.66,.80)*.10*GP.y*exp(-d*d*.8)*a.a;}
    c*=1.-.42*pow(length((y-.5)*vec2(.95,1.05)),2.)*1.5;c+=(h1(p*31.1+T)-.5)*.016;O=vec4(clamp(c,0.,1.),1.);
  }`;
  var VS = "#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0,1);}";
  function create(o) {
    var g = o.canvas.getContext("webgl2", { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw new Error("no webgl2");
    var P = g.createProgram();[[VS, 35633], [FS, 35632]].forEach(function (x) { var s = g.createShader(x[1]); g.shaderSource(s, x[0]); g.compileShader(s); if (!g.getShaderParameter(s, 35713)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(P, s); }); g.linkProgram(P); g.useProgram(P);
    var U = {}, n = g.getProgramParameter(P, 35718), i, w = 1, h = 1, low = 1; for (i = 0; i < n; i++) { var a = g.getActiveUniform(P, i).name; U[a] = g.getUniformLocation(P, a); }
    g.bindBuffer(34962, g.createBuffer()); g.bufferData(34962, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 35044); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, 5126, false, 0, 0);
    function pic(s, cors) { return new Promise(function (ok, no) { var im = new Image(); if (cors) im.crossOrigin = "anonymous"; im.onload = function () { ok(im); }; im.onerror = no; im.src = s; }); }
    function put(i, im, al) { g.activeTexture(33984 + i); g.bindTexture(3553, g.createTexture()); g.texImage2D(3553, 0, al ? 6408 : 6407, al ? 6408 : 6407, 5121, im); g.generateMipmap(3553); g.texParameteri(3553, 10241, 9987); g.texParameteri(3553, 10240, 9729); g.texParameteri(3553, 10242, RP[N[i]] ? 10497 : 33071); g.texParameteri(3553, 10243, RP[N[i]] ? 10497 : 33071); }
    var N = ["wall", "eye"], RP = {}, AL = {};
    function size(q) { if (q) low = q; var d = Math.min(W.devicePixelRatio || 1, 2), b = o.canvas.parentNode; w = b.clientWidth; h = b.clientHeight; var k = low * Math.min(1, 1900 / (Math.max(w, h) * d)); o.canvas.width = w * d * k; o.canvas.height = h * d * k; g.viewport(0, 0, o.canvas.width, o.canvas.height); }
    function draw(s) {
      var a = w / h, kw = s.w, kh = kw / a, ww = s.V[2], wh = Math.abs(ww) / a;
      g.uniform4f(U.F, s.x - kw * s.ax, s.y - kh * s.ay, kw, kh); g.uniform4f(U.V, s.V[0] - ww * s.ax, s.V[1] - wh * s.ay, ww, wh); ["T", "eo", "gold", "soft"].forEach(function (k) { if (U[k]) g.uniform1f(U[k], s[k]); }); ["O1", "N1", "GP"].forEach(function (k) { if (U[k]) g.uniform4fv(U[k], s[k]); }); g.drawArrays(5, 0, 4);
    }
    return { start: function () { size(); return Promise.all(N.map(function (f, i) { var u = o.base + f + ".webp"; return pic(u, 1).catch(function () { return pic(u); }).then(function (im) { put(i, im, AL[f]); g.uniform1i(U[f + "_"], i); }); })); }, draw: draw, size: size, wide: function () { return w / h > 1; } };
  }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (x * 6 - 15) + 10); }
  function key(t, K) { if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function osc(t, t0, a, f, d) { return t < t0 ? 0 : a * Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f); }
  function lin(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
  function mx(a, b, k) { return a + (b - a) * k; }
  var OPEN = 2.9, PUSH = 4.4, EYE = 7.0, SNAP = 9.7, UPP = 12.3, NEW = 13.3, TURN = 15.2;
  function at(t, wd) {
    var o = sm(lin(t, OPEN, OPEN + .55)) * .62 + sm(lin(t, OPEN + .9, OPEN + 1.5)) * .38, sn = t > SNAP ? Math.max(0, 1 - (t - SNAP) / .09) : 1, k = t - SNAP - .09, bo = k > 0 ? .16 * Math.exp(-k * 5) * Math.sin(k * 42) : 0, gap = (1.15 + .9 * sm(lin(t, PUSH, 7))) * o * sn + bo + (t < SNAP && o > .9 ? .05 * Math.sin(t * 2.3) : 0);
    var z = sm(lin(t, 3.4, 7.2)) * (t < SNAP + .1 ? 1 : 1 - sm(lin(t, SNAP + .1, SNAP + .55))), up = lin(t, UPP, UPP + .8), dn = sm(lin(t, NEW, NEW + 1.15)), g = sm(lin(t, UPP + .2, TURN + 1.5)), e = sm(lin(t, TURN, 18.6));
    /* near: how much of the blinds you see; far: the whole wall, then the window, then two eyes */
    var w0 = wd ? 40 : 15, w1 = wd ? 15 : 6.2, w = mx(w0, w1, z), f = sm(lin(t, 4.6, 8.4)) * (t < SNAP + .5 ? 1 : 0), ex = 887, ey = 1402;
    var V = t < SNAP + .5 ? [mx(1000, ex, f), mx(1290, ey, f), (wd ? -1 : 1) * Math.exp(mx(Math.log(wd ? 2800 : 2300), Math.log(wd ? 1500 : 760), f))] : [wd ? 1000 : 1085, 1330, mx(wd ? -2800 : 2150, wd ? -2450 : 1800, sm(lin(t, NEW, 20)))];
    var eo = t < SNAP + .5 ? sm(lin(t, EYE, EYE + .35)) : t < 16.2 ? 0 : sm(lin(t, 16.4, 16.8)) * (t > 19.0 ? 1 - sm(lin(t, 19.0, 19.12)) : 1);
    return { t: t, T: t % 20, eo: eo, gold: g, soft: z * 2.2, O1: [t < UPP ? 1 : Math.max(.02, 1 - up * up * 1.02), 1, 0, t < UPP + .85 ? 1 : 0], N1: [Math.max(.02, dn), mx(1, .10, e), 1, t > NEW - .1 ? 1 : 0], GP: [mx(3.1, 3.5, z), gap, 0, 0], V: V, w: w, x: 0, ax: wd ? .66 : .5, y: 0, ay: wd ? .46 : .36 };
  }
  W.SebaPeek = { create: create, at: at, end: 20 };
})(window);
